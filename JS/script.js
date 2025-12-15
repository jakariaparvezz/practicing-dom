
const btn = document.getElementById('btn')
const update = document.getElementById('update-txt')
const input = document.getElementById('input-txt')

btn.addEventListener('click',function(){
    
    update.innerText = input.value;
    input.value = '';
})

const btn2 = document.getElementById('update-btn')
const inputTxt = document.getElementById('txt-input')
const updateTxt = document.getElementById('text-update')

inputTxt.addEventListener('keyup',function(event){

    if (event.target.value) 
        btn2.removeAttribute('disabled')
    
    else
        btn2.setAttribute('disabled',true)
    
})

btn2.addEventListener('click',()=>{
    updateTxt.innerText =  inputTxt.value
    inputTxt.value = ''
    btn2.setAttribute('disabled',true)
})
