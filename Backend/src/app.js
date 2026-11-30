import express from "express"
import cors from "cors"
import morgan from "morgan";
import cookieParser from "cookie-parser"
import authRouter from "./routers/auth.router.js"
import productRouter from "./routers/product.router.js"
import cartRouter from "./routers/cart.router.js"
import passport from 'passport'
import { Strategy as GoogleStrategy} from "passport-google-oauth20"
import {config} from "./config/config.js"
const app = express()


app.use(passport.initialize())
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended: true}))

app.use(cors({
    origin: config.FRONTEND_URL,
    methods: [ "GET", "POST", "PUT", "DELETE" ],
    credentials: true
}))

passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL:`${config.BACKEND_URL}/api/auth/google/callback`
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}))

app.get("/",(_req,res) => {
     res.status(200).json({
        message: "server is running "
     });
});

app.use("/api/auth", authRouter)
app.use("/api/products", productRouter)
app.use("/api/cart", cartRouter)
export default app;
