const inputSlider=document.querySelector("#slider");
const lengthDisplay=document.querySelector("[data-lengthNumber]"); //Selects the element that shows the password length value (<p>)
const passwordDisplay=document.querySelector("[data-passwordDisplay]"); //Selects the password output field where the generated password will be shown.
const copyBtn=document.querySelector("[data-copy]"); //Selects the button used to copy the password.
const copyMsg=document.querySelector("[data-copyMsg]"); //The span where we display feedback message “copied”.
const uppercaseCheck=document.querySelector("#uppercase");
const lowercaseCheck=document.querySelector("#lowercase");
const numbersCheck=document.querySelector("#numbers");
const symbolsCheck=document.querySelector("#symbols");
const indicator=document.querySelector("[data-indicator]"); //This selects the password strength indicator.
const generateBtn=document.querySelector(".generate-button"); //The button that the user clicks to actually generate a new password.
const allCheckBox=document.querySelectorAll("input[type=checkbox]"); //Humne HTML ke saare <input type="checkbox"> wale elements ek saath ek list me le liye so we can loop through them easily.

const symbols = "!@#$%^&*()_+~`|}{[]:"; //Symbols ki ek string bana li ab usse ek random symbol jab fn call hoga to mil jayega. This is done so bcoz we don't know the ASCII value of symbols.

let password=""; //Shuru m password empty h
let passwordLength=10;
let checkCount=0;
//Jab bhi checkbox tick ya untick hoga to checkcount ko update karna padega isliye checkbox pe EventListener lagana padega.
handleSlider();
//Set Color Indicator to grey
setIndicator("#ccc");

//Slider keval password ki length deta h
function handleSlider(){ //Ye fn password length ki value se UI ko update karta h.
    inputSlider.value=passwordLength; //Slider ki value ko password length se update karega (means slider ki thumb position set karega).
    lengthDisplay.innerText=passwordLength; //This updates the text next to the slider that shows the current password length numerically.
    //Kitna part slider ka violet rahega kitna black
    const min=inputSlider.min;
    const max=inputSlider.max;
    inputSlider.style.backgroundSize=( (passwordLength - min)*100 / (max-min)) + "% 100%";
    //backgroundSize here is used to control how much of the slider track is colored.
}

