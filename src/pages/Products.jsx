
import { useQuery } from "@tanstack/react-query";

import { useDispatch } from "react-redux";
import { addtocart } from "../Redux/Slices/cartSlice";

import { useNavigate } from "react-router-dom";

import { useSelector } from "react-redux";

function ProductPage() {


    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.USER.user)

    const { data, isLoading, isError } = useQuery({
        queryKey: ["AllProducts"],
        queryFn: async () => {
            const res = await fetch("https://dummyapi.codesmash.in/api/products?limit=200");
            return res.json();
        }
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex justify-center items-center">
                <div className="border border-black rounded-xl p-10 text-center">
                    <h1 className="text-2xl font-bold text-black italic">
                        Loading....
                    </h1>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-white flex justify-center items-center">
                <div className="border border-black rounded-xl p-10 text-center">
                    <h1 className="text-xl font-bold text-red-600">
                        Something Went Wrong..!
                    </h1>
                </div>
            </div>
        );
    }

    function addcart(item) {
        dispatch(addtocart(item));
        alert("Added to Cart");
    }

    return (
        <>
            <div>
                <h1>Welcome {user.name}</h1>
            </div>
            <hr />

            <div className="min-h-screen bg-white px-5 py-8 sm:px-8">

                {/* Header */}

                <div className="flex flex-col sm:flex-row justify-between items-center gap-5 mb-10 border-b border-black pb-6">

                    <h1 className="text-3xl sm:text-4xl font-bold text-black italic underline">
                        Our Products
                    </h1>

                    <button
                        onClick={() => navigate("/cartpage")}
                        className="border border-black bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-black transition duration-300"
                    >
                        CART 🛒
                    </button>

                </div>


                {/* Product Grid */}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">

                    {data.products.map((item) => {

                        return (
                            < div
                                key={item.id}
                                className="border border-black rounded-xl p-4 flex flex-col gap-4 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >

                                {/* Product Image */}
                                < div className="w-full h-52 flex justify-center items-center border border-black rounded-lg p-3 bg-white" >
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>

                                {/* Product Details */}
                                <h2 className="text-lg font-bold text-black">
                                    {item.title}
                                </h2>
                                <h3 className="text-2xl font-bold text-black">
                                    ₹{item.price}
                                </h3>
                                <p className="text-sm text-gray-600 line-clamp-3">
                                    {item.description}
                                </p>


                                {/* Additional Details */}
                                <div className="border-t border-black pt-4 flex flex-col gap-3">
                                    <p className="text-sm text-black">
                                        <span className="font-bold">Category:</span> {item.category}
                                    </p>
                                    <p className="text-sm text-black">
                                        <span className="font-bold">Brand:</span> {item.brand}
                                    </p>
                                    <p className="text-sm text-black">
                                        <span className="font-bold">Rating:</span> ⭐ {item.rating}
                                    </p>
                                    <p className="text-sm text-black">
                                        <span className="font-bold">Stock:</span> {item.stock}
                                    </p>
                                </div>

                                {/* Add To Cart Button */}
                                <button
                                    className="w-full border border-black bg-black text-white rounded-lg py-3 font-bold hover:bg-white hover:text-black transition duration-300"
                                    onClick={() => addcart(item)}
                                >
                                    Add To Cart
                                </button>
                            </div>
                        );
                    })}
                </div >
            </div >
        </>
    );
}

export default ProductPage;
