import React, { useState, useEffect } from "react";
import filtersConfig from "../../public/api/filters.json";
import FilterFactory from "./FilterFactory";
import Calendar from "./Calendar"; // Оставили статичным, как ты просил
import NumOfTurist from "./NumOfTurist";
import { useTours } from "../hooks/useTours.js"

export const filterTours = (tours, filters) => {
        return tours.filter(hotel => {
            
            // 1. Фильтр: Город вылета (строковое совпадение)
            if (filters.departure && hotel.departure_city !== getDepartureLabel(filters.departure)) {
                return false;
            }

            // 2. Фильтр: Страна (строковое совпадение)
            if (filters.country && hotel.country.toLowerCase() !== getCountryLabel(filters.country)) {
                return false;
            }

            // 3. Фильтр: Количество туристов (max_guests в отеле должно быть >= выбранного количества)
            if (filters.tourists && hotel.max_guests < filters.tourists) {
                return false;
            }

            // 4. Фильтр: Класс отеля / Звёзды (если выбрано > 0, должно быть строгое совпадение)
            if (filters.hotel_stars > 0 && hotel.stars !== filters.hotel_stars) {
                return false;
            }

            // 5. Фильтр: Курорты / Города (если массив не пустой, город отеля должен быть в этом массиве)
            // В JSON значения "Alanya", "Istanbul", а в отелях "Аланья", "Стамбул" — приводим к соответствию
            if (filters.cities.length > 0) {
                const cityMap = { "Alanya": "Аланья", "Istanbul": "Стамбул" };
                const selectedRussianCities = filters.cities.map(c => cityMap[c]);
                if (!selectedRussianCities.includes(hotel.city)) {
                    return false;
                }
            }

            // 6. Фильтр: Бюджет (От / До)
            if (filters.budget.from && hotel.price < Number(filters.budget.from)) {
                return false;
            }
            if (filters.budget.to && hotel.price > Number(filters.budget.to)) {
                return false;
            }

            // 7. Фильтр: Тип отеля (если не "Любой", сверяем строки)
            if (filters.hotel_type && filters.hotel_type !== "Любой") {
                const typeMap = {
                    "hotel": "Отель",
                    "resort": "База отдыха",
                    "guesthouse": "Гостевой дом",
                    "apartments": "Апартаменты",
                    "villa": "Вилла",
                    "hostel": "Хостел"
                };
                const expectedType = typeMap[filters.hotel_type] || filters.hotel_type;
                if (hotel.hotel_type !== expectedType) {
                    return false;
                }
            }

            // 8. Фильтр: Питание
            if (filters.pitanie) {
                // "On" -> full_board: true, "Off" -> full_board: false
                const isFullBoardExpected = filters.pitanie === "On";
                if (hotel.full_board !== isFullBoardExpected) {
                    return false;
                }
            }

            // 9. Фильтр: Список отелей (если пользователь выбрал конкретные чекбоксы в списке отелей)
            if (filters.hotels_search.length > 0 && !filters.hotels_search.includes(hotel.title)) {
                return false;
            }

            // 10. Фильтр: Только чартер (булево значение)
            if (filters.only_charter && hotel.charter !== true) {
                return false;
            }

            // 11. Фильтр: Гарантия мест в отеле (булево значение)
            if (filters.hotel_guarantee && hotel.guaranteed_room !== true) {
                return false;
            }

            // Если отель прошел все проверки — оставляем его
            return true;
        });
    };
    
// Вспомогательные хелперы для маппинга value из JSON в реальные названия в объектах
const getDepartureLabel = (val) => {
    const map = { kazan: "Казань", moscow: "Москва", spb: "Санкт-Петербург" };
    return map[val] || val;
};

const getCountryLabel = (val) => {
    const map = { turkey: "турция", egypt: "египет", thailand: "тайланд" };
    return map[val] || val;
};


