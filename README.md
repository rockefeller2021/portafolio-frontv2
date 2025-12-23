# Portfolio Rafael Alvarado García

> Modern portfolio built with Angular 20+ (Zoneless) and Spring Boot 3.4+

## 🚀 Tech Stack

### Frontend

- **Angular 20+** - Zoneless architecture with Signals
- **Tailwind CSS v3** - Cyberpunk/Dark theme
- **SweetAlert2** - Custom alerts
- **TypeScript** - Strict mode

### Backend

- **Spring Boot 3.4+** - REST API
- **Spring Security + JWT** - Authentication
- **MySQL** - Database
- **Java 21+** - LTS version

## 🎨 Features

- ✨ Cyberpunk/Minimalist Dark design
- 🔐 JWT authentication with admin panel
- 📝 Blog management system
- 💼 Portfolio showcase
- 📧 Contact form
- 🖥️ Interactive terminal emulator
- 📱 Fully responsive

## 🛠️ Local Development Setup

### Prerequisites

- Node.js 18+
- Java 21+
- MySQL 8+
- Maven 3.8+

### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Navigate to `http://localhost:4200/`

### Backend Setup

1. **Create MySQL database:**

```sql
CREATE DATABASE portfolio_db;
```

2. **Create `application-dev.properties`** in `portfolio-backend/src/main/resources/`:

```properties
# Development MySQL Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

# JWT Configuration
jwt.secret=YOUR_JWT_SECRET_MIN_256_BITS
jwt.expiration=86400000

# CORS Configuration
cors.allowed-origins=http://localhost:4200

# Logging
logging.level.com.rafaelalvarado.portfolio=DEBUG
```

3. **Run backend:**

```bash
cd portfolio-backend
mvn spring-boot:run
```

Backend will be available at `http://localhost:8080/api`

### Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`

> [!WARNING]
> Change these credentials in production!

## 📦 Production Build

### Frontend

```bash
ng build --configuration production
```

### Backend

```bash
cd portfolio-backend
mvn clean package
```

## 🔒 Security Notes

- Never commit `application-dev.properties` (already in .gitignore)
- Use environment variables for production credentials
- Change JWT secret in production
- Update CORS origins for your domain

## 📚 Project Structure

```
portfolio-rafael/
├── src/                          # Angular frontend
│   ├── app/
│   │   ├── core/                # Services, guards, interceptors
│   │   ├── shared/              # Reusable components
│   │   └── features/            # Feature modules
│   └── styles/                  # Global styles
│
└── portfolio-backend/           # Spring Boot backend
    └── src/main/java/com/rafaelalvarado/portfolio/
        ├── config/              # Security, CORS
        ├── controller/          # REST endpoints
        ├── service/             # Business logic
        ├── repository/          # Data access
        ├── entity/              # JPA entities
        ├── dto/                 # Data transfer objects
        ├── security/            # JWT implementation
        └── exception/           # Exception handling
```

## 🚀 Deployment

See [deployment guide](docs/deployment.md) for instructions on deploying to:

- Frontend: Firebase Hosting
- Backend: Google Cloud Run
- Database: Aiven MySQL (free tier)

## 📄 License

This project is private and proprietary.

## 👤 Author

**Rafael Alvarado García**

- GitHub: [@rockefeller2021](https://github.com/rockefeller2021)
