import Product_Card from "./Product_Card";
import product from "../data.json"

function Products() {
    return (
        <>
            <h4 className="m-2">Products</h4>
            <hr></hr>
            <div className="container mt-4">
                <div className="row">
                    {product.map((product) =>
                    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
                        <Product_Card
                            ptitle={product.title}
                            pprice={product.price}
                            pimage={product.image}
                        />
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
export default Products;