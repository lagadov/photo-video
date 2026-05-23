let cards = document.querySelectorAll('.service-card');
let stackArea = document.querySelector('.stack_area');

function rotateCards() {
    let angle = 0;
    cards.forEach((card, index) => {
        if (card.classList.contains("away")) {
        card.style.transform = `translateY(-120vh) rotate(-48deg)`;
        } else {
        card.style.transform = ` rotate(${angle}deg)`;
        angle = angle - 10;
        card.style.zIndex = cards.length - index;
        }
    });
}


window.addEventListener("scroll", () => {
  let distance = window.innerHeight /2;

  let topVal = stackArea.getBoundingClientRect().top;

  let index = -1 * (topVal / distance + 1);

  index = Math.floor(index);

  for (let i = 0; i < cards.length; i++) {
    if (i <= index) {
      cards[i].classList.add("away");
      console.log("away");
    } else {
      cards[i].classList.remove("away");
    }
  }
  rotateCards();
});


let sideScrollArea = document.querySelector('.sideways_scroll');
let scrollCards = document.querySelectorAll('.scroll_card');


function comingCards() {
  if (!sideScrollArea || !scrollCards.length) return;

  const rect = sideScrollArea.getBoundingClientRect();
  const totalTravel = Math.max(rect.height - window.innerHeight, 1);
  const rawProgress = -rect.top / totalTravel;
  const progress = Math.min(Math.max(rawProgress, 0), 1);
  const track = progress * (scrollCards.length - 1);
  const activeIndex = Math.floor(track);
  const segmentProgress = track - activeIndex;
  const offscreenX = window.innerWidth * 1.05;

  scrollCards.forEach((card, index) => {
    let x = offscreenX;
    let opacity = 0;

    if (index < activeIndex) {
      x = -offscreenX;
    } else if (index === activeIndex) {
      x = -offscreenX * segmentProgress;
      opacity = 1;
    } else if (index === activeIndex + 1) {
      x = offscreenX * (1 - segmentProgress);
      opacity = 1;
    }

    if (activeIndex === scrollCards.length - 1 && index === activeIndex) {
      x = 0;
      opacity = 1;
    }

    card.style.transform = `translateX(${x}px)`;
    card.style.opacity = String(opacity);
    card.style.zIndex = String(scrollCards.length - index);
  });
}


window.addEventListener('scroll', comingCards);
window.addEventListener('resize', comingCards);
comingCards();






let galleries = [
    [
        "on_a_bridge.jpg",
        "on_a_bridge.jpg",
        "on_a_bridge.jpg",
        "on_a_bridge.jpg",
        "on_a_bridge.jpg"
    ],
    [
        "kiss1.jpg",
        "kiss1.jpg",
        "kiss1.jpg",
        "kiss1.jpg",
        "kiss1.jpg"
    ],
    [
        "looking1.jpg",
        "looking1.jpg",
        "looking1.jpg",
        "looking1.jpg",
        "looking1.jpg"  
    ]
];

let currentGallery = 0;
let slideNum = document.getElementById("slideNum");
let isCurtainAnimating = false;
const curtainDurationMs = 400;

function loadGallery(index){
    for (let i = 1; i <= 5; i++) {
        let img = document.getElementById("img" + i);
        img.src = galleries[index][i - 1];
    }
    slideNum.textContent = index + 1;
}

function playCurtainTransition(nextIndex) {
    if (isCurtainAnimating) return;
    isCurtainAnimating = true;

    const imgs = [];
    for (let i = 1; i <= 5; i++) {
        let img = document.getElementById("img" + i);
        imgs.push(img);
        img.classList.remove("curtain-open");
        img.classList.add("curtain-close");
    }

    setTimeout(() => {
        loadGallery(nextIndex);
        imgs.forEach((img) => {
            img.classList.remove("curtain-close");
            img.classList.add("curtain-open");
        });

        setTimeout(() => {
            isCurtainAnimating = false;
        }, curtainDurationMs);
    }, curtainDurationMs);
}

loadGallery(currentGallery);

document.getElementById("nextBtn").addEventListener("click", function(){
    if (isCurtainAnimating) return;

    currentGallery++;

    if(currentGallery >= galleries.length){
        currentGallery = 0;
    }

    playCurtainTransition(currentGallery);

});

document.getElementById("prevBtn").addEventListener("click", function(){
    if (isCurtainAnimating) return;

    currentGallery--;

    if(currentGallery < 0){
        currentGallery = galleries.length - 1;
    }

    playCurtainTransition(currentGallery);

});
