import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import Container from "../components/container/Container";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import postApi from "../api/post.api";

export default function Post() {

    const [post, setPost] = useState(null);

    const { slug } = useParams();

    const navigate = useNavigate();

    const userData = useSelector(
        (state) => state.auth.userData
    );

    const isAuthor =
        post &&
        userData &&
        post.author.id === userData.id;

    useEffect(() => {

        const fetchPost = async () => {

            try {

                const data =
                    await postApi.getPost(slug);

                setPost(data);

            } catch (error) {

                navigate("/");

            }

        };

        fetchPost();

    }, [slug]);

    const deletePost = async () => {

        if (
            !window.confirm(
                "Delete this post?"
            )
        ) return;

        try {

            await postApi.deletePost(
                post.slug
            );

            navigate("/");

        } catch (error) {

            console.error(error);

        }

    };

    if (!post) return null;

    return (

        <div className="py-8 min-h-screen bg-white dark:bg-gray-900">

            <Container>

                <article className="max-w-4xl mx-auto">

                    <div className="w-full flex justify-center mb-8 relative rounded-2xl overflow-hidden shadow-lg bg-gray-100 dark:bg-gray-800 aspect-video">

                        <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />

                        {isAuthor && (

                            <div className="absolute top-4 right-4 flex gap-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-2 rounded-xl">

                                <Link
                                    to={`/edit-post/${post.slug}`}
                                >

                                    <Button>
                                        Edit
                                    </Button>

                                </Link>

                                <Button
                                    className="bg-red-500"
                                    onClick={deletePost}
                                >
                                    Delete
                                </Button>

                            </div>

                        )}

                    </div>

                    <h1 className="text-4xl font-bold mb-6">
                        {post.title}
                    </h1>

                    <div className="mb-6 text-gray-500">

                        By {post.author.name}

                    </div>

                    <div className="prose dark:prose-invert max-w-none">

                        {parse(post.content)}

                    </div>

                </article>

            </Container>

        </div>

    );

}