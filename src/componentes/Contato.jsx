import { contatos } from "../dados";

function Contato() {
  return (
    <section id="contato" className="secao secao-alt">
      <div className="container">
        <h2>Contato</h2>
        <p className="contato-intro">
          Quer conversar sobre um projeto? Fale comigo:
        </p>
        <ul className="contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <span>{contato.nome}</span>
              <a href={contato.href} target="_blank" rel="noreferrer">
                {contato.texto}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contato;
