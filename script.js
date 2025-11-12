const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencySelect2 = document.querySelector(".currency-select2")

function convertValues(){
    const inputCurrencyValue = document.querySelector(".input-value").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const dolarToday = 5.45
    const euroToday = 6.32
    const libraToday = 7.28

    const data = fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL").then(response => response.json())





    if(currencySelect.value == "dolar"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }

    if(currencySelect.value == "euro"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if(currencySelect.value == "libra"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

    console.log(convertValues)
}

function convertValues2(){
    const inputCurrencyValue = document.querySelector(".input-value").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    
    let valorEmReais;

    if(currencySelect2.value == "real") {
        valorEmReais = inputCurrencyValue;
    }
    if(currencySelect2.value == "dolar") {
        valorEmReais = inputCurrencyValue * dolarToday;
    }
    if(currencySelect2.value == "euro") {
        valorEmReais = inputCurrencyValue * euroToday;
    }
    if(currencySelect2 == "libra") {
        valorEmReais = inputCurrencyValue * libraToday;
    }

    if(currencySelect2.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valorEmReais);
    }
    if(currencySelect2.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valorEmReais / dolarToday);
    }
    if(currencySelect2.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valorEmReais / euroToday);
    }
    if(currencySelect2.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(valorEmReais / libraToday);
    }

    convertValues2()

}


function changeCurrency(){
   const currencyName = document.getElementById("currency-name")
   const currencyImage = document.querySelector(".currency-img")

    if(currencySelect.value == "real"){
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/img/real.png"
    }

    if(currencySelect.value == "dolar"){
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/img/dolar.png"
    }

    if(currencySelect.value == "euro"){
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/img/euro.png"
    }

    if(currencySelect.value == "libra"){
        currencyName.innerHTML = "Libra"
        currencyImage.src = "./assets/img/libra.png"
    }

    convertValues()
}

function changeCurrency2(){
    const currencyName2 = document.getElementById("currency-name2")
    const currencyImage2 = document.querySelector(".currency-img2")

    if(currencySelect2.value == "real"){
        currencyName2.innerHTML = "Real Brasileiro"
        currencyImage2.src = "./assets/img/real.png"
    }

    if(currencySelect2.value == "dolar"){
        currencyName2.innerHTML = "Dólar Americano"
        currencyImage2.src = "./assets/img/dolar.png"
    }

    if(currencySelect2.value == "euro"){
        currencyName2.innerHTML = "Euro"
        currencyImage2.src = "./assets/img/euro.png"
    }

    if(currencySelect2.value == "libra"){
        currencyName2.innerHTML = "Libra"
        currencyImage2.src = "./assets/img/libra.png"
    }

    convertValues()
}

convertButton.addEventListener("click", convertValues)
currencySelect.addEventListener("change", changeCurrency)
currencySelect2.addEventListener("change", changeCurrency2)


