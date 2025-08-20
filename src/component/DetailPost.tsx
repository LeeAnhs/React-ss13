import React from "react";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type Props = {
  post: Post;
};

const DetailPost: React.FC<Props> = ({ post }) => {
  return (
    <div style={{ marginBottom: 24 }}>
      <div>
        <b>Id:</b> {post.id}
      </div>
      <div>
        <b>Title:</b> {post.title}
      </div>
      <div>
        <b>Content:</b> {post.content}
      </div>
      <div>
        <b>Author:</b> {post.author}
      </div>
      <hr style={{ margin: "24px 0" }} />
    </div>
  );
};

export default DetailPost;