import logo from "../../../assets/logotype.png"
import domik from "../../../assets/domik.svg"
import "./style.css"
import DisplayTours from "../../DisplayTours";
import PartAfterFilters from "../../PartAfterFilters";
import PartAfterToursCards from "../../PartsAfterTourCards";
import Footer from "../../Footer";
import TourSearchForm from "../../TourSearchForm.jsx";

import { useTours } from "../../../hooks/useTours.js";
import { filterTours } from "../../TourSearchForm.jsx"
import { useState, useEffect } from "react";
const Tours = () => {

    const [filteredTours, setFilteredTours] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. Загрузка ВСЕХ отелей при первом открытии сайта
    useEffect(() => {
        fetch('http://localhost:5189/api/tours')
            .then(res => {
                if (!res.ok) throw new Error("Ошибка при получении всех туров");
                return res.json();
            })
            .then(data => {
                setFilteredTours(data);
                setLoading(false);
                console.log("Я тут")
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // 2. Запрос на бэкенд для поиска с query-параметрами
    const handleSearchTours = (currentFiltersState) => {
        setLoading(true);
        
        // Строим строку параметров (query string)
        const params = new URLSearchParams();
        
        if (currentFiltersState.departure) params.append('departure', currentFiltersState.departure);
        if (currentFiltersState.country) params.append('country', currentFiltersState.country);
        if (currentFiltersState.tourists) params.append('tourists', currentFiltersState.tourists);
        if (currentFiltersState.hotel_stars) params.append('hotel_stars', currentFiltersState.hotel_stars);
        
        // Бюджет маппим на параметры бэкенда price_from и price_to
        if (currentFiltersState.budget?.from) params.append('price_from', currentFiltersState.budget.from);
        if (currentFiltersState.budget?.to) params.append('price_to', currentFiltersState.budget.to);
        
        if (currentFiltersState.hotel_type) params.append('hotel_type', currentFiltersState.hotel_type);
        if (currentFiltersState.pitanie) params.append('pitanie', currentFiltersState.pitanie);
        if (currentFiltersState.only_charter) params.append('only_charter', currentFiltersState.only_charter);
        if (currentFiltersState.hotel_guarantee) params.append('hotel_guarantee', currentFiltersState.hotel_guarantee);
        
        // Массив городов C# ожидает в формате повторения ключа: ?cities=Alanya&cities=Istanbul
        if (currentFiltersState.cities && currentFiltersState.cities.length > 0) {
            currentFiltersState.cities.forEach(city => params.append('cities', city));
        }
        if (currentFiltersState.hotels_search && currentFiltersState.hotels_search.length > 0) {
            currentFiltersState.hotels_search.forEach(title => params.append('hotels', title));
        }

        // Выполняем запрос к эндпоинту фильтрации
        console.log(`http://localhost:5189/api/tours/search?${params.toString()}`);
        fetch(`http://localhost:5189/api/tours/search?${params.toString()}`)
            .then(res => {
                if (!res.ok) throw new Error("Ошибка поиска");
                return res.json();
            })
            .then(data => {
                setFilteredTours(data);
                setLoading(false);
                console.log("теперь я тут")
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    return (
        <>
            <header>
                <div className="container">
                    <ul>
                        <li>
                            <img src={domik} />
                        </li>
                        <li>ПОДБОР ТУРА</li>
                        <li>ГОРЯЩИЕ ТУРЫ</li>
                        <li>РОССИЯ ▼</li>
                        <li>СТРАНЫ ▼</li>
                        <li>ЦЕНЫ ▼</li>
                        <li>ЗАЯВКА</li>
                        <li>СЕЗОН ▼</li>
                        <li>УСЛУГИ ▼</li>
                        <li>КОНТАКТЫ ▼</li>
                    </ul>
                </div>
            </header>
            <div className="gdeBanner container">
                <div className="banner logo">
                <img src={logo} />
                </div>
                <div className="kontakt_info logo">
                <div className="telefon">
                    <p>
                    <strong>телефон +7 (843) 258-33-12 </strong>
                    </p>
                </div>
                <div>
                    <p className="vremyaAndSvyaz">с 10.00 до 20.00 без выходных</p>
                    <p className="vremyaAndSvyaz">Связаться с нами »»</p>
                </div>
                </div>
                <div className="logo poluchitConsultant">
                <div>
                    <div>ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ</div>
                </div>
                </div>
            </div>
            <div>
                <div className="container">
                    <div>
                        <ul className="navigate">
                            <li />
                            <li>Главная</li>
                            <li>\ Подбор тура</li>
                        </ul>
                    </div>
                    <h1>ПОДБОР ТУРА</h1>
                    <p>
                        Настройте<strong> туры и сортировки </strong>по своим предпочтениям, по
                        количеству взрослых и детей, чтобы подобрать путевку по вашему бюджету,
                        выберите диапазон цен, который вам подходит, направление отдыха
                        (страну), конкретную дату вылета, количество звезд отеля и питание. Это
                        поможет сузить выбор и найти наиболее подходящие именно вам варианты.
                    </p>
                </div>
                <div className="container">

                    <TourSearchForm onSearch={handleSearchTours}/>

                    <PartAfterFilters />

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                            Загрузка отелей...
                        </div>
                    ) : (
                        <DisplayTours tours={filteredTours} />
                    )}

                    <PartAfterToursCards />
                    
                </div>
                <Footer />
            </div>
        </>
    );
}

export default Tours;