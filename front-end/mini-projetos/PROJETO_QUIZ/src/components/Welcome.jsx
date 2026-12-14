import PROJETO_QUIZ from "../img/quiz.svg";
import "./Welcome.css";

const Welcome = () => {
  return (
    <div id="welcome">
      <h2>Seja bem-vindo</h2>
      <p>Clique no botão abaixo para começar:</p>
      <button>Iniciar</button>
      <img src={PROJETO_QUIZ} alt="Início do Quiz" />
    </div>
  );
};

export default Welcome;