function setIndicator(color){
    indicator.style.backgroundColor=color;
    //shadow
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

function getRandomInteger(min,max){
    return Math.floor(Math.random() * (max - min)) + min; //Math.random se koi random value milegi b/w 0(inclusive) and 1(exclusive) ho skta h float value ho to round off karne ke liye floor fn ke andar kar diya. (max-min) se multiply krne se value 0 se (max-min) ke beech m aa jayegi aur min add karne se value min aur max ke beech mein aa jayegi.
}

function generateRandomNumber(){ //Ek random number daalna h jo 0-9 ke beech m hoga
    return getRandomInteger(0,9);
}

function generateLowerCase(){
    return String.fromCharCode(getRandomInteger(97,123)); //97 ASCII value of 'a'
//String.fromCharCode() converts ASCII codes into characters.
}

function generateUpperCase(){
    return String.fromCharCode(getRandomInteger(65,91)); //65 ASCII value of 'A'
}

function generateSymbol(){ 
    const randNum=getRandomInteger(0,symbols.length); //0 se string ki length ke beech m ek random idx generate kar liya aur us idx pe jo symbol tha usko return kar diya.
    return symbols.charAt(randNum);
}

function calcStrength(){
    let hasUpper=false;
    let hasLower=false;
    let hasNum=false;
    let hasSym=false;
    if(uppercaseCheck.checked) hasUpper=true; //.checked is a boolean property that is true if the checkbox is checked.
    if(lowercaseCheck.checked) hasLower=true;
    if(numbersCheck.checked) hasNum=true;
    if(symbolsCheck.checked) hasSym=true;

    if(hasUpper && hasLower && (hasNum|| hasSym) && passwordLength >=8){
        setIndicator("#0f0");
    }
    else if((hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >=6){
        setIndicator("#ff0");
    }
    else{
        setIndicator("#f00");
    }
}

async function copyContent(){  //This fn copies the generated password from the input field to the user's clipboard and shows a temporary message indicating whether the copy was successful or failed.
    try{
        await navigator.clipboard.writeText(passwordDisplay.value); //navigator.clipboard.writeText(text) is a Web API that copies the text passed to it onto the system clipboard.
        copyMsg.innerText = "copied"; //Promise resolve hone ke baad span m copied text daal do.
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }
    //Copy vala span visible krne ke liye "active" class add kri h
    copyMsg.classList.add("active");  //This likely triggers a CSS effect that makes the message visible. For example, by default, the message could be hidden and adding "active" could make it appear. 
    setTimeout(() =>{
        copyMsg.classList.remove("active");
    },2000);
}

//Event Listener will be applied on->Copy Button,Slider,Generate Password Button

function shufflePassword(array){ //array of characters (or elements) that you want to shuffle randomly. 
    //Password Shuffling ke liye ek algorithm use hoti hai => Fisher-Yates Method -> Is method ko kisi array ke upar apply krke usko shuffle kar sakte h.
    for(let i=array.length-1;i>0;i--){
        const j = Math.floor(Math.random() * (i+1)); //J will be a random index is puri range mein and j ki value hogi 0(included) se (i+1)(excluded) ki range m.
        const temp = array[i]; //Swapping
        array[i] = array[j];
        array[j] = temp; //Math.floor() of anything less than 1 is 0.
    }
    let str = ""; //After shuffling, password ko ek string m daal diya.
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange(){ //kisi bhi checkbox ko tick kro ya untick kro dono hi cases m counting fir se start hogi ki kitne checkboxes ticked hain.
    checkCount=0;
    allCheckBox.forEach((checkbox) => {
        if(checkbox.checked) checkCount++;
    })
}

//Special Condition (not necessary)
if(passwordLength < checkCount){
    passwordLength = checkCount;
    handleSlider();
}

allCheckBox.forEach((checkbox) => { //Saare checkbox pe Event Listener laga diya jab bhi user checkbox tick kare ya untick karega turant ek function chalega: handleCheckBoxChange
    checkbox.addEventListener("change", handleCheckBoxChange); //"change" → jab checkbox tick ya untick ho.
})

inputSlider.addEventListener('input',(e) => { //Jab bhi slider ki value change ho (even without releasing the mouse), 'input' event trigger hota hai. It's better than 'change' here because it responds immediately as the slider is moved.
    //e ka matlab hai event object — jisme slider ke baare mein information hoti hai.
    passwordLength = e.target.value; //e.target.value means current value of slider jo humne passwordLength mein daal di.
    handleSlider(); //ye Slider ki value update karega aur side m jo text likha h usko bhi update krega aur slider ke background ka color bhi update karega.
});

//navigator.clipboard.writeText() vala method clipboard pe content copy karta h and returns a Promise. Jab Promise fulfill ho jayega tabhi clipboard pe copied text show hoga isliye await ka use karenge.
//Copy Icon pe click karne pe "copied" vala msg kuch sec ke liye show ho raha means uspe timer laga h.

copyBtn.addEventListener('click',() => {
    if(passwordDisplay.value){ //passwordDisplay.value check karega ki input agar non-empty hai to copyContent vala fn call krdo.
        copyContent();
    }
});

//Saare checkboxes unchecked hue to password generate nahi hoga. Minimum ek checkbox to tick hona chahiye.
//Checkbox pe ek listener lagayenge to keep a record kitne checkboxes ticked h in order to generate password.

 
generateBtn.addEventListener('click',() => {
    //None of the checkboxes are checked then password can't be generated so return.
    if(checkCount <= 0) return;

    else if(passwordLength < checkCount) {
        passwordLength=checkCount;
        handleSlider();
    }

    //let's start the journey to find the new password 
    console.log("Starting the Journey");
    //remove old password
    password=""; //Purana password (agar pehle generate kiya tha) to usko clear kar dega.

    //Putting the stuff mentioned by the checkboxes
    // if(uppercaseCheck.checked){
    //     password += generateUpperCase();
    // }
    // if(lowercaseCheck.checked){
    //     password += generateLowerCase();
    // }
    // if(numbersCheck.checked){
    //     password += generateRandomNumber();
    // }
    // if(symbolsCheck.checked){
    //     password += generateSymbols();
    // }

//Upar if vale method mein problem h ki let agar passwordLength 10 thi to 4 entries to mil gyi but bachi 6 entries kaise generate hongi randomly.

//Hum ek array banayenge jisme hum uppercase,lowercase,numbers aur symbols ke fn ko daal denge jissey unhe ek idx assign ho jayega fir hum randomly idx pakad ke fn ko call kr dete.
    
    let funArray=[]; //Array of functions
    if(uppercaseCheck.checked){
        funArray.push(generateUpperCase);
    }
    if(lowercaseCheck.checked){
        funArray.push(generateLowerCase);
    }
    if(numbersCheck.checked){
        funArray.push(generateRandomNumber);
    }
    if(symbolsCheck.checked){
        funArray.push(generateSymbol);
    }

    //Compulsory Addition (Matlab jo tick kiya hua h checkbox m)
    for(let i=0; i<funArray.length; i++){
        password += funArray[i]();
    }
    console.log("Compulsory Addition Done");

    // Remaining Characters
    for(let i=0;i<passwordLength-funArray.length;i++){
        let randomIdx = getRandomInteger(0,funArray.length); //randomly ek index chuno
        password += funArray[randomIdx](); //funArray[randomIdx]() → us index wale function ko call karo (e.g., generateUpperCase())
    }
    console.log("Remaining Addition Done");

//Password ban gya pura but ek problem h agar charon checkboxes selected h to pehla character uppercase hoga, second lowercase hoga, third number hoga, fourth symbol hoga to sab to humein pata lag gaya fir kaheka password.

//Humne Password bana liya h ab humein isko shuffle karna padega to get random characters.

//Shuffling the password
    password = shufflePassword(Array.from(password)); //Password(jo ki string h) ko array ke form m bhej diya to shuffle it using Fisher-Yates Method
    console.log("Shuffling Done");

//Show in UI
    passwordDisplay.value = password; 
    console.log("UI Updated");

//Strength 
    calcStrength();
})