const jokeBtn = document.querySelector(".play-btn");
const willPara = document.querySelector(".will-setup"); 
const jackPara = document.querySelector(".jack-punchline"); 

const URL = "https://official-joke-api.appspot.com/random_joke";


jokeBtn.addEventListener("click", async () => {
    let dataFetch = await fetch(URL);
    let data = await dataFetch.json();
    if(jokeBtn.innerText === "Ask Jack"){
        willPara.innerText = `Will : ${data.setup}`;
        jackPara.innerText = "Jack : ";
        jokeBtn.innerText = "Reply Will";
    }else{
        jackPara.innerText = `Jack : ${data.punchline}`;
        willPara.innerText = "Will : ";
        jokeBtn.innerText = "Ask Jack";
    }
    
});