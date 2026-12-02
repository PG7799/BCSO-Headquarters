const pages = ["home","roster","reports","uniforms","sop","ethics","permissions"];
const labels = {home:"Overview",roster:"Department Roster",reports:"Reports",uniforms:"Uniform Catalog",sop:"Standard Operating Procedures",ethics:"Code of Ethics",permissions:"Rank & Permissions"};
function showPage(page){
  if(!pages.includes(page)) page="home";
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  document.getElementById("breadcrumbCurrent").textContent=labels[page];
  document.getElementById("sidebar").classList.remove("open");
  history.replaceState(null,"",page==="home"?"#home":`#${page}`);
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>showPage(el.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(el=>el.addEventListener("click",()=>showPage(el.dataset.goto)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
window.addEventListener("hashchange",()=>showPage(location.hash.slice(1)));
const initial=location.hash.slice(1);
showPage(pages.includes(initial)?initial:"home");
document.getElementById("rosterSearch").addEventListener("input",()=>{document.getElementById("rosterCount").textContent="0 personnel";});
document.getElementById("rankFilter").addEventListener("change",()=>{document.getElementById("rosterCount").textContent="0 personnel";});