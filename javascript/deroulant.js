//declaration des variables;

const toggleBtn = document.querySelector('button');
const Body = document.querySelector('body');
const image = document.getElementById("image");
const texte = document.getElementById("text");
let darkmode = localStorage.getItem("Dark-mode");

//activation du mode sombre;

const enableDarkmode = ()=>{
    Body.classList.add("dark-mode-theme");
    image.classList.add("dark-mode-main-img");
    texte.innerHTML='SOMBRE';
    toggleBtn.classList.add("dark-mode-toggle");
    localStorage.setItem("Dark-mode","enabled");
};

//desactivation du mode sombre;

const desableDarkmode = ()=>{
    Body.classList.remove("dark-mode-theme");
    image.classList.remove("dark-mode-main-img");
    texte.innerHTML='CLAIRE';
    toggleBtn.classList.remove("dark-mode-toggle");
    localStorage.setItem("Dark-mode","desabled");
};

if(darkmode === 'enabled'){
    enableDarkmode();
}

toggleBtn.addEventListener('click',()=>{
    darkmode = localStorage.getItem("Dark-mode");
    if(darkmode==='desabled'){
        enableDarkmode();
    }
    else{
        desableDarkmode();
    }
})