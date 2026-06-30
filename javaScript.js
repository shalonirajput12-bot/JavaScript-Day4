function change(){
    let el = document.getElementsByTagName("h1")
    el[0].innerText = "Hello India"
    let el1 = document.getElementById("para")
    el1.innerText = "This is new text"
    el1.style.backgroundColor = "green"
    let el2 = document.getElementById("card")
    el2.style.backgroundColor ="black"
    el2.style.height = "200px"
    el2.style.width = "200px"
    el2.style.backgroundImage = "url('https://png.pngtree.com/background/20230528/original/pngtree-cute-puppy-wallpapers-picture-image_2774290.jpg')"
    el2.style.backgroundSize = '100% 100%';

    let el3 = document.getElementById("container")
    el3.style.display = "flex"
    el3.style.flexDirection = "column"
    el3.style.gap = "20px"

    let el4 = document.getElementById("image")
    el4.setAttribute("src","https://tse3.mm.bing.net/th/id/OIP.IondlJIAcwpwNYkEkqJX-gHaHa?pid=Api&P=0&h=180")
    
}


function clock(){
    let ele = document.getElementById("myClock")
    let date = new Date()
    let h = date.getHours()
    let m = date.getMinutes()
    let s = date.getSeconds()
    let time = h + ":" + m +":" +s

    setTimeout(() => {
        clock()
    },1000)
    ele.innerText = time
 
}
clock()