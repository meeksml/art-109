
// console.log("javascript live");

//SELECT HTML ELEMENTS
 let header = document.querySelector("#header");
 let changeHeaderButton = document.querySelector("#change-header-button");
 let changeThemeButton = document.querySelector("#change-theme-button");
 let img1 = document.querySelector("#img1");
 let img2 = document.querySelector("#img2");
 let img3 = document.querySelector("#img3");

 //CHANGE HEADER WITH BUTTON CLICK
 changeHeaderButton.addEventListener("click",()=>{
    header.innerHTML = "RABBIT!";
 })

 //TOGGLE COLOR THEME
 //CREATE FUNCTION FOR CHANGE BUTTON TEXT

 function changeButtonText(){
    if (document.body.classList.contains("dark")) {

        changeThemeButton.textContent = "light theme";
    }else{
        changeThemeButton.textContent = "dark theme";
    }
 }

 //CLICK BUTTON EVENT
 changeThemeButton.addEventListener("click", () => {
    //ADD REMOVE DARK CLASS TO BODY
    document.body.classList.toggle("dark");
    changeButtonText();
 })

 //TOGGLE IMAGE VISABILITY

 img1.addEventListener("click", () =>{
    img2.classList.remove("hidden");
 })

 img2.addEventListener("click", () =>{
    img3.classList.remove("hidden");
 })