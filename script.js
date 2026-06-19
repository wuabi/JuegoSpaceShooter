const pantalla = document.getElementById("pantalla");
const nave = document.getElementById("nave");

let puntos=0;
let vidas=3;
let nivel=1;

document.getElementById("puntos").textContent=puntos;
document.getElementById("vidas").textContent=vidas;

let izquierda=false;
let derecha=false;

let juego=true;

document.addEventListener("keydown",e=>{

    if(e.key==="ArrowLeft")
        izquierda=true;

    if(e.key==="ArrowRight")
        derecha=true;

    if(e.code==="Space")
        disparar();
});

document.addEventListener("keyup",e=>{

    if(e.key==="ArrowLeft")
        izquierda=false;

    if(e.key==="ArrowRight")
        derecha=false;
});

function moverNave(){

    if(izquierda && nave.offsetLeft>0)

        nave.style.left =
        nave.offsetLeft-6+"px";

    if(derecha && nave.offsetLeft<450)

        nave.style.left =
        nave.offsetLeft+6+"px";

    if(juego)
        requestAnimationFrame(moverNave);
}

moverNave();

function disparar(){

    if(!juego)
        return;

    let bala = document.createElement("div");

    bala.className="bala";

    bala.style.left = nave.offsetLeft+23+"px";

    bala.style.top = nave.offsetTop-20+"px";
    
    pantalla.appendChild(bala);

    let mover=setInterval(()=>{

    bala.style.top = bala.offsetTop-10+"px";

    if(bala.offsetTop<0){
        bala.remove();
        clearInterval(mover);
    }
    },20);
}

function crearEnemigo(){

    if(!juego)
        return;

    let enemigo = document.createElement("div");

    enemigo.className="enemigo";
    enemigo.innerHTML="👾";
    enemigo.style.left = Math.random()*460+"px";
    enemigo.style.top="0px";

    pantalla.appendChild(enemigo);

    let bajar=setInterval(()=>{

        enemigo.style.top =
        enemigo.offsetTop+2+"px";

        if(enemigo.offsetTop>570){

            vidas--;
            document.getElementById("vidas").textContent=vidas;
            enemigo.remove();
            clearInterval(bajar);

            if(vidas<=0){
                fin();
            }
        }
    },20);

}

setInterval(
    crearEnemigo,
    1000
);

function detectarColisiones(){

    let balas = document.querySelectorAll(".bala");
    let enemigos = document.querySelectorAll(".enemigo");

    balas.forEach(bala=>{
        enemigos.forEach(enemigo=>{

        let b = bala.getBoundingClientRect();
        let e = enemigo.getBoundingClientRect();

        if(b.left < e.right && b.right > e.left && b.top < e.bottom && b.bottom > e.top){

        enemigo.remove();
        bala.remove();
        puntos+=10;

        document.getElementById("puntos").textContent=puntos;

        if(puntos%100===0){
            nivel++;
            document.getElementById("nivel").textContent=nivel;
        }
        }
        });
    });
}


setInterval(
    detectarColisiones,
    50
);

function fin(){

    juego=false;

    document.getElementById("modal").style.display="flex";

    document.getElementById("titulo").innerHTML="GAME OVER";

    document.getElementById("resultado").innerHTML= "⭐ Puntos: <b>"
    +puntos+
    "</b><br><br>"+

    "🌟 Nivel: <b>"
    +nivel+
    "</b>";
}