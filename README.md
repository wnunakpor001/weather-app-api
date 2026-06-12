# 🌤️ Weather App API

A simple and scalable Weather API built with **Node.js** and **Express.js**. The API fetches real-time weather data and returns it in a clean JSON format.

This project follows a modular architecture using controllers, routes, and services, making it easy to maintain and extend.

---

## 🚀 Features

- Get current weather information by city
- RESTful API design
- Modular project structure
- Environment variable support with `.env`
- Easy deployment to Render or Railway
- Clean and maintainable codebase

---

## 📂 Project Structure

```
weather-app-api/
│
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
│
├── src/
│   ├── controllers/
│   │   └── weatherController.js
│   ├── routes/
│   │   └── weather.js
│   ├── services/
│   │   └── weatherService.js
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

---

## 🛠️ Built With
- HTML
- CSS
- Node.js
- Express.js
- JavaScript
- REST API
- dotenv
- Weather API Service

---

## 📥 Installation

### Clone the repository

```bash
git clone https://github.com/wnunakpor001/weather-app-api.git
```

### Move into the project folder

```bash
cd weather-app-api
```

### Install dependencies

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=3000
WEATHER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual weather API key.

---

## ▶️ Running the Project

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

If using nodemon:

```bash
npm run dev
```

The server will run on:

```
http://localhost:3000
```

---

## 📡 API Endpoint

### Get Weather

```http
GET /api/weather?city=Accra
```

### Example Request

```
http://localhost:3000/api/weather?city=Accra
```

### Example Response

```json
{
  "city": "Accra",
  "temperature": 29,
  "condition": "Cloudy",
  "humidity": 78,
  "windSpeed": 12
}
```

---

## 🌍 Deployment

This project is ready to be deployed on:

- Render
- Railway

After deployment, update this section with your live URL.

Example:

```
https://your-app-name.onrender.com
```

or

```
https://your-app-name.up.railway.app
```

---

## 🔒 Security

Make sure your `.gitignore` file includes:

```gitignore
node_modules
.env
```

Never expose your API keys in a public repository.

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 👨‍💻 Author

- **Wisdom Nunakpor**
- **Student @ University of Ghana, Legon**
- **BSc. Mathematical Science**
- **Aspiring Backend Dev, Data Analyst and DevOps Engineer**


GitHub Repository:

https://github.com/wnunakpor001/weather-app-api

---

## ⭐ Support

If you like this project, consider giving it a **star** on GitHub.
