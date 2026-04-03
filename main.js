const drums = document.querySelectorAll(".drum");

drums.forEach((drum) => {
  drum.addEventListener("click", function () {
    const buttonInnerHTML = this.innerHTML;
    makeSound(buttonInnerHTML.toLowerCase());
  });
});

document.addEventListener("keypress", (event) => {
  const element = document.querySelector("." + event.key.toUpperCase())
  element.classList.add("pressed");
  setTimeout(() => {
    element.classList.remove("pressed");
  }, 100);
  makeSound(event.key.toLowerCase());
})

const makeSound = (charector) => {
  let audio;
  switch (charector) {
    case "w":
      audio = new Audio('sounds/crash.mp3');
      audio.play();
      break;

    case "a":
      audio = new Audio('./sounds/tom-1.mp3');
      audio.play();
      break;

    case "s":
      audio = new Audio('sounds/kick-bass.mp3');
      audio.play();
      break;

    case "d":
      audio = new Audio('sounds/tom-2.mp3');
      audio.play();
      break;

    case "j":
      audio = new Audio('sounds/snare.mp3');
      audio.play();
      break;
    case "k":
      audio = new Audio('sounds/tom-3.mp3');
      audio.play();
      break;
    case "l":
      audio = new Audio('sounds/tom-4.mp3');
      audio.play();
      break;
    default:
      break;
  }
}