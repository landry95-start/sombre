/*const notes = [12, 13, 15, 18, 20];

/*premiere methode;

for(let i = 0 ; i < notes.length ; i++){
    console.log(notes[i]);
}*/

/*la deuxieme methode;

for(let i in notes) {
    console.log(notes[0]); 
}*/

/*avec un objet;

const note = {
    a:1,
    b:2,
    c:3
}
 for(let i in note){
    console.log(note[i]); 
}*/

/*const greet = 'bonjour';

for(letter in greet){
    console.log(letter);


let guess = 8;
let number;

while(number !== guess){
    number = parseInt(prompt("entrer un nombre"));
    if(number === guess){
        console.log("bravo vous avez trouve le nombre");
    }
    else if(number<guess){
        console.log("c'est plus");
    }
    else if(number>guess){
        console.log("c'est moins")
    }
}*/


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