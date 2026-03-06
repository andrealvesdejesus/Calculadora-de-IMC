<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora de IMC</title>
    
    
<script src="3script.js" defer></script>
    <style>
       
        body { font-family: Arial, sans-serif; display: flex; flex-direction: column; align-items: center; margin-top: 50px; background-color: #f4f4f4; }
        .container { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        input { display: block; margin: 10px 0; padding: 8px; width: 200px; }
        button { padding: 10px 20px; cursor: pointer; background-color: #28a745; color: white; border: none; border-radius: 4px; }
        #resultado { margin-top: 20px; font-weight: bold; }
    </style>
</head>
<body>

    <div class="container">
        <h1>Calculadora de IMC</h1>
        
        <label for="peso">Peso (kg):</label>
        <input type="number" id="peso" placeholder="Ex: 75.5" step="0.1">

        <label for="altura">Altura (m):</label>
        <input type="number" id="altura" placeholder="Ex: 1.80" step="001">

        <button id="btn-calcular">Calcular IMC</button>

        <div id="resultado"></div>
    </div>

</body>
<script>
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
