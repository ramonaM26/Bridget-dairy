const express = require("express");
const router = express.Router();
const controller = require("./controllers");

// static html file
router.get("/diary.html", (req, res) => { 
    res.sendfiles("diary.html", { root: "public"});
});

// CRUD routes
router.post("/entry/create", controller.create);
router.post("/entry/update", controller.update);
router.post("/entry/delete", controller.delete);
router.get("/details", controller.view);
router.get("/entries", controller.list);
router.get('/search', controller.search);

module.exports = router;