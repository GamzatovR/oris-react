import { Link } from "react-router-dom";
import { tours } from "../../../data";
import logo from "../../../assets/logotype.png"
import domik from "../../../assets/domik.svg"
import "./style.css"
import Calendar from "../../calendar";
import NumOfTurist from "../../NumOfTurist";
import DisplayTours from "../../DisplayTours";
import CityList from "../../CityList";
import HotelsList from "../../HotelsList";
import StarsInFilters from "../../StarsInFilters";
import EnterBudget from "../../EnterBudget";
import SelectTypeHotel from "../../SelectTypeHotel";
import SelectPitanie from "../../SelectPitanie";
import SelectFilters from "../../SelectFilters";
import PartAfterFilters from "../../PartAfterFilters";
import PartAfterToursCards from "../../PartsAfterTourCards";
import Footer from "../../Footer";

const Tours = () => {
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
                    <div className="filters">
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
                            <div className="filter-group">
                                <label>Город вылета</label>
                                <select defaultValue=""  id="tour-departure" className="gruppa">
                                    <option value="">Выберите город</option>
                                    <option value="kazan">Казань</option>
                                    <option value="moscow">Москва</option>
                                    <option value="spb">Санкт-Петербург</option>
                                </select>
                            </div>
                            <div className="filter-group">
                                <label>Страна</label>
                                <select defaultValue="" id="tour-country" className="large-select gruppa">
                                    <option value="">Выберите страну</option>
                                    <option value="turkey">Турция</option>
                                    <option value="egypt">Египет</option>
                                    <option value="thailand">Тайланд</option>
                                </select>
                            </div>
                            <Calendar />
                            <NumOfTurist />
                        </div>
                        </div>
                        <div className="gray-part SearchingFormFlexBlock">
                            <div className="first-part SearchingFormColumnFlexBlock">
                                
                                <StarsInFilters />
                                
                                <CityList />
                                
                                <EnterBudget />
                            </div>
                            
                            <div className="second-part">
                                <div className="SearchingFormFlexBlock">
                                    
                                    <SelectTypeHotel />

                                    <SelectPitanie />

                                    <SelectFilters />
                                    
                                </div>
                                <HotelsList />
                                <div className="SearchingFormFlexBlock">
                                    <div className="svo obshee charter">
                                        Только чартер
                                        <input type="checkbox" />
                                    </div>
                                    <div className="svo obshee charter">
                                        Гарантия мест в отеле
                                        <input type="checkbox" />
                                    </div>
                                    <button id="searchToursBtn">Найти туры</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <PartAfterFilters />

                    <DisplayTours />

                    <PartAfterToursCards />
                    
                    

                </div>
                <Footer />
            </div>
        </>
    );
}

export default Tours;