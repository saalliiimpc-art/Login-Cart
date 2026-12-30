
import { useSelector,useDispatch } from "react-redux";

import { RemoveFromCart } from "../Redux/Slices/cartSlice";


export default function CartPage() {

    const Dispatch= useDispatch()

    const cartdata = useSelector((state) => state.cart);

    const totalPrice = cartdata.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (

        <div className="min-h-screen bg-white px-5 py-8 sm:px-10">
            <h1 className="text-4xl font-bold text-black text-center italic underline mb-10">My Cart 🛒</h1>

            {cartdata.length === 0 ? (
                <div className="border border-black rounded-xl p-10 text-center max-w-lg mx-auto">
                    <h2 className="text-2xl font-bold text-black mb-3">Your Cart Is Empty!</h2>
                    <p className="text-gray-600">Add some products to your cart.</p>
                </div>

            ) : (

                <div className="max-w-5xl mx-auto flex flex-col gap-5">

                    {/* Cart Items */}

                    {cartdata.map((item) => (

                        <div
                            key={item.id}
                            className="border border-black rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5 hover:shadow-lg transition duration-300"
                        >

                            {/* Image */}

                            <div className="w-full sm:w-40 h-40 border border-black rounded-lg p-3 flex justify-center items-center">

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="max-h-full max-w-full object-contain"
                                />

                            </div>


                            {/* Product Details */}

                            <div className="flex-1 text-center sm:text-left">

                                <h2 className="text-xl font-bold text-black mb-3">
                                    {item.title}
                                </h2>

                                <p className="text-black mb-2">
                                    Price: ₹{item.price}
                                </p>

                                <p className="text-black mb-2">
                                    Quantity: {item.quantity}
                                </p>
                                <div>
                                    <button>+</button>
                                    <p>Qty</p>
                                    <button>-</button>
                                </div>

                                <h3 className="text-lg font-bold text-black">
                                    Total: ₹{(item.price * item.quantity).toFixed(2)}
                                </h3>

                            </div>
                            <button onClick={()=>Dispatch(RemoveFromCart(item.id))}>remove</button>

                        </div>

                    ))}


                    {/* Grand Total */}

                    <div className="border border-black rounded-xl p-6 mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">

                        <h2 className="text-2xl font-bold text-black">
                            Grand Total:
                        </h2>

                        <h2 className="text-3xl font-bold text-black">
                            ₹{totalPrice.toFixed(2)}
                        </h2>

                    </div>

                </div>

            )}

        </div>

    );
}
