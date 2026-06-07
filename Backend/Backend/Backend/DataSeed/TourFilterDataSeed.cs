using Backend.Models;
using System.Text.Json.Serialization;

namespace Backend.DataSeed
{
    public static class TourFilterDataSeed
    {
        public static readonly List<TourFilter> Filters =
        [
            new TourFilter
            {
                Id = "departure",
                Type = "select",
                Label = "Город вылета",
                Placeholder = "Выберите город",
                DefaultValue = "",
                Options =
                [
                    new TourFilterOption { Value = "kazan", Label = "Казань" },
                    new TourFilterOption { Value = "moscow", Label = "Москва" },
                    new TourFilterOption { Value = "spb", Label = "Санкт-Петербург" }
                ]
            },
            new TourFilter
            {
                Id = "country",
                Type = "select",
                Label = "Страна",
                Placeholder = "Выберите страну",
                DefaultValue = "",
                Options =
                [
                    new TourFilterOption { Value = "turkey", Label = "Турция" },
                    new TourFilterOption { Value = "egypt", Label = "Египет" },
                    new TourFilterOption { Value = "thailand", Label = "Тайланд" }
                ]
            },
            new TourFilter
            {
                Id = "tourists",
                Type = "range_slider",
                Label = "Туристы",
                Min = 1,
                Max = 6,
                DefaultValue = 1
            },
            new TourFilter
            {
                Id = "hotel_stars",
                Type = "rate",
                Label = "Класс отеля",
                DefaultValue = 0
            },
            new TourFilter
            {
                Id = "cities",
                Type = "checkbox_group",
                Label = "Курорты",
                DefaultValue = new List<string>(),
                Options =
                [
                    new TourFilterOption { Value = "Alanya", Label = "Аланья" },
                    new TourFilterOption { Value = "Istanbul", Label = "Стамбул" }
                ]
            },
            new TourFilter
            {
                Id = "budget",
                Type = "range_input",
                Label = "Бюджет (РУБ)",
                DefaultValue = new RangeValue
                {
                    From = 0,
                    To = 0
                }
            },
            new TourFilter
            {
                Id = "hotel_type",
                Type = "select",
                Label = "Тип отеля",
                DefaultValue = "any",
                Options =
                [
                    new TourFilterOption { Value = "any", Label = "Любой" },
                    new TourFilterOption { Value = "hotel", Label = "Отель" },
                    new TourFilterOption { Value = "resort", Label = "База отдыха" },
                    new TourFilterOption { Value = "guesthouse", Label = "Гостевой дом" },
                    new TourFilterOption { Value = "apartments", Label = "Апартаменты" },
                    new TourFilterOption { Value = "villa", Label = "Вилла" },
                    new TourFilterOption { Value = "hostel", Label = "Хостел" }
                ]
            },
            new TourFilter
            {
                Id = "pitanie",
                Type = "select",
                Label = "Питание",
                DefaultValue = "",
                Options =
                [
                    new TourFilterOption { Value = "", Label = "Любое" },
                    new TourFilterOption { Value = "On", Label = "Включено" },
                    new TourFilterOption { Value = "Off", Label = "Не включено" }
                ]
            },
            new TourFilter
            {
                Id = "extended_filters",
                Type = "select",
                Label = "Расширенные фильтры",
                DefaultValue = "Первая линия",
                Options =
                [
                    new TourFilterOption { Value = "first_line", Label = "Первая линия" },
                    new TourFilterOption { Value = "sand_beach", Label = "Песчанный пляж" },
                    new TourFilterOption { Value = "private_beach", Label = "Свой пляж" },
                    new TourFilterOption { Value = "guaranteed_seats", Label = "Гарантия мест" }
                ]
            },
            new TourFilter
            {
                Id = "hotels_search",
                Type = "search_list_file",
                Label = "Список отелей",
                DefaultValue = new List<object>()
            },
            new TourFilter
            {
                Id = "only_charter",
                Type = "checkbox",
                Label = "Только чартер",
                DefaultValue = false
            },
            new TourFilter
            {
                Id = "hotel_guarantee",
                Type = "checkbox",
                Label = "Гарантия мест в отеле",
                DefaultValue = false
            }
        ];
    }
    public class RangeValue
    {
        [JsonPropertyName("from")]
        public int? From { get; set; }

        [JsonPropertyName("to")]
        public int? To { get; set; }
    }
}
