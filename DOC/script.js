
let alltheFirstWanaBe = document.querySelectorAll("#wanna-first")
//let alltheFirstWanaBe = document.querySelectorAll("wanna-first")
//alltheFirstWannaBe[0].style.color = "orange"
alltheFirstWanaBe[0].style.color = "orange"
// alltheFirstWannaBe[0].style.fontSize ="50px"
//alltheFirstWanaBe[1].style.color = "orange"
//alltheFirstWannaBe[1].style.color = "orange"
//alltheFirstWannaBe[1].style.fontSize = "70px"

for (let i = 1; i <= 500; i++) {
    let firstH1 = document.createElement("h1")
    //firstH1.textContent = i + " Helo world!"
   firstH1.innerHTML = i + "Hello World!"
   firstH1.style.color = "red"
   document.body.appendChild(firstH1)

    //let firstp = document.getElementById("wana-firs")
    //document.body.insertBefore(firstH1, firstp)
}