import React, { useState } from 'react';
import { DownOutlined } from "@ant-design/icons";

function RangeInputFilter({ filter, value, onChange }) {
    const [open, setOpen] = useState(false);

    const handlePriceChange = (field, val) => {
        onChange(filter.id, {
            ...value,
            [field]: val
        });
    };

    return (
        <div className="filter-group obshee budget">
            <div className="budget-header" onClick={() => setOpen(prev => !prev)} >
                <span>{filter.label}</span>
                <DownOutlined className={open ? "arrowing activeing" : "arrowing"} />
            </div>

            {open && (
                <div className="budget-body">
                    <div className="price-input">
                        <input 
                            type="number" 
                            placeholder="От" 
                            min={0}
                            value={value.from}
                            onChange={(e) => handlePriceChange('from', e.target.value)}
                        />
                        <span>—</span>
                        <input 
                            type="number" 
                            placeholder="До" 
                            min={0}
                            value={value.to}
                            onChange={(e) => handlePriceChange('to', e.target.value)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
export default RangeInputFilter;