import { useEffect, useRef, useState } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { Russian } from "flatpickr/dist/l10n/ru";

function Calendar() {

  const [nights, setNights] = useState(0);

  const inputRef = useRef(null);

  useEffect(() => {
    flatpickr(inputRef.current, {
      mode: "range",
      dateFormat: "d.m.Y",
      locale: Russian,
      minDate: "today",

      onChange: function (selectedDates) {
        if (selectedDates.length === 2) {
          const startDate = selectedDates[0];
          const endDate = selectedDates[1];

          const diffInMs = endDate - startDate;

          const diffInDays = Math.floor(
            diffInMs / (1000 * 60 * 60 * 24)
          );

          setNights(diffInDays);
        } else {
          setNights(0);
        }
      }
    });
  }, []);

  return (
    <>
      <div className="filter-group">
        <label>Даты вылета</label>

        <input
          ref={inputRef}
          type="text"
          className="date-input gruppa"
          placeholder="Выберите даты"
        />
      </div>

      <div className="filter-group nights">
        <label>Количество ночей:</label>

        <div className="nights-result gruppa">
          <span id="nightsCount">{nights}</span> ночей
        </div>

        <small style={{ color: "#666", fontSize: "8px" }}>
          *Количество рассчитывается автоматически
        </small>
      </div>
    </>
  );
}

export default Calendar;