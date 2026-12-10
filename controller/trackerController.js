
import { getTrackersCollection } from "../data/mongoClient.js";
import slugify from "slugify";
//CRUD Functions
export async function getAllTrackers(req, res, next){
    try{
        const trackers = await getTrackersCollection().find({}).toArray();
        res.status(200).json({
        status: 'success',
        results: trackers.length,
        requestedAt: req.requestTime,
        data:{trackers},
        
    });

    } catch(error){
        next(error);
    }
    
}

export function getTracker(req, res){
    res.status(200).json({
    status: "success",
    requestedAt: req.requestTime,
    data: {tracker: req.tracker},
    
    });
}
// calls function from productStore
export async function createTracker(req, res, next){
    try{
        const trackers = getTrackersCollection();
            const newTracker ={
            title:req.body.title,
            slug:slugify(req.body.title,{
                lower:true,
                strict:true
            }),
            category: req.body.category ?? "",
            genre: req.body.genre ?? "",
            description: req.body.description ?? "",
            wordcount: Number(req.body.wordcount),
            submittedto: req.body.submittedto ?? "",
            address: req.body.address ?? "",
            date:req.body.date ?? "",
          
        };
        
        const result = await trackers.insertOne(newTracker);
        const createTracker = await trackers.findOne({
            _id: result.insertedId,
        });

       
        res.status(201).json({
            status:"success",
            data: {tracker: createTracker},
        });
    }catch(error){
        next(error);
    }
}

export async function updateTracker(req, res, next){
    try{
     const updates = {...req.body}
     delete updates._id;
     if(updates.wordcount !== undefined){
        updates.wordcount = Number(updates.wordcount);
     }
     await getTrackersCollection().updateOne(
        {_id:req.tracker._id},
        {$set:updates},
     );

     const updateTracker = await getTrackersCollection().findOne({
        _id: req.tracker._id,
     });
     res.status(200).json({
         status: "Success",
         data: {tracker: updateTracker},
     });

    }catch(error){
        next(error);
    }
}


export async function deleteTracker(req, res, next){
    try{
      await getTrackersCollection().deleteOne({
        _id: req.tracker._id,
      });

        res.status(204).send();
    }catch(error){
        next(error);
    }
}