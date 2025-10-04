import MenuItems from './MenuItems';

const Navbar = () => {
  return (
    <div className='flex justify-between w-full px-8 py-1 bg-gray-800'>
      <img src="../../public/vite.svg" alt="Logo" width={50} height={50} />
      <nav className="flex items-center justify-between p-6 text-white">
        <MenuItems />
      </nav>
    </div>
  );
};

export default Navbar;  