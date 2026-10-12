const router = require("express").Router();
const userRouter = require("./users");
const itemRouter = require("./clothingitems");
const { NOT_FOUND } = require("../utils/errors");
const { createUser, login } = require("../controllers/users");
const auth = require("../middlewares/auth");

router.post("/signin", login); // public
router.post("/signup", createUser); // public

router.use("/items", itemRouter);
router.use("/users", auth, userRouter);

router.use((req, res) => {
  res.status(NOT_FOUND).send({ message: "Requested resource not found" });
});

module.exports = router;
