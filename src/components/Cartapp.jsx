
import { useEffect, useState } from "react";
import Header from "./Header";
import Addtocart from "./Addtocart";
import CartList from "./CartList";


const Cartapp = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products?limit=12")
            .then(res => res.json())
            .then(data => setProducts(data.products));
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 text-slate-900">
            <Header />
            <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
                <div className="min-w-0 flex-1">
                    <Addtocart products={products} />
                </div>
                <aside className="w-full lg:w-80">
                    <CartList />
                </aside>
            </main>
        </div>
    );
};

export default Cartapp;
