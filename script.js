const estrelas = document.getElementById("estrelas");

for(let i = 0; i < 250; i++){

    const estrela = document.createElement("div");

    estrela.style.position = "absolute";

    estrela.style.width = "2px";
    estrela.style.height = "2px";

    estrela.style.background = "white";

    estrela.style.left = Math.random()*100 + "%";
    estrela.style.top = Math.random()*100 + "%";

    estrela.style.borderRadius = "50%";

    estrela.style.opacity = Math.random();

    estrelas.appendChild(estrela);
}