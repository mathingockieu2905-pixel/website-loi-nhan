const slides = document.querySelectorAll('.slide');
let current = 0;
const audio = document.getElementById('bgm');
const musicToggle = document.getElementById('musicToggle');
let musicOn = false;

function showSlide(n) {
    console.log('showSlide', n);
    slides.forEach(s=>s.classList.remove('active'));
    slides[n].classList.add('active');
    current = n;
}
function fadeTo(n,delay=0) {
    setTimeout(()=>showSlide(n), delay);
}
document.getElementById('startBtn').addEventListener('click',()=>{
    if(!musicOn){ audio.play(); musicOn=true; musicToggle.textContent='🔇'; }
    fadeTo(1,200);
    // ensure typing starts even if transitionend doesn't fire
    setTimeout(startTyping, 500);
});
musicToggle.addEventListener('click',()=>{
    if(musicOn){ audio.pause(); musicOn=false; musicToggle.textContent='🔊'; }
    else{ audio.play(); musicOn=true; musicToggle.textContent='🔇'; }
});

// typing effect
const text1 = "Em có một chuyện nhỏ muốn hỏi anh...";
const type1 = document.getElementById('type1');
function startTyping() {
    let i=0;
    const interval = setInterval(()=>{
        if(i< text1.length){
            type1.textContent += text1.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(()=>fadeTo(2),1200);
        }
    },80);
}

document.getElementById('okBtn').addEventListener('click',()=>{
    showThanks();
});
document.getElementById('thinkBtn').addEventListener('click',()=>{
    // go to "no" slide
    fadeTo(5);
});
document.getElementById('okBtn2').addEventListener('click',()=>{
    showThanks();
});

function showThanks(){
    // show thank-you slide (index 4)
    fadeTo(4);
    // delay effects until after transition
    setTimeout(()=>{
        createExplosion();
        floatingHearts();
    },500);
}

// auto slide after typing (and log for debugging)
slides[1].addEventListener('transitionend',()=>{
    console.log('slide1 transitionend, active?', slides[1].classList.contains('active'));
    if(slides[1].classList.contains('active')) startTyping();
});
// when slide2 becomes active, auto-advance after a few seconds
slides[2].addEventListener('transitionend',()=>{
    if(slides[2].classList.contains('active')){
        setTimeout(()=>fadeTo(3),2000);
    }
});

// background floating hearts
function floatingHearts() {
    // continuously create hearts
    setInterval(()=>{
        const h = document.createElement('div');
        h.className='heart';
        h.textContent='❤️';
        h.style.left = Math.random()*100 + '%';
        h.style.animationDuration = 4+Math.random()*4+'s';
        document.body.appendChild(h);
        setTimeout(()=>h.remove(),6000);
    },500);
}
floatingHearts();

// explosion animation
function createExplosion(){
    const container = document.getElementById('explosionContainer');
    for(let i=0;i<20;i++){
        const h = document.createElement('div');
        h.className='heart';
        h.textContent='❤';
        const dx = (Math.random()-0.5)*200 + 'px';
        const dy = (Math.random()-0.5)*200 + 'px';
        h.style.setProperty('--dx',dx);
        h.style.setProperty('--dy',dy);
        container.appendChild(h);
        setTimeout(()=>h.remove(),1000);
    }
}

// kickoff
window.addEventListener('load',()=>{
    console.log('slides count', slides.length);
    // start with slide0, hearts already running
});