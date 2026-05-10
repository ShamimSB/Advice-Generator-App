const adviceId = document.getElementById("advice-id");
const text = document.getElementById("text");
const generateBtn = document.getElementById("generate-btn");
const dividerImg = document.getElementById("divider-img")

const updateDivider = ()=>{
   if(window.innerWidth <= 480){
    dividerImg.src = `./images/pattern-divider-mobile.svg`
  }else{
    dividerImg.src = `./images/pattern-divider-desktop.svg`
  }
}

updateDivider();
window.addEventListener("resize",updateDivider);

const getData = async ()=>{
  generateBtn.classList.add("is-loading");
  generateBtn.disabled = true;
  text.innerHTML = `Loading...`;
  adviceId.innerHTML = `...`
try{
   const response = await fetch(`https://api.adviceslip.com/advice?t=${new Date().getTime()}`);
  const data = await response.json();
  
  adviceId.innerHTML = `#${data.slip.id}`
  text.innerHTML = `"${data.slip.advice}"`
}catch(error){
  text.innerHTML = `Somthing went wrong. Try again!`;
  console.error(error);
}finally{
  generateBtn.classList.remove("is-loading");
  generateBtn.disabled = false;
}
}
 
generateBtn.addEventListener("click",()=>{
  getData();
})