function TourSearchForm({ onSearch }) {
    // Инициализируем состояние для всех фильтров на основе JSON
    const [filtersState, setFiltersState] = useState(() => {
        const initialState = {};
        filtersConfig.forEach((f) => (initialState[f.id] = f.defaultValue));
        return initialState;
    });

  // Единый обработчик изменений стейта
    const handleFilterChange = (id, value) => {
        setFiltersState((prev) => ({ ...prev, [id]: value }));
    };

    // Хелпер, чтобы быстро находить нужный конфиг фильтра из JSON по его ID
    const getFilter = (id) => filtersConfig.find((f) => f.id === id);

    // const { tours, loading } = useTours();

    // const [filteredToursResult, setFilteredToursResult] = useState(tours);

    // const handleSearch = () => {
    //     const result = filterTours(tours, filtersState);
    //     setFilteredToursResult(result);
        
    //     console.log("Найденные отели:", result);
    //     // Здесь этот массив result ты можешь передавать дальше в компонент 
    //     // отображения карточек отелей под формой поиска.
    // };






    

  return (
    <div className="filters">
      {/* СИНЯЯ ВЕРХНЯЯ ЧАСТЬ */}
      <div className="blue_part">
        <div className="search-toggle">
          <label className="toggle-option">
                <input
                className="inputs"
                type="radio"
                name="searchType"
                defaultValue="tours"
                defaultChecked=""
                />
                <span className="toggle-label">✈️ Туры с перелётом</span>
          </label>
          <label className="toggle-option" style={{ marginLeft: 10 }}>
                <input
                className="inputs"
                type="radio"
                name="searchType"
                defaultValue="hotels"
                />
                <span className="toggle-label">🏨 Отели</span>
          </label>
        </div>
        <div id="tour-filters" className="filters-block active">
          {/* Город вылета */}
          <div className="filter-group">
            <FilterFactory
              filter={getFilter("departure")}
              currentValue={filtersState["departure"]}
              onChange={handleFilterChange}
              className="gruppa" /* Передаем класс прямо отсюда! */
            />
          </div>

          {/* Страна */}
          <div className="filter-group">
            <FilterFactory
              filter={getFilter("country")}
              currentValue={filtersState["country"]}
              onChange={handleFilterChange}
              className="large-select gruppa" /* Передаем специфичный класс */
            />
          </div>

          <Calendar />

          {/* Количество туристов */}
          <FilterFactory
            filter={getFilter("tourists")}
            currentValue={filtersState["tourists"]}
            onChange={handleFilterChange}
          />
        </div>
      </div>

      {/* СЕРАЯ НИЖНЯЯ ЧАСТЬ */}
      <div className="gray-part SearchingFormFlexBlock">
        <div className="first-part SearchingFormColumnFlexBlock">
          {/* Класс отеля (Звезды) */}
          <FilterFactory
            filter={getFilter("hotel_stars")}
            currentValue={filtersState["hotel_stars"]}
            onChange={handleFilterChange}
          />

          {/* Список курортов */}
          <FilterFactory
            filter={getFilter("cities")}
            currentValue={filtersState["cities"]}
            onChange={handleFilterChange}
          />

          {/* Бюджет */}
          <FilterFactory
            filter={getFilter("budget")}
            currentValue={filtersState["budget"]}
            onChange={handleFilterChange}
          />
        </div>

        <div className="second-part">
          <div className="SearchingFormFlexBlock">
            {/* Тип отеля */}
            <FilterFactory
              filter={getFilter("hotel_type")}
              currentValue={filtersState["hotel_type"]}
              onChange={handleFilterChange}
            />

            {/* Питание */}
            <FilterFactory
              filter={getFilter("pitanie")}
              currentValue={filtersState["pitanie"]}
              onChange={handleFilterChange}
            />

            {/* Расширенные фильтры */}
            <FilterFactory
              filter={getFilter("extended_filters")}
              currentValue={filtersState["extended_filters"]}
              onChange={handleFilterChange}
            />
          </div>

          {/* Список отелей со встроенным поиском */}
          <FilterFactory
            filter={getFilter("hotels_search")}
            currentValue={filtersState["hotels_search"]}
            onChange={handleFilterChange}
          />

          <div className="SearchingFormFlexBlock">
            {/* Чекбокс: Только чартер */}
            <FilterFactory
              filter={getFilter("only_charter")}
              currentValue={filtersState["only_charter"]}
              onChange={handleFilterChange}
            />

            {/* Чекбокс: Гарантия мест */}
            <FilterFactory
              filter={getFilter("hotel_guarantee")}
              currentValue={filtersState["hotel_guarantee"]}
              onChange={handleFilterChange}
            />

            <button id="searchToursBtn" onClick={() => onSearch(filtersState)}>
              Найти туры
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourSearchForm;
