import CafeCard from "../components/CafeCard.jsx";

const CafeList = ({ cafes }) => {
  return (
    <div className="flex flex-wrap gap-6 justify-center mt-10">
      {cafes.length > 0 ? (
        cafes.map((cafe) => (
          <CafeCard key={cafe.id} cafe={cafe} />
        ))
      ) : (
        <p className="text-black text-2xl mt-10">
          No cafes found 😔
        </p>
      )}
    </div>
  );
};

export default CafeList;