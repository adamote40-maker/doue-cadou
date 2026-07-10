const message = `

حبيبتي ❤️

عيوني، الغزالة ديالي، عمري...

واش أنا عارفاني نساك فعيد ميلادك بلا حاجة زوينة مني؟

وأنا أكثر واحد باغي يعطيك حاجة من قلبو وروحو.

أنا كنبغيييييييك ❤️

وكنمووووت عليك.

عيد ميلاد سعيد يا عمري 🎂❤️

هاد راه ماشي نهار زوين...

هاد نهار الأميرة ديالي 👑

العمر ديالي...

الكبدة ديالي...

كنموت عليك ❤️

كل عام وانتي بخير ومعايا فحضني.

كنبغيييييك بزااااف 🥰

وسمحيلي عاملتك بشكل غريب،

ما بغيتش نخسر ليك الكادو لي درت ليك ووجدتو ليك.

أنا كنبغيييييييك ❤️

وكنموت عليك 😘

أفضل عيد ميلاد نحتافل بيه معاك يا عمري.

🤩🥰😍😘❤️🎂🎉

`;

document.getElementById("message").innerHTML =
message.replace(/\n/g,"<br>");

function openLetter(){

const env=document.querySelector(".envelope");

env.classList.add("open");

fireworks();

}

/* القلوب */

for(let i=0;i<80;i++){

let h=document.createElement("div");

h.className="heart";

h.innerHTML="❤";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(15+Math.random()*30)+"px";

h.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(h);

}

/* البالونات */

const balloons=["🎈","🎈","🎈","🎈","🎈","🎀"];

for(let i=0;i<25;i++){

let b=document.createElement("div");

b.className="balloon";

b.innerHTML=balloons[Math.floor(Math.random()*balloons.length)];

b.style.left=Math.random()*100+"vw";

b.style.fontSize=(40+Math.random()*30)+"px";

b.style.animationDuration=(8+Math.random()*10)+"s";

document.body.appendChild(b);

}

/* الألعاب النارية */

function fireworks(){

for(let i=0;i<200;i++){

let s=document.createElement("span");

s.innerHTML="✨";

s.style.position="fixed";

s.style.left="50%";

s.style.top="45%";

s.style.fontSize=(10+Math.random()*25)+"px";

s.style.pointerEvents="none";

document.body.appendChild(s);

let x=(Math.random()-0.5)*700;

let y=(Math.random()-0.5)*700;

s.animate([

{

transform:"translate(0,0) scale(1)",

opacity:1

},

{

transform:`translate(${x}px,${y}px) scale(0)`,

opacity:0

}

],{

duration:2500

});

setTimeout(()=>{

s.remove();

},2500);

}

}
/* بداية الموقع */

function startGift(){

document.getElementById("intro").style.opacity="0";

setTimeout(()=>{

document.getElementById("intro").style.display="none";

},1000);

document.getElementById("music").play();

}

/* عداد الحب */

let number=0;

setInterval(()=>{

number++;

document.getElementById("love").innerHTML=number;

},80);

/* سقوط الورود */

for(let i=0;i<35;i++){

let r=document.createElement("div");

r.className="rose";

r.innerHTML="🌹";

r.style.left=Math.random()*100+"vw";

r.style.fontSize=(20+Math.random()*25)+"px";

r.style.animationDuration=(6+Math.random()*8)+"s";

document.body.appendChild(r);

}