const display=document.getElementById("display");
const historyList=document.getElementById("historyList");
const themeSelect=document.getElementById("themeSelect");
let memory=0;

const btns=[
    "7","8","9","/","sin(",
    "4","5","6","*","cos(",
    "1","2","3","-","tan(",
    "0",".","+","^","sqrt(",
    "pi","log(","ln(","(",")"
];

const contanier=document.getElementById("buttons");
btns.forEach(b=>{
    let btn=document.createElement("button");
    btn.textContent=b;
    btn.onclick=()=>append(b);
    contanier.appendChild(btn);
});

function append(v){display.value+=v}
function clearAll(){display.value="";}
function deleteLast(){display.value=display.value.slice(0,-1);}


function memoryAdd(v){memory+=parseFloat(display.value)||0;}
function memorySub(){memory-=parseFloat(display.value)||0;}
function memoryRecall(){display.value=memory;}
function memoryClear(){memory00;}


function evalatue(expr){
    expr=expr.replace(/pi/g,Math.PI)
    .replace(/sin/g,"Math.sin")
    .replace(/cos/g,"Math cos")
    .replace(/tan/g,"Math.tan")
    .replace(/log/g,"Math.log10")
    .replace(/ln/g,"Math.log")
    .replace(/sqrt/g,"Math.sqrt")
    .replace(/\^/g,"**");
    return new Function("return"+expr)();
}

function calculate(){
    try{
        let result=evalatue(display.value);
        addHistory(display.value,result);
        display.value=result;
    }catch{display.value=value="Hata!";}
}


function addHistory(e,r){
    let li=document.createElement("li");
    li.textContent=e+" = "+r;
    historyList.appendChild(li);
    let stored=JSON.parse(lacalStorage.getItem("calcHistory")||"[]");
    stored.push(`${e} = ${r}`);
    localStorage.setItem("calchistory",JSON.stringify(stored));
}


window.onload=function(){
    let stored=JSON.parse(localStorage.getItem("calcHistory")||"[]");
    stored.forEach(item=>{
        let li=this.document.createElement("li");
        li.textContent=item;
        historyList.appendChild(li);
    });
}

themeSelect.onchange=()=>document.body.className=themeSelect.value;

function drawGraph(){
    const input=document.getElementById("grahpInput").value;
    if(!input){alert("Fonksiyon giriniz."); return;}
    let canvas=document.getElementById("grahpCanvas");
    let ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.beginPath();
    try{
        for(let x=-10;x<=10;x+=0.1){
           let expr=input.replace(/pi/g,Math.PI)
           .replace(/sin/g,"Math.sin")
           .replace(/cos/g,"Math.cos")
           .replace(/tan/g,"Math.tan")
           .replace(/log/g,"Math.log10")
           .replace(/ln/g,"Math.log")
           .replace(/sqrt/g,"Math.sqrt")
           .replace(/\^/g,"**")
           .replace(/x/g,"("+x+")");
           let y=new Function("return "+expr)();
           let px=canvas.width/2 + x*15;
           let py=canvas.height/2 - y*15;
          if(x===-10){ctx.moveTo(px,py);}else{ctx.lineTo(px,py);} 
        }


        ctx.strokeStyle=getComputedStyle(document.body).getPropertyValue('--accent');
        ctx.lineWidth=2;
        ctx.stroke();
}       catch{alert("Geçersiz fonksiyon.");}
    }

      document.addEventListener("keydown",e=>{
      if(!isNaN(e.key)||"+-*/().^".includes(e.key))append(e.key);
        if(e.key==="Enter")calculate();
         if(e.key==="Backspace")deleteLast();
          if(e.key==="Escape")clearAll();
        });

    


