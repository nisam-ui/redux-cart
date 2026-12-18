
import { useDispatch } from "react-redux";
import { removeFromCart } from "../features/cartslice";

const CartItem = ({ item }) => {

    const dispatch = useDispatch();

    return (
        <article className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
            <img
                src={item.thumbnail}
                alt={item.title}
                className="h-16 w-16 rounded-md bg-slate-50 object-contain"
            />

            <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-slate-800">{item.title}</h3>
                <p className="mt-1 text-sm font-bold text-orange-600">₹ {item.price}</p>
                <p className="mt-1 text-xs text-slate-500">Quantity: {item.quantity}</p>
            </div>

            <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.id))}
                className="rounded-md border border-red-200 px-2 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
            >
                Remove
            </button>
        </article>
    );
};

export default CartItem;
