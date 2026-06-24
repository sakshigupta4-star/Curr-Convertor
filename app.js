let Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropdown = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("button");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");
let msg = document.querySelector(".msg");

for(let options of dropdown){
    for(let currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        options.append(newOption);

        if((options.name === "from") && (currCode === "USD")){
             newOption.selected = true;
        }else if((options.name === "to") && (currCode === "INR")){
             newOption.selected = true;
    }
  }
  options.addEventListener("change", (evt)=>{
       updateFlag(evt.target);
  })
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    console.log(countryCode);
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.closest(".select-container").querySelector("img");
    img.src = newsrc;
}

btn.addEventListener("click", async(evt)=>{
    evt.preventDefault();
    let amount = document.querySelector("input");
    let amtValue = amount.value;
    if(amtValue==="" || amtValue<1){
        amtValue = 1;
        amount.value = "1";
    }
    const url = `https://latest.currency-api.pages.dev/v1/currencies/${fromCurr.value.toLowerCase()}.json`;

    let response = await fetch(url);
    let data = await response.json();

    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let final_amount = Math.floor(rate * amtValue);

    msg.innerText = `${amtValue}${fromCurr.value} = ${final_amount}${toCurr.value}`;
})