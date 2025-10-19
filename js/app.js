
function comprar(){
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);
 

    if (isNaN(qtd) || qtd <= 0){
        alert('Por favor, preencha o campo quantidade');
        return;
    }

    if (tipoIngresso == 'pista') {
        comprarPista(qtd);
    } else if (tipoIngresso == 'superior'){
        comprarSuperior(qtd);
    } else (tipoIngresso == 'inferior')
    comprarInferior(qtd);


}

function comprarPista(qtd){
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista){
    alert('Quantidade indisponível para tipo pista');                                           
    } else {
        qtdPista = qtdPista - qtd;
       document.getElementById('qtd-pista').textContent = qtdPista;
       alert ('compra realizada com sucesso');
    }
    
}

function comprarSuperior(qtd){
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSuperior){
     alert('Quantidade indisponível para tipo Superior');                                           
    } else {
        qtdSuperior = qtdSuperior - qtd;
       document.getElementById('qtd-superior').textContent = qtdSuperior;
       alert ('compra realizada com sucesso');
    }
    
}

function comprarInferior(qtd){
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInferior){
    alert('Quantidade indisponível para tipo Inferior');                                           
    } else {
        qtdInferior = qtdInferior - qtd;
       document.getElementById('qtd-inferior').textContent = qtdInferior;
       alert ('compra realizada com sucesso');
    }
    
}