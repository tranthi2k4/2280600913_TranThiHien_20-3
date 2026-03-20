var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
let mongoose = require("mongoose");
var inventoriesRouter = require("./routes/inventories");
var app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/inventories", inventoriesRouter);

mongoose.connect(
  "mongodb+srv://buoi-05:pEI1fejKtxZX0HPL@buoi-05.hqhuczl.mongodb.net/AssignmentDB?retryWrites=true&w=majority",
);

mongoose.connection.on("connected", function () {
  console.log("MongoDB connected");
});

mongoose.connection.on("disconnected", function () {
  console.log("MongoDB disconnected");
});

app.use("/", require("./routes/index"));
app.use("/api/v1/users", require("./routes/users"));
app.use("/api/v1/auth", require("./routes/auth"));
app.use("/api/v1/roles", require("./routes/roles"));
app.use("/api/v1/products", require("./routes/products"));
app.use("/api/v1/categories", require("./routes/categories"));

app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  res.status(err.status || 500);
  res.json({
    message: err.message,
    error: req.app.get("env") === "development" ? err : {},
  });
});

module.exports = app;
