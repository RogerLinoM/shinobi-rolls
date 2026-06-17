import banner from "../assets/images/naruto-makis.jpg";

function Home() {
  return (

    <section className="position-relative">

      <img
        src={banner}
        className="w-100"
        style={{
          height:"90vh",
          objectFit:"cover"
        }}
      />

      <div
        className="position-absolute top-50 start-50 translate-middle text-center text-white"
      >
        <h1 className="display-2 fw-bold">
          SHINOBI ROLLS
        </h1>

        <p className="lead">
          El auténtico sabor ninja inspirado en Naruto Shippuden y Boruto. Disfruta de nuestros makis legendarios, ramen explosivo y postres irresistibles. ¡Ven y vive la experiencia culinaria de los shinobis!
        </p>
      </div>

    </section>
  );
}

export default Home;