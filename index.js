let links = document.querySelectorAll('.navbar-nav a');
links.forEach(link => {
    link.addEventListener('click', function() {
        links.forEach(l => l.classList.remove('active')); 
        this.classList.add('active'); 
    });
});

let special = document.getElementById('special');
special.onclick = function(){
    this.scroll({

        top: 0,
        left:0,
        behavior:"smooth"

    })
}

var typed = new Typed(".skills", {
    strings: [ "Software Developer","Software Engineer" , "Front-end Developer", "UI/UX Developer" , "Web Developer"],
    typeSpeed: 80,
    backSpeed: 80,
    backDelay: 1200,
    loop: true
});

let pro1 = document.getElementById('Project-1');
pro1.onclick = function(){
    location.assign('https://interior-design-rouge.vercel.app/')
}
let pro2 = document.getElementById('Project-2');
pro2.onclick = function(){
    location.assign('https://traveling-page-beta.vercel.app/')
}
let pro3 = document.getElementById('Project-3');
pro3.onclick = function(){
    location.assign('https://resturant-page-two.vercel.app/')
}
let pro4 = document.getElementById('Project-4');
pro4.onclick = function(){
    location.assign('https://movie-app-three-omega-43.vercel.app/')
}

let btn = document.getElementById('bot-1');

btn.onclick = function(){
    location.assign('https://drive.google.com/file/d/1hZeDBgvnaWQ1MKHwazX2oVs7dcCcaISd/view?usp=sharing')
}

let btn3 = document.getElementById('bot-3');

btn3.onclick = function(){
    location.assign('https://drive.google.com/file/d/1hZeDBgvnaWQ1MKHwazX2oVs7dcCcaISd/view?usp=sharing')
}

let btn5 = document.getElementById('bot-5');

btn5.onclick = function(){
    location.assign('#projects');
}

let btn6 = document.getElementById('bot-6');

btn6.onclick = function(){
    location.assign('https://github.com/tarekmagdym');
}

let btn7 = document.getElementById('bot-7');

btn7.onclick = function(){
    location.assign('#contact');
}

let btn8 = document.getElementById('bot-8');

btn8.onclick = function(){
    location.assign('#contact');
}

let btn9 = document.getElementById('bot-9');

btn9.onclick = function(){
    location.assign('#contact');
}

let btn10 = document.getElementById('bot-10');

btn10.onclick = function(){
    location.assign('#contact');
}

let btn11 = document.getElementById('bot-11');

btn11.onclick = function(){
    location.assign('#contact');
}



let link = document.getElementById('link');

link.onclick = function(){
    location.assign('https://www.linkedin.com/in/tarek-magdy-82365a294/')
}


let arro = document.getElementById('arro');


onscroll = function(){
    if(scrollY > 400){

        arro.style.display = 'block';

    }else{

        arro.style.display = 'none';

    }
}



arro.onclick = function(){

    scroll({

        top: 0,
        left:0,
        behavior:"smooth"

    })

}



window.onload = function() {

    window.scrollTo({ top: 0, behavior: "smooth" });

};