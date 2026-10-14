import React, { useEffect, useState, ReactElement } from "react";
import { WidgetApi } from "widget-sdk";

interface ArticleContent {
  title: string;
  teaser?: string;
}

interface Article {
  id: string;
  channelID: string;
  contents: {
    en_US?: ArticleContent;
    fr_FR?: ArticleContent;
    de_DE?: ArticleContent;
  };
  published: string;
}

interface NewsFeedProps {
  host?: string;
  widgetApi: WidgetApi;
}

const NewsFeed = ({ host }: NewsFeedProps): ReactElement => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const resolvedHost = (host || process.env.HOST) as string;

  useEffect(() => {
    if (!resolvedHost) return;

    fetch(`https://${resolvedHost}/api/posts`, {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setArticles(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [resolvedHost]);

  if (loading) return <p>Chargement des actualités…</p>;
  if (error) return <p style={{ color: "red" }}>Erreur : {error}</p>;
  if (!articles.length) return <p>Aucune actualité disponible.</p>;

  return (
    <div style={{ fontFamily: "sans-serif", padding: "16px" }}>
      <h2 style={{ borderBottom: "2px solid #0070f3", paddingBottom: "8px" }}>
        Actualités
      </h2>
      {articles.map((article) => {
        const content =
          article.contents?.fr_FR ||
          article.contents?.en_US ||
          article.contents?.de_DE;

        return (
          <div key={article.id} style={{ borderBottom: "1px solid #eee", padding: "12px 0", marginBottom: "8px" }}>
            <h3 style={{ margin: "0 0 4px 0" }}>{content?.title}</h3>
            <small style={{ color: "#999" }}>
              {new Date(article.published).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default NewsFeed;