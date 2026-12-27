"use strict";
const $ = id => document.getElementById(id);
const SIZE = 1366;
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
function surface() {
  const c = document.createElement("canvas");
  c.width = c.height = SIZE;
  return c;
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
const mask = surface(), photoLayer = surface();
let base, bounds, photo, zoom = 1, offsetX = 0, offsetY = 0, ready = false;
let originalPixels, flagMap, flagEdge, flagLoading = false, flagRequest = 0;
let activeTemplate=FLYER_TEMPLATES[0], templateRequest=0;
const templateSelect=$("template");
for (const template of FLYER_TEMPLATES) {
  const option=document.createElement("option");
  option.value=template.id;
  option.textContent=template.label;
  templateSelect.appendChild(option);
}
templateSelect.value=activeTemplate.id;

// Distance to the exterior of the brush silhouette, in source pixels.
// The canvas crop at the left and bottom does not count as an edge.
function prepareFlagEdge(map,w,h) {
  const n=w*h;
  const distance=new Float32Array(n), nearest=new Int32Array(n);
  for (let i=0; i<n; i++) {
    const outside=map[i*4]<12;
    distance[i]=outside ? 0 : 1e6;
    nearest[i]=outside ? i : -1;
  }
  function relax(i,j,cost) {
    if (distance[j]+cost < distance[i]) {
      distance[i]=distance[j]+cost;
      nearest[i]=nearest[j];
    }
  }
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i=y*w+x;
    if (x) relax(i,i-1,1);
    if (y) {
      relax(i,i-w,1);
      if (x) relax(i,i-w-1,Math.SQRT2);
      if (x+1<w) relax(i,i-w+1,Math.SQRT2);
    }
  }
  for (let y=h-1; y>=0; y--) for (let x=w-1; x>=0; x--) {
    const i=y*w+x;
    if (x+1<w) relax(i,i+1,1);
    if (y+1<h) {
      relax(i,i+w,1);
      if (x) relax(i,i+w-1,Math.SQRT2);
      if (x+1<w) relax(i,i+w+1,Math.SQRT2);
    }
  }
  return {distance,nearest};
}
// Stable, smoothly interpolated grain for the torn paint edge.
function edgeNoise(x,y) {
  const ix=Math.floor(x), iy=Math.floor(y);
  const fx=x-ix, fy=y-iy;
  const u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
  function hash(a,b) {
    const n=Math.sin(a*127.1+b*311.7)*43758.5453;
    return n-Math.floor(n);
  }
  const a=hash(ix,iy)*(1-u)+hash(ix+1,iy)*u;
  const b=hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u;
  return a*(1-v)+b*v;
}
const flagCache = new Map();
const countrySelect = $("country");
for (const {code, name} of COUNTRIES) {
  const option = document.createElement("option");
  option.value = code;
  option.textContent = name + " (" + code.toUpperCase() + ")";
  countrySelect.appendChild(option);
}
countrySelect.value = "cm";
function updateButton() {
  $("download").disabled = !(ready && !flagLoading && photo && $("name").value.trim());
}
async function init(template=activeTemplate) {
  const request=++templateRequest;
  ++flagRequest;
  ready=false;
  flagLoading=false;
  updateButton();
  const [black, white, flagMapImage] = await Promise.all([
    loadImage(template.base), loadImage(template.photoMask), loadImage(template.flagMask),
    document.fonts.load(template.name.size + "px " + template.name.font)
  ]);
  if (request !== templateRequest) return;
  activeTemplate=template;
  const f=template.flag;
  base = surface();
  const bctx = base.getContext("2d", {willReadFrequently:true});
  bctx.drawImage(black, 0, 0);
  const b = bctx.getImageData(0, 0, SIZE, SIZE);
  originalPixels = b;
  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = f.width; mapCanvas.height = f.height;
  const mapCtx = mapCanvas.getContext("2d");
  mapCtx.drawImage(flagMapImage, 0, 0);
  flagMap = mapCtx.getImageData(0, 0, f.width, f.height).data;
  flagEdge = prepareFlagEdge(flagMap,f.width,f.height);
  const wctx = surface().getContext("2d", {willReadFrequently:true});
  wctx.drawImage(white, 0, 0);
  const w = wctx.getImageData(0, 0, SIZE, SIZE);
  const mctx = mask.getContext("2d");
  const m = mctx.createImageData(SIZE, SIZE);
  let left = SIZE, top = SIZE, right = 0, bottom = 0;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const a = Math.max(0, Math.min(255, Math.round(((w.data[i]-b.data[i]) + (w.data[i+1]-b.data[i+1]) + (w.data[i+2]-b.data[i+2])) / 3)));
      m.data[i] = m.data[i+1] = m.data[i+2] = 255;
      m.data[i+3] = a;
      if (a > 10) {
        left = Math.min(left,x); right = Math.max(right,x);
        top = Math.min(top,y); bottom = Math.max(bottom,y);
      }
    }
  }
  if (right <= left) throw new Error("Masque du modèle indisponible.");
  bounds = {left, top, width:right-left+1, height:bottom-top+1};
  mctx.putImageData(m, 0, 0);
  ready = true;
  render();
  countrySelect.dispatchEvent(new Event("change"));
}

