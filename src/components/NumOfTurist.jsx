import { useState } from "react";

function NumOfTurist() {

    const [quantity, setQuantity] = useState(1);

    

    return (
        <div className="filter-group">
            <label>
                Туристы: <span id="touristCount">{quantity}</span>
            </label>
            <input
                type="range"
                min={1}
                max={6}
                value={quantity}
                onChange={(num) => setQuantity(num.target.value)}
                className="tourists-slider gruppa"
            />
        </div>
    );
}

export default NumOfTurist;