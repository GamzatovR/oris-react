using Backend.DataSeed;

namespace Backend
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.AddAuthorization();

            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();

            builder.Services.AddCors(options =>
            {
                options.AddPolicy("frontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod();
                    });
            });


            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseAuthorization();

            app.UseCors("frontend");


            app.MapGet("/api/tours", () =>
            {
                return Results.Ok(HotelDataSeed.Hotels);
            });

            // Один тур
            app.MapGet("/api/tours/{id:int}", (int id) =>
            {
                var hotel = HotelDataSeed.Hotels
                    .FirstOrDefault(x => x.Id == id);

                return hotel == null ? Results.NotFound() : Results.Ok(hotel);
            });

            app.MapGet("/api/tours/search",
            (
                string? departure,
                string? country,
                int? tourists,
                int? hotel_stars,
                string[]? cities,
                string[]? hotels,
                decimal? price_from,
                decimal? price_to,
                string? hotel_type,
                string? pitanie,
                bool? only_charter,
                bool? hotel_guarantee
            ) =>
            {

                var result = HotelDataSeed.Hotels.AsQueryable();


                if (!string.IsNullOrEmpty(departure))
                {
                    result = result.Where(x =>
                        x.DepartureCity.ToLower() ==
                        departure.ToLower());
                }


                if (!string.IsNullOrEmpty(country))
                {
                    result = result.Where(x =>
                        x.Country.ToLower() ==
                        country.ToLower());
                }


                if (tourists.HasValue)
                {
                    result = result.Where(x =>
                        x.MaxGuests >= tourists.Value);
                }


                if (hotel_stars.HasValue)
                {
                    result = result.Where(x =>
                        x.Stars == hotel_stars.Value);
                }


                if (cities != null && cities.Length > 0)
                {
                    result = result.Where(x =>
                        cities.Contains(x.City));
                }

                if (hotels is { Length: > 0 })
                {
                    var hotelSet = hotels
                        .Where(x => !string.IsNullOrWhiteSpace(x))
                        .ToHashSet(StringComparer.OrdinalIgnoreCase);

                    result = result.Where(x => hotelSet.Contains(x.Title));
                }


                if (price_from.HasValue)
                {
                    result = result.Where(x =>
                        x.Price >= price_from.Value);
                }


                if (price_to.HasValue)
                {
                    result = result.Where(x =>
                        x.Price <= price_to.Value);
                }


                if (!string.IsNullOrEmpty(hotel_type) && hotel_type != "any")
                {
                    result = result.Where(x =>
                        x.HotelType.ToLower() ==
                        hotel_type.ToLower());
                }


                if (!string.IsNullOrEmpty(pitanie))
                {
                    if (pitanie == "On")
                    {
                        result = result.Where(x =>
                            x.FullBoard);
                    }

                    if (pitanie == "Off")
                    {
                        result = result.Where(x =>
                            !x.FullBoard);
                    }
                }


                if (only_charter == true)
                {
                    result = result.Where(x =>
                        x.Charter);
                }


                if (hotel_guarantee == true)
                {
                    result = result.Where(x =>
                        x.GuaranteedRoom);
                }


                return Results.Ok(result.ToList());

            });


            app.Run();
        }
    }
}
