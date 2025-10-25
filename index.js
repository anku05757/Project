var express = require("express")
var cors = require("cors")
var Connection = require("./Connection")
var User = require("./Models/User")
var app = express()

app.use(cors())
app.use(express.json())

Connection()

app.post("/createUser", async (req, resp) => {
    var obj = {
        "Name": req.body.Name,
        "Phone": req.body.Phone,
        "City": req.body.City || null
    }
    if (obj.Name && obj.Phone) {
        var newUser = await User.create(obj) 
        resp.status(201).send({ message: "Inserted Successfully", data: newUser })
    } else {
        resp.status(404).send({ message: "Name and Phone fields are required" })
    }
})

app.get("/getAllUsers", async (req, resp) => {
    var data = await User.find()
    if (data.length == 0) {
        resp.status(404).send({ message: "User Collection is empty" })
    } else {
        resp.status(202).send({ message: "Data Fetched successfully!", "data": data })
    }
})

app.delete("/deleteUser/:id", async (req, resp) => {
    var id = req.params.id
    if (id) {
        if (mongoose.isValidObjectId(id)) {
            var existingUser = await User.findOne({ _id: id })
            if (existingUser) {
                var data = await User.deleteOne({ _id: id })
                resp.status(202).send({ message: "Deleted successfully", "data": data })
            } else {
                resp.status(404).send({ message: "This user does not exists in our collection" })
            }
        } else {
            resp.status(400).send({ message: "Invalid User id" })
        }
    } else {
        resp.status(404).send({ message: "User id not found" })
    }
})

app.put("/update/:id", async (req, resp) => {
    var id = req.params.id
    var obj = req.body
    if (obj.Name && obj.Phone) {
        var data = await User.updateOne({ _id: id }, { $set: obj })
        resp.send(data)
    } else {
        resp.send("Name and Phone fields are required")
    }
})



var PORT = 4000
app.listen(PORT, () => {
    console.log("Server Started At:" + PORT)
})
