import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import postApi from "../api/post.api";
import Container from "../components/container/Container";
import PostForm from "../components/post-form/PostForm"

function EditPost() {

    const { slug } = useParams();

    const navigate = useNavigate();

    const [post, setPost] = useState(null);

    useEffect(() => {

        const fetchPost = async () => {

            try {

                const data =
                    await postApi.getPost(slug);

                setPost(data);

            } catch {

                navigate("/");

            }

        };

        fetchPost();

    }, [slug]);

    if (!post) {

        return null;

    }

    return (

        <div className="py-8">

            <Container>

                <PostForm post={post} />

            </Container>

        </div>

    );

}

export default EditPost;