/* Luminex optional session analytics */
(function(){
"use strict";
var key="luminex_clarity_consent_v1",choice=null,started=false;
try{choice=localStorage.getItem(key)}catch(e){}
function start(){
 if(started||choice!=="yes")return;
 started=true;
 (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","zri8c6uzfp");
 window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});
}
function save(v){
 choice=v;try{localStorage.setItem(key,v)}catch(e){}
 if(v==="yes")start();
 if(v==="no"&&started){
 try{window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"})}catch(e){}
 ["_clck","_clsk"].forEach(function(n){document.cookie=n+"=; Max-Age=0; path=/";document.cookie=n+"=; Max-Age=0; path=/; domain=luminexpainting.com"});
 location.reload();
 }
}
function mount(){
 if(document.querySelector(".lx-privacy-settings"))return;
 document.querySelectorAll("form").forEach(function(f){f.setAttribute("data-clarity-mask","True")});
 var style=document.createElement("style");
 style.textContent=".lx-privacy-settings{display:block;width:fit-content;margin:10px auto;padding:5px 8px;border:0;background:none;color:inherit;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer}.lx-privacy-panel{position:fixed;z-index:1000;right:16px;bottom:100px;width:min(370px,calc(100vw - 32px));box-sizing:border-box;padding:18px;background:#fff;color:#102235;border:1px solid #e5dfd5;border-radius:14px;box-shadow:0 8px 36px #071d3530;font:14px/1.5 system-ui,sans-serif}.lx-privacy-panel[hidden]{display:none}.lx-privacy-panel p{margin:8px 0 12px}.lx-privacy-panel a{color:#071d35;text-decoration:underline}.lx-privacy-actions{display:flex;gap:8px;flex-wrap:wrap}.lx-privacy-actions button{flex:1;padding:10px 12px;border:1px solid #071d35;border-radius:8px;background:#fff;color:#071d35;font:600 13px system-ui;cursor:pointer}";
 document.head.appendChild(style);
 var panel=document.createElement("aside");panel.className="lx-privacy-panel";panel.setAttribute("aria-label","Optional website analytics");panel.setAttribute("data-clarity-mask","True");
 var title=document.createElement("strong");title.textContent="Help us improve our website";
 var p=document.createElement("p");p.append("With your permission, Microsoft Clarity uses cookies and records page interactions to help us improve the site. Contact form content is masked. You can change your choice anytime. ");
 var link=document.createElement("a");link.href="https://privacy.microsoft.com/en-us/privacystatement";link.target="_blank";link.rel="noopener noreferrer";link.textContent="Microsoft privacy statement";p.appendChild(link);
 var actions=document.createElement("div");actions.className="lx-privacy-actions";
 ["yes","no"].forEach(function(v){var btn=document.createElement("button");btn.type="button";btn.textContent=v==="yes"?"Allow analytics":"No thanks";btn.addEventListener("click",function(){panel.hidden=true;save(v)});actions.appendChild(btn)});
 panel.append(title,p,actions);panel.hidden=choice==="yes"||choice==="no";document.body.appendChild(panel);
 var settings=document.createElement("button");settings.type="button";settings.className="lx-privacy-settings";settings.textContent="Session analytics privacy settings";settings.addEventListener("click",function(){panel.hidden=!panel.hidden});(document.querySelector("footer")||document.body).appendChild(settings);start();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
