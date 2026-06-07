import React from 'react';

function CheckboxGroupFilter({ filter, value, onChange }) {
    const handleCheckboxChange = (optionValue, checked) => {
        const newValue = checked 
            ? [...value, optionValue] 
            : value.filter(val => val !== optionValue);
        onChange(filter.id, newValue);
    };

    return (
        <div className="corobka">
            <div className="scrollArea">
                <label className="item">
                    <input 
                        type="checkbox" 
                        checked={value.length === 0} 
                        onChange={(e) => e.target.checked && onChange(filter.id, [])} 
                    /> 
                    <span>Любой курорт</span>
                </label>

                {filter.options.map((opt) => (
                    <div key={opt.value} className="item">
                        <input 
                            type="checkbox" 
                            checked={value.includes(opt.value)}
                            onChange={(e) => handleCheckboxChange(opt.value, e.target.checked)}
                        />
                        <span style={{ flexGrow: 1, marginLeft: '8px' }}>{opt.label}</span>
                        <button type="button" style={{ border: 'none', background: '#f0f2f5', borderRadius: "50%", height: "20px", width: "20px" }}>+</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default CheckboxGroupFilter;