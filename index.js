const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")

convertBtn.addEventListener("click",function(){
    const inputValue = Number(inputEl.value)
    console.log(inputValue)
    
    const metersToFeet = (inputValue * 3.281).toFixed(3)
    const feetToMeters = (inputValue / 3.281).toFixed(3)
    const literToGallon = (inputValue * 0.264).toFixed(3)
    const gallonToLiter = (inputValue / 0.264).toFixed(3)
    const kgToPounds = (inputValue * 2.204).toFixed(3)
    const poundsToKg = (inputValue / 2.204).toFixed(3)

    document.getElementById("length-result").textContent = ` ${inputValue} meters = ${metersToFeet} feet | ${inputValue} feet = ${feetToMeters} meters`
    document.getElementById("volume-result").textContent = ` ${inputValue} liters = ${literToGallon} gallons | ${inputValue} gallons = ${gallonToLiter} liters`
    document.getElementById("mass-result").textContent =   ` ${inputValue} kilos = ${kgToPounds} pounds | ${inputValue} pounds = ${poundsToKg} kilos `
})
