function mudarCor() {
    // 1. Função matemática que gera um número inteiro aleatório entre 0 e 255
    const gerarValorRGB = () => Math.floor(Math.random() * 256);

    // 2. Gera os 3 canais de cor (Vermelho, Verde, Azul)
    const r = gerarValorRGB();
    const g = gerarValorRGB();
    const b = gerarValorRGB();

    // 3. Insere a cor calculada diretamente no atributo style (CSS) do HTML
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}