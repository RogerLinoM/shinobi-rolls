import { promos } from "../data/promos";
import PromoCard from "../components/PromoCard";

function Promociones() {

  return (

    <div className="container py-5">

      <h1 className="text-center text-danger fw-bold mb-3">
        Promociones Ninja
      </h1>

      <p className="text-center lead mb-5">
        Las mejores promociones inspiradas en las grandes guerras ninja.
      </p>

      <div className="row g-4">

        {promos.map((promo) => (

          <div
            key={promo.id}
            className="col-lg-4 col-md-6"
          >
            <PromoCard promo={promo} />
          </div>

        ))}

      </div>

    </div>

  );

}

export default Promociones;