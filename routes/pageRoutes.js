const express = require("express");
const path = require("path");
const router = express.Router();

const page = (name) => (req, res) =>
  res.sendFile(path.join(__dirname, "..", "views", `${name}.html`));

router.get("/", page("index"));
router.get("/shirts", page("shirts"));
router.get("/shoes", page("shoes"));
router.get("/caps", page("caps"));
router.get("/feedback", page("feedback"));

module.exports = router;
