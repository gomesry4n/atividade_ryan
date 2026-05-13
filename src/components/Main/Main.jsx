import { useState } from "react";

import Card from "../Card/Card";
import Button from "../Button/Button";

function Main() {

  const [destaque, setDestaque] = useState(false);

  function mostrarDestaque() {
    setDestaque(!destaque);
  }

  return (
    <main className="main">

      <h1>Bem-vindo à TechConnect</h1>

      <p>
        Somos uma empresa especializada em soluções tecnológicas,
        desenvolvimento web e inovação digital.
      </p>

      <div className="cards">

        <Card
          titulo="Desenvolvimento Web"
          descricao="Criamos sites modernos e responsivos."
          destaque={destaque}
        />

        <Card
          titulo="Aplicativos Mobile"
          descricao="Apps Android e iOS de alta performance."
          destaque={destaque}
        />

        <Card
          titulo="Banco de Dados"
          descricao="Gerenciamento seguro e eficiente de dados."
          destaque={destaque}
        />

      </div>

      <Button
        texto="Mostrar Destaque"
        acao={mostrarDestaque}
        classe="btn"
      />

    </main>
  );
}

export default Main;