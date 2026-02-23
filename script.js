const inputSlider = document.querySelector("[data-lengthSlider]");

const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");

const copyBtn = document.querySelector("[data-copy]");
const copyMsg= document.querySelector("[data-copyMsg]");
const uppercasecheck = document.querySelector("#uppercase");
const lowercasecheck = document.querySelector("#lowercase");
const numberscheck = document.querySelector("#numbers");
const symbolscheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateBtn");
const allCheckbox = document.querySelectorAll("input[type=checkbox]");
const symbols = '!@#$%^&*({})~:;/\><?,'


let password = "";

let passwordLength = 10;
let checkCount =0;
handleSlider();

setIndicator("#ccc");

//set password length 
function handleSlider(){

    inputSlider.value= passwordLength;
    lengthDisplay.innerText = passwordLength;
    // const min = inputSlider.min;
    // const max = inputSlider.max;
    // inputSlider.style.backgroundSize = ((passwordLength-min)*100/(max-min)) + "% 100%"
        const min = parseInt(inputSlider.min);
    const max = parseInt(inputSlider.max);

    inputSlider.style.backgroundSize =
        ((passwordLength - min) * 100 / (max - min)) + "% 100%";


}

function setIndicator(color){
    indicator.style.backgroundColor = color;
    //shadow
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;

}
function getRndInteger( min , max){
    return Math.floor(Math.random() *(max-min) + min) ;
}
function generateRndNumber(){
    return getRndInteger(0 , 9);


}

function generateLowerCase() {
  return   String.fromCharCode(getRndInteger(97 , 123));

}
function generateUpperCase() {
  return   String.fromCharCode(getRndInteger(65 , 91));

}
function generateSymbols(){

const randNum = getRndInteger(0 , symbols.length);
return symbols.charAt(randNum);
}

function calcStrength(){
    let hasUpper =false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if(uppercasecheck.checked) hasUpper=true;
     if(numberscheck.checked) hasNum=true;
      if(lowercasecheck.checked) hasLower=true;
       if(symbolscheck.checked) hasSym=true;
    if(hasUpper && hasLower && (hasNum || hasSym) && passwordLength >=8){
        setIndicator('#0f0');
    }
    else if((hasLower || hasUpper) && (hasNum && hasSym) && passwordLength>=6){
        setIndicator("#ff0");
      
    }
      else{
            setIndicator("#f00");
        }
        

}

async function copyContent(){
    try{
         await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "copied";
    }
    catch(e){
            copyMsg.innerText="failed";
    }
   //to make copy wla span visible
    copyMsg.classList.add("active");
    setTimeout(() =>{
        copyMsg.classList.remove("active");
    } , 2000);

}


inputSlider.addEventListener('input' , (e) =>{
    passwordLength=e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click' , ()=>{
    if(passwordDisplay.value){
        copyContent();
    }
});

function handleCheckBoxChange(){
    checkCount = 0;
    allCheckbox.forEach((checkbox) =>{
        if(checkbox.checked){
            checkCount++;
        }
    });

}

allCheckbox.forEach((checkbox) =>{
    checkbox.addEventListener('change' , ()=>{
        handleCheckBoxChange();
    })
    //special condition 
    if(passwordLength<checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
})




generateBtn.addEventListener('click' , ()=>{

    //none of the checkbox are selected 
    if(checkCount<=0) 
        return;
    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handleSlider();

    }

    //remove old password
    password= "";

    //lets put the stuff mentioned by checkboxes

    // if(uppercasecheck.checked){
    //     password+=generateUpperCase();
    // }
    // if(lowercasecheck.checked){
    //     password+= generateLowerCase();
    // }
    // if(numberscheck.checked){
    //     password+= generateRndNumber();
    // }
    // if(symbolscheck.checked){
    //     password+= generateSymbols();
    // }
    let funcArr= [];
    if(uppercasecheck.checked){
        funcArr.push(generateUpperCase);
    }
    if(lowercasecheck.checked){
        funcArr.push(generateLowerCase);
    }
    if(numberscheck.checked){
        funcArr.push(generateRndNumber);
    }
    if(symbolscheck.checked){
        funcArr.push(generateSymbols);
    }

    //compulsory
    for(let i=0 ; i<funcArr.length; i++){
        password += funcArr[i]();
    }

    //remaining
    for(let i = 0 ;i<passwordLength - funcArr.length ; i++){
        let randIndex = getRndInteger( 0 , funcArr.length);
        password += funcArr[randIndex]();
    }

    //shuffle the password

    password = shufflePassword(Array.from(password));

    //show in input 
    passwordDisplay.value = password;
    //calculate
    calcStrength();

});
function shufflePassword(array){

    //algo for shuffle (fisher Yates Method)
    for(let i= array.length-1 ; i>0 ; i--){
        const j = Math.floor(Math.random() * (i+1));
        const temp = array[i];
        array[i] = array[j];
        array[j] =temp;
    }
    let str="";
    array.forEach((el) => (str += el));
    return str;

}







