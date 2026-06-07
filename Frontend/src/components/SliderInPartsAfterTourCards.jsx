import React, { useState, useEffect } from 'react';

// Импорты картинок бэкграунда
import China from "../assets/China.jpg";
import OAE from "../assets/OAE.jpg";
import Egypt from "../assets/Egypt.jpg";
import Tailand from "../assets/tailand.jpg";
import Turkish from "../assets/turkish.jpg";

// Импорты иконок и спрайтов
import Flags from "../assets/flags-big.png";
import WhiteStrelkaOnRight from "../assets/WhiteStrelkaOnRight.svg";

const SliderInPartsAfterTourCards = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Массив с данными для слайдов
    const slides = [
        { id: 1, country: 'в ОАЭ', price: '45 319 РУБ', bg: OAE, flagPos: '0px -320px' },
        { id: 2, country: 'в Китай', price: '62 150 РУБ', bg: China, flagPos: '0px -480px' },
        { id: 3, country: 'в Таиланд', price: '78 400 РУБ', bg: Tailand, flagPos: '0px -40px' },
        { id: 4, country: 'в Египет', price: '55 900 РУБ', bg: Egypt, flagPos: '0px 0px' },
        { id: 5, country: 'в Турцию', price: '49 200 РУБ', bg: Turkish, flagPos: '0px -120px' }
    ];

    // Логика автопереключения каждые 5 секунд
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval); // Очистка таймера при размонтировании
    }, [slides.length]);

    return (
        <div className="slider-container">
            {/* Статичная плашка "Страны" */}
            <div className="badge-countries">Страны</div>

            {/* Рендеринг слайдов */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`slidesi ${index === currentIndex ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.bg})` }}
                >
                    <div className="slide-content">
                        <h2 className="slide-title">Туры из Казани</h2>
                        
                        <div className="slide-info-row">
                            {/* Флаг из спрайта */}
                            <div 
                                className="flag-sprite" 
                                style={{ 
                                    backgroundImage: `url(${Flags})`,
                                    backgroundPosition: slide.flagPos
                                }}
                            />
                            <span className="country-text">{slide.country}</span>
                            
                            {/* Кнопка с ценой */}
                            <a href="#order" className="price-button">
                                <span>{slide.price}</span>
                                <img src={WhiteStrelkaOnRight} alt="arrow" className="StrelkaInCircle arrow-icon" />
                            </a>
                        </div>
                    </div>
                </div>
            ))}

            {/* Пагинация */}
            <div className="slider-pagination">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`pagination-dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default SliderInPartsAfterTourCards;