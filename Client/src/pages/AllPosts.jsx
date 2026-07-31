import React, { useEffect, useState } from "react";
import postApi from "../api/post.api";
import Card from "../components/Card";
import Container from "../components/container/Container";

function AllPosts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await postApi.getPosts();
                setPosts(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="w-full py-8 min-h-[calc(100vh-80px)] bg-gray-50 dark:bg-gray-900/50">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="w-full"
                        >
                            <Card {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default AllPosts;