let element; 
let startTime; 
let animationId;
let totalTime;

function startTimer() {
  element = document.querySelector("div[id=current-time]")
  startTime = performance.now()
  updateTimer()
}

function stopTimer() {
  cancelAnimationFrame(animationId);
}

function updateTimer() {

  const elapsed = performance.now() - startTime;

  const minutes = Math.floor( elapsed / 60000 );
  const seconds = Math.floor( (elapsed % 60000) / 1000 );
  const miliseconds = Math.floor( elapsed % 1000 );


  element.textContent = `${pad(9-minutes,2)}:${pad(59 - seconds,2)}:${pad(999 - miliseconds,3)}`;

  animationId = requestAnimationFrame(updateTimer);

  if ( elapsed >= (10*60)*1000) {
    stopTimer()
  }
}

function pad(num, len) {
  padded = "000" + num;
  return padded.substring(padded.length - len)
}


/**************************************************
 * Loading Pages
 **************************************************/

async function loadTimer() {
  try {
    const response = await fetch("./pages/timer.html")

    if (!response.ok) {
      console.log("Something went wrong loading the timer.")
      return
    }

    const content = await response.text()
    const div = document.querySelector("div[id=content]")
    div.innerHTML = content
    addEventListeners()
  } catch (error) {
    console.log(error)
  }
}
  
/**************************************************
 * Event Handlers
 **************************************************/

function addEventListeners() {
  const buttons = document.querySelectorAll("button")
  console.log(buttons)
  for (let i=0; i< buttons.length; i++) {
    switch(buttons[i].id) {
      case "count":
        buttons[i].addEventListener("click", startTimer);
        console.log("event added");
        break;
      default:
        break;
    }
  }
}
