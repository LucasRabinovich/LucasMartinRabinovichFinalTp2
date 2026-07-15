import jwt from 'jsonwebtoken';

export const login = (req, res) => {
    let responseObj = {};
    let statusCode = 200;

    const { username, password } = req.body;

    if (username === process.env.AUTH_USER && password === process.env.AUTH_PASSWORD) {
        const token = jwt.sign(
            { username: username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        responseObj = { token: token };
    } else {
        statusCode = 401;
        responseObj = {
            statusCode: 401,
            error: "Credenciales invalidas"
        };
    }

    return res.status(statusCode).json(responseObj);
};