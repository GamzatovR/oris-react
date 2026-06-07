import React, { useState, useEffect } from 'react';
import { useTours } from '../../hooks/useTours.js'; // Подгружаем наш JSON отелей напрямую

function SearchListFileFilter({ filter, value, onChange }) {
    const [searchTerm, setSearchTerm] = useState('');

    const { tours, loading } = useTours();

    const filteredHotels = tours.filter(hotel => 
        hotel.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleHotelToggle = (hotelTitle, checked) => {
        const newValue = checked 
            ? [...value, hotelTitle] 
            : value.filter(title => title !== hotelTitle);
        onChange(filter.id, newValue);
    };

    return (
        <div className="containerHoteley hotels">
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
            <div className="scrollAreasi">
                {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel) => (
                        <label key={hotel.id} className="itemsi">
                            <input 
                                type="checkbox" 
                                className="checkbox" 
                                checked={value.includes(hotel.title)}
                                onChange={(e) => handleHotelToggle(hotel.title, e.target.checked)}
                            />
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
export default SearchListFileFilter;