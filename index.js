import fetch from 'node-fetch';
import { parseStringPromise } from 'xml2js';

/**
 * Fetches an XML sitemap from a URL and extracts the content of all <loc> tags.
 * @param {string} url The URL of the sitemap.
 * @returns {Promise<string[]>} A promise that resolves to an array of URLs.
 */
async function getSitemapUrls(url) {
  try {
    // 1. Fetch the XML content from the URL
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const xml = await response.text();

    // 2. Parse the XML string into a JavaScript object
    const result = await parseStringPromise(xml, {
      explicitArray: false, // Avoid wrapping single child elements in an array
    });

    // 3. Extract the URLs from the parsed object
    // Safely navigate the object structure
    const urlset = result.urlset;
    if (!urlset || !urlset.url) {
      return []; // Return an empty array if no URLs are found
    }

    // Ensure the `url` property is an array for consistent processing
    const urls = Array.isArray(urlset.url) ? urlset.url : [urlset.url];

    // Map the URL objects to an array of string values
    return urls.map((urlObj) => urlObj.loc).filter(Boolean);
  } catch (error) {
    console.error('Error processing sitemap:', error);
    return []; // Return an empty array on error
  }
}

// Example usage:
// /sitemap.xml lists all links as XML
const urls = [
  '/sitemap-gb-001.xml',
  '/sitemap-gb-002.xml',
  '/sitemap-gb-003.xml',
  '/sitemap-gb-004.xml',
  '/sitemap-gb-005.xml',
  '/sitemap-gb-006.xml',
  '/sitemap-gb-007.xml',
  '/sitemap-gb-008.xml',
  '/sitemap-gb-009.xml',
  '/sitemap-gb-010.xml',
  '/sitemap-gb-011.xml',
];

const sitemapUrl = '/sitemap-gb-001.xml';

getSitemapUrls(sitemapUrl).then((urls) => {
  if (urls.length > 0) {
    console.log('Extracted URLs:');
    urls.forEach((url) => console.log(url));
  } else {
    console.log('No URLs found or an error occurred.');
  }
});