// The mask contains only the exterior brush silhouette. The new flag supplies
// every internal color and emblem, so the old stripe boundaries cannot show.
function applyFlag(flagImage) {
  const bctx = base.getContext("2d");
  if (!flagImage) {
    bctx.putImageData(originalPixels, 0, 0);
    return;
  }
  const texture = document.createElement("canvas");
  const f=activeTemplate.flag;
  texture.width = f.width; texture.height = f.height;
  const tctx = texture.getContext("2d", {willReadFrequently:true});
  tctx.setTransform(...f.matrix);
  tctx.drawImage(flagImage, 0, 0, 1, 1);
  const colors = tctx.getImageData(0, 0, f.width, f.height).data;
  const output = new ImageData(new Uint8ClampedArray(originalPixels.data), SIZE, SIZE);
  const backdrop = [4, 74, 71];
  for (let y=0; y<f.height; y++) for (let x=0; x<f.width; x++) {
    const j=(y*f.width+x)*4, i=((y+f.y)*SIZE+x+f.x)*4;
    const coverage=flagMap[j]/255;
    if (!coverage || !colors[j+3]) continue;
    const p=y*f.width+x, distance=flagEdge.distance[p];
    // Vary the depth of the fade along the brush edge without a repeating pattern.
    const coarse=edgeNoise(x/13,y/13);
    const grain=edgeNoise(x/2.4+17,y/2.4+31);
    const width=3+7*coarse;
    const t=Math.max(0,Math.min(1,(distance+2.5*(grain-0.5))/width));
    const smooth=t*t*(3-2*t);
    const ink=coverage*(0.38+0.62*smooth);
    const outside=flagEdge.nearest[p];
    const bgIndex=outside>=0 ? ((Math.floor(outside/f.width)+f.y)*SIZE+(outside%f.width)+f.x)*4 : i;
    for (let k=0; k<3; k++) {
      const lit = Math.min(255, 1.10 * (0.55*backdrop[k] + 0.45*colors[j+k]));
      const background=distance<10 ? originalPixels.data[bgIndex+k] : originalPixels.data[i+k];
      output.data[i+k] = background*(1-ink) + lit*ink;
    }
  }
  bctx.putImageData(output, 0, 0);
}
countrySelect.addEventListener("change", async () => {
  const request = ++flagRequest, code = countrySelect.value;
  if (!ready) return;
  flagLoading = true; updateButton();
  try {
    if (!flagCache.has(code)) flagCache.set(code, loadImage("assets/flags/" + code + ".svg"));
    const img = await flagCache.get(code);
    if (request !== flagRequest) return;
    applyFlag(img);
    $("status").textContent = "";
  } catch {
    flagCache.delete(code);
    if (request !== flagRequest) return;
    countrySelect.value = "cm";
    applyFlag(null);
    $("status").textContent = "Impossible de charger ce drapeau.";
  } finally {
    if (request === flagRequest) { flagLoading = false; render(); }
  }
});

function photoGeometry() {
  const scale = Math.max(bounds.width/photo.naturalWidth, bounds.height/photo.naturalHeight) * zoom;
  const width = photo.naturalWidth * scale, height = photo.naturalHeight * scale;
  const maxX = (width-bounds.width)/2, maxY = (height-bounds.height)/2;
  offsetX = Math.max(-maxX, Math.min(maxX, offsetX));
  offsetY = Math.max(-maxY, Math.min(maxY, offsetY));
  return {width, height, x:bounds.left+(bounds.width-width)/2+offsetX, y:bounds.top+(bounds.height-height)/2+offsetY};
}
function render() {
  if (!ready) return;
  ctx.clearRect(0,0,SIZE,SIZE);
  ctx.drawImage(base,0,0);
  {
    const pctx = photoLayer.getContext("2d");
    pctx.clearRect(0,0,SIZE,SIZE);
    if (photo) {
      const g = photoGeometry();
      pctx.drawImage(photo,g.x,g.y,g.width,g.height);
    } else {
      pctx.fillStyle = "#fff";
      pctx.fillRect(0,0,SIZE,SIZE);
    }
    pctx.globalCompositeOperation = "destination-in";
    pctx.drawImage(mask,0,0);
    pctx.globalCompositeOperation = "source-over";
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(photoLayer,0,0);
    ctx.globalCompositeOperation = "source-over";
  }
  const name = $("name").value.trim();
  if (name) {
    ctx.save();
    const style=activeTemplate.name;
    let size = style.size;
    ctx.font = size + "px " + style.font;
    const maxWidth = style.maxWidth;
    if (ctx.measureText(name).width > maxWidth) {
      size *= maxWidth / ctx.measureText(name).width;
      ctx.font = size + "px " + style.font;
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = style.color;
    ctx.fillText(name,style.x,style.y);
    ctx.restore();
  }
  updateButton();
}
let uploadVersion = 0;
async function selectPhoto(file) {
  if (!file) return;
  if (!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)) {
    $("status").textContent = "Choisissez une image JPG, PNG, WebP ou AVIF.";
    return;
  }
  const version = ++uploadVersion;
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    if (version !== uploadVersion) return;
    photo = img;
    $("filename").textContent = file.name;
    $("adjust").hidden = false;
    resetPhoto();
    $("status").textContent = "";
  } catch {
    $("status").textContent = "Impossible de lire cette image.";
  } finally { URL.revokeObjectURL(url); }
}
function resetPhoto() {
  zoom = 1; offsetX = offsetY = 0;
  $("zoom").value = "1";
  render();
}
$("photo").addEventListener("change", e => selectPhoto(e.target.files[0]));
const drop = $("drop");
for (const event of ["dragenter","dragover"]) drop.addEventListener(event, e => {e.preventDefault(); drop.classList.add("drag");});
for (const event of ["dragleave","drop"]) drop.addEventListener(event, e => {e.preventDefault(); drop.classList.remove("drag");});
drop.addEventListener("drop", e => selectPhoto(e.dataTransfer.files[0]));
$("name").addEventListener("input", render);
$("zoom").addEventListener("input", e => {zoom = Number(e.target.value); render();});
$("reset").addEventListener("click", resetPhoto);
let drag = null;
canvas.addEventListener("pointerdown", e => {
  if (!photo || !ready) return;
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX-r.left)*SIZE/r.width, y = (e.clientY-r.top)*SIZE/r.height;
  if (x < bounds.left || x > bounds.left+bounds.width || y < bounds.top || y > bounds.top+bounds.height) return;
  drag = {x:e.clientX,y:e.clientY};
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", e => {
  if (!drag) return;
  const ratio = SIZE / canvas.getBoundingClientRect().width;
  offsetX += (e.clientX-drag.x)*ratio; offsetY += (e.clientY-drag.y)*ratio;
  drag = {x:e.clientX,y:e.clientY}; render();
});
for (const event of ["pointerup","pointercancel","lostpointercapture"]) canvas.addEventListener(event, () => {drag = null;});
$("download").addEventListener("click", () => {
  if (!ready || flagLoading || !photo || !$("name").value.trim()) return;
  if (window.AndroidFlyer && typeof window.AndroidFlyer.saveJpeg === "function") {
    try {
      const jpeg=canvas.toDataURL("image/jpeg",0.96).split(",")[1];
      const name=$("name").value.trim().replace(/[^\p{L}\p{N} _-]/gu,"").replace(/\s+/g,"-");
      window.AndroidFlyer.saveJpeg(jpeg,"flyer-"+name+".jpg");
    } catch { $("status").textContent="Export impossible."; }
    return;
  }
  canvas.toBlob(blob => {
    if (!blob) { $("status").textContent = "Export impossible."; return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flyer-" + $("name").value.trim().replace(/[^\p{L}\p{N} _-]/gu,"").replace(/\s+/g,"-") + ".jpg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/jpeg", 0.96);
});
function loadTemplate(template) {
  init(template).catch(() => {
    $("status").textContent = "Chargement du modèle impossible.";
  });
}
templateSelect.addEventListener("change", () => {
  const template=FLYER_TEMPLATES.find(t => t.id===templateSelect.value);
  if (template) loadTemplate(template);
});
loadTemplate(activeTemplate);
