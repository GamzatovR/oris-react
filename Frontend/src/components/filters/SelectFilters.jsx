import React from 'react';
import { DownOutlined } from '@ant-design/icons';

function SelectFilter({ filter, value, onChange, className }) {
    return (
        <div className={`filter-group ${className || ''}`}>
            <label className="p">{filter.label}</label>
            <div>
                <select 
                    value={value} 
                    onChange={(e) => onChange(filter.id, e.target.value)}
                    className="mnogoSelectov gruppa"
                >
                    {filter.placeholder && <option value="">{filter.placeholder}</option>}
                    {filter.options.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <DownOutlined style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
        </div>
    );
}
export default SelectFilter;