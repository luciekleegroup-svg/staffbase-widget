import React, { useEffect, useState, ReactElement } from "react";

interface ArticleContent {
  title: string;
  teaser?: string;
}

interface Article {
  id: string;
  contents: {
    en_US?: ArticleContent;
    fr_FR?: ArticleContent;
    de_DE?: ArticleContent;
  };
  published: string;
}

interface NewsFeedProps {
  host?: string;
  channelId?: string;
  apiToken?: string;
}

const NewsFeed = ({ host, channelId, apiToken }: NewsFeedProps): ReactElement => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const resolvedHost = (host || process.env.HOST) as string;
  const resolvedChannelId = (channelId || process.env.CHANNEL_ID) as string;
  const resolvedToken = (apiToken || process.env.API_TOKEN) as string;

  useEffect(() => {
    if (!resolvedHost || !resolvedChannelId || !resolvedToken) return;

    // ✅ Token en paramètre URL (fonctionne dans le navigateur)
    fetch(`https://${resolvedHost}/api/channels/${resolvedChannelId}/posts?token=${resolvedToken}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setArticles((data.data || []).slice(0, 5));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [resolvedHost, resolvedChannelId, resolvedToken]);

  if (loading) return <p>Chargement des actualités…</p>;
  if (error) return <p style={{ color: "red" }}>Erreur : {error}</p>;
  if (!articles.length) return <p>Aucune actualité disponible.</p>;

  return (
    <div style={{ fontFamily: "sans-serif", padding: "16px" }}>
      <h2 style={{ borderBottom: "2px solid #0070f3", paddingBottom: "8px" }}>
        Actualités
      </h2>
      {articles.map((article) => {
        // ✅ Prend le contenu en français, sinon anglais, sinon allemand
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