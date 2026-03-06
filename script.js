// Vamos avisar o computador quais peças do HTML queremos usar
const botao = document.getElementById('btn-calcular');
const resultado = document.getElementById('resultado');

// O que acontece quando alguém CLICA no botão?
botao.addEventListener('click', function() {
    
    // Pegamos os números que a pessoa digitou.
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Hora da matemática! (Peso dividido pela altura vezes a altura)
    const contaImc = (peso / (altura * altura)).toFixed(2);
    
    // Criamos uma gaveta para guardar a mensagem final.
    let mensagem = "";

    // Vamos ver se o resultado é bom ou precisa de atenção.
    if (contaImc < 18.5) {
        mensagem = "Você está magrinho demais!";
    } else if (contaImc <= 24.9) {
        mensagem = "Seu peso está perfeito!";
    } else if (contaImc <= 29.9) {
        mensagem = "Você está um pouquinho acima do peso.";
    } else {
        mensagem = "Cuidado, você está muito acima do peso!";
    }

    // 5. Por fim, mostramos o resultado na tela para a pessoa ler
    resultado.innerHTML = `Seu IMC é ${contaImc}. <br> ${mensagem}`;
});
