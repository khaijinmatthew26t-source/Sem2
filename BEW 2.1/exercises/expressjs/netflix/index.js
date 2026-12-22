const express = require(`express`);
const mongoose = require(`mongoose`);

const showRoutes = require("./routes/show_routes")

const app = express();
const PORT = 3001;

app.use("/shows", showRoutes)

mongoose
  .connect(
    "mongodb+srv://khaijinmatthew26t_db_user:BW0FspJm4kri7qpQ@b19-matthew.jmsgi7y.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongooseDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));
