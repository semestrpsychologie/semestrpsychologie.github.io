const menu=document.querySelector(".menu");
const nav=document.querySelector("header nav");
if(menu&&nav){
  menu.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded","false");
  }));
}

/* Scroll reveals are progressive enhancement: content stays visible if
   scripting or IntersectionObserver is unavailable. */
(() => {
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduceMotion || !("IntersectionObserver" in window)) return;

  const groups=[
    [".library-top",".library-back"],
    [".library-item"],
    [".writer-card"],
    ["#archiv .heading","#tym .heading","#o-nas","#kontakt .heading"],
    ["#archiv .issue-card"],
    ["#tym .team-tier"],
    ["#tym .team-person"],
    ["#o-nas > div"],
    [".support > div"],
    ["#kontakt .contact-row"],
    ["body > footer"]
  ];

  groups.forEach(selectors=>{
    const nodes=[...document.querySelectorAll(selectors.join(","))];
    if(!nodes.length) return;
    nodes.forEach((node,index)=>{
      node.classList.add("semestr-reveal");
      node.style.setProperty("--semestr-delay",Math.min(index,6)*85+"ms");
      if(node.matches(".library-item,.issue-card,.team-person,.contact-row")) {
        node.classList.add("semestr-reveal--soft");
      }
    });
  });

  document.documentElement.classList.add("motion-ready");
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },{threshold:.08,rootMargin:"0px 0px -7% 0px"});
  document.querySelectorAll(".semestr-reveal").forEach(node=>observer.observe(node));
})();
