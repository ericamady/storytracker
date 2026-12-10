function isSecureCookies(){
    return process.env.NODE_ENV === "production"
}
export function readSessionCookie(req){
    const cookieHeader =req.headers.cookie;
    if(typeof cookieHeader !== "string"){
    return null;
    }
    for(const item of cookieHeader.split(";")){
        const separator = item.indexOf("=");
        if(separator < 0){
            continue;
        }
        try{
            return decodeURIComponent(item.slice(separator + 1).trim());
        }catch{
                return null;
        }
    }
    return null;
}
export function setSessionCookie(res,token){
    const maxAgeSeconds = Math.floor(SESSION_TTL_MS / 1000);
}
