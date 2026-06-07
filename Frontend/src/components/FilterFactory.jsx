import React from 'react';
import SelectFilter from './filters/SelectFilters.jsx';
import RangeSliderFilter from './filters/RangeSliderFilter';
import RateFilter from './filters/RateFilter';
import CheckboxGroupFilter from './filters/CheckboxGroupFilter';
import RangeInputFilter from './filters/RangeInputFilter';
import SearchListFileFilter from './filters/SearchListFileFilter';
import CheckboxFilter from './filters/CheckboxFilter';

function FilterFactory({ filter, currentValue, onChange, className }) {
    switch (filter.type) {
        case 'select':
            return (
                <SelectFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                    className={className}
                />
            );
        case 'range_slider':
            return (
                <RangeSliderFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        case 'rate':
            return (
                <RateFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        case 'checkbox_group':
            return (
                <CheckboxGroupFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        case 'range_input':
            return (
                <RangeInputFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        case 'search_list_file':
            return (
                <SearchListFileFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        case 'checkbox':
            return (
                <CheckboxFilter 
                    filter={filter} 
                    value={currentValue} 
                    onChange={onChange} 
                />
            );
        default:
            console.warn(`Фабрика не знает тип фильтра: ${filter.type}`);
            return null;
    }
}

export default FilterFactory;