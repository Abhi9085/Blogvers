import React from "react";
import { Link } from "react-router-dom";

function Card({ title, featured_image, slug }) {
    return (
        <Link to={`/post/${slug}`}>
            <div className="w-full bg-gray-100 rounded-xl p-4 hover:shadow-lg transition">
                <div className="w-full justify-center mb-4">
                    <img
                        src={featured_image}
                        alt={title}
                        className="rounded-xl w-full h-52 object-cover"
                    />
                </div>

                <h2 className="text-xl font-bold">
                    {title}
                </h2>
            </div>
        </Link>
    );
}

export default Card;