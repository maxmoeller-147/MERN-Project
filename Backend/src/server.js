
const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const helmet = require("helmet");
const cors = require("cors");
const { default: mongoose } = require("mongoose");
const userController = require("./controllers/UserController");
const profileController = require("./controllers/ProfileController");
const connectionController = require("./controllers/ConnectionController");
const roomChatController = require("./controllers/RoomChatController");
const multer = require("multer");
const path = require("path");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

dotenv.config();

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Middleware security settings
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: false,
  })
);

app.use(cookieParser());

// CORS configuration
const corsOption = {
  credentials: true,
  origin: [
    "http://localhost:5173",
    "https://DatingApp.com",
  ],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOption));

// JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Image storage
const storage = multer.diskStorage({
  destination: function (request, file, cb) {
    try {
      cb(null, "../src/public/uploads/");
    } catch (err) {
      console.log(err);
    }
  },
  filename: function (request, file, cb) {
    cb(null, file.fieldname + "-" + Date.now());
  },
});

// Root route
app.get("/", (request, response) => {
  response.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

// Initialize Socket.IO using the shared HTTP server
require("./sockets/websocket.js")(server);

// Database health check
app.get("/databaseHealth", (request, response) => {
  const databaseState = mongoose.connection.readyState;
  const databaseName = mongoose.connection.name;
  const databaseModels = mongoose.connection.modelNames();
  const databaseHost = mongoose.connection.host;

  response.json({
    readyState: databaseState,
    dbName: databaseName,
    dbModels: databaseModels,
    dbHost: databaseHost,
  });
});

// API routes
app.use("/users", userController);
app.use("/profiles", profileController);
app.use("/connection", connectionController);
app.use("/rooms", roomChatController);

// Error handler middleware
app.use((error, request, response, next) => {
  response.json({
    error: error.message,
  });
});

// 404 route
app.all(/.*/, (request, response) => {
  response.status(404).json({
    message: "Route not found in this API",
    targetPath: request.path,
  });
});

// Export the Express app and shared HTTP server
module.exports = {
  app,
  server,
  storage,
};

