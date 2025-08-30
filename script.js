let element; 
let startTime; 
let animationId;
let totalSeconds;
let totalHours;
let totalMinutes;
let totalTime;

function startTimer() {
  element = document.querySelector("div[id=current-time]")
  hours_element = document.querySelector("input[id=hours]")
  minutes_element = document.querySelector("input[id=minutes]")
  if (hours_element.value == "") {
    totalHours = 0;
  } else {
    totalHours = parseInt(hours_element.value)
  }

  if ( minutes_element.value == "" ) {
    totalMinutes = 10;
  } else {
    totalMinutes = parseInt(minutes_element.value);
  }

  console.log(totalMinutes);
  console.log(totalHours);

  totalSeconds = 60*60*totalHours;

  totalSeconds += minutes_element.value*60;

  totalTime = totalSeconds*1000;
  console.log(totalTime)

  startTime = performance.now()
  updateTimer()
}

function stopTimer() {
  cancelAnimationFrame(animationId);
}

function updateTimer() {

  const elapsed = performance.now() - startTime;

  const difference = totalTime - elapsed;

  const hours_left = Math.floor( difference / (1000*60*60) );
  const minutes_left = Math.floor( (difference % (1000*60*60)) / (1000*60) );
  const seconds_left = Math.floor( (difference % (1000*60)) / 1000 );
  const miliseconds_left = Math.floor( difference % 1000);

  element.textContent = `${pad(hours_left, 2)}:${pad(minutes_left,2)}:${pad(seconds_left,2)}.${pad(miliseconds_left,3)}`;

  animationId = requestAnimationFrame(updateTimer);

  if ( elapsed >= totalTime ) {
    stopTimer()
    element.textContent = "00:00:00.000"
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
