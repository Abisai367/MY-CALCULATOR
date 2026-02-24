let display = document.getElementById("display");
let resultDisplayed = false; 

function clearall(){
    display.value = "";
    resultDisplayed = false;
}

function removelast(){
    display.value = display.value.slice(0, -1);
}

function appendtodisplay(value){

   
    if(resultDisplayed){
        display.value = "";
        resultDisplayed = false;
    }

    display.value += value;
}

function displayresult(){
    try{
        display.value = eval(display.value);
        resultDisplayed = true; 
    }
    catch(error){
        display.value = "Error";
        resultDisplayed = true;
    }
}