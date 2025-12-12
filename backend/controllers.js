const db = require("./db");
const { search } = require("./routes");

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
    },

    list(req , res) {
        const entries = db.prepare("SELECT * FROM diary ORDER BY id DESC").all();
        res.json(entries);
    },

    search(req, res) {
        const {date, month, year, category} = req.query;
        
        if (!date && !month && !year && !category){

            return res.json({message:'Please enter atleast one search'});
        }


        let query = "SELECT * FROM diary WHERE 1=1";
        let params = [];

        if (date){
            query += " AND date = ?";
            params.push(date);
        }
        if (month) {

            query += " AND strftime('%m', date) = ?";
            params.push(month);
        }

        if (year) {

            query += " AND strftime('%Y', date) = ?";
            params.push(year);
        }
        if (category) {
            query += " AND category = ?";
            params.push(category);
        }
        const results = db.prepare(query).all(params);
        res.json(results);
        
    }
};