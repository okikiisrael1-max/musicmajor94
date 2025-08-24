let menu = document.querySelector(".menu");
let navlinks = document.querySelector(".navlinks");
menu.onclick = function(){
    menu.classList.toggle('toggle')
    navlinks.classList.toggle('toggle')
};