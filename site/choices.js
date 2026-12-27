"use strict";

// Progressive enhancement for long lists on touch and desktop screens.
let activeChoiceTrigger=null;
function closeChoices(dialog) {
  dialog.close();
  if (activeChoiceTrigger) activeChoiceTrigger.focus();
  activeChoiceTrigger=null;
}
const choiceDialog=document.getElementById("choice-dialog");
choiceDialog.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeChoices(choiceDialog);}});
choiceDialog.addEventListener("cancel",e=>{e.preventDefault();closeChoices(choiceDialog);});

function enhanceChoices(select, title) {

  if (!("HTMLDialogElement" in window) || !document.getElementById("choice-dialog").showModal) return;

  const dialog=document.getElementById("choice-dialog");

  const search=document.getElementById("choice-search");

  const list=document.getElementById("choice-list");

  const empty=document.getElementById("choice-empty");

  const close=document.getElementById("choice-close");

  const trigger=document.createElement("button");

  trigger.type="button";

  trigger.id=select.id+"-trigger";

  for (const label of select.labels || []) label.htmlFor=trigger.id;

  trigger.className="choice-trigger";

  trigger.setAttribute("aria-haspopup","dialog");

  trigger.setAttribute("aria-controls",dialog.id);

  trigger.setAttribute("aria-label",title);

  const value=document.createElement("span");

  trigger.appendChild(value);

  select.classList.add("enhanced-select");

  select.tabIndex=-1;

  select.insertAdjacentElement("afterend",trigger);

  function sync() { value.textContent=select.selectedOptions[0]?.textContent || "Choisir"; }

  function normalize(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[\u2019']/g,"").replace(/[-\s]+/g," "); }
  function draw() {

    const query=normalize(search.value.trim());

    list.replaceChildren();

    for (const option of select.options) {

      if (!normalize(option.textContent).includes(query)) continue;

      const button=document.createElement("button");

      button.type="button";

      button.className="choice-option";

      button.textContent=option.textContent;

      button.setAttribute("aria-pressed",String(option.selected));

      button.addEventListener("click",()=>{

        select.value=option.value;

        select.dispatchEvent(new Event("change",{bubbles:true}));

        closeChoices(dialog);

      });

      list.appendChild(button);

    }

    empty.hidden=list.childElementCount!==0;

    list.scrollTop=0;

  }

  function open() {

    document.getElementById("choice-title").textContent=title;

    search.value="";

    draw();

    activeChoiceTrigger=trigger;
    dialog.showModal();

    // A single active picker owns the shared dialog until it closes.

    search.oninput=draw;

    close.onclick=()=>closeChoices(dialog);

    dialog.onclose=()=>{if (!dialog.open) {search.oninput=null;close.onclick=null;}};

    dialog.onclick=e=>{if(e.target===dialog) {

      const r=dialog.getBoundingClientRect();

      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) closeChoices(dialog);

    }};

    search.focus();

  }

  trigger.addEventListener("click",open);

  select.addEventListener("change",sync);

  sync();

}

enhanceChoices(document.getElementById("template"),"Style de flyer");

enhanceChoices(document.getElementById("country"),"Pays du drapeau");

