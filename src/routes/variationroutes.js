import { Router } from "express";
import {variationcreate,getvariations, variationbyId, updatevariation,deletevariation  } from "../controlles/variationcontrollers.js" 

const routervariation= Router()

routervariation.post("/:id",variationcreate)
routervariation.get("/:productId/variation",getvariations)
routervariation.get("/:productId/variation/:id",variationbyId)
routervariation.put("/:productId/variation/:id",updatevariation)
routervariation.delete("/:productId/variation/:id",deletevariation)
export default routervariation

