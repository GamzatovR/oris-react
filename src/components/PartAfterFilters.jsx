import strelki from "../assets/StrelkiUpDown.svg"
import secondStrelki from "../assets/SecondStrelki.svg"
import SendIcon from "../assets/SendIcons.svg"
import Globus from "../assets/Globus.svg"
import Eye from "../assets/Eye.svg"
import Location from "../assets/Location.svg"
import StrelkaOnRight from "../assets/StrelkaOnRight.svg"

function PartAfterFilters() {
    return(
        <>
            <div className="OneLine">
                <button className="buttons">
                    <img className="globus" src={strelki}></img>
                    <label>По цене</label>
                </button>

                <button className="buttons">
                    <img className="globus" src={secondStrelki}></img>
                </button>

                <button className="buttons">
                    <img className="globus" src={SendIcon}></img>
                </button>

                <button className="buttons">
                    <img className="globus" src={Globus}></img>
                    <label>Туроператоры</label>
                </button>

                <div className="rashirenye"></div>
                
                <button className="buttons">
                    {/*<img  src={Eye}></img>*/}
                    <img className="eye" src={Eye}></img>
                    <label>Следить за ценой</label>
                </button>
            </div>
            <div className="JustNardoGrayPart">
                <button className="buttons notJustButtons">
                    <label>Сгруппировать по курортам</label>
                </button>
                <button className="buttons notJustButtons">
                    <img className="eye" src={Location}></img>
                    <label>На карте</label>
                </button>
            </div>
            <div className="JustBluePart">
                <div>
                    <label className="InBluePart">Не знаете какой отель выбрать ?</label><br></br>
                    Посмотрите готовые выборки от наших менеджеров!
                </div>
                <div className="StrelkaInCircle">
                    <img className="globus" src={StrelkaOnRight}></img>
                </div>
            </div>
        </>
    )
}
export default PartAfterFilters;