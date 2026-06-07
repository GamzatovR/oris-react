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
import { useState } from "react";
const Tours = () => {

    const { tours, loading } = useTours();
    const [filteredToursResult, setFilteredToursResult] = useState(tours);
    const handleSearch = (currentFiltersState) => {
        const result = filterTours(tours, currentFiltersState);
        setFilteredToursResult(result);
        
        console.log("Найденные отели:", result);
        // Здесь этот массив result ты можешь передавать дальше в компонент 
        // отображения карточек отелей под формой поиска.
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

                    <TourSearchForm onSearch={handleSearch}/>

                    <PartAfterFilters />

                    <DisplayTours tours={filteredToursResult} />

                    <PartAfterToursCards />
                    
                </div>
                <Footer />
            </div>
        </>
    );
}

export default Tours;