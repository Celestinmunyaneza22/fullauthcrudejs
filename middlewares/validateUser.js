// module.exports = (req, res, next) => {
//     const { name, email } = req.body;

//     if (!name || name.trim().length < 3) {
//         return res.status(400).send('Name must be at least 3 characters');
//     }

//     const emailRegex = /^\S+@\S+\.\S+$/;
//     if (!email || !emailRegex.test(email)) {
//         return res.status(400).send('Invalid email address');
//     }

//     next();
// };

export default (req, res, next) => {
    const { name, email } = req.body;

    if (!name || name.length < 3) {
        return res.status(400).send('Name too short');
    }

    if (!email || !email.includes('@')) {
        return res.status(400).send('Invalid email');
    }

    next();
};