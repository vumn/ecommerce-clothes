import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {

    const rawToken = req.headers.token || req.headers.authorization;

    if (!rawToken) {
        return res.json({success: false, message: "Not Authorized, Login Again"})
    }

    const token = rawToken.replace(/^Bearer\s+/i, '').replace(/^"|"$/g, '').trim();

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)
        req.body = req.body || {}
        req.body.userId = token_decode.id
        next()
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.json({
                success: false,
                invalidToken: true,
                message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn, vui lòng đăng nhập lại."
            })
        }
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

export default authUser