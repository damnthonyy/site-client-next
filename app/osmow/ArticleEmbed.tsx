// app/osmow/ArticleEmbed.tsx
'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { loadScript, removeScript } from './loadScript';

interface ArticleEmbedProps {
  siteId: string;
  siteUrl: string;
  signature: string;
}

export default function ArticleEmbed({
  siteId,
  siteUrl,
  signature,
}: ArticleEmbedProps) {
  const params = useParams();
  const slug = params?.slug;

  // Gérer les slugs avec plusieurs segments (ex: /blog/categorie/article)
  const slugString = Array.isArray(slug) ? slug.join('/') : (slug as string);

  const scriptId = `osmow-article-${slugString ?? 'unknown'}`;
  const scriptBaseUrl =
    process.env.NEXT_PUBLIC_OSMOW_SCRIPT_BASE ?? 'https://app.osmow.com';

  useEffect(() => {
    if (!slugString) {
      console.error('data-article-slug est requis');
      return;
    }

    loadScript(scriptId, `${scriptBaseUrl}/article-embed.js`, {
      sign: signature,
      'site-id': siteId,
      url: siteUrl,
      'article-slug': slugString,
    });

    // Nettoyage lors du démontage
    return () => {
      removeScript(scriptId);
    };
  }, [siteId, siteUrl, signature, slugString, scriptId, scriptBaseUrl]);

  return <div id="my-article" />;
}

