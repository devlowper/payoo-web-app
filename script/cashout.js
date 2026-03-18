document.getElementById("cashout-btn").addEventListener('click', function(){
    const cashoutNumber = getValueFromInput("cashout-number")

    const cashoutAmount = getValueFromInput('cashout-amount')

        
        const currentBalance = getbalance()
        const cal = currentBalance - Number(cashoutAmount)
        const newBalance =parseFloat(cal.toFixed(2))
        console.log(newBalance)
        if(newBalance < 0){
            alert("Invalid Amount")
            return;
        }

        const cashoutPin = getValueFromInput('input-pin')
        if(cashoutPin === '1234'){
            alert("Cashout Successful")
            setbalance(newBalance);


     const history = document.getElementById("history container")
     const newhistory = document.createElement("div")
     newhistory.innerHTML = `
     <div class="transaction-card bg-base-100 p-8 border-1 border-neutral/20 rounded-xl ">
     Cash-Out ${cashoutAmount}TAKA Successfull From Agent Number: ${cashoutNumber},<br> At ${new Date()}

     </div>
     `
     history.append(newhistory);

    }else{
        alert("Invalid Pin")
        return;
    }


})



// document.getElementById("cashout-btn").addEventListener('click', function(){

//     const cashoutNumberInput = document.getElementById('cashout-number')
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber)
//     if(cashoutNumber.length !=11){
//         alert("Invalid Number")
//         return;
//     }

//     const cashoutAmountInput = document.getElementById('cashout-amount')
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount)

//     const balanceElement = document.getElementById('balance')
//     const balance = balanceElement.innerText;
//     console.log(balance)

//     const newBalance = Number(balance) - Number(cashoutAmount)
//     console.log(newBalance)
//     if(newBalance < 0){
//         alert("Invalid Amount")
//         return;
//     }


//     const cashoutPinInput = document.getElementById('input-pin')
//     const cashoutPin = cashoutPinInput.value;
//     console.log(cashoutPin)

//     if(cashoutPin === "1234"){
//         alert("Cashout Successfull")
//         balanceElement.innerText = newBalance
//     }else{
//         alert("Invalid Pin")
//         return;
//     }

    
// })