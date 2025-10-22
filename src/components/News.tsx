import React, { useEffect, useState } from "react";
import axios from "axios";

interface NewsItem {
  id: number;
  title: string;
  url: string;
  image_url: string | null;
  summary: string;
  publishedAt: string;
}

const News: React.FC = () => {
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
        );
        setArticles(res.data.results);
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading news...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 10 }}>
      <h2>News</h2>
      {articles.map((item) => (
        <div
          key={item.id}
          style={{
            marginBottom: 20,
            border: "1px solid #eee",
            borderRadius: 8,
            padding: 10,
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            <img
              src={
                item.image_url ??
                "https://via.placeholder.com/600x400?text=No+Image"
              }
              alt={item.title}
              style={{
                width: "100%",
                height: 250,
                objectFit: "cover",
                borderRadius: 5,
                marginBottom: 10,
              }}
            />
            <h3 style={{ margin: "10px 0 5px", fontSize: 18 }}>{item.title}</h3>
          </a>
          <p style={{ fontSize: 14, color: "#333" }}>{item.summary}</p>
          <p style={{ fontSize: 12, color: "#555" }}>
            {new Date(item.publishedAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default News;
