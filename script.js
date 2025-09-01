let element; 
let startTime; 
let animationId;
let totalSeconds;
let totalTime;

/**************************************************
 * Timer Logic
 **************************************************/

function startTimer() {
  element = document.querySelector("div[id=current-time]");
  const time_input = document.querySelector("input[id=input]");

  if (time_input.value == "") {
    totalSeconds = 10*60;
  } else {

    const values = time_input.value.split(":")
    if ( values.length == 3 ) {
      totalSeconds = 3600*parseInt(values[0]) + 60*parseInt(values[1]) + parseInt(values[2]);
    } else if (values.length == 2 ) {
      totalSeconds = 60*parseInt(values[0]) + parseInt(values[1]);
    } else if ( values.length == 1 ) {
      totalSeconds = parseInt(values[0]);
    }
  }

  totalTime = totalSeconds*1000;

  hideStartControls()
  showResetControls()

  startTime = performance.now()
  updateTimer()

}

function stopTimer() {
  cancelAnimationFrame(animationId);
  hideResetControls()
  showStartControls()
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

function resetTimer() {
  stopTimer()
  element.textContent = "00:10:00.000"
}

/**************************************************
 * Rendering Screen
 **************************************************/

function hideStartControls() {
  const start_controls = document.querySelector("div[id=start-controls]");
  try {
    start_controls.style.display = "none";
  } catch {
    console.log("No start controls found.")
  }
}

function showStartControls() {
  const start_controls = document.querySelector("div[id=start-controls]");
  try {
    start_controls.style.display = "";
  } catch {
    console.log("No start controls found.")
  }

}

function hideResetControls() {
  const reset_controls = document.querySelector("div[id=reset-controls]");
  try {
    reset_controls.style.display = "none";
  } catch {
    console.log("No reset controls found.")
  }
}

function showResetControls() {
  const reset_controls = document.querySelector("div[id=reset-controls]");
  try {
    reset_controls.style.display = "block";
  } catch {
    console.log("No reset controls found.")
  }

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
        break;
      case "reset":
        buttons[i].addEventListener("click", resetTimer);
      default:
        break;
    }
  }
}
