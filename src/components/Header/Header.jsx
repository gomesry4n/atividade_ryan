import Button from "../Button/Button";

function Header() {

  function entrarSistema() {
    alert("Você entrou no sistema");
  }

  return (
    <header className="header">

      <h1>TechConnect</h1>

      <nav>
        <a href="#">Home</a>
        <a href="#">Serviços</a>
        <a href="#">Contato</a>
      </nav>

      <Button
        texto="Entrar"
        acao={entrarSistema}
        classe="btn"
      />

    </header>
  );
}

export default Header;