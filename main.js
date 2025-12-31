let burg = document.querySelector('.burg');
let nav = document.querySelector('.nav');
let etat=true;
burg.addEventListener('click', ()=>{
    
    if(etat){
        burg.innerHTML="&times;";
        etat=false;
        nav.classList.remove('-left-100');
        nav.classList.add('left-0');
    }else{
        burg.innerHTML = "&equiv;";
        etat = true;
        nav.classList.remove('left-0');
        nav.classList.add('-left-100');
    }
})
let header= document.querySelector('.header');
header.addEventListener('scroll', ()=>{
    header.classList.add('border-b-2 border-red-500/70')
})
let body = document.querySelector('.body');
let defiler = document.querySelector('.defiler');
let action =()=> {
    if(this.scrollY>=0){

        defiler.classList.remove('opacity-0');
    }else{
        defiler.classList.add('opacity-0');        
    }
};
window.addEventListener('scroll', action);