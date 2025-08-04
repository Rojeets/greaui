import {  useEffect, useState } from "react";
import { FaBed, FaBath, FaMapMarkerAlt, FaRupeeSign } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

export default function PropertyDetails() {
    const [property, setProperty] = useState([]);
    // const property = {
    //     title: "Luxury Apartment in Lazimpat",
    //     image: "/images/property1.jpg",
    //     price: "2.5 Cr",
    //     location: "Lazimpat, Kathmandu",
    //     bedrooms: 3,
    //     bathrooms: 2,
    //     area: "1800 sq.ft",
    //     description: `
    //         A beautifully designed luxury apartment located in the heart of Lazimpat. 
    //         Featuring spacious interiors, a fully modular kitchen, and a stunning view of the city skyline.
    //     `,
    // };
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await fetch(`/api/properties?id=${id}`);
                if (!response.ok) throw new Error("Network response was not ok");
                const data = await response.json();
                setProperty(data[0]);
                // console.log("Property fetched:", data);
            } catch (error) {
                console.error("Error fetching property:", error);
                navigate("/404");
            }
        };
        fetchProperty();
    }, [id, navigate]);

    // console.log("Property Details:", property.title);

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="grid md:grid-cols-2 gap-10">
                {/* Image */}
                <img src={require(`../images/house.jpeg`)} alt={property.title} className="rounded-xl shadow-lg" />

                {/* Info */}
                <div>
                    <h1 className="text-3xl font-bold text-blue-700 mb-2">{property.title}</h1>
                    <div className="flex items-center gap-2 text-slate-600 mb-4">
                        <FaMapMarkerAlt /> <span>{property.address}</span>
                    </div>
                    <div className="text-2xl text-green-600 font-bold flex items-center gap-1 mb-6">
                        <FaRupeeSign /> <span>{property.price}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center text-slate-700 mb-6">
                        <div><FaBed className="mx-auto text-blue-500" /><p>{property.bedrooms} Beds</p></div>
                        <div><FaBath className="mx-auto text-blue-500" /><p>{property.bathrooms} Baths</p></div>
                        <div><p className="text-lg">{property.area}</p></div>
                    </div>

                    <p className="text-gray-700 leading-relaxed">{property.description}</p>

                    <button className="mt-8 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                        Contact Agent
                    </button>
                </div>
            </div>
        </div>
    );
}
