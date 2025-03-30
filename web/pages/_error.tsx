import { useEffect } from 'react';
import Head from 'next/head';

export default function CustomError() {
    const videoId = '-BLwgbqfZqY'; // Replace with your YouTube video ID
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

    useEffect(() => {
        window.location.href = youtubeUrl;
    }, []);

    return (
        <>
            <Head>
                <meta name="title" content="crime roleplay"></meta>
                <meta name="description" content=""></meta>
                <meta name="keywords" content="video, sharing, camera phone, video phone, free, upload"></meta>
                <meta property="og:site_name" content="YouTube"></meta>
                <meta property="og:url" content="https://www.youtube.com/watch?v=BLwbgbfZqY"></meta>
                <meta property="og:title" content="crime roleplay"></meta>
                <meta property="og:image" content="https://i.ytimg.com/vi/-BLwbgbfZqY/maxresdefault.jpg?sqp=-oaymwEmCIAXEAFwBAgUKoMA8ABABAH-CYAC0AWKgwAIAQABABgfWgKCMA8=&rs=AOn4CLCkLDLB5nvb7Jh9Z7_orw2BpB8zhw"></meta>
                <meta property="og:image:width" content="1280"></meta>
                <meta property="og:image:height" content="720"></meta>
                <meta property="og:description" content=""></meta>
                <meta property="al:ios:app_store_id" content="544007664"></meta>
                <meta property="al:ios:app_name" content="YouTube"></meta>
                <meta property="al:ios:url" content="vnd.youtube://www.youtube.com/watch?v=BLwbgbfZqY&feature=applinks"></meta>
                <meta property="al:android:url" content="vnd.youtube://www.youtube.com/watch?v=BLwbgbfZqY&feature=applinks"></meta>
                <meta property="al:web:url" content="http://www.youtube.com/watch?v=BLwbgbfZqY&feature=applinks"></meta>
                <meta property="og:type" content="video.other"></meta>
                <meta property="og:video:url" content="https://www.youtube.com/embed/-BLwbgbfZqY"></meta>
                <meta property="og:video:secure_url" content="https://www.youtube.com/embed/-BLwbgbfZqY"></meta>
                <meta property="og:video:type" content="text/html"></meta>
                <meta property="og:video:width" content="1280"></meta>
                <meta property="og:video:height" content="720"></meta>
                <meta property="al:android:app_name" content="YouTube"></meta>
                <meta property="al:android:package" content="com.google.android.youtube"></meta>
                <meta property="fb:app_id" content="87741124305"></meta>
                <meta name="twitter:card" content="player"></meta>
                <meta name="twitter:site" content="@youtube"></meta>
                <meta name="twitter:url" content="https://www.youtube.com/watch?v=BLwbgbfZqY"></meta>
                <meta name="twitter:title" content="crime roleplay"></meta>
                <meta name="twitter:description" content=""></meta>
                <meta name="twitter:image" content="https://i.ytimg.com/vi/-BLwbgbfZqY/maxresdefault.jpg?sqp=-oaymwEmCIAXEAFwBAgUKoMA8ABABAH-CYAC0AWKgwAIAQABABgfWgKCMA8=&rs=AOn4CLCkLDLB5nvb7Jh9Z7_orw2BpB8zhw"></meta>
                <meta name="twitter:app:name:iphone" content="YouTube"></meta>
                <meta name="twitter:app:id:iphone" content="544007664"></meta>
                <meta name="twitter:app:name:ipad" content="YouTube"></meta>
                <meta name="twitter:app:id:ipad" content="544007664"></meta>
                <meta name="twitter:app:url:iphone" content="vnd.youtube://www.youtube.com/watch?v=BLwbgbfZqY&feature=applinks"></meta>
                <meta name="twitter:app:url:ipad" content="vnd.youtube://www.youtube.com/watch?v=BLwbgbfZqY&feature=applinks"></meta>
                <meta name="twitter:app:name:googleplay" content="YouTube"></meta>
                <meta name="twitter:app:id:googleplay" content="com.google.android.youtube"></meta>
                <meta name="twitter:app:url:googleplay" content="https://www.youtube.com/watch?v=BLwbgbfZqY"></meta>
                <meta name="twitter:player" content="https://www.youtube.com/embed/-BLwgbqfZqY"></meta>
            </Head>
            <div>
            </div>
        </>
    );
}
