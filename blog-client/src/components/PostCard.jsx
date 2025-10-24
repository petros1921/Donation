import React from "react";
import { urlFor } from "../sanityClient";
import { PortableText } from "@portabletext/react";
import "./PostCard.css";

export default function PostCard({ post }) {
  const formattedDate = new Date(post._createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="post-card">
      <img
        src={urlFor(post.mainImage).width(600).height(400).url()}
        alt={post.title}
        className="post-image"
      />
      <div className="post-content">
        <p className="post-meta">{formattedDate}</p>
        <h2 className="post-title">{post.title}</h2>
        <div className="post-body">
          <PortableText value={post.body} />
        </div>
      </div>
    </div>
  );
}
