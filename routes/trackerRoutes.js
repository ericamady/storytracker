import express from "express";
import{getAllTrackers, getTracker, createTracker, updateTracker, deleteTracker} 
from "../controller/trackerController.js";
 
import{ 
    checkTracker,
    validateTrackerBody,

} from "../middleware/itemMiddleware.js"
const router = express.Router();
router.param("id", checkTracker);
router.route("/").get(getAllTrackers).post(validateTrackerBody, createTracker);
router
.route("/:id")
.get(getTracker)
.patch(validateTrackerBody,updateTracker)
.delete(deleteTracker);
export default router;