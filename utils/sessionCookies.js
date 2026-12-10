function isSecureCookie(){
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
    const attributes =[
        SESSION_COOKIE_NAME + "=" + encodeURI(token),
        "Path=/",
        "HttpOnly",
        "Same-site=Lax",
        "Max-Age=" +maxAgeSeconds,
    ];
    if(isSecureCookies()){
        attributes.push("Secure");
    }
    res.setHeader("Set-Cookie",attributes.join(";"));
}

export function clearSessionCookie(res){
    const attributes= [
        SESSION_COOKIE_NAME + "=",
         "Path=/",
        "HttpOnly",
        "Same-site=Lax",
        "Max-Age=0",
        "Expires = Thu, 01 Jan  1970 00:00:00 GMT",
    ];
    if(isSecureCookie()){
        attributes.push("Secure");
    }    
    res.setHeader("Set-Cookie", attributes.join(";"));
}