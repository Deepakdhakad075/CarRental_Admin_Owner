// AllCar.jsx
import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import CustomTable from "@/components/custom-table/CustomTable";

const mockCars = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    vehicleNumber: "MH12AB1234",
    color: "White",
    carType: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    hourly: 10,
    daily: 50,
    weekly: 300,
    monthly: 1000,
    securityDeposit: 200,
    features: ["AC", "GPS"],
    address: "123 Street",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    lat: "19.0760",
    lng: "72.8777",
    description: "A comfortable sedan for city rides.",
    images: [
      "https://via.placeholder.com/100x60?text=Toyota+1",
      "https://via.placeholder.com/100x60?text=Toyota+2",
    ],
  },
  {
    id: 2,
    brand: "Honda",
    model: "Civic",
    year: 2021,
    vehicleNumber: "MH14CD5678",
    color: "Black",
    carType: "Sedan",
    fuelType: "Diesel",
    transmission: "Manual",
    seats: 5,
    hourly: 12,
    daily: 60,
    weekly: 350,
    monthly: 1200,
    securityDeposit: 250,
    features: ["AC", "Bluetooth"],
    address: "456 Avenue",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    lat: "18.5204",
    lng: "73.8567",
    description: "Perfect for weekend trips.",
    images: ["https://via.placeholder.com/100x60?text=Honda"],
  },
];

const AllCar = () => {
  const [cars, setCars] = useState(mockCars);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Filter cars by brand, model, or type
  const filteredCars = useMemo(() => {
    return cars.filter(
      (car) =>
        car.model.toLowerCase().includes(search.toLowerCase()) ||
        car.brand.toLowerCase().includes(search.toLowerCase()) ||
        car.carType.toLowerCase().includes(search.toLowerCase())
    );
  }, [cars, search]);

  const handleDelete = (id) => {
    setCars(cars.filter((car) => car.id !== id));
    toast.success("Car deleted successfully!");
  };

  const handleEdit = (car) => {
    toast.info(`Edit car: ${car.model}`);
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Brand", accessor: "brand" },
    { header: "Model", accessor: "model" },
    { header: "Year", accessor: "year" },
    { header: "Vehicle Number", accessor: "vehicleNumber" },
    { header: "Color", accessor: "color" },
    { header: "Type", accessor: "carType" },
    { header: "Fuel", accessor: "fuelType" },
    { header: "Transmission", accessor: "transmission" },
    { header: "Seats", accessor: "seats" },
    { header: "Hourly", accessor: "hourly" },
    { header: "Daily", accessor: "daily" },
    { header: "Weekly", accessor: "weekly" },
    { header: "Monthly", accessor: "monthly" },
    // { header: "Security Deposit", accessor: "securityDeposit" },
    // { header: "Features", accessor: "features", render: (val) => val.join(", ") },
    // { header: "Address", accessor: "address" },
    // { header: "City", accessor: "city" },
    // { header: "State", accessor: "state" },
    // { header: "Pincode", accessor: "pincode" },
    // { header: "Latitude", accessor: "lat" },
    // { header: "Longitude", accessor: "lng" },
    // { header: "Description", accessor: "description" },
    // // {
    //   header: "Images",
    //   accessor: "images",
    //   render: (images) => (
    //     <div className="flex gap-2">
    //       {images?.map((img, index) => (
    //         <img
    //           key={index}
    //           src={img}
    //           alt="car"
    //           className="w-16 h-10 object-cover rounded"
    //         />
    //       ))}
    //     </div>
    //   ),
    // },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">All Cars</h2>
        <button
          onClick={() => navigate("/dashboard/add-car")}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 shadow transition"
        >
          Add Car
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by brand, model, or type"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* Table wrapper with min-width and horizontal scroll */}
      <div className="overflow-x-auto">
        <div > {/* Adjust width according to number of columns */}
          <CustomTable
            columns={columns}
            data={filteredCars}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default AllCar;
