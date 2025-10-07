import React, { useState, useEffect } from "react";
import type { PostInterface } from "../interfaces/Post.interface";

const FetchUseEffectDetail = ({ userId }: { userId: number }) => {
  const [post, setPost] = useState<PostInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Call API
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setPost(data);
      } catch (error: Error | unknown) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]); // 🔄 Dependency: fetch ulang jika userId berubah

  if (error) return <div>Error: {error.message}</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {post.map((post) => (
        <div key={post.id} className="mb-4 p-4 border rounded">
          <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default FetchUseEffectDetail;