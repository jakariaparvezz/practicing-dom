// const btnTri  =document.getElementById('btn-tri')
// const btnReg  =document.getElementById('btn-reg')
// const btnPara  =document.getElementById('btn-para')
// const btnRhom =document.getElementById('btn-rhom')
// const btnPent =document.getElementById('btn-pent')
// const btnElli =document.getElementById('btn-elli')

// btnTri.addEventListener('click',calculateTRI)
// btnReg.addEventListener('click',calculateTRI)
// btnPara.addEventListener('click',calculateTRI)
// btnRhom.addEventListener('click',calculateTRI)
// btnPent.addEventListener('click',calculateTRI)
// btnElli.addEventListener('click',calculateTRI)

function getValue(prBaseID){
    const base = document.getElementById(prBaseID).value
    return base
}

function upData(area,upID){
    document.getElementById(upID).innerText = area

}

function calculateTRI(base,high,updtID){
    const Base =parseFloat (getValue(base))
    const High =parseFloat (getValue(high))

    const area = 0.5 * Base * High
    upData(area,updtID)
      
}



   