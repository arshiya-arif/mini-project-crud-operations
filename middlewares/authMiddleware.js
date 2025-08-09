import jwt from 'jsonwebtoken';

export const isLoggedIn = (req, res, next) => {
    const token = req.cookies.token;
    if (!token || token === "") return res.redirect("/login");

    let data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
};
