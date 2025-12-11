export default function Header({restaurantName, cartCount}) {
  return (
    <header className="flex justify-between items-center p-4 bg-blue-600 text-white shadow-md">
      <div>
        <h1 className="font-bold text-xl">{restaurantName}</h1>
        <p>My Orders</p> {/* ✅ Test Case 3 */}
      </div>

      <div className="relative" role="button">
        🛒
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-2">
            {cartCount}
          </span>
        )}
      </div>
    </header>
  )
}
