import { useEffect, useState } from 'react';

export default function Property() {
    const [properties, setProperties] = useState([]);
    const [filteredProperties, setFilteredProperties] = useState([]);
    const [type, setType] = useState('');
    const [location, setLocation] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetch('/api/properties')
            .then(res => res.json())
            .then(data => {
                setProperties(data);
                setFilteredProperties(data);
                // console.log("Initial properties fetched:", data);
            })
            .catch(err => console.error("Error fetching properties:", err));
    }, []);

    useEffect(() => {
        const query = searchQuery.toLowerCase();
        if (query) {
            setFilteredProperties(
                properties.filter(property =>
                    property.title.toLowerCase().includes(query)
                )
            );
        } else {
            setFilteredProperties(properties);
        }
    }, [searchQuery, properties]);

    const fetchFilteredProperties = async () => {
        try {
            const params = new URLSearchParams();
            if (type) params.append('type', type);
            if (location) params.append('location', location);
            if (priceRange) params.append('priceRange', priceRange);

            const url = '/api/properties?' + params.toString();
            // console.log("Fetching filtered properties from:", url);

            const response = await fetch(url);
            if (!response.ok) throw new Error("Network response was not ok");

            const data = await response.json();
            setProperties(data);
            setFilteredProperties(data);
        } catch (error) {
            console.error("Error fetching filtered properties:", error);
        }
    };

    const handleFilter = () => {
        // console.log("Applying filters:", { type, location, priceRange });
        fetchFilteredProperties();
    };

    return (
        <section className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center mb-2">Properties Listing</h2>
            <p className="text-center text-gray-600 mb-8">
                Explore our latest properties available for sale or rent.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Search by property title"
                    className="px-4 py-2 w-full md:w-96 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                <select
                    className="border border-gray-300 rounded-md px-3 py-2"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                >
                    <option value="">All Types</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="condo">Condo</option>
                </select>

                <select
                    className="border border-gray-300 rounded-md px-3 py-2"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                >
                    <option value="">All Cities</option>
                    <option value="kathmandu">Kathmandu</option>
                    <option value="bhaktapur">Bhaktapur</option>
                    <option value="lalitpur">Lalitpur</option>
                </select>

                <select
                    className="border border-gray-300 rounded-md px-3 py-2"
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                >
                    <option value="">Price Range</option>
                    <option value="100000">Up to $100,000</option>
                    <option value="200000">Up to $200,000</option>
                    <option value="300000">Up to $300,000</option>
                    <option value="400000">Up to $400,000</option>
                    <option value="500000">Up to $500,000</option>
                </select>

                <button
                    className="bg-blue-500 text-white rounded-md px-4 py-2"
                    onClick={handleFilter}
                >
                    Apply Filters
                </button>
            </div>

            {/* Property Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProperties.length === 0 ? (
                    <p className="text-center col-span-full">No properties found.</p>
                ) : (
                    filteredProperties.map((property) => (
                        <div
                            key={property.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
                        >
                            <img
                                src={
                                    property.image ||
                                    (property.propertyType === 'house'
                                        ? require('../images/house.jpeg')
                                        : property.propertyType === 'apartment'
                                        ? require('../images/appartment.png')
                                        : require('../images/condo.jpeg'))
                                }
                                alt={property.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
                                <p className="text-sm text-gray-600 mb-1">
                                    <strong>Address:</strong> {property.address}
                                </p>
                                <p className="text-sm text-gray-600 mb-1">
                                    <strong>Price:</strong> ${property.price}
                                </p>
                                <p className="text-sm text-gray-600 mb-1">
                                    <strong>Bedrooms:</strong> {property.bedrooms}
                                </p>
                                <p className="text-sm text-gray-600 mb-4">
                                    <strong>Bathrooms:</strong> {property.bathrooms}
                                </p>

                                <div className="flex gap-2">
                                    <a
                                        href={`/property/${property.id}`}
                                        className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
                                    >
                                        View Details
                                    </a>
                                    <a
                                        href={`agent/${property.agentId}`}
                                        className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
                                    >
                                        Contact Agent
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
