const db = require('mongoose');

db.connect('mongodb+srv://engineerabusayed1_db_user:eyprFAfKEivAw1Ra@cluster0.gvqxwrp.mongodb.net/?', {
    
    useNewUrlParser: true, 
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

module.exports = db;


