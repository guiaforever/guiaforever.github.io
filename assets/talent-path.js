(() => {
"use strict";
const ICON="https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=80,height=80/assets/wow-forever/icons/talents/";
const talents={
shieldSpecialization:{name:"Shield Specialization",tree:"Protection",max:5,icon:"inv_shield_06.webp"},
improvedRevenge:{name:"Improved Revenge",tree:"Protection",max:3,icon:"ability_warrior_revenge.webp"},
improvedThunderClap:{name:"Improved Thunder Clap",tree:"Protection",max:3,icon:"ability_thunderclap.webp"},
masterOfDefense:{name:"Master of Defense",tree:"Protection",max:2,icon:"ability_warrior_shieldguard.webp"},
lastStand:{name:"Last Stand",tree:"Protection",max:1,icon:"spell_holy_ashestoashes.webp"},
improvedBloodrage:{name:"Improved Bloodrage",tree:"Protection",max:2,icon:"ability_racial_bloodrage.webp"},
vanguard:{name:"Vanguard",tree:"Protection",max:1,icon:"ability_warrior_shieldcharge.webp"},
defiance:{name:"Defiance",tree:"Protection",max:3,icon:"ability_warrior_innerrage.webp"},
concussionBlow:{name:"Concussion Blow",tree:"Protection",max:1,icon:"ability_thunderbolt.webp"},
focusedRage:{name:"Focused Rage",tree:"Protection",max:3,icon:"ability_warrior_focusedrage.webp"},
improvedShieldWall:{name:"Improved Shield Wall",tree:"Protection",max:2,icon:"ability_warrior_shieldwall.webp"},
bastion:{name:"Bastion",tree:"Protection",max:5,icon:"inv_shield_04.webp"},
shieldSlam:{name:"Shield Slam",tree:"Protection",max:1,icon:"inv_shield_05.webp"},
cruelty:{name:"Cruelty",tree:"Fury",max:5,icon:"ability_rogue_eviscerate.webp"},
unbridledWrath:{name:"Unbridled Wrath",tree:"Fury",max:5,icon:"spell_nature_stoneclawtotem.webp"},
enrage:{name:"Enrage",tree:"Fury",max:5,icon:"spell_shadow_unholyfrenzy.webp"},
recklessSwings:{name:"Reckless Swings",tree:"Fury",max:1,icon:"ability_warrior_bloodfrenzy.webp"},
improvedRend:{name:"Improved Rend",tree:"Arms",max:3,icon:"ability_gouge.webp"}
};
const order=[
["shieldSpecialization",10,14],["improvedRevenge",15,17],["improvedThunderClap",18,19],
["masterOfDefense",20,21],["lastStand",22,22],["improvedThunderClap",23,23],
["improvedBloodrage",24,24],["vanguard",25,25],["improvedBloodrage",26,26],
["defiance",27,29],["concussionBlow",30,30],["focusedRage",31,33],
["improvedShieldWall",34,34],["bastion",35,39],["shieldSlam",40,40],
["cruelty",41,45],["unbridledWrath",46,50],["enrage",51,55],
["recklessSwings",56,56],["improvedShieldWall",57,57],["improvedRend",58,60]
];
function render(root){
if(root.dataset.ready==="true")return;root.dataset.ready="true";
const heading=document.createElement("div");heading.className="talent-path-heading";
heading.innerHTML='<h4>Leveling Path</h4><span>Guerrero · Protección</span>';
const grid=document.createElement("div");grid.className="talent-path-grid";
const tooltip=document.createElement("div");tooltip.className="talent-path-tooltip";tooltip.setAttribute("role","tooltip");tooltip.hidden=true;tooltip.id="talent-path-tooltip";
const ranks={};
for(const entry of order){
const key=entry[0],start=entry[1],end=entry[2],talent=talents[key];
for(let level=start;level<=end;level++){
ranks[key]=(ranks[key]||0)+1;const currentRank=ranks[key];
const button=document.createElement("button");button.type="button";button.className="talent-path-point";
button.setAttribute("aria-label",talent.name+", nivel "+level+", rango "+currentRank+" de "+talent.max);
button.setAttribute("aria-describedby",tooltip.id);
const img=document.createElement("img");img.src=ICON+talent.icon;img.alt="";img.loading="lazy";img.width=48;img.height=48;
img.onerror=()=>{img.classList.add("icon-unavailable");img.alt=talent.name;};
const badge=document.createElement("span");badge.className="talent-path-level";badge.textContent=level;button.append(img,badge);
const show=()=>{
tooltip.innerHTML='<div class="talent-tip-title"><img src="'+ICON+talent.icon+'" alt=""><span>'+talent.name+'</span></div><div class="talent-tip-meta">'+talent.tree+' · Rango '+currentRank+'/'+talent.max+'</div><div class="talent-tip-meta">Se asigna al nivel '+level+'</div>';
tooltip.hidden=false;const rect=button.getBoundingClientRect(),width=Math.min(280,window.innerWidth-24);
const left=Math.max(12,Math.min(rect.left+rect.width/2-width/2,window.innerWidth-width-12));
const above=rect.top>150;tooltip.style.width=width+"px";tooltip.style.left=left+"px";tooltip.style.top=(above?rect.top-12:rect.bottom+10)+"px";tooltip.style.transform=above?"translateY(-100%)":"none";
};
button.addEventListener("mouseenter",show);button.addEventListener("focus",show);button.addEventListener("click",show);
button.addEventListener("mouseleave",()=>{if(document.activeElement!==button)tooltip.hidden=true;});button.addEventListener("blur",()=>{tooltip.hidden=true;});
grid.appendChild(button);
}}
root.append(heading,grid,tooltip);root.addEventListener("keydown",e=>{if(e.key==="Escape")tooltip.hidden=true;});
window.addEventListener("scroll",()=>{tooltip.hidden=true;},{passive:true});window.addEventListener("resize",()=>{tooltip.hidden=true;});
}
function init(){document.querySelectorAll('[data-talent-path="warrior-protection-build-1"]').forEach(render);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();