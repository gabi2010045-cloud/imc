// Variáveis do DOM (Elementos da Página)
const loginForm = document.getElementById('login-validation');
const messageElement = document.getElementById('message');

// Credenciais de teste
const CORRECT_USER = 'admin';
const CORRECT_PASS = '12345';

// Função para manipular o envio do formulário
function handleLogin(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;

    // Lógica de validação
    if (usernameInput === CORRECT_USER && passwordInput === CORRECT_PASS) {
        // Login bem-sucedido
        messageElement.textContent = 'Login bem-sucedido! Redirecionando...';
        messageElement.className = 'message success-text';
        
        // REDIRECIONA para a página IMC
        setTimeout(() => {
            window.location.href = 'imc.html';
        }, 1000); // 1 segundo de espera

    } else {
        // Login falhou
        messageElement.textContent = 'Usuário ou senha inválidos. Tente novamente.';
        messageElement.className = 'message error-text';
    }
}

// Adiciona o event listener
if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}