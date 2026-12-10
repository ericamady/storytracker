import { ObjectId } from "mongodb";
import { getTrackersCollection } from "../data/mongoClient.js";   

export async function checkTracker(req, res, next, value){
try{
const {id} = req.params;
if(!ObjectId.isValid(id)){
    return res.status(400).json({
        status:"fail",
        message:"Invalid tracker ID",
    });
}
const tracker = await getTrackersCollection().findOne({
    _id: new ObjectId(id),
});
if(!tracker){
    return res.status(404).json({
        status:"fail",
        message:"tracker not found!",
    })
}

req.tracker = tracker;
next();

}catch(error){
    next(error);
    }
}
export function validateTrackerBody(req, res, next){
    const isCreate = req.method === "POST";
    const {title, category, genre, wordcount} = req.body;

    if(isCreate && (!title || !category || !genre || wordcount === undefined)){
        return res.status(400).json({
            status:"fail",
            message:"title, category and word count are required", 
            });
        }

        if(wordcount !== undefined){
            const numericWordCount = Number(wordcount);
            if (Number.isNaN(numericWordCount)|| numericWordCount < 0){
                return res.status(400).json({
            status:"fail",
            message:"Word count must be a non-negative number.", 
            });
            }
        }
        next();
}