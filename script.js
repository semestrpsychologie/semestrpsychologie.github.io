const menu=document.querySelector(".menu");const nav=document.querySelector("nav");menu?.addEventListener("click",()=>nav.classList.toggle("open"));nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));



/* Render the first page of the XII issue PDF as its archive cover. */
(async()=>{
  const covers=document.querySelectorAll("[data-pdf-cover]");
  if(!covers.length||!window.pdfjsLib)return;
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  for(const cover of covers){
    const canvas=cover.tagName==="CANVAS"?cover:cover.querySelector("canvas");
    if(!canvas)continue;
    try{
      const pdf=await pdfjsLib.getDocument({url:cover.dataset.pdfCover}).promise;
      const page=await pdf.getPage(1);
      const viewport=page.getViewport({scale:1.15});
      const context=canvas.getContext("2d");
      canvas.width=viewport.width;
      canvas.height=viewport.height;
      await page.render({canvasContext:context,viewport}).promise;
    }catch(error){console.error("Nepodařilo se načíst obálku PDF:",error);}
  }
})();
