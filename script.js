let musicas = [
    {titulo:'Set Me Free', artista:'chillity', src: 'musicas/set-me-free-by-chillity.mp3', img:'imagens/imagem2.jpg'},
    {titulo:'Are You Ready for Me Baby', artista:'Funky Giraffe', src: 'musicas/Funky Giraffe - Are You Ready for Me Baby.mp3', img:'imagens/imagem3.jpg'},
    {titulo:'reverie', artista:'lucjo', src: 'musicas/reverie-pt-iv-by-lucjo.mp3', img:'imagens/imagem1.jpg'}

];

let musica = document.querySelector('audio');

let duracaoMusica = document.querySelector('.Fim');
musica.addEventListener('loadedmetadata', () => {
    duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));
});

let imagem = document.querySelector('img');
let nomeMusica = document.querySelector('.descricao h2');
let nomeArtista = document.querySelector('.descricao i');
let indexMusica = 0;

// eventos
renderizarMusica(indexMusica);

document.querySelector('.play').addEventListener('click', tocarMusica);
document.querySelector('.pause').addEventListener('click', pausarMusica);
musica.addEventListener('timeupdate', atualizarBarra);

document.querySelector('.anterior').addEventListener('click', () => {
    if (indexMusica > 0) {
        indexMusica--;
        renderizarMusica(indexMusica);
    }
});

document.querySelector('.proxima').addEventListener('click', () => {
    if (indexMusica < musicas.length - 1) {
        indexMusica++;
        renderizarMusica(indexMusica);
    }
});

// funções

function renderizarMusica(index) {
    musica.setAttribute('src', musicas[index].src);
    musica.onloadeddata = () => {
        nomeMusica.textContent = musicas[index].titulo;
        nomeArtista.textContent = musicas[index].artista;
        imagem.src = musicas[index].img;
        duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));
    };
}

function tocarMusica() {
    musica.play();
    document.querySelector('.pause').style.display = 'block';
    document.querySelector('.play').style.display = 'none';
}

function pausarMusica() {
    musica.pause();
    document.querySelector('.pause').style.display = 'none';
    document.querySelector('.play').style.display = 'block';
}

function atualizarBarra() {
    if (!musica.duration) return; // evita divisão por NaN
    let barra = document.querySelector('progress');
    barra.value = musica.currentTime / musica.duration; // max é 1.0, então não multiplica por 100
    let tempoDecorrido = document.querySelector('.inicio');
    tempoDecorrido.textContent = segundosParaMinutos(Math.floor(musica.currentTime));
}

function segundosParaMinutos(segundos) {
    let campoMinuto = Math.floor(segundos / 60);
    let campoSegundos = segundos % 60;
    if (campoSegundos < 10) {
        campoSegundos = '0' + campoSegundos;
    }
    return campoMinuto + ':' + campoSegundos;
}

function renderizarMusica(index) {
    pausarMusica();
    
    musica.setAttribute('src', musicas[index].src);
    musica.onloadeddata = () => {
        nomeMusica.textContent = musicas[index].titulo;
        nomeArtista.textContent = musicas[index].artista;
        imagem.src = musicas[index].img;
        duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));
    };
}