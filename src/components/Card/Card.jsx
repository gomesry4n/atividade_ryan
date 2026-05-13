function Card({ titulo, descricao, destaque }) {
  return (
    <div className={destaque ? "card destaque" : "card"}>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  );
}

export default Card;