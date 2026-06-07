import React from 'react';

function RangeSliderFilter({ filter, value, onChange }) {
    return (
        <div className="filter-group">
            <label>
                {filter.label}: <span id="touristCount">{value}</span>
            </label>
            <input
                type="range"
                min={filter.min}
                max={filter.max}
                value={value}
                onChange={(e) => onChange(filter.id, Number(e.target.value))}
                className="tourists-slider gruppa"
            />
        </div>
    );
}
export default RangeSliderFilter;