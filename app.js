const labels={home:"Overview",roster:"Department Roster",reports:"Reports",uniforms:"Uniform Catalog",sop:"Standard Operating Procedures",ethics:"Code of Ethics",permissions:"Rank & Permissions"};
function showPage(page){
 const target=document.getElementById("page-"+page);
 if(!target)page="home";
 document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id==="page-"+page));
 document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
 const active=document.querySelector('.nav-item[data-page="'+page+'"]');
 document.getElementById("breadcrumbCurrent").textContent=labels[page]||(active?active.textContent.trim():page);
 document.getElementById("sidebar").classList.remove("open");
 history.replaceState(null,"",page==="home"?"#home":"#"+page);
 window.scrollTo({top:0,behavior:"smooth"});
}
window.showPage=showPage;
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav){showPage(nav.dataset.page);return;}
 const go=e.target.closest("[data-goto]");if(go){showPage(go.dataset.goto);return;}
});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
window.addEventListener("hashchange",()=>showPage(location.hash.slice(1)));
const initial=location.hash.slice(1);showPage(initial||"home");