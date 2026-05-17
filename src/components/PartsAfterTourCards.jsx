import China from "../assets/China.jpg"
import OAE from "../assets/OAE.jpg"
import Egypt from "../assets/Egypt.jpg"
import Tailand from "../assets/tailand.jpg"
import Turkish from "../assets/turkish.jpg"
import WhiteStrelkaOnRight from "../assets/WhiteStrelkaOnRight.svg"
import Flags from "../assets/flags-big.png"
import SliderInPartsAfterTourCards from "./SliderInPartsAfterTourCards"
import PartWithIcons from "./PartWithIcons"
import PartWithCalendar from "./PartWithCalendar"
import CountryCard from "./CountryCard"

function PartAfterToursCards(){
    return (
      <>
        <div className="help-banner">
          <h3 className="help-banner__text">Нужна помощь в подборе тура?</h3>
          <button className="help-banner__button" type="button">
            Оставить заявку
          </button>
        </div>

        <hr className="line" />

        <div className="naytiDiv">
          <button className="help-banner__button search-banner__button">
            Найти больше туров
          </button>
        </div>

        <div className="justHren">
          <p>
            Только актуальная стоимость и реальные отзывы туристов. Подбор
            осуществляется по большому количеству систем бронирования и лучшим
            направлениям отдыха в сезоне 2026 года.
            Поможем найти выгодные цены и показывать их вам. Скрытые скидки на
            путевки и отели 3* - 4* - 5* звёзд. Экономим вам на путешествиях до
            20%.
          </p>
          <h2>Поиск путевок из Казани</h2>
          <p>
            Онлайн поиск туров по базам всех туроператоров с вылетом из Казани
            поможет найти и сравнить различные предложения всего за несколько
            кликов. Сравниваем цены и предложения по крупнейшим агентствам
            бронирования, так и по локальным небольшим системам и официальным
            сайтам ТО.
          </p>
        </div>
        <SliderInPartsAfterTourCards />
        
        <PartWithIcons />

        <PartWithCalendar />

        <CountryCard />
        
        <div className="seredina">
          <button className="help-banner__button bolsheCountry">
            ПОКАЗАТЬ БОЛЬШЕ СТРАН
          </button>
        </div>
      </>
    );
}

export default PartAfterToursCards;