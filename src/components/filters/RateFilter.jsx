import React from 'react';
import { Rate } from 'antd';

function RateFilter({ filter, value, onChange }) {
    return (
        <div className="stars obshee">
            <label>{filter.label}</label>
            <Rate 
                size="small" 
                value={value} 
                onChange={(val) => onChange(filter.id, val)} 
            />
        </div>
    );
}
export default RateFilter;