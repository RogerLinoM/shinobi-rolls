import { useState } from "react";

function Contacto() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const enviarFormulario = (e) => {

    e.preventDefault();

    setEnviado(true);

    setNombre("");
    setCorreo("");
    setMensaje("");

    setTimeout(() => {
      setEnviado(false);
    }, 3000);
  };

  return (

    <div className="container py-5">

      <h1 className="text-center text-danger mb-5">
        Contacto
      </h1>

      <div className="row">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2>🍣 Delivery Ninja</h2>

            <p>+51 980643692</p>

            <p>
              Av. Salaverry 770 - Magdalena del Mar - Lima
            </p>

            <p>
              Lunes a Domingo
              <br />
              11:00 am - 10:00 pm
            </p>

          </div>

        </div>

        <div className="col-md-7">

          <div className="card shadow p-4">

            <form onSubmit={enviarFormulario}>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />

              <textarea
                rows="6"
                className="form-control mb-3"
                placeholder="Escribe tu mensaje"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                required
              />

              <button
                type="submit"
                className="btn btn-danger"
              >
                Enviar
              </button>

            </form>

            {enviado && (

              <div className="alert alert-success mt-3">

                ✅ Mensaje enviado correctamente.
                Nos comunicaremos contigo pronto.

              </div>

            )}

          </div>

        </div>

      </div>

    </div>

  );

}

export default Contacto;