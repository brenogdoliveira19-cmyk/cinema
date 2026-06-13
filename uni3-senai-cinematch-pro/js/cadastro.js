class Filme{

    constructor(
        titulo,
        genero,
        duracao,
        assistido,
        capa,
        trailer
    ){
        this.titulo = titulo;
        this.genero = genero;
        this.duracao = duracao;
        this.assistido = assistido;
        this.capa = capa;
        this.trailer = trailer;
    }
}

const form = document.getElementById("formFilme");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const filme = new Filme(
        document.getElementById("titulo").value,
        document.getElementById("genero").value,
        Number(document.getElementById("duracao").value),
        document.getElementById("assistido").value === "true",
        document.getElementById("capa").value,
        document.getElementById("trailer").value
    );

    const filmes =
        JSON.parse(localStorage.getItem("filmes"))
        || [];

    filmes.push(filme);

    localStorage.setItem(
        "filmes",
        JSON.stringify(filmes)
    );

    alert("Filme cadastrado!");

    form.reset();
});