const Hero = ({ search, setSearch }) => {
    return (
       <div className="flex flex-col items-center justify-center mt-20 gap-6">
        
            <h1 className="text-3xl font-bold text-center">
                Find cafes near you ☕
            </h1>

            <div className="">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by location..."
                    className="px-4 py-2 border rounded-md w-80 focus:outline-none focus:ring-2 focus:ring-gray-400 m-4"
                    />
                <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transform transition duration-300
                hover:scale-100">
                    Search
                </button>
            </div>

        </div>
    );
}
export default Hero;