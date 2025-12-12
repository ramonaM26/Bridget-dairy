const db = require("./db");

module.exports = {
    create(req, res) {
        const {title , content } = req.body;
        db.prepare("INSERT INTO diary ( title, content) VALUES (?, ?)").run(title, content);
        res.redirect("/diary.html");
    },

    update(req, res) {
        const { id,title , content } = req.body;
        db.prepare(" UPDATE diary SET title=?, content=? WHERE id=?").run(title, content, id);
        res.redirect("/diary.html");
    },

    delete(req, res) {
        const { id } = req.body;
        db.prepare("DELETE FROM WHERE id=?").run(id);
        res.redirect("/diary.html");
    },

    view(req, res) {
        const { id } = req.query;
        const entry = db.prepare("SELECT * FROM diary WHERE id=?").get(id);
        res.send(entry || { message: "Entry not found"});
    }
};