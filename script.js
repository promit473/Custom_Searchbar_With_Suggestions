const closeIcon = document.querySelector(".close-icon");
const searchBox = document.querySelector(".searchBox input");

searchBox.addEventListener('focus', ()=>{
    closeIcon.style.display = "block";
})
// searchBox.removeEventListener('click', closeIcon)
// // closeIcon.addEventListener('click', ()=>{
// //     searchBox.innerHTML.re
// // })
closeIcon.addEventListener("click", () => {
    searchBox.value = "";
    searchBox.focus();
});