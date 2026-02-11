const enterBtn=document.getElementById("enterBtn");
const page1=document.getElementById("page1");
const page2=document.getElementById("page2");
const music=document.getElementById("bgMusic");

enterBtn.onclick=()=>{
music.play();
page1.classList.remove("active");
page2.classList.add("active");
};

/* Arabic changing sentences */
const lines=[
"حين أراك يصبح كل شيء أكثر لطفاً",
"وجودك يهدئ قلبي بطريقة لا توصف",
"معك أشعر أن العالم أهدأ",
"قربك يشبه الأمان",
"كل لحظة معك تبقى في الذاكرة"
];

let i=0;
const text=document.getElementById("arabicLine");

setInterval(()=>{
i=(i+1)%lines.length;
text.textContent=lines[i];
},5000);

/* ===== SVG PETALS SYSTEM ===== */

const canvas=document.getElementById("petalCanvas");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

window.onresize=()=>{
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
};

const colors=[
"#f4d7df",
"#efe7dd",
"#d8c7e8",
"#cfe3e8",
"#dff3df",
"#f2e4ec",
"#e3f0e8"
];

let petals=[];

class Petal{
constructor(){
this.x=Math.random()*canvas.width;
this.y=Math.random()*-canvas.height;
this.size=12+Math.random()*14;
this.speedY=1+Math.random()*1.5;
this.speedX=Math.random()*1.2-0.6;
this.angle=Math.random()*360;
this.spin=(Math.random()-0.5)*0.02;
this.color=colors[Math.floor(Math.random()*colors.length)];
}

update(){
this.y+=this.speedY;
this.x+=Math.sin(this.angle)*0.8+this.speedX;
this.angle+=this.spin;

if(this.y>canvas.height){
this.y=-20;
this.x=Math.random()*canvas.width;
}
}

draw(){
ctx.save();
ctx.translate(this.x,this.y);
ctx.rotate(this.angle);

ctx.fillStyle=this.color;

/* petal svg shape */
ctx.beginPath();
ctx.moveTo(0,0);
ctx.bezierCurveTo(10,-8,20,-8,22,6);
ctx.bezierCurveTo(18,20,6,20,0,0);
ctx.fill();

ctx.restore();
}
}

for(let i=0;i<45;i++){
petals.push(new Petal());
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

petals.forEach(p=>{
p.update();
p.draw();
});

requestAnimationFrame(animate);
}
animate();