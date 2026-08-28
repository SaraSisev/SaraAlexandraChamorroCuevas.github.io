const card = document.getElementById('profileCard');
const slot = document.getElementById('cardSlot');
const DOCK_THRESHOLD = window.innerHeight * 0.35;
let isDocked = false;
let peeking = false;

function positionOpen(){
  if(isDocked) return; // don't fight the docked transform
  const rect = slot.getBoundingClientRect();
  if(window.innerWidth <= 980){
    card.style.transform = '';
    return;
  }
  card.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
}

function updateDockState(){
  if(window.innerWidth <= 980) return; // skip fancy docking on small screens
  const shouldDock = window.scrollY > DOCK_THRESHOLD;
  if(shouldDock && !isDocked){
    isDocked = true;
    peeking = false;
    card.classList.remove('peek');
    card.classList.add('docked');
    card.style.transform = ''; // let CSS .docked rule take over
  } else if(!shouldDock){
    if(isDocked){
      isDocked = false;
      card.classList.remove('docked','peek');
    }
    positionOpen(); // keep re-syncing with the slot on every tick while open
  }
}

card.addEventListener('click', () => {
  if(!isDocked) return;
  peeking = !peeking;
  card.classList.toggle('peek', peeking);
});

window.addEventListener('scroll', updateDockState, {passive:true});
window.addEventListener('resize', () => { positionOpen(); updateDockState(); });

positionOpen();
updateDockState();

// active nav link highlight
const links = document.querySelectorAll('.navlinks a');
const navSections = ['hero','experience','projects','contact'].map(id => document.getElementById(id));
window.addEventListener('scroll', () => {
  let current = navSections[0].id;
  navSections.forEach(sec => {
    if(sec && window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, {passive:true});