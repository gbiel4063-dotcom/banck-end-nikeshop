import { Router } from "express";
import {createusers,getusers,getuserbyid, userupdate,deleteuser } from "../controlles/usercontollers.js"

const routeuser = Router()

routeuser.post("/",createusers)
routeuser.get("/",getusers)
routeuser.get("/:id",getuserbyid)
routeuser.put("/:id",userupdate)
routeuser.delete("/:id",deleteuser)
export default routeuser