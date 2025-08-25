import { UserRole, userRoles } from '@/types/userRole.types';
import {prop,getModelForClass,index,pre} from '@typegoose/typegoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'





@pre<User>('save',async function(next){
    if(!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,salt);
    next();
})


export class User {
    @prop({
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    })
    public username!: string;

    @prop({
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    })
    public email!: string;

    @prop({
        required: true,
        lowercase: true,
        trim: true
    })
    public fullname!: string;

    @prop({
        required: true,
        enum: Object.values(userRoles)
    })
    public role!: UserRole;

    @prop({
        required: true,
    })
    public password!: string;

    @prop({})
    public refreshToken?: string;

    @prop({default:false})
    isDeleted?: boolean;

    public _id!: string;

    public async isPasswordCorrect(password:string):Promise<boolean>{
        return await bcrypt.compare(password,this.password);
    }

    public generateAccessToken(){
        return jwt.sign(
            {
            _id: this._id,
            email: this.email,
            username: this.username,
            role: this.role
            },
            process.env.ACCEESS_TOKEN as string,
            {
                expiresIn:  '1d'
            }
        );
    }

    public generateRefreshToken(){
        return jwt.sign(
            {
                _id: this._id,
                role: this.role
            },
            process.env.REFRESH_TOKEN as string,
            {
                expiresIn: '2d'
            }
        )
    }
}

export const UserModel = getModelForClass(User,{
    schemaOptions: {
        timestamps: true,
    }
});