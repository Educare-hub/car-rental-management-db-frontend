import React, { useEffect, useState } from "react";
import API from "../api/api";


interface Car {
  CarId: number;
  CarModel: string;
  Manufacturer: string;
  Year: number;
  RentalRate: number;
}

const CarList: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    API.get("/cars", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setCars(res.data))
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🚗 Available Cars</h2>
      <table border={1} cellPadding={10} style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Model</th>
            <th>Manufacturer</th>
            <th>Year</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.CarId}>
              <td>{car.CarId}</td>
              <td>{car.CarModel}</td>
              <td>{car.Manufacturer}</td>
              <td>{car.Year}</td>
              <td>{car.RentalRate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CarList;
