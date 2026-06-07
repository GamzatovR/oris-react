import { tours } from "../data";
import HotelCard from "./HotelCard";

function DisplayTours({ tours }) {
  if (tours.length === 0) {
    return (
      <div className="no-hotels-found" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
        <h2>Отели не найдены</h2>
        <p>Попробуйте смягчить условия поиска или выбрать другие даты.</p>
      </div>
    );
  }

  return (
    <div className="hotels-list">
      {tours.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}

export default DisplayTours;