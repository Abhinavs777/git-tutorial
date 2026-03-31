let b = document.getElementById("heading");
b.innerHTML="Akaash";

//Changing Color using classlist
b.classList.add("red");

//setTimeout(function(){
    //b.innerHTML="Akaash is a badgirl.";
//},2000)
b.addEventListener("click",function(){
b.innerHTML="event:click";
});
let themeBtn=document.getElementById("themeBtn");
themeBtn.onclick=function(){
    document.body.classList.toggle("dark-mode");
};