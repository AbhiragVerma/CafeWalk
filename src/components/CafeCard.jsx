import cafes from "../data/cafes.js";

const CafeCard = ({ cafe }) => {
    return (
       <div className="border rounded-lg shadow-sm p-4 w-64 transform transition duration-300 
           hover:scale-110 hover:shadow-2xl hover:-translate-y-2">
            <img
                src={cafe.image}
                alt={cafe.name}
                className="rounded-md h-40 w-full object-cover"
            />

            <h2 className="text-lg font-semibold mt-2">
                {cafe.name}
            </h2>

            <p className="text-sm text-gray-600">
                {cafe.location}
            </p>

            <p className="text-sm">⭐ {cafe.rating}</p>

        </div>
    );
}

export default CafeCard;