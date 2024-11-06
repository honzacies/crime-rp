
export default function getCookie(name: string) {
    // Encode the cookie name to handle special characters
    const cookieName = encodeURIComponent(name) + "=";
    const decodedCookies = decodeURIComponent(document.cookie); // Decode all cookies
    const cookiesArray = decodedCookies.split(';'); // Split cookies into an array

    // Loop through the array to find the desired cookie
    for (let cookie of cookiesArray) {
        // Remove leading spaces and check if the cookie starts with the cookie name
        while (cookie.charAt(0) === ' ') {
            cookie = cookie.substring(1);
        }
        if (cookie.indexOf(cookieName) === 0) {
            // Return the cookie value if found
            return cookie.substring(cookieName.length, cookie.length);
        }
    }
    // Return null if the cookie is not found
    return null;
}

export function getCookieFromSrc(name: string, src: string) {
    // Encode the cookie name to handle special characters
    const cookieName = encodeURIComponent(name) + "=";
    const decodedCookies = decodeURIComponent(src); // Decode all cookies
    const cookiesArray = decodedCookies.split(';'); // Split cookies into an array

    // Loop through the array to find the desired cookie
    for (let cookie of cookiesArray) {
        // Remove leading spaces and check if the cookie starts with the cookie name
        while (cookie.charAt(0) === ' ') {
            cookie = cookie.substring(1);
        }
        if (cookie.indexOf(cookieName) === 0) {
            // Return the cookie value if found
            return cookie.substring(cookieName.length, cookie.length);
        }
    }
    // Return null if the cookie is not found
    return null;
}