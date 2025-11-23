import { Router } from "express";
import adminCtl from "../controllers/admin.controller.js"
import userAuth from "../middlewares/userAuth.js";
import passport from "passport";

const adminRouter = Router();

adminRouter.get('/signup',adminCtl.singupPage);
adminRouter.post('/signup',adminCtl.signup);

adminRouter.get('/login',adminCtl.loginPage);
adminRouter.post('/login',passport.authenticate("local",{
    successRedirect : "/",
    failureRedirect : "/login"
}));

adminRouter.use(userAuth)
adminRouter.get('/',adminCtl.dashboard);
adminRouter.get('/logout',adminCtl.logout);
adminRouter.get('/get-all-users',adminCtl.getAllUsersPage);
adminRouter.get('/deactive/:id',adminCtl.deactiveuser);
adminRouter.get('/active/:id',adminCtl.activeuser);

export default adminRouter;