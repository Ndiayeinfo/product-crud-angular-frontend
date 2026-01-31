# Configuration CORS pour l'API ASP.NET Core

Pour que l'application Angular puisse communiquer avec l'API ASP.NET Core, vous devez configurer CORS dans votre API.

## Configuration dans Program.cs ou Startup.cs

### Pour .NET 6+ (Program.cs)

```csharp
var builder = WebApplication.CreateBuilder(args);

// Ajouter les services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configuration CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
});

var app = builder.Build();

// Utiliser CORS
app.UseCors("AllowAngularApp");

// Configuration du pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

### Pour .NET 5 (Startup.cs)

```csharp
public void ConfigureServices(IServiceCollection services)
{
    services.AddControllers();
    
    // Configuration CORS
    services.AddCors(options =>
    {
        options.AddPolicy("AllowAngularApp",
            policy =>
            {
                policy.WithOrigins("http://localhost:4200")
                      .AllowAnyHeader()
                      .AllowAnyMethod()
                      .AllowCredentials();
            });
    });
}

public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
{
    if (env.IsDevelopment())
    {
        app.UseDeveloperExceptionPage();
        app.UseSwagger();
        app.UseSwaggerUI();
    }

    app.UseHttpsRedirection();
    
    // Utiliser CORS (IMPORTANT: avant UseRouting)
    app.UseCors("AllowAngularApp");
    
    app.UseRouting();
    app.UseAuthorization();
    app.UseEndpoints(endpoints =>
    {
        endpoints.MapControllers();
    });
}
```

## Notes importantes

1. **Ordre des middlewares** : `UseCors()` doit être appelé avant `UseRouting()` et `UseAuthorization()`

2. **Origines multiples** : Si vous déployez sur plusieurs environnements, vous pouvez spécifier plusieurs origines :
```csharp
policy.WithOrigins("http://localhost:4200", "https://votre-domaine.com")
```

3. **Développement** : Pour le développement, vous pouvez autoriser toutes les origines (⚠️ Ne pas utiliser en production) :
```csharp
policy.AllowAnyOrigin()
      .AllowAnyHeader()
      .AllowAnyMethod();
```

4. **HTTPS** : Si votre API utilise HTTPS et Angular HTTP, vous devrez peut-être accepter les certificats auto-signés en développement.
