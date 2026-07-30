
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('openSidebar');
const closeBtn = document.getElementById('closeSidebar');

function openSidebar(){
  sidebar?.classList.add('open');
  overlay?.classList.add('open');
  sidebar?.setAttribute('aria-hidden','false');
}
function closeSidebar(){
  sidebar?.classList.remove('open');
  overlay?.classList.remove('open');
  sidebar?.setAttribute('aria-hidden','true');
}
openBtn?.addEventListener('click', openSidebar);
closeBtn?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);

const heartRate = document.getElementById('heartRate');
if(heartRate){
  setInterval(()=>{
    heartRate.textContent = String(Math.floor(Math.random()*5)+70);
  },5000);
}
