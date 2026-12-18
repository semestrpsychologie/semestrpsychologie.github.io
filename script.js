const menu=document.querySelector(".menu");const nav=document.querySelector("nav");menu?.addEventListener("click",()=>nav.classList.toggle("open"));nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

/* Render a lightweight, correctly proportioned thumbnail of the XII PDF cover. */
(async()=>{
  const covers=document.querySelectorAll("[data-pdf-cover]");
  if(!covers.length||!window.pdfjsLib)return;
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  for(const cover of covers){
    const canvas=cover.querySelector("canvas");
    if(!canvas)continue;
    try{
      const loading=pdfjsLib.getDocument({
        url:cover.dataset.pdfCover,
        disableRange:true,
        disableStream:true,
        disableAutoFetch:true
      });
      const pdf=await loading.promise;
      const page=await pdf.getPage(1);
      const base=page.getViewport({scale:1});
      const targetWidth=Math.min(560,Math.max(300,cover.getBoundingClientRect().width*2));
      const viewport=page.getViewport({scale:targetWidth/base.width});
      const context=canvas.getContext("2d",{alpha:false});
      canvas.width=Math.ceil(viewport.width);
      canvas.height=Math.ceil(viewport.height);
      canvas.style.width="100%";
      canvas.style.height="auto";
      await page.render({canvasContext:context,viewport}).promise;
      cover.classList.add("cover-loaded");
    }catch(error){
      console.error("Nepodařilo se načíst obálku XII. vydání:",error);
      cover.classList.add("cover-load-failed");
    }
  }
})();
