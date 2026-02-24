let segundos = 0;
let intervalo = null;
let xp = 0;
let level = 1;
let xpProximo = 100;

function atualizarTela() {
    let min = Math.floor(segundos / 60);
    let sec = segundos % 60;

    let porcentagem = (xp / xpProximo) * 100;
    let barra = document.getElementById("barraXP");

    if (barra) {
        barra.style.width = porcentagem + "%";
        
        let red = Math.floor((porcentagem / 100) * 255);
        let green = 255 - red;
        barra.style.backgroundColor = `rgb(${red}, ${green}, 0)`;
    }

    document.getElementById("tempo").innerText =
        `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

    document.getElementById("xp").innerText = Math.floor(xp);
    document.getElementById("level").innerText = level;
    document.getElementById("xpMax").innerText = xpProximo;
}

function iniciar() {
    if (intervalo !== null) return;
    intervalo = setInterval(() => {
        segundos++;
        ganharXP(10); 
        atualizarTela();
    }, 1000);
}

function parar() {
    clearInterval(intervalo);
    intervalo = null;
}

function ganharXP(valor) {
    xp += valor;

    if (xp >= xpProximo) {
       
        xp = 0;
        level++;
        xpProximo = Math.floor(xpProximo * 1.2);
        
        atualizarTela();

        
        let modalElemento = document.getElementById("modalLevelUp");
        if (modalElemento) {
            let meuModal = new bootstrap.Modal(modalElemento);
            document.getElementById("modalNovoLevel").innerText = level;
            meuModal.show();
        }
    }
} 