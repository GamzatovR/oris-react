function HotelCard( { hotel } ){
    return (
        <div className="hotel-card">
          <div
            className="hotel-image"
            style={{
              backgroundImage: `url(${hotel.image_url})`,
            }}
          ></div>

          <div className="hotel-content">
            <div className="hotel-header">
              <div className="starHotel">
                {"⭐".repeat(hotel.stars)}
              </div>

              <div className="titleHotel">
                {hotel.title}
              </div>
            </div>

            <div className="adres">
              {hotel.address}
            </div>

            <div className="opisanieAndRating">
              <div className="ratings">
                {hotel.rating}
              </div>

              <p>
                {hotel.description}
              </p>
            </div>

            <div className="downPolosa">
                <div className="ovaly">
                    <div className="odinOval">ОБ ОТЕЛЕ</div>
                    <div className="odinOval">ОТЗЫВЫ</div>
                    <div className="odinOval">КАРТА</div>
                    <div className="odinOval">НОМЕРА</div>
                    <div className="odinOval like">♡</div>
                </div>

                <div className="Price">
                    <div className="MinimalPrice">{hotel.price} ₽</div>

                    <div className="arrow">»</div>
              </div>
            </div>
          </div>
        </div>
    )
}

export default HotelCard;