// variables para usar el canvas y poder dibujar en él
let canvas
let ctx

// cada unidad del plano cartesiano va a valer 20 pixeles
const scale = 20


// cuando la página termina de cargar se ejecuta esto
window.onload = function(){

// obtenemos el canvas del html
canvas = document.getElementById("canvas")

// esto permite dibujar dentro del canvas
ctx = canvas.getContext("2d")

// primero dibujamos la cuadricula y los ejes
drawGrid()
drawAxes()

}


// esta función convierte coordenadas del plano cartesiano
// a coordenadas del canvas
// porque en el canvas el origen está arriba a la izquierda
function cartesianToCanvas(x,y){

return {
x: x * scale,
y: canvas.height - y * scale
}

}



// dibuja un punto en el canvas
// básicamente pinta un pequeño cuadrado
function drawPoint(ctx,x,y,size){

ctx.fillRect(x-size/2,y-size/2,size,size)

}



// esta función decide qué algoritmo usar para dibujar la línea
// dependiendo de lo que el usuario seleccionó
function drawLine(x1,y1,x2,y2,size,method){

if(method === "dda"){
drawDDA(x1,y1,x2,y2,size)
}

if(method === "bresenham"){
drawBresenham(x1,y1,x2,y2,size)
}

}



/*
ALGORITMO DDA

La idea básica es dibujar una línea avanzando poco a poco
desde el punto inicial hasta el punto final.

Primero se calcula cuánto cambia x (dx) y cuánto cambia y (dy).
Después se calculan pequeños incrementos en x y en y
y se van sumando para dibujar la línea punto por punto.
*/
function drawDDA(x1,y1,x2,y2,size){

let dx = x2-x1
let dy = y2-y1

// cantidad de pasos que se van a hacer
let steps = Math.max(Math.abs(dx),Math.abs(dy))

// cuánto va a aumentar x y y en cada paso
let xinc = dx/steps
let yinc = dy/steps

let x = x1
let y = y1

// se dibujan todos los puntos de la línea
for(let i=0;i<=steps;i++){

drawPoint(ctx,x,y,size)

x += xinc
y += yinc

}

}



/*
ALGORITMO DE BRESENHAM

Este algoritmo también dibuja líneas entre dos puntos.

La diferencia con DDA es que Bresenham evita usar
números decimales y usa principalmente números enteros.

El algoritmo usa una variable llamada "error"
que ayuda a decidir cuándo avanzar en x o en y
para que la línea quede lo más recta posible.
*/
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



/*
FUNCIÓN PARA VERIFICAR SI SE FORMA UN TRIÁNGULO

Aquí usamos comparación de pendientes.

Si tres puntos están en la misma línea,
significa que las pendientes entre ellos son iguales.

Para evitar divisiones usamos productos cruzados:

(y2 - y1)(x3 - x1) = (y3 - y1)(x2 - x1)

Si esta igualdad se cumple,
los puntos son colineales y no hay triángulo.
*/
function esTriangulo(x1,y1,x2,y2,x3,y3){

let dy1 = y2 - y1
let dx1 = x2 - x1

let dy2 = y3 - y1
let dx2 = x3 - x1

// comparación de pendientes usando productos cruzados
if(dy1 * dx2 === dy2 * dx1){

return false // están en la misma línea

}

else{

return true // sí forman triángulo

}

}



// esta función se ejecuta cuando el usuario presiona el botón
function procesar(){

// se limpia el canvas
ctx.clearRect(0,0,canvas.width,canvas.height)

drawGrid()
drawAxes()


// se leen los valores que escribió el usuario
let x1 = Number(document.getElementById("x1").value)
let y1 = Number(document.getElementById("y1").value)

let x2 = Number(document.getElementById("x2").value)
let y2 = Number(document.getElementById("y2").value)

let x3 = Number(document.getElementById("x3").value)
let y3 = Number(document.getElementById("y3").value)


// se verifica que todos los valores estén escritos
if(isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2) || isNaN(x3) || isNaN(y3)){

document.getElementById("resultado").innerText = "Ingrese todas las coordenadas"
return

}

let method = document.getElementById("method").value


// se convierten las coordenadas al sistema del canvas
let p1 = cartesianToCanvas(x1,y1)
let p2 = cartesianToCanvas(x2,y2)
let p3 = cartesianToCanvas(x3,y3)


// se dibujan los puntos
drawPoint(ctx,p1.x,p1.y,6)
drawPoint(ctx,p2.x,p2.y,6)
drawPoint(ctx,p3.x,p3.y,6)


// se verifica si forman un triángulo
if(esTriangulo(x1,y1,x2,y2,x3,y3)){

document.getElementById("resultado").innerText = "Los puntos forman un triángulo"

// se dibujan las tres líneas del triángulo
drawLine(p1.x,p1.y,p2.x,p2.y,3,method)
drawLine(p2.x,p2.y,p3.x,p3.y,3,method)
drawLine(p3.x,p3.y,p1.x,p1.y,3,method)

}

else{

document.getElementById("resultado").innerText = "Los puntos NO forman un triángulo"

}

}



// dibuja la cuadrícula del plano cartesiano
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



// dibuja los ejes y también los números para saber las coordenadas
function drawAxes(){

ctx.strokeStyle = "black"

ctx.beginPath()

// eje X
ctx.moveTo(0,canvas.height)
ctx.lineTo(canvas.width,canvas.height)

// eje Y
ctx.moveTo(0,0)
ctx.lineTo(0,canvas.height)

ctx.stroke()

ctx.font = "10px Arial"


// números en el eje X
for(let i=0;i<=25;i++){

ctx.fillText(i,i*scale,canvas.height-5)

}


// números en el eje Y
for(let i=0;i<=25;i++){

ctx.fillText(i,5,canvas.height-(i*scale))

}

}