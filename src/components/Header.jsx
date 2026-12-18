
import { useSelector } from "react-redux";

const Header = () => {

    const cartItems = useSelector(state => state.cart);
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <header className="border-b border-slate-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
                <h1 className="text-2xl font-bold text-slate-900">My Shopping Cart</h1>
                <div className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
                    Cart: {cartCount}
                </div>
            </div>
        </header>
    );
};

export default Header;
