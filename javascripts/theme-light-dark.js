function applyTheme(t){
 document.documentElement.dataset.theme=t;
 localStorage.setItem("theme",t);
 let b=document.getElementById("themeToggle");
 if(b){
   b.textContent=t==="dark"?"☀️":"🌙";
   b.title=t==="dark"?"Usar tema claro":"Usar tema escuro";
   b.setAttribute("aria-label",b.title);
 }
}

function toggleTheme(){applyTheme((document.documentElement.dataset.theme||"light")==="dark"?"light":"dark");}
applyTheme(localStorage.getItem("theme")||"light");