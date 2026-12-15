const form = document.getElementById("form-contato");
const statusEnvio = document.getElementById("status-envio");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    statusEnvio.style.color = "#f87171";
    statusEnvio.textContent = "Por favor, preencha todos os campos.";
    return;
  }

  statusEnvio.style.color = "#4ade80";
  statusEnvio.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
  form.reset();
});