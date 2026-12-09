import fs from "fs";
import {API_BASE_URL, NEXT_PUBLIC_WEBSITE_URL} from "../config";
import dayjs from "dayjs";
const Sitemap = () => {};

export const getServerSideProps = async ({ res, req }) => {
    const host = req?.headers?.host;
    const header = new Headers();

    header.set('origin', host);

    const response = await fetch(`${API_BASE_URL}/diary/getAll`, {
        headers: header,
    });

    const responseCategory = await fetch(`${API_BASE_URL}/categories`, {
        headers: header,
    });

    const data = await response.json();
    const listCategory = await responseCategory.json();

    const staticPages = fs
        .readdirSync("pages")
        .filter((staticPage) => {
            return [
                "news",
            ].includes(staticPage);
        })
        .map((staticPagePath) => {
            return `${NEXT_PUBLIC_WEBSITE_URL}/${staticPagePath}`;
        });

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
            <url>
              <loc>${NEXT_PUBLIC_WEBSITE_URL}/</loc>
              <lastmod>2022-09-07</lastmod>
              <xhtml:link rel="alternate" hreflang="vi" href="${NEXT_PUBLIC_WEBSITE_URL}/" />
              <xhtml:link rel="alternate" hreflang="en" href="${NEXT_PUBLIC_WEBSITE_URL}/en/" />
            </url>
      ${staticPages
        .map((url) => {
            return `
            <url>
              <loc>${url}/</loc>
              <lastmod>2022-09-07</lastmod>
              <xhtml:link rel="alternate" hreflang="vi" href="${url}/" />
              <xhtml:link rel="alternate" hreflang="en" href="${url}/en/" />
            </url>
          `;
        })
        .join("")}
      ${data.payload?.map(({ _id, slug, updatedAt, createdAt }) => {
            return `
            <url>
              <loc>${NEXT_PUBLIC_WEBSITE_URL}/news/${slug || _id}/</loc>
              <lastmod>${dayjs(updatedAt).format('YYYY-MM-DD') || dayjs(createdAt).format('YYYY-MM-DD')}</lastmod>
            </url>
            `;
        })
        .join("")}
      ${listCategory.payload?.map(({ _id, slug, updatedAt, createdAt }) => {
        return `
            <url>
              <loc>${NEXT_PUBLIC_WEBSITE_URL}/${slug || _id}/</loc>
              <lastmod>${dayjs(updatedAt).format('YYYY-MM-DD') || dayjs(createdAt).format('YYYY-MM-DD')}</lastmod>
            </url>
            `;
    })
        .join("")}
    </urlset>
  `;

    res.setHeader("Content-Type", "text/xml");
    res.write(sitemap);
    res.end();

    return {
        props: {},
    };
};

export default Sitemap;
