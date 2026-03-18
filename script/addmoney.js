document.getElementById("add-money-btn").addEventListener('click' , function(){

const addmoneyBank = getValueFromInput("add-money-bank")
if(addmoneyBank === 'Select A Bank'){
    alert("Please Select A Bank")
    return;
}

const addmoneyNumber = getValueFromInput("add-money-number")
if(addmoneyNumber.length !=11){
    alert("Invalid Account Number")
    return;
}


const addmoneyAmount = getValueFromInput("add-money-amount")

const currentbalance = getbalance();
const newBalance = currentbalance + Number(addmoneyAmount)

const addmoneyPin = getValueFromInput("add-money-pin")
if(addmoneyPin === '1234'){
    alert(`Add Money Successfull ${addmoneyBank} 
        at ${new Date()}`)
    setbalance(newBalance);
    const history = document.getElementById("history container")
     const newhistory = document.createElement("div")

     newhistory.innerHTML = `
     <div class="transaction-card bg-base-100 p-8 border-1 border-neutral/20 rounded-xl ">
     Add Money Success From ${addmoneyBank},<br> Account No: ${addmoneyNumber} <br> At ${new Date()}

     </div>
     
     `

     history.append(newhistory);


}else{
    alert("Invalid Pin")
    return;
}

})