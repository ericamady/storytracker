import express from "express";
import fs from "node:fs/promises"
import path from "node:path";
import {fileURLToPath} from "node:url";
import { trackers } from "../data/trackerStore.js";
import { fillTemplate } from "../module/fillTemplate.js";

const router= express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pageRoot = path.resolve(__dirname, "..");

//Display cards
router.get("/", async(req, res, next)=>{
    try{
        const indexTemplate = await fs.readFile(
            path.join(pageRoot, "public", "templates", "index.html"), "utf8"
        );
        const cardTemplate = await fs.readFile(
            path.join(pageRoot, "public","templates", "card.html"), "utf8"
        );
       
        const cardHtml = trackers.map(tracker => fillTemplate(cardTemplate, tracker)).join("");
        const mainPage = indexTemplate.replace(
            /\{\{PRODUCT_CARDS\}\}/g,
            cardHtml
        );
        res.status(200).type("html").send(mainPage);
    }catch(error){
        next(error);
    }
});

//product page
router.get("/tracker", async (req, res, next)=>{
    try{
    const rawId = req.query.id;
    if(rawId === undefined){
        return res.status(400).send("<h1>Missing product id</h1>");
    }

    //convert to a number
    const id = Number(rawId);
    const tracker = trackers.find(tracker => tracker.id === id);
    if (!tracker){
        return res.status(404).send("<h1>Tracker not found</h1>");

    }
     const trackerDetail = await fs.readFile(
             path.join(pageRoot, "public","templates", "trackerDetail.html"), "utf8"
        );
const detailPage = fillTemplate(trackerDetail, tracker)
return res.status(200).type("html").send(detailPage);
    }catch(error){
        next(error)
    }

    
   
})
export default router;