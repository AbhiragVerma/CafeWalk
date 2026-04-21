import Navbar from "../components/Navbar.jsx"
import Hero from "../components/Hero.jsx"
import CafeList from "../components/CafeList.jsx"
import { useState } from "react";
import cafesData from "../data/cafes.js";


const Home = () => {
    const [search, setSearch] = useState("");

    const filteredCafes = cafesData.filter((cafe) =>
        cafe.location.toLowerCase().includes(search.toLowerCase())
    );

    console.log("Search:", search);
    console.log("Filtered Cafes:", filteredCafes);

    return (
        <>
        <Navbar />
        <Hero search={search} setSearch={setSearch} />
        <CafeList cafes={ filteredCafes }/>
        </>
    );
};

export default Home;