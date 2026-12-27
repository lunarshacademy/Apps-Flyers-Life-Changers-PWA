const {chromium}=require("playwright");
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
  const page=await context.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("requestfailed",r=>console.log("Request failed",r.url(),r.failure()?.errorText));
  const url=process.env.PAGE_URL;
  const response=await page.goto(url,{waitUntil:"networkidle"});
  if(!response.ok()) throw Error("HTTP "+response.status());
  await page.locator("#country-trigger").waitFor({timeout:30000});
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await page.locator("#photo").setInputFiles({name:"photo.png",mimeType:"image/png",
    buffer:await require("node:fs/promises").readFile("site/assets/white.png")});
  await page.locator("#name").fill("Élodie");
  await page.getByRole("button",{name:"Pays du drapeau"}).click();
  await page.getByRole("searchbox").fill("France");
  await page.getByRole("button",{name:"France (FR)",exact:true}).click();
  await page.waitForFunction(()=>!document.querySelector("#download").disabled);
  const [download]=await Promise.all([page.waitForEvent("download"),page.locator("#download").click()]);
  console.log("Export:",download.suggestedFilename(),"Errors:",errors);
  if(errors.length) throw Error(errors.join("; "));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
