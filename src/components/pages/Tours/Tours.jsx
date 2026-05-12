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
                <div className="container seredina">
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
                            <div className="stars obshee">
                            <label>Класс отеля</label>
                            <select id="hotel-stars" className="mnogoSelectov">
                                <option value="">Любое</option>
                                <option value={1}>⭐</option>
                                <option value={2}>⭐⭐</option>
                                <option value={3}>⭐⭐⭐</option>
                                <option value={4}>⭐⭐⭐⭐</option>
                                <option value={5}>⭐⭐⭐⭐⭐</option>
                            </select>
                            </div>
                            
                            <CityList />
                            
                            <div className="filter-group obshee">
                                <div className="budget-header" id="budgetToggle">
                                    💰 Бюджет
                                </div>
                                <div className="budget-body" id="budgetBody">
                                    <input type="number" id="budgetMin" placeholder="От" min={0} />
                                    <input type="number" id="budgetMax" placeholder="До" min={0} />
                                </div>
                            </div>
                        </div>
                        <div className="second-part">
                            <div className="SearchingFormFlexBlock">
                                <div className="typeHotel svo obshee">
                                    <label className="p">Тип отеля</label>
                                    <select id="type-Hotel" className="mnogoSelectov">
                                        <option>Любой</option>
                                        <option>Отель</option>
                                        <option>База отдыха</option>
                                        <option>Гостевой дом</option>
                                        <option>Апартаменты</option>
                                        <option>Вилла</option>
                                        <option>Хостел</option>
                                    </select>
                                </div>
                                <div className="pitanie svo obshee">
                                    <label className="p">Питание</label>
                                    <select id="hotel-pitanie" className="mnogoSelectov">
                                        <option value="">Любое</option>
                                        <option value="On">Включено</option>
                                        <option value="Off">Не включено</option>
                                    </select>
                                </div>
                                <div className="rating svo obshee">
                                    <label className="p">Рейтинг</label>
                                    <select id="ratingy" className="mnogoSelectov">
                                        <option value="">Любой</option>
                                        <option value={3.0}>3,0 и более</option>
                                        <option value="3.5">3,5 и более</option>
                                        <option value={4.0}>4,0 и более</option>
                                        <option value="4.5">4,5 и более</option>
                                    </select>
                                </div>
                                <div className="rashirennieFiltry svo obshee">
                                    <label className="p">Расширенные фильтры</label>
                                    <select id="shirokieFiltry" className="mnogoSelectov">
                                        <option>Первая линия</option>
                                        <option>Песчанный пляж</option>
                                        <option>Свой пляж</option>
                                        <option>Гарантия мест</option>
                                    </select>
                                </div>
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
                    <DisplayTours />
                </div>
            </div>
        </>
    );
}

export default Tours;