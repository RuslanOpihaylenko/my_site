const canvas = document.getElementById("mycanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const coords = [];
let isMouseDown = false;
function clear(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
}
document.addEventListener("mousedown", (ev)=>{
    isMouseDown = true;
    ctx.beginPath();
    ctx.moveTo(ev.clientX, ev.clientY);
});
document.addEventListener("mouseup", ()=>{
    isMouseDown = false;
    ctx.closePath();
});
document.addEventListener("mousemove", (ev)=>{
    if(isMouseDown){
    ctx.strokeStyle = "black";
    ctx.lineTo(ev.clientX, ev.clientY);
    ctx.stroke();
    }
});
document.addEventListener("keydown", (event)=>{
    if(event.key==="Delete"){
        clear();
    }
});