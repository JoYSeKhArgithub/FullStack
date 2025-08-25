import { UserModel } from "@/models/user.model";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import jwt, { JwtPayload } from 'jsonwebtoken';
import mongoose from "mongoose";
import { ObjectId } from "mongodb";

const generateAccessAndRefreshToken = async(userId:string)=>{
    try {
        const user = await UserModel.findById(userId);
        if(!user){
            throw new ApiError(404,"User not Found");
        }
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave: false});

        return {accessToken,refreshToken}

    } catch (error) {
        throw new ApiError(500,"Something went wrong while generating referesh and access token")
    }
}//

const registerUser = asyncHandler(async(req:any,res:any)=>{
    const {fullname,email,password,username,role} = req.body;

    if(
        [fullname,email,password,username,role].some((field)=> field?.trim()==="")
    ){
        throw new ApiError(400,"All fields are required");
    }

    const existingUser = await UserModel.findOne({
        $or: [{username},{email}]
    })

    if(existingUser && !existingUser.isDeleted){
        throw new ApiError(409,"User with Email or Username already exists")
    }

    if(existingUser && existingUser.isDeleted){
        existingUser.fullname = fullname;
        existingUser.email = email ;
        existingUser.password = password;
        existingUser.username = username.toLowerCase();
        existingUser.isDeleted = false;

        await existingUser.save();

        return res.status(200).json(
            new ApiResponse(200,existingUser,"User re-register successfully")
        );
    }

    const user = await UserModel.create({
        fullname,
        email,
        password,
        username: username.toLowerCase(),
        role
    })

    const createdUser = await UserModel.findById(user._id);
    if(!createdUser){
        throw new ApiError(500,"Something went wrong while registration for the user")
    }

    return res.status(201).json(
        new ApiResponse(200,createdUser,"User Register Successfully")
    )

})

const loginUser =asyncHandler(async(req:any,res:any)=>{
    const {email,username,password} = req.body;

    if(!username && !email){
        throw new ApiError(400,"Email or Username is required");
    }

    const user = await UserModel.findOne({
        $or: [{username},{email}],
        isDeleted: false
    })

    if(!user){
        throw new ApiError(404,"User does not exists");
    }
    const isPasswordValid = await user.isPasswordCorrect(password);
    if(!isPasswordValid){
        throw new ApiError(404,"Invalide user credentials");
    }

    const {accessToken,refreshToken} =await generateAccessAndRefreshToken(user._id);

    const loggedInUser = await UserModel.findById(user._id);

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new ApiResponse(
            200,
            {
                user: loggedInUser, accessToken , refreshToken
            },
            "User logged in Successfully"
        )
    )
})

const refreshAccessToken = asyncHandler(async(req:any,res:any)=>{
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;
    if(!incomingRefreshToken){
        throw new ApiError(401,"Unauthorized request");
    }
    console.log(incomingRefreshToken)

    let decodedToken: JwtPayload;
    try{
    try {
            decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN!
        ) as JwtPayload
    } catch (err: any) {
        
            throw new ApiError(401, "Refresh token expired. Please login again.");
        
    }
    

        //console.log(decodedToken)

        const user = await UserModel.findOne({_id:decodedToken?._id, isDeleted: false});
        // console.log(user)
        if(!user){
            throw new ApiError(401,"Invalid refresh token");
        }

        if(incomingRefreshToken !== user.refreshToken){
            throw new ApiResponse(401,"Refresh token is expired or used")
        }

        const options = {
            httpOnly: true,
            secure: true
        }
        const {accessToken,refreshToken} = await generateAccessAndRefreshToken(user._id)

        return res.status(200)
        .cookie("accessToken",accessToken,options)
        .cookie("refreshToken",refreshToken,options)
        .json(
            new ApiResponse(
                200,
                {accessToken,refreshToken: refreshToken,options},
                "Access token refreshed"
            )
        )
    
    } catch (error: any) {
        throw new ApiError(401,error?.message || "Invalid refresh token")
    }
})//

const getAuthenticatedUser = asyncHandler(async(req: any,res:any)=>{
    try {
        
         const userId = req?.user?._id
         console.log(req.user._id)
         if(!userId){
            throw new ApiError(401,"Unauthorized User ")
         }

         const user = await UserModel.aggregate([
            {
                $match:{
                    _id: new ObjectId(userId),
                    isDeleted: false
                }  
            },
            {
                $project: {
                    password: 0,
                    refreshToken: 0,
                    isDeleted: 0
                }
            }
         ]);

         if(!user || user.length === 0){
            throw new ApiError(404,'User not Found');
         }

         return res.status(200).json(
            new ApiResponse(200,user[0],'User Found Succesfully')
         )

    } catch (error:any) {
        throw new ApiError(500,error?.message || "During Getting User Profile Internal Server Error");
    }
})//

const logoutUser = asyncHandler(async(req:any,res:any)=>{
        await UserModel.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1 
            },
            $set: {
                isDeleted: true
            }
        },
        {
            new: true
        }
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logged Out"))
})


const adminHi = asyncHandler((req:any,res:any)=>{
    res.status(200).json(
        new ApiResponse(200,"Hello Admin")
    );
})

const guardHi = asyncHandler((req:any,res:any)=>{
    res.status(200).json(
        new ApiResponse(200,"Hello guard")
    );
})

const operatorHi = asyncHandler((req:any,res:any)=>{
    res.status(200).json(
        new ApiResponse(200,"Hello operator")
    );
}) 

const coordinatorHi = asyncHandler((req:any,res:any)=>{
    res.status(200).json(
        new ApiResponse(200,"Hello coordinator")
    );
}) 



export {registerUser,loginUser,refreshAccessToken,logoutUser,getAuthenticatedUser,adminHi,guardHi,operatorHi,coordinatorHi}