const canvas = document.getElementById("mycanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 200;
ctx.fillStyle = "yellow";
ctx.fillRect(50,50,50,50);
ctx.beginPath();
ctx.moveTo(0,0);
ctx.lineTo(100,100);
ctx.lineTo(100,200);
ctx.stroke();
ctx.closePath();
ctx.beginPath();
 ctx.arc(200,50,50,0,Math.PI/1,true,);
 ctx.fill();
 ctx.stroke();
function clear(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
}
document.addEventListener("keydown", (event)=>{
    if(event.key==="Delete"){
        clear();
    }
});
canvas.addEventListener("mousedown", (event)=>{
    // ctx.fillRect(event.clientX,event.clientY,50,50);
    ctx.rect(event.clientX,event.clientY,50,50);
    ctx.strokStyle = "orange";
    ctx.lineWidth = 3;
    ctx.stroke();
});