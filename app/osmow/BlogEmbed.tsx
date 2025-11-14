// app/osmow/BlogEmbed.tsx
'use client';

import { useEffect } from 'react';
import { loadScript, removeScript } from './loadScript';

interface BlogEmbedProps {
  siteId: string;
  siteUrl: string;
  signature: string;
  embedGridOnly?: boolean;
}

export default function BlogEmbed({
  siteId,
  siteUrl,
  signature,
  embedGridOnly = false,
}: BlogEmbedProps) {
  const scriptId = 'osmow-blog-script';
  const scriptBaseUrl =
    process.env.NEXT_PUBLIC_OSMOW_SCRIPT_BASE ?? 'https://app.osmow.com';

  useEffect(() => {
    loadScript(scriptId, `${scriptBaseUrl}/blog-embed.js`, {
      sign: signature,
      'site-id': siteId,
      url: siteUrl,
      embed: embedGridOnly ? 'true' : 'false',
    });

    // Nettoyage lors du démontage
    return () => {
      removeScript(scriptId);
    };
  }, [siteId, siteUrl, signature, embedGridOnly, scriptBaseUrl]);

  return <div id="my-blog" />;
}

