import { cities } from "../data";

const CityList = () => {
    return (
        <div className="corobka">

            <div className="scrollArea">
                <label className="item">
                <input type="checkbox" defaultChecked /> 
                <span>Любой курорт</span>
                </label>

                {cities.map((city) => (
                <div key={city} className="item">
                    <input type="checkbox" />
                    <span style={{ flexGrow: 1, marginLeft: '8px' }}>{city}</span>
                    <button style={{ border: 'none', background: '#f0f2f5', borderRadius: "50%", height: "20px", width: "20px" }}>+</button>
                </div>
                ))}
            </div>
        </div>
    );
}

export default CityList;