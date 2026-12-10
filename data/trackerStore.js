import {readFileSync} from "node:fs";
import{writeFile} from "node:fs/promises";
export const trackersUrl = new URL("../data/trackers.json", import.meta.url);
export const trackers =  JSON.parse(readFileSync(trackersUrl, "utf8"));

export function findTrackerById(id){
    return trackers.find((tracker)=> tracker.id === id)
}

export function getNextTrackerId(){
    if(trackers.length === 0) return 1;
    return Math.max(...trackers.map((tracker)=> tracker.id)) +1;
}

export async function saveTrackers(){
    await writeFile(trackersUrl, JSON.stringify(trackers, null, 2), 
"utf8");
}