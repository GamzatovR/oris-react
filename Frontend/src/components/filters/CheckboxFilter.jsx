import React from 'react';

function CheckboxFilter({ filter, value, onChange }) {
    return (
        <div className="svo obshee charter">
            {filter.label}
            <input 
                type="checkbox" 
                checked={value}
                onChange={(e) => onChange(filter.id, e.target.checked)}
            />
        </div>
    );
}
export default CheckboxFilter;