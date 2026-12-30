"use strict";(()=>{var o=e=>document.querySelector(e),s=o("#report"),d=location.hash==="#idea",a=(e,t)=>{let n=s.querySelector(`input[name=${e}][value="${t}"]`);n&&(n.checked=!0)};d&&a("kind","Idea");a("computer",/Windows/i.test(navigator.userAgent)?"Windows":/Mac/.test(navigator.userAgent)?"Mac, Apple silicon":"");s.addEventListener("submit",e=>{e.preventDefault();let t=new FormData(s),n=o("#short").value.trim(),i=o("#long").value.trim(),r=new URLSearchParams({title:`${t.get("kind")}: ${n}`,body:`${i}

---
Computer: ${t.get("computer")??"not said"}`});window.open(`https://github.com/sandeeep-modi/get-suzzu/issues/new?${r}`,"_blank","noopener"),o("#sent").textContent="GitHub is open in a new tab. Press the green button there to send it."});})();
