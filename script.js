function verificarLogin() {

    const usuarioCorreto = "adriano"; 
    const senhaCorreta = "shibuya123";
  
    let usuarioDigitado = document.getElementById('usuario').value;
    let senhaDigitada = document.getElementById('senha').value;
    

    let elementoMensagem = document.getElementById('mensagemErro');

    if (usuarioDigitado === usuarioCorreto && senhaDigitada === senhaCorreta) {

        console.log("Login bem-sucedido. Redirecionando...");
        window.location.href = 'bemvindo.html';
    } else {

        console.log("Erro de usuário e/ou senha.");
        elementoMensagem.innerHTML = "Erro de usuário e/ou senha.";
    }
}