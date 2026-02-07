import { PERKS } from './data/perks.js';
import { initTabs, initBuildSubTabs, initState, initRaces, writeBuildId, initSpecial } from './core.js';
initTabs();
initBuildSubTabs();
initState();
initRaces();
initSpecial();
writeBuildId('phase6.2.7');


document.addEventListener('click', (e) => {
  const btn = e.target.closest('.subtab');
  if(!btn) return;
  if(btn.dataset.subtab === 'special') {
    setTimeout(() => initSpecial(), 0);
  }
});

import { getSkillTotals } from "./core.js";

function renderSkills(){
  const panel = document.getElementById("skills-panel");
  if(!panel) return;

  const skills = getSkillTotals(state);

  panel.innerHTML = "<h3>SKILLS</h3>";

  Object.entries(skills).forEach(([k,v])=>{
    const row = document.createElement("div");
    row.className="skill-row";
    row.innerHTML = `<span>${k.toUpperCase()}</span><span>${v}</span>`;
    panel.appendChild(row);
  });
}
