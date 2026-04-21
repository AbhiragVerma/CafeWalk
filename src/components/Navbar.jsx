const Navbar = () => {
    return (
        <nav className="flex justify-between items-center px-49 py-4 shadow-md bg-orange-900">

            <h1 className="text-2xl font-semibold tracking-wide">
                CafeWalk ☕
            </h1>

            <ul className="flex gap-6 font-medium">
                <li className="cursor-pointer hover:text-brown-600">Home</li>
                <li className="cursor-pointer hover:text-brown-600">Explore</li>
            </ul>

        </nav>        
    );
};

export default Navbar;