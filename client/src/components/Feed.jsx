import React, { useEffect, useState } from 'react';
import styles from "../styles/feed.module.css";
import Share from "./Share.jsx";
import Post from "./Post.jsx"
import axios from '../utils/client.js';
// import { Posts } from "../dummyData.js";

export default function Feed({ username }) {
    const [posts, setPosts] = useState([]);
    //  const [text,setText] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            console.log("feed rendered");
            const res = username
                ? await axios.get("/posts/profile/" + username)
                : await axios.get("posts/timeline/all");
            //console.log(res);
            setPosts(
                res.data.sort((p1, p2) => {
                    return new Date(p2.createdAt) - new Date(p1.createdAt);
                })
            );
        };
        fetchPosts();
    }, [username]);

    return (
        <div className={styles.feed}>
            <div className={styles.feedWrapper}>
                {!username && <Share />}
                {posts.map((p) => (
                    <Post key={p._id} post={p} />
                )
                )
                }
            </div>
        </div>
    );
}
