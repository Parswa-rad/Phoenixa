const app = require("./app");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const port = process.env.PORT;

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Successfully Connect to Database");
})();

app.listen(port, "0.0.0.0", () => {
  console.log(`Server Running On Port ${port}`);
});
