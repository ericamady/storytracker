export interface Tracker{
    _id:string; 
    title: string;
    category: string;
    genre: string;
    description:string;
    wordcount:number;
    submittedto: string;
    address: string;
    accepted?: boolean;
}

export interface TrackersApiResponse{
    status: string;
    results: number;
    requestedAt: string;
    data: {
        trackers: Tracker[];
    };

}
export interface TrackerInput{
    title: string;
    category: string;
    submittedto: string;
    address: string;
    wordcount:number;
    genre: string;
    description:string;
    accepted?: boolean;

    
    }
    export interface TrackerInputApiResponse{
    status: string;
        data: {
        tracker: Tracker;
    };
}