import { Router } from "express";
import {crateproduct ,   getproduct ,getproductbyid,updateproduct,deleteproduct} from "../controlles/productcoontrolles.js";


const routercreate= Router()

routercreate.post("/",crateproduct)
routercreate.get("/",getproduct)
routercreate.get("/:id",getproductbyid)
routercreate.put("/:id",updateproduct)
routercreate.delete("/:id",deleteproduct)

export default routercreate