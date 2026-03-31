let btn=document.querySelector('.butt').addEventListener('click',insert);
function insert(event){
    let value = event.target.innerText;
    let input = document.querySelector('#inpt');
    if (value=== '='){
        calculate()
    }
    else if(value==='CE'){
        input.value=''
    }
    else if(value==='DEL'){
        input.value=input.value.slice(0,-1)
    }
    else if(value==='ENTER'){
        calculate()
    }
    else{
        input.value+=value
    }  
}
function calculate(){
    let input=document.querySelector('#inpt').value
    let operator;
    if (input.includes('+')){
        operator='+';
    }else if(input.includes('-')){
        operator='-';
    }else if(input.includes('*')){
        operator='*';
    }else if(input.includes('/')){
        operator='/'
    }else if(input.includes('%')){
        operator='%'
    }
    let parts=input.split(operator);
    let num1=Number(parts[0])
    let num2=Number(parts[1])

    let result;
    switch(operator){
        case '+': result=num1+num2 ; break;
        case '-': result=num1-num2 ; break;
        case '*': result=num1*num2 ; break;
        case '/': result=num1/num2 ; break;
        case '%': result=num1%num2 ; break;
    }
    document.querySelector('#inpt').value=result;
}
