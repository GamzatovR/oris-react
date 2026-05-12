import { tours } from "../data";
import HotelCard from "./HotelCard";

function DisplayTours() {
  return (
    <div className="hotels-list">
      {tours.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}

export default DisplayTours;