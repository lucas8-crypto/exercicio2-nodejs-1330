const express = require("express")
const app = express();
const controller = require("./controller/controller")

app.use("/", controller)

const PORT = 3027;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

