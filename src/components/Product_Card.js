function Product_Card(props) {
    return (<>
        <div className="card product-card w-100">
            <img
                src={props.pimage}
                className="card-img-top img-fluid fixed-image h-100"
                alt={props.ptitle}
            />

            <div className="card-body d-flex flex-column text-center">
                <h6 className="card-title">{props.ptitle}</h6>
                <p className="card-text fw-bold text-success">₹{props.pprice}</p>

                <button className="btn btn-success mt-auto">
                    Add to Cart
                </button>
            </div>
        </div>
    </>);
}
export default Product_Card;