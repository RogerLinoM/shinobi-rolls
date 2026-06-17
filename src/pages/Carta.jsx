import { products } from "../data/products";
import { ramen } from "../data/ramen";

import ProductCard from "../components/ProductCard";

function Carta() {

return (

<div className="container py-5">

<h1 className="text-center text-danger mb-5">
Carta Ninja
</h1>

{/* MAKIS */}

<h2 className="mb-4">
🍣 Makis Legendarios
</h2>

<div className="row">

{products.map(product => (

<div
key={product.id}
className="col-lg-4 col-md-6 mb-4"
>

<ProductCard
product={product}
/>

</div>

))}

</div>

<hr className="my-5"/>

{/* RAMEN */}

<h2 className="mb-4">
🍜 Ramen Legendario
</h2>

<div className="row">

{ramen.map(product => (

<div
key={product.id}
className="col-lg-4 col-md-6 mb-4"
>

<ProductCard
product={product}
/>

</div>

))}

</div>

</div>

);

}

export default Carta;



