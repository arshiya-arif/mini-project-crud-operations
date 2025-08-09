import postModel from '../models/post.js';
import userModel from '../models/user.js';

export const getProfile = async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email }).populate('post');
    res.render('profile', { user });
};

export const likePost = async (req, res) => {
    let post = await postModel.findOne({ _id: req.params.postid }).populate('user');
    if (!post) return res.status(404).send("Post not found");

    if (post.likes.indexOf(req.user.userid) === -1) {
        post.likes.push(req.user.userid);
    } else {
        post.likes.splice(post.likes.indexOf(req.user.userid), 1);
    }
    await post.save();
    res.redirect('/profile');
};

export const getEditPost = async (req, res) => {
    let post = await postModel.findOne({ _id: req.params.id }).populate('user');
    res.render('edit', { post });
};

export const createPost = async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email });
    let { content } = req.body;
    let post = await postModel.create({ user: user._id, content });
    user.post.push(post._id);
    await user.save();
    res.redirect('/profile');
};

export const updatePost = async (req, res) => {
    await postModel.findOneAndUpdate({ _id: req.params.id }, { content: req.body.content });
    res.redirect('/profile');
};

export const deletePost = async (req, res) => {
    await postModel.deleteOne({ _id: req.params.id });
    res.redirect('/profile');
};
