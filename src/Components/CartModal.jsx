function CartModal({ cartItems, removeCartItems, closeModal }) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={closeModal}
    >
      <div
        className="bg-gray-200 w-[90%] md:w-[70%] max-h-[80vh] overflow-y-auto p-5 rounded-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-2xl text-gray-700 hover:text-black"
          onClick={closeModal}
        >
          <i class="fa-solid fa-xmark"></i>
        </button>

        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

        {cartItems.length === 0 ? (
          <p className="text-center py-10 text-lg font-semibold">
            No items available in the cart
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cartItems.map((card) => (
              <div
                key={card.id}
                className="shadow-lg p-4 rounded bg-white flex flex-col items-center gap-y-2"
              >
                <img src={card.image} className="w-24 h-24 object-contain" />

                <h1 className="font-semibold text-center">{card.title}</h1>

                <p className="text-sm text-gray-600 line-clamp-2 text-center">
                  {card.description}
                </p>

                <p className="font-bold text-lg">₹{card.price}</p>

                <button
                  className="bg-red-500 text-white px-3 py-2 rounded mt-2 flex items-center gap-2"
                  onClick={() => removeCartItems(card.id)}
                >
                  <i className="fa-solid fa-trash"></i>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartModal;
