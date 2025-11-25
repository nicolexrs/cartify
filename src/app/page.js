export default function Home() {
  return (
    <div className="bg-white text-black">
      <nav className="px-8 py-4 text-2xl shadow-2xl flex justify-between items-center">
        <p className="font-bold underline text-4xl">Logo</p>
        <div className="flex gap-8 items-center">
          <a className="hover:text-blue-600 hover:underline">Home</a>
          <a href="/about" className="hover:text-blue-600 hover:underline">About</a>
          <a className="hover:text-blue-600 hover:underline">Contact</a>
          <a className="hover:text-blue-600 hover:underline">Shop</a>
        </div>
        <div className="flex items-center gap-4">
          <p>🧑‍🦰</p>
          <p>⚙️</p>
        </div>
      </nav>
      
    </div>
  );
}
