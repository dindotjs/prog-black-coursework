function ButtonDown() {
    butt = document.getElementById("thebutton")

    butt.style.top = '3px'

    console.log("MouseDown")
}

function ButtonUp() {
    butt = document.getElementById("thebutton")

    butt.style.top = '0px'

    console.log("MouseUp")
}