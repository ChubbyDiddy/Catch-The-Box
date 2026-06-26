const box = document.getElementById("box");

document.addEventListener("mousemove", (event) => {

  const mouseX = event.clientX;
  const mouseY = event.clientY;

  const boxRect = box.getBoundingClientRect();

  const boxX = boxRect.left + boxRect.width / 2;
  const boxY = boxRect.top + boxRect.height / 2;

  const distance = Math.hypot(mouseX - boxX, mouseY - boxY);

  if(distance < 120){

    const newX = Math.random() * (window.innerWidth - 100);
    const newY = Math.random() * (window.innerHeight - 100);

    box.style.left = newX + "px";
    box.style.top = newY + "px";

  }

});