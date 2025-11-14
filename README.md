# 🚀 High RPS Spring Boot Service + k6 Load Test

This project demonstrates a **Spring Boot WebFlux REST API** capable of handling **high request rates**, along with a **k6-based load test** to simulate up to **10,000 requests per second** locally.

---

## 🧩 Tech Stack

- **Backend:** Spring Boot (WebFlux, Reactive)
- **Language:** Java 17+
- **Build Tool:** Maven
- **Load Testing:** [Grafana k6](https://k6.io)
- **Containerization (optional):** Docker

---

## 📁 Project Structure
```
.
├── pom.xml
├── README.md
├── src
│   ├── main
│   │   ├── java/com/example/highrps/…
│   │   └── resources/application.yml
│   └── loadTest
│       └── load-10k.js
└── target/
```
## ⚙️ Prerequisites

Before running locally, make sure you have the following installed:

- 🧰 **Java 17+**
- 🧱 **Maven 3.8+**
- 🔬 **k6 (latest version)**
- 🐳 **Docker (optional)** for containerized runs

---

## 🏗️ Build and Run the Application

### ▶️ Option 1: Run via Maven

```bash
mvn clean package -DskipTests
java -jar target/highrps-0.0.1-SNAPSHOT.jar

curl http://localhost:8080/hello

brew install k6

k6 run src/loadTest/load-10k.js
