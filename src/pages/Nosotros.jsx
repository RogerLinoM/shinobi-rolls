import fondo from "../assets/images/naruto-bg.jpg";

function Nosotros() {
  return (
    <>
      {/* Banner */}

      <section
        className="position-relative text-white"
        style={{
          backgroundImage: `url(${fondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh"
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: "rgba(0,0,0,0.65)"
          }}
        ></div>

        <div className="container position-relative py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">

              <h1 className="display-3 fw-bold text-warning mb-4">
                Nuestra Historia
              </h1>

              <p className="lead">
                Donde la pasión por el anime y la gastronomía japonesa
                se unen para crear una experiencia única.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* Historia */}

      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4">
            <img
              src="/images/shinobi rolls.jpg"
              alt="Makis"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">

            <h2 className="text-danger fw-bold mb-4">
              El nacimiento de Shinobi Rolls
            </h2>

            <p className="lead">
              Shinobi Rolls nació con la misión de fusionar el arte culinario
              japonés con la emoción del universo ninja.
            </p>

            <p>
              Inspirados en la legendaria Aldea Oculta de la Hoja,
              nuestros chefs desarrollan recetas exclusivas utilizando
              ingredientes frescos, técnicas modernas y una presentación
              que rinde homenaje a los héroes más icónicos del anime.
            </p>

            <p>
              Cada roll representa la personalidad de un personaje:
              Naruto, Sasuke, Kakashi, Itachi, Hinata y los grandes Hokages.
            </p>

          </div>

        </div>

      </section>

      {/* Misión - Visión */}

      <section className="bg-dark py-5">

        <div className="container">

          <div className="row g-4">

            <div className="col-md-6">

              <div className="card h-100 border-0 shadow">
                <div className="card-body">

                  <h3 className="text-danger">
                    🎯 Nuestra Misión
                  </h3>

                  <p>
                    Brindar una experiencia gastronómica memorable,
                    combinando sabores japoneses auténticos con la
                    creatividad inspirada en el mundo ninja.
                  </p>

                </div>
              </div>

            </div>

            <div className="col-md-6">

              <div className="card h-100 border-0 shadow">
                <div className="card-body">

                  <h3 className="text-warning">
                    ⭐ Nuestra Visión
                  </h3>

                  <p>
                    Convertirnos en la cadena temática de sushi más
                    reconocida del Perú para los amantes del anime
                    y la cultura japonesa.
                  </p>

                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Valores */}

      <section className="container py-5">

        <h2 className="text-center text-danger fw-bold mb-5">
          Nuestros Valores Ninja
        </h2>

        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <h4>⚡ Pasión</h4>
            <p>Amamos lo que hacemos.</p>
          </div>

          <div className="col-md-3 mb-4">
            <h4>🍣 Calidad</h4>
            <p>Ingredientes frescos todos los días.</p>
          </div>

          <div className="col-md-3 mb-4">
            <h4>🤝 Servicio</h4>
            <p>Atención rápida y amable.</p>
          </div>

          <div className="col-md-3 mb-4">
            <h4>🔥 Innovación</h4>
            <p>Siempre creando nuevos sabores.</p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Nosotros;