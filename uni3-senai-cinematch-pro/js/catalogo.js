const catalogo = document.getElementById("catalogo");

const filmes =
JSON.parse(localStorage.getItem("filmes")) || [];

document.getElementById("totalFilmes").textContent =
filmes.length;

const totalMinutos = filmes
.filter(f => f.assistido)
.reduce((total, filme) =>
total + filme.duracao, 0);

document.getElementById("totalMinutos").textContent =
totalMinutos;

filmes.forEach(filme => {

let videoId = filme.trailer;

if(videoId.includes("watch?v=")){
    videoId = videoId.split("watch?v=")[1];
}

if(videoId.includes("&")){
    videoId = videoId.split("&")[0];
}

catalogo.innerHTML += `

<div class="card">

<img
src="${filme.capa}"
alt="Capa do filme ${filme.titulo}"
onerror="this.src='https://placehold.co/350x500?text=Sem+Capa'"
>

<div class="card-body">

<h3>${filme.titulo}</h3>

<p><strong>🎭 Gênero:</strong> ${filme.genero}</p>

<p><strong>⏱️ Duração:</strong> ${filme.duracao} min</p>

<p>
<strong>Status:</strong>
${filme.assistido ? "✅ Assistido" : "⌛ Não Assistido"}
</p>

</div>

<iframe
src="https://www.youtube.com/embed/${videoId}"
title="${filme.titulo}"
allowfullscreen>
</iframe>

</div>

`;

});