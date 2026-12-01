import { sobre } from "../dados";

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container">
        <h2>Sobre mim</h2>
        <div className="sobre-texto">
          {sobre.paragrafos.map((texto, i) => (
            <p key={i}>{texto}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sobre;
