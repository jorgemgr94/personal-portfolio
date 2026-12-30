import site from '@/data/site.json';
import Head from 'next/head';

interface PageMetaProps {
  title: string;
  description: string;
  /** Path of the page, for example `/resume`. Empty for the home page. */
  path: '' | `/${string}`;
  /** 1200 × 630 image in `public`, shown when someone shares the page. */
  preview: { src: string; alt: string };
}

/** What search engines and link previews read. Every public page needs its own. */
export default function PageMeta({
  title,
  description,
  path,
  preview
}: PageMetaProps) {
  const url = `${site.url}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${site.url}${preview.src}`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={preview.alt} />

      {/* X takes the title, description and image from the ones above. */}
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
