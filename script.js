const day = document.getElementById("Dias")
const hour = document.getElementById("Horas")
const minutes = document.getElementById("Minutos")
const seconds = document.getElementById("Segundos")
const AnoNuevo = new Date("Jan 01 2026")

function tiempoRestante(){

    const hoy = Date.now();
    let diference = AnoNuevo - hoy

    day.textContent = Math.trunc(diference / (1000 * 60 * 60 * 24))
    hour.textContent = Math.trunc(diference / (1000 * 60 * 60) % 24)
    minutes.textContent = Math.trunc(diference / (1000 * 60) % 60)
    seconds.textContent = Math.trunc(diference / (1000) % 60)


}

setInterval(tiempoRestante(), 1000)