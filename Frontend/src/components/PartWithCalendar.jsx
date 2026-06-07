import React, { useState } from 'react';
import { Slider, Select, Checkbox } from 'antd';


function PartWithCalendar() {
    const [sliderValue, setSliderValue] = useState(0);

    return (
        <div className="filter-panel-row">
            {/* Блок: ДАТА */}
            <div className="panel-item">
                <span className="panel-label">Дата</span>
                <Select
                    defaultValue="near"
                    className="panel-select date-select"
                    popupClassName="panel-dropdown"
                    options={[
                        { value: 'near', label: 'ближ. даты' },
                        { value: 'select', label: 'Выбрать календарь...' }
                    ]}
                />
            </div>

            {/* Блок: СЛАЙДЕР ОТ... */}
            <div className="panel-item slider-item">
                <span className="panel-label">От {sliderValue}</span>
                <Slider
                    min={0}
                    max={100}
                    value={sliderValue}
                    onChange={setSliderValue}
                    tooltip={{ open: false }}
                    className="panel-slider"
                />
            </div>

            {/* Блок: БЕЗ ВИЗ */}
            <div className="panel-item checkbox-item">
                <span className="panel-label">Без виз</span>
                <Checkbox className="panel-checkbox" />
            </div>

            {/* Блок: СОРТИРОВКА (выровнен вправо) */}
            <div className="panel-item sort-item">
                <span className="sort-title">Сортировать по:</span>
                <Select
                    defaultValue="popularity"
                    className="panel-select sort-select"
                    popupClassName="panel-dropdown"
                    options={[
                        { value: 'popularity', label: 'популярности' },
                        { value: 'price', label: 'цене' },
                        { value: 'name', label: 'названию' }
                    ]}
                />
            </div>
        </div>
    );
}

export default PartWithCalendar;