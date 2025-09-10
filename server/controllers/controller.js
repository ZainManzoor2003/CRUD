const { default: axios } = require('axios');
const { oauth2client } = require('../config/googleConfig');
const userSchema = require('../models/UserSchema')



const addUser = async (req, res) => {
    const { name, email, number, gender } = req.body
    try {
        const user = await userSchema.findOne({ email });
        if (user) {
            res.status(500).send({ mes: 'User Already Registered with this mail' })
        }
        else {
            await userSchema({ name, email, number, gender }).save()
            res.status(200).send({ mes: 'User Successfully Registered' })
        }
    } catch (error) {
        res.status(500).send({ mes: error.message });
    }
}
const editUser = async (req, res) => {
    const { name, email, number, gender } = req.body
    const id = req.params.id
    try {
        const user = await userSchema.findByIdAndUpdate({ _id: id }, { name, gender, number, email });
        if (user) {
            res.status(200).send({ mes: 'User Update Successfully' })
        }
    } catch (error) {
        res.status(500).send({ mes: error.message });
    }
}
const deleteUser = async (req, res) => {
    const id = req.params.id
    try {
        const user = await userSchema.deleteOne({ _id: id });
        if (user) {
            res.status(200).send({ mes: 'User Deleted Successfully' })
        }
    } catch (error) {
        res.status(500).send({ mes: error.message });
    }
}

const getAllUsers = async (req, res) => {
    try {
        const users = await userSchema.find(); // fetch all users
        res.status(200).json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Failed to fetch users' });
    }
};

const googleAuth = async (req, res) => {
    const { code } = req.query
    try {
        const googleRes = await oauth2client.getToken(code);
        oauth2client.setCredentials(googleRes.tokens)

        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v3/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`)

        const { name, email } = userRes.data;
        const user = await userSchema.findOne({ email });
        if (user) {
            res.status(200).json({ mes: 'Already Registered' })
        }
        else {
            await userSchema.create({ name, email })
            res.status(200).json({ mes: ' User Successfully Registered' })
        }


    } catch (error) {
        console.log(error.message)
        res.status(500).json({ mes: 'Error while registering' })
    }
}


module.exports = { addUser, editUser, deleteUser, getAllUsers, googleAuth }