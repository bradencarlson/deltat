 
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
async function countDown(n) {
  let count_output = document.querySelector("div[id=current-time]")
  console.log(`Waiting ${n} seconds...`)
  for(let i=n; i>0 ; i--) {
    count_output.innerHTML = i
    await sleep(1000)
  }
  console.log("done")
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
        buttons[i].addEventListener("click", (event) => {countDown(600)})
        console.log("event added")
        break;
      default:
        break;
    }
  }
}
