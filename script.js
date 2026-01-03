const form = document.querySelector("form")
const body = document.querySelector('body')

form.addEventListener('submit', (e=>{
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')
    
    if(height === 0 || height < 0 || isNaN(height)){
        results.innerHTML = 'Invalid Input'
    }else if(weight === 0 || weight < 0 || isNaN(weight)){
        results.innerHTML = 'Invalid Input'
    }else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2)
        results.innerHTML = `BMI = ${bmi}`
        if(bmi < 18.6){
        results.innerHTML = `<span> ${bmi} <br> Underwieght </span>`
        body.style.backgroundColor = "orange"
        } else if(bmi >= 18.6 && bmi <=24.9){
        results.innerHTML = `<span> ${bmi} <br> Normal Weight </span>`
        body.style.backgroundColor = "rgb(60, 255, 0)"
        } else{
        results.innerHTML = `<span> ${bmi} <br> Overweight </span>`
        body.style.backgroundColor = "red"
        }
    }


}))