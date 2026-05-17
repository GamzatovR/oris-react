import Turkish from "../assets/SecondTurkish.jpg";
import China from "../assets/SecondChina.jpg";
import Egypt from "../assets/SecondEgypt.jpg";
import Thailand from "../assets/SecondThailand.jpg";
import UnitedAE from "../assets/OAE.jpg";
import Sun from "../assets/Sun.svg";
import Kaplya from "../assets/A_Drop.svg";

const CountryCard = () => {
    // Массив объектов со всеми свойствами стран
    const countries = [
        {
            id: 'tr',
            name: 'Турция',
            price: '27 437',
            airTemp: '+25',
            waterTemp: '+20',
            bgImage: Turkish,
            desc: 'Турция — страна живой культуры и древних цивилизаций. Здесь удивительным образом сочетается расслабляющая атмосфера пляжного отдыха, оживленная ночная жизнь, дружелюбие и гостеприимство местного населения, древняя история и развитая инфраструктура курортов.'
        },
        {
            id: 'eg',
            name: 'Египет',
            price: '31 261',
            airTemp: '+30',
            waterTemp: '+20',
            bgImage: Egypt,
            desc: 'Египет — страна с длинной и захватывающей историей. Большая часть ее территории покрыта пустыней, вся жизнь протекает на берегах великого Нила, побережьях Средиземного и Красного морей. Жаркий климат, теплое море, памятники древности, развитая туристическая инфраструктура — залог популярности Египта.'
        },
        {
            id: 'th',
            name: 'Таиланд',
            price: '33 269',
            airTemp: '+25',
            waterTemp: '+29',
            bgImage: Thailand,
            desc: 'Таиланд — страна, путешествие по которой оставит в памяти только лучшие воспоминания. Туры в Таиланд — это огромное количество буддийских храмов, коралловых рифов, превосходных цветов, экзотических фруктов и благовоний. Здесь бережно хранят древние буддийские традиции и культуру и в то же время быстро реагируют на изменения в современном мире.'
        },
        {
            id: 'uae',
            name: 'ОАЭ',
            price: '49 014',
            airTemp: '+36',
            waterTemp: '+27',
            bgImage: UnitedAE,
            desc: 'Объединённые Арабские Эмираты — государство на Аравийском полуострове. Богатая страна с удивительными достопримечательностями, роскошными отелями, высочайшими небоскрёбами, белоснежными пляжами. Путешественники стремятся сюда за насыщенным отдыхом, восточным колоритом и высококлассным сервисным обслуживанием.'
        },
        {
            id: 'cn',
            name: 'Китай',
            price: '53 993',
            airTemp: '+29',
            waterTemp: '+22',
            bgImage: China,
            desc: 'Отдых в Китае прекрасен всем: длинные пляжи и первоклассные отельные комплексы Хайнаня, так любимая многими уютная азиатская специфика в любой сфере, и, конечно же, невероятно низкие цены на все.'
        }
    ];

    // Статичный список категорий (тегов) для левой стороны изображения
    const tags = [
        "Море пляж",
        "Горные лыжи",
        "Экскурсии",
        "Вечеринки",
        "С детьми",
        "Прогулки",
        "Лечение"
    ];

    return (
        <div className="country-list-container">
            {countries.map((country) => (
                <div key={country.id} className="country-card">
                    
                    {/* Верхний контентный блок */}
                    <div className="card-header">
                        <div className="header-left">
                            <div className="title-row">
                                <h2 className="country-name">{country.name}</h2>
                                <div className="weather-info">
                                    <div className="weather-item air">
                                        <img src={Sun} alt="Воздух" className="weather-icon" />
                                        <span>{country.airTemp}</span>
                                    </div>
                                    <div className="weather-item water">
                                        <img src={Kaplya} alt="Вода" className="weather-icon" />
                                        <span>{country.waterTemp}</span>
                                    </div>
                                </div>
                            </div>
                            <p className="country-desc">{country.desc}</p>
                        </div>

                        <div className="header-right">
                            <div className="price-box">
                                от <span>{country.price}</span> РУБ
                            </div>
                            <button type="button" className="more-button">
                                Подробнее
                            </button>
                        </div>
                    </div>

                    {/* Нижний графический блок */}
                    <div 
                        className="card-image-block" 
                        style={{ backgroundImage: `url(${country.bgImage})` }}
                    >
                        <div className="tags-overlay-stack">
                            {tags.map((tag, idx) => (
                                <div key={idx} className="tag-item">
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            ))}
        </div>
    );
};

export default CountryCard;