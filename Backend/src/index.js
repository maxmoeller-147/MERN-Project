const PORT = process.env.PORT || 3000;

const { dbConnect } = require("./database/connectionManager.js");
const { server } = require("./server.js");

// Connect to the database before starting the HTTP server
dbConnect().then(() => {
  server.listen(PORT, () => {
    console.log(`The server is running on port: ${PORT}`);
  });
});
