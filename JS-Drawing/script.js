
// Get canvas element
var canvas = document.getElementById("myCanvas");

// Get 2D drawing context
var ctx = canvas.getContext("2d");

// Draw face
ctx.beginPath();
ctx.arc(200, 200, 120, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 4;
ctx.stroke();

// Draw left eye
ctx.beginPath();
ctx.arc(155, 165, 12, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Draw right eye
ctx.beginPath();
ctx.arc(245, 165, 12, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Draw nose
ctx.beginPath();
ctx.arc(200, 205, 10, 0, 2 * Math.PI);
ctx.fillStyle = "orange";
ctx.fill();

// Draw smiling mouth
ctx.beginPath();
ctx.arc(200, 205, 65, 0.2 * Math.PI, 0.8 * Math.PI);
ctx.strokeStyle = "red";
ctx.lineWidth = 5;
ctx.stroke();
