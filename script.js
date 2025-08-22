var time = 60 ;
var score = 0 ;
var newHit = 0 ;


function makeBubble(){
        let clutter = "" ;

for( let i = 0; i <=125; i++){
    let num = Math.floor( Math.random()*10);
    clutter += `<div class="bubble">${ num }</div>`; 
}

document.querySelector(".btmContainer").innerHTML = clutter;
}

function getHit(){
    newHit = Math.floor(Math.random()*10);
    document.querySelector('#hitval').textContent = newHit ;
}

function runTimer(){
  var interval =  setInterval(function(){
        if( time > 0){
            time-- ;
            document.querySelector('#timerVal').textContent = time ;
        }
        else{
                clearInterval(interval);
                document.querySelector('.btmContainer').innerHTML = "Game Over";
        }

    }, 1000) 

    
}

function increaseScore(){
    score+= 10 ;
    document.querySelector('#scoreVal').textContent = score ;
}

document.querySelector('.btmContainer').addEventListener('click', function(dets){
  var clickedNum = Number(dets.target.textContent);

  if (newHit === clickedNum) {
    increaseScore();
    makeBubble();
    getHit();
  } else {
    gsap.to(".btmContainer", {
      backgroundColor: "red",
      duration: 0.2,
      yoyo: true,
      repeat: 1,        // blink effect
      x: -10,           // halka shake
      ease: "power1.inOut",
      onComplete: () => {
        gsap.to(".btmContainer", { x: 0, duration: 0.1 }); // wapas center
      }
    });
  }
});








makeBubble()
getHit()
runTimer()
