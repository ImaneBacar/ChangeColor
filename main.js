const dixBoxTag = document.getElementsByClassName('color-box')
const butonChange = document.getElementById('change-color-btn')

butonChange.addEventListener('click',()=>{
    getRandomColor()
    }
)
function getRandomColor(){
    let alpha = [1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f"]
    let color ="";
    for (let i = 0; i < 6; i++) {
        color+=alpha[Math.floor(Math.random()*15)];
    }
    dixBoxTag[0].style.backgroundColor=`#${color}`
}