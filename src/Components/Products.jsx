import NavBar from "./NavBar";

function Products({ data, handleCart, cartItems }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 px-[30px] pt-[100px]">
        {data.map((card) => (
          <div
            key={card.id}
            className={`w-full h-auto shadow-lg p-3 flex flex-col items-center gap-y-2 rounded ${
              cartItems.includes(card)
                ? "border-[2px] border-green-400 bg-white"
                : "bg-white"
            }`}
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-24 h-24 object-contain"
            />
            <h1 className="text-sm font-semibold text-center">{card.title}</h1>
            <p className="text-xs text-gray-600 line-clamp-2 text-center">
              {card.description}
            </p>
            <div className="w-full flex items-center justify-between p-[10px] mb-2 ">
              <p className="font-bold">
                ₹<span>{card.price}</span>
              </p>
              <div className="flex items-center justify-center gap-x-2">
                <p>{card.rating.rate}</p>
                {<i className="fa-solid fa-star text-amber-500 bg-contain"></i>}
              </div>
            </div>
            <button
              className={`uppercase rounded p-2 text-sm text-white ${
                cartItems.includes(card) ? "bg-gray-300" : "bg-indigo-500"
              }`}
              onClick={() => handleCart(card)}
            >
              {cartItems.includes(card) ? "Added to Cart" : "Add To Cart"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
