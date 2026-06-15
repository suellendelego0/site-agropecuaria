document.getElementById('formAgro').addEventListener('submit', function(event) {
    // Evita que a página recarregue ao enviar o formulário
    event.preventDefault();

    // Captura os valores digitados pelo usuário
    const v1 = parseFloat(document.getElementById('v1').value);
    const v2 = parseFloat(document.getElementById('v2').value);
    const ctc = parseFloat(document.getElementById('ctc').value);
    const prnt = parseFloat(document.getElementById('prnt').value);

    // Validação lógica básica
    if (v1 >= v2) {
        alert('A saturação desejada (V2) deve ser maior que a saturação atual (V1).');
        return;
    }

    /* 
       Fórmula oficial da Necessidade de Calagem (NC):
       NC (t/ha) = [CTC * (V2 - V1)] / PRNT
    */
    const necessidadeCalcario = (ctc * (v2 - v1)) / prnt;

    // Garante que o valor não seja negativo por erro de digitação
    const resultadoFinal = necessidadeCalcario > 0 ? necessidadeCalcario : 0;

    // Exibe o valor formatado com duas casas decimais
    document.getElementById('valorResultado').textContent = resultadoFinal.toFixed(2);

    // Torna a seção de resultados visível removendo a classe 'oculto'
    const painelResultado = document.getElementById('resultado');
    painelResultado.classList.remove('oculto');
    
    // Rola a tela suavemente até o resultado (ótimo para celulares)
    painelResultado.scrollIntoView({ behavior: 'smooth' });
});
