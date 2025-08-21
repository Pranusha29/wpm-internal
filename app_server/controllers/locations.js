/* GET 'home' page */

const homelist = (req, res) => {

res.render('index', { title: 'Digitizing Health Centre Appointments and Records_23eg106a23' });

};

/* GET 'Location info' page */

const locationInfo = (req, res) => {

res.render('index', { title: 'Digitizing Health Centre Appointments and Records' });

};

/* GET 'Add review' page */

const addReview = (req, res) => {

res.render('index', { title: 'Add review' });

};

module.exports = {

homelist,

locationInfo,

addReview

};
