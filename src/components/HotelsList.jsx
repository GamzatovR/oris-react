import React, { useState } from 'react';
import { tours } from '../data';

function HotelsList() {

    const [searchTerm, setSearchTerm] = useState('');

    const filteredHotels = tours.filter(hotel => 
        hotel.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className=" containerHoteley hotels">
            {/* Секция поиска */}
            <div className="searchWrapper">
                <label>🔍</label>
                <input 
                    type="text" 
                    className="searchInput"
                    placeholder="ВВЕДИТЕ НАЗВАНИЕ ОТЕЛЯ"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="divider" />

            {/* Список с прокруткой */}
            <div className="scrollAreasi">
                {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel) => (
                        <label key={hotel.id} className="itemsi">
                            <input type="checkbox" className="checkbox" />
                            <span className="label">{hotel.title}</span>
                        </label>
                    ))
                ) : (
                    <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: '#999' }}>
                        ОТЕЛИ НЕ НАЙДЕНЫ
                    </div>
                )}
            </div>
        </div>
    );
}
export default HotelsList;