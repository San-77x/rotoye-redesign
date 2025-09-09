export default function Navbar() {
  return (
    <div className="flex mx-auto py-6 max-w-6xl  justify-between items-center">
      <h2 className="text-3xl font-bold">Rotoye</h2>
      <div>
        <ul className="flex space-x-10">
          <li className="hover:text-gray-400 duration-300">Home</li>
          <li className="hover:text-gray-400 duration-300">Products</li>
          <li className="hover:text-gray-400 duration-300">About</li>
          <li className="hover:text-gray-400 duration-300">Contact</li>
        </ul>
      </div>
    </div>
  );
}
