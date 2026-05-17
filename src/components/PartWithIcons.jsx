import Plyazh from "../assets/plyazh.png";
import Lizhnik from "../assets/lizhnik.svg";
import Bus from "../assets/Bus.svg";
import Peoples from "../assets/peoples.png";
import Koktel from "../assets/koktel.svg";
import Hearth from "../assets/heart.svg";
import Packet from "../assets/packet.png";

const PartWithIcons = () => {
    // Структурированный массив данных
    const categories = [
        { id: 'beach', label: 'Море пляж', icon: Plyazh },
        { id: 'family', label: 'С детьми', icon: Peoples },
        { id: 'walks', label: 'Прогулки', icon: Packet },
        { id: 'parties', label: 'Вечеринки', icon: Koktel },
        { id: 'excursions', label: 'Экскурсии', icon: Bus },
        { id: 'ski', label: 'Горные лыжи', icon: Lizhnik },
        { id: 'treatment', label: 'Лечение', icon: Hearth }
    ];

    return (
        <div className="barContainer">
            {categories.map((item) => (
                <div 
                    key={item.id} 
                    className="categoryItem"
                    onClick={() => console.log(`Выбрано: ${item.label}`)} // Заглушка под будущую логику фильтрации
                >
                    <img 
                        src={item.icon} 
                        alt={item.label} 
                        className="icon" 
                    />
                    <span className="label">
                        {item.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default PartWithIcons;