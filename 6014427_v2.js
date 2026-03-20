let canvas
let ctx

const scale = 20

window.onload = function(){

canvas = document.getElementById("canvas")
ctx = canvas.getContext("2d")

drawGrid()
drawAxes()

}

function cartesianToCanvas(x,y){
return {
x: x * scale,
y: canvas.height - y * scale
}
}

function drawPoint(ctx,x,y,size){
ctx.fillRect(x-size/2,y-size/2,size,size)
}

function drawLine(x1,y1,x2,y2,size,method){

if(method === "dda"){
drawDDA(x1,y1,x2,y2,size)
}

if(method === "bresenham"){
drawBresenham(x1,y1,x2,y2,size)
}

}

function drawDDA(x1,y1,x2,y2,size){

let dx = x2-x1
let dy = y2-y1

let steps = Math.max(Math.abs(dx),Math.abs(dy))

let xinc = dx/steps
let yinc = dy/steps

let x = x1
let y = y1

for(let i=0;i<=steps;i++){

drawPoint(ctx,x,y,size)

x += xinc
y += yinc

}

}

function drawBresenham(x1,y1,x2,y2,size){

let dx = Math.abs(x2-x1)
let dy = Math.abs(y2-y1)

let sx = (x1<x2)?1:-1
let sy = (y1<y2)?1:-1

let err = dx-dy

while(true){

drawPoint(ctx,x1,y1,size)

if(x1===x2 && y1===y2) break

let e2 = 2*err

if(e2 > -dy){
err -= dy
x1 += sx
}

if(e2 < dx){
err += dx
y1 += sy
}

}

}

function esTriangulo(x1,y1,x2,y2,x3,y3){

let dy1 = y2 - y1
let dx1 = x2 - x1

let dy2 = y3 - y1
let dx2 = x3 - x1

if(dy1 * dx2 === dy2 * dx1){
return false
}else{
return true
}

}

function procesar(){

ctx.clearRect(0,0,canvas.width,canvas.height)

drawGrid()
drawAxes()

let x1 = Number(document.getElementById("x1").value)
let y1 = Number(document.getElementById("y1").value)

let x2 = Number(document.getElementById("x2").value)
let y2 = Number(document.getElementById("y2").value)

let x3 = Number(document.getElementById("x3").value)
let y3 = Number(document.getElementById("y3").value)

// 🔥 NUEVO: leer grosor
let grosor = Number(document.getElementById("grosor").value)

if(isNaN(grosor) || grosor <= 0){
grosor = 3
}

if(isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2) || isNaN(x3) || isNaN(y3)){
document.getElementById("resultado").innerText = "Ingrese todas las coordenadas"
return
}

let method = document.getElementById("method").value

let p1 = cartesianToCanvas(x1,y1)
let p2 = cartesianToCanvas(x2,y2)
let p3 = cartesianToCanvas(x3,y3)

// puntos más visibles
drawPoint(ctx,p1.x,p1.y,grosor+2)
drawPoint(ctx,p2.x,p2.y,grosor+2)
drawPoint(ctx,p3.x,p3.y,grosor+2)

if(esTriangulo(x1,y1,x2,y2,x3,y3)){

document.getElementById("resultado").innerText = "Los puntos forman un triángulo"

// 🔥 usar grosor dinámico
drawLine(p1.x,p1.y,p2.x,p2.y,grosor,method)
drawLine(p2.x,p2.y,p3.x,p3.y,grosor,method)
drawLine(p3.x,p3.y,p1.x,p1.y,grosor,method)

}
else{
document.getElementById("resultado").innerText = "Los puntos NO forman un triángulo"
}

}

function drawGrid(){

ctx.strokeStyle = "#ddd"

for(let x=0;x<=canvas.width;x+=scale){
ctx.beginPath()
ctx.moveTo(x,0)
ctx.lineTo(x,canvas.height)
ctx.stroke()
}

for(let y=0;y<=canvas.height;y+=scale){
ctx.beginPath()
ctx.moveTo(0,y)
ctx.lineTo(canvas.width,y)
ctx.stroke()
}

}

function drawAxes(){

ctx.strokeStyle = "black"

ctx.beginPath()

ctx.moveTo(0,canvas.height)
ctx.lineTo(canvas.width,canvas.height)

ctx.moveTo(0,0)
ctx.lineTo(0,canvas.height)

ctx.stroke()

ctx.font = "10px Arial"

for(let i=0;i<=25;i++){
ctx.fillText(i,i*scale,canvas.height-5)
}

for(let i=0;i<=25;i++){
ctx.fillText(i,5,canvas.height-(i*scale))
}

}