import Flags from "../assets/Flagi.png";
import BigWhatsApp from "../assets/whatsapp.png"
import OnlyWhatsApp from "../assets/OnlyWhatsapp.svg"
import OnlyVk from "../assets/OnlyVK.svg"
import OnlyTelegram from "../assets/telegram-svgrepo-com.svg"
import OnlyMax from "../assets/Max_logo_black.svg"

function Footer() {
    // Данные стран, цен и позиций флагов в спрайте по макету
    const countriesData = [
        { id: 1, name: 'Россия', price: '15 415 руб', flagPos: '0px -1196px' },
        { id: 2, name: 'Абхазия', price: '16 785 руб', flagPos: '0px -1170px' },
        { id: 3, name: 'Турция', price: '28 120 руб', flagPos: '0px -78px' },
        { id: 4, name: 'Египет', price: '33 961 руб', flagPos: '0px 0px' },
        { id: 5, name: 'Таиланд', price: '39 366 руб', flagPos: '0px -26px' },
        { id: 6, name: 'ОАЭ', price: '44 618 руб', flagPos: '0px -208px' },
        { id: 7, name: 'Китай', price: '54 149 руб', flagPos: '0px -312px' },
        { id: 8, name: 'Вьетнам', price: '59 245 руб', flagPos: '0px -390px' },
        { id: 9, name: 'Казахстан', price: '60 707 руб', flagPos: '0px -2002px' }
    ];

    const handleScrollTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
      <footer className="footer">
        <div className="container">
          <div className="footer-info">
            Во все туры Pegas Touristik входит перелёт из Казани, проживание,
            питание, страховка и трансфер.
          </div>
          <div className="actualPrice">Актуальные цены на отдых</div>

          {/* Сетка карточек */}
          <div className="MinPriceForCountryes">
            {countriesData.map((country) => (
              <div key={country.id} className="country-price-card">
                {/* Флаг из спрайта */}
                <div
                  className="country-flag"
                  style={{
                    backgroundImage: `url(${Flags})`,
                    backgroundPosition: country.flagPos,
                  }}
                />
                {/* Контент: Название + Цена */}
                <div className="country-card-info">
                  <span className="country-card-name">{country.name}</span>
                  <span className="country-card-price">
                    {country.price}
                    <span className="arrow-svg">&gt;</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="footer-contacts-container">
            {/* Верхняя секция: Текстовый блок + Большой WhatsApp */}
            <div className="footer-main-row">
              <div className="footer-info-block">
                <p className="copyright">
                  © 2026 ТА Мастер Тур - туристическая компания
                </p>
                <p className="agency-title">
                  УПОЛНОМОЧЕННОЕ АГЕНТСТВО PEGAS TOURISTIK
                </p>

                <div className="credentials">
                  <p>
                    Электронная почта:{" "}
                    <a href="mailto:info@kzn-tour.ru">info@kzn-tour.ru</a>
                  </p>
                  <p>
                    Адрес: 420138 город Казань, ул. Зорге, 66 ТЦ "Олимп", 3 этаж
                  </p>
                </div>

                <a href="#map" className="map-link">
                  Показать адрес на карте »»
                </a>

                <div className="phone-block">
                  Телефон: <a href="tel:+79662504430">+7 (966) 250-44-30</a>
                </div>
              </div>

              {/* Большой брендированный WhatsApp справа */}
              <div className="footer-whatsapp-large">
                <a
                  href="https://wa.me/79662504430"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={BigWhatsApp}
                    alt="Написать в WhatsApp"
                    className="whatsapp-big-img"
                  />
                </a>
              </div>
            </div>

            {/* Нижняя секция: Соцсети + Наверх */}
            <div className="footer-bottom-row">
              <div className="social-media-block">
                <span className="social-title">МЫ В СОЦСЕТЯХ</span>
                <div className="social-icons">
                  <a href="#whatsapp" className="icon-link">
                    <img src={OnlyWhatsApp} alt="WhatsApp" />
                  </a>
                  <a href="#vk" className="icon-link">
                    <img src={OnlyVk} alt="VK" />
                  </a>
                  <a href="#telegram" className="icon-link">
                    <img src={OnlyTelegram} alt="Telegram" />
                  </a>
                  <a href="#instagram" className="icon-link">
                    <img src={OnlyMax} alt="Instagram" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="scroll-top-btn"
                onClick={handleScrollTop}
              >
                Наверх ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    );
}

export default Footer;