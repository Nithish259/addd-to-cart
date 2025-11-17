import cartImage from "../assets/logo.png";

function NavBar({ length, onClick }) {
  return (
    <div className="flex justify-between items-center w-full py-2 px-5 bg-gradient-to-r from-blue-800 to-red-800 fixed z-40">
      <img src={cartImage} alt="cart" className="w-[50px] rounded-full" />

      <h1 className="font-bold text-3xl text-white">Add to Cart</h1>

      <div className="flex gap-x-4 relative">
        <i
          className="fa-solid fa-cart-shopping text-3xl text-white cursor-pointer"
          onClick={onClick}
        ></i>

        <div className="bg-blue-700 w-[20px] h-[20px] rounded-full text-white flex items-center justify-center absolute -top-2 -right-2">
          {length}
        </div>
      </div>
    </div>
  );
}

export default NavBar;
