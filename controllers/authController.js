import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userModel from '../models/user.js';

export const getRegisterPage = (req, res) => {
    res.render('index');
};

export const getLoginPage = (req, res) => {
    res.render('login');
};

export const registerUser = async (req, res) => {
    let { name, username, email, password, age } = req.body;
    let user = await userModel.findOne({ email });
    if (user) return res.status(500).send("User already registered");

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            await userModel.create({ name, username, email, age, password: hash });
            let token = jwt.sign({ email }, process.env.JWT_SECRET);
            res.cookie("token", token);
            res.redirect("/profile");
        });
    });
};

export const loginUser = async (req, res) => {
    let { email, password } = req.body;
    let user = await userModel.findOne({ email });
    if (!user) return res.status(500).send("Something went wrong");

    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            let token = jwt.sign({ email }, process.env.JWT_SECRET);
            res.cookie("token", token);
            res.redirect("/profile");
        } else {
            res.redirect('/login');
        }
    });
};

export const logoutUser = (req, res) => {
    res.cookie("token", "");
    res.render('login');
};
