import React, { useEffect, useState } from "react";
import postApi from "../api/post.api";
import Container from "../components/container/Container";
import Button from "../components/Button" 
import Card from "../components/Card";

function Home() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await postApi.getPosts();
                console.log("Posts from API:", data);
                setPosts(data || []);
            } catch (error) {
                console.error(error);
            }
        };

        fetchPosts();
    }, []);

    if (posts.length === 0) {
        return (
            <div className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center py-8 bg-gray-50 dark:bg-gray-900/50">
                <Container>
                    <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 max-w-2xl mx-auto">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Welcome to SocialConnect
                        </h1>

                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Login or create an account to start reading and sharing posts with the community.
                        </p>
                    </div>
                </Container>
            </div>
        );
    }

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

export default Home;