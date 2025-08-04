

const updateclock= () => {
    let now = new Date();

    let hour = now.getHours().toString().padStart(2, "0")
    let min = now.getMinutes().toString().padStart(2, "0")
    let sec = now.getSeconds().toString().padStart(2, "0")

    document.querySelector(".hours").innerHTML = hour
    document.querySelector(".minutes").innerHTML = min
    document.querySelector(".seconds").innerHTML = sec
}

updateclock()

// setInterval(() => {
//     updateclock()
// }, 1000);

setInterval(updateclock, 1000);