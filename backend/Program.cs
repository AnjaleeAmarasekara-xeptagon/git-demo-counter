var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowFrontend");

int count = 0;

app.MapGet("/", () => "Git Demo Counter API is running.");

app.MapGet("/counter", () =>
{
    return Results.Ok(new { count });
});

app.MapPost("/counter/increase", () =>
{
    count++;
    return Results.Ok(new { count });
});

app.MapPost("/counter/decrease", () =>
{
    count--;
    return Results.Ok(new { count });
});

app.MapPost("/counter/reset", () =>
{
    count = 0;
    return Results.Ok(new { count });
});

app.Run();