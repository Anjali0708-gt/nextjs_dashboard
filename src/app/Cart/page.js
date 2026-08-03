"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  clearCart,
  decreaseQuantity,
} from "../redux/Slice";
import Link from "next/link";

export default function CartPage() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);
  console.log(cartItems);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Your Cart</h1>
          <p className="text-sm text-gray-600">
            {cartItems.length === 0
              ? "No items in your cart yet."
              : `${cartItems.length} item${cartItems.length > 1 ? "s" : ""}`}
          </p>
        </div>

        <Link href="/" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded border bg-white p-6 text-center">
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems
              .filter((item) => item.product) // skip any cart item whose product was deleted/null
              .map((item) => (
                <div
                  key={item.product._id}
                  className="rounded border bg-white p-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-24 w-24 object-contain"
                    />

                    <div className="flex-1">
                      <h2 className="text-lg font-semibold">
                        {item.product.name}
                      </h2>

                      <p className="text-gray-600">₹{item.product.price}</p>

                      <div className="flex items-center gap-3 mt-3">
                        <button
                          className="border px-3 py-1 rounded"
                          onClick={() =>
                            dispatch(decreaseQuantity(item.product._id))
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="border px-3 py-1 rounded"
                          onClick={() => dispatch(addToCart(item.product._id))}
                        >
                          +
                        </button>

                        <button
                          className="ml-auto text-red-600"
                          onClick={() =>
                            dispatch(removeFromCart(item.product._id))
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <div className="mt-6 rounded border bg-white p-4">
            <div className="flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-bold">₹{totalPrice}</span>
            </div>

            <button
              className="mt-4 w-full rounded bg-red-600 py-2 text-white"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}