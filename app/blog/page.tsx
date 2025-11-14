// app/blog/page.tsx
import BlogEmbed from '@/app/osmow/BlogEmbed';

export default function BlogPage() {
  const siteId = process.env.NEXT_PUBLIC_OSMOW_SITE_ID!;
  const siteUrl = process.env.NEXT_PUBLIC_OSMOW_SITE_URL!;
  const signature = process.env.NEXT_PUBLIC_OSMOW_SIGNATURE!;

  if (!siteId || !siteUrl || !signature) {
    return (
      <div>
        <h1>Configuration manquante</h1>
        <p>
          Veuillez configurer les variables d'environnement NEXT_PUBLIC_OSMOW_*
          dans le fichier .env.local
        </p>
      </div>
    );
  }

  return (
    <BlogEmbed
      siteId={siteId}
      siteUrl={siteUrl}
      signature={signature}
      embedGridOnly={false} // true pour grille seule, false pour page complète
    />
  );
}

