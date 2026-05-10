const adviceId = document.getElementById("advice-id");
const text = document.getElementById("text");
const generateBtn = document.getElementById("generate-btn");

const getData = async ()=>{
  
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
}
}
 

generateBtn.addEventListener("click",()=>{
  getData();
})

