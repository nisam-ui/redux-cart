
import { useDispatch, useSelector } from "react-redux";
import {
    addToCart,
    increaseQuantity,
    decreaseQuantity
} from "../features/cartslice";

const Addtocart = ({ products }) => {

    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart);

    return (
        <section>
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Products</h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map(item => {
                    const cartItem = cartItems.find(cartProduct => cartProduct.id === item.id);

                    return (
                        <article
                            key={item.id}
                            className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <h3 className="mt-4 min-h-12 text-base font-semibold text-slate-800">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-lg font-bold text-orange-600">₹ {item.price}</p>

                            {cartItem ? (
                                <div className="mt-4 flex items-center justify-center gap-4 rounded-lg border border-orange-500 px-3 py-2">
                                    <button
                                        type="button"
                                        onClick={() => dispatch(decreaseQuantity(item.id))}
                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-600 hover:bg-orange-200"
                                        aria-label={`Decrease ${item.title} quantity`}
                                    >
                                        −
                                    </button>
                                    <span className="min-w-6 text-center font-bold text-slate-900">
                                        {cartItem.quantity}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => dispatch(increaseQuantity(item.id))}
                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-600 hover:bg-orange-200"
                                        aria-label={`Increase ${item.title} quantity`}
                                    >
                                        +
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => dispatch(addToCart(item))}
                                    className="mt-4 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                                >
                                    Add to Cart
                                </button>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
};

export default Addtocart;
