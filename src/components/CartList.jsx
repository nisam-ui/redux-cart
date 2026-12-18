
import { useSelector } from "react-redux";
import CartItem from "./CartItem";

const CartList = () => {

    const cartItems = useSelector(state => state.cart);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <section className="lg:sticky lg:top-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">My Cart</h2>

            <div className="mt-4 flex max-h-[65vh] flex-col gap-3 overflow-y-auto">
                {cartItems.length === 0 ? (
                    <p className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
                        Your cart is empty
                    </p>
                ) : (
                    cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))
                )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="font-semibold text-slate-700">Total</span>
                <h3 className="text-xl font-bold text-orange-600">₹ {total.toFixed(2)}</h3>
            </div>
        </section>
    );
};

export default CartList;
