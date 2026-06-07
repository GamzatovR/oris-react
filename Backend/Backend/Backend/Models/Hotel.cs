using System.Text.Json.Serialization;
namespace Backend.Models
{
    public class Hotel
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("address")]
        public string Address { get; set; } = string.Empty;

        [JsonPropertyName("stars")]
        public int Stars { get; set; }

        [JsonPropertyName("rating")]
        public double Rating { get; set; }

        [JsonPropertyName("full_board")]
        public bool FullBoard { get; set; }

        [JsonPropertyName("medical_insurance")]
        public bool MedicalInsurance { get; set; }

        [JsonPropertyName("transfer")]
        public bool Transfer { get; set; }

        [JsonPropertyName("max_guests")]
        public int MaxGuests { get; set; }

        [JsonPropertyName("total_rooms")]
        public int TotalRooms { get; set; }

        [JsonPropertyName("distance_to_airport")]
        public decimal DistanceToAirport { get; set; }

        [JsonPropertyName("phone")]
        public string Phone { get; set; } = string.Empty;

        [JsonPropertyName("website")]
        public string Website { get; set; } = string.Empty;

        [JsonPropertyName("built_year")]
        public string BuiltYear { get; set; } = string.Empty;

        [JsonPropertyName("city_id")]
        public int CityId { get; set; }

        [JsonPropertyName("price")]
        public decimal Price { get; set; }

        [JsonPropertyName("image_url")]
        public string ImageUrl { get; set; } = string.Empty;

        [JsonPropertyName("description")]
        public string Description { get; set; } = string.Empty;

        [JsonPropertyName("country")]
        public string Country { get; set; } = string.Empty;

        [JsonPropertyName("city")]
        public string City { get; set; } = string.Empty;

        [JsonPropertyName("departure_city")]
        public string DepartureCity { get; set; } = string.Empty;

        [JsonPropertyName("hotel_type")]
        public string HotelType { get; set; } = string.Empty;

        [JsonPropertyName("charter")]
        public bool Charter { get; set; }

        [JsonPropertyName("guaranteed_room")]
        public bool GuaranteedRoom { get; set; }
    }
}
