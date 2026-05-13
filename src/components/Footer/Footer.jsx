import Button from "../Button/Button";

function Footer() {

  function enviarMensagem() {
    alert("Mensagem enviada com sucesso");
  }

  return (
    <footer className="footer">

      <div>
        <p>Contato: contato@techconnect.com</p>
        <p>© 2026 TechConnect</p>
      </div>

      <Button
        texto="Enviar Mensagem"
        acao={enviarMensagem}
        classe="btn"
      />

    </footer>
  );
}

export default Footer;