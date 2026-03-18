// machine id -> input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(value,id)
    return value;

}


// machine -> balance

function getbalance(){
    const balanceElement= document.getElementById('balance')
    const balance = balanceElement.innerText
    return Number(balance)
}


//machine -> setBalance

function setbalance(value){
    const balanceElement= document.getElementById('balance')
    balanceElement.innerText = value;


}

// showID

function showOnly(id){
    const addmoney = document.getElementById('addMoney')
    const cashout =document.getElementById('cashout')
    const history =document.getElementById('history')
    const paybill =document.getElementById('paybill')
    const getbonus =document.getElementById('getbonus')
    const sentmoney =document.getElementById('sentmoney')

    addmoney.classList.add("hidden")
    cashout.classList.add("hidden")
    history.classList.add("hidden")
    paybill.classList.add("hidden")
    getbonus.classList.add("hidden")
    sentmoney.classList.add("hidden")

    const selected = document.getElementById(id)
    selected.classList.remove("hidden");

}