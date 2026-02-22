const User = require('../model/UserModel.js');
const ApiResponse = require("../utils/ApiResponse.js");
const asyncHandler = require("../utils/asynchandler.js");
const ApiError = require("../utils/ApiError.js"); 

const generateAccessAndRefereshTokens = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating tokens");
    }
};

exports.registerUser = asyncHandler(async (req, res) => {
    const { fullName, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new ApiError(400, "User already exists");
    }

    const user = await User.create({ fullName, email, password });

    const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);


    return res.status(201).json(
        new ApiResponse(
            201, 
            { user, accessToken, refreshToken }, 
            "User registered successfully"
        )
    );
});

exports.loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        throw new ApiError(404, "Invalid credentials");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new ApiError(401, "Invalid credentials");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);

    const loggedInUser = user.toObject();
    delete loggedInUser.password;
    delete loggedInUser.refreshToken;

    return res.status(200).json(
        new ApiResponse(
            200, 
            { user: loggedInUser, accessToken, refreshToken }, 
            "Login successful"
        )
    );
});

exports.logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        { $unset: { refreshToken: 1 } },
        { new: true }
    );

    return res
        .status(200)
        .json(new ApiResponse(200, {}, "User logged out successfully"));
});