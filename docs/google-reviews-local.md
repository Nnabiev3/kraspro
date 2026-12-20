# Local Google Business Profile reviews preview

Preview: http://127.0.0.1:3485/review-preview (development only). The home page is unchanged. Before authorization the preview explicitly shows the existing CMS reviews as layout samples.

1. In the Google Cloud project approved for Business Profile API access, confirm that Google My Business API, My Business Account Management API and My Business Business Information API are enabled. Create/download an OAuth client of type **Desktop app**. If the OAuth app is in Testing, add the Google account that manages KrasPro as a test user. Leave the JSON on your computer; do not send or commit it.
2. In the KrasPro project run `node scripts/connect-google-reviews.mjs "C:\path\to\client_secret.json"`. Open the URL it prints in the Chrome profile that manages KrasPro, choose that Google account and grant consent. Google requires the business.manage scope; this preview only reads reviews and account/location IDs to verify the correct business. The script confirms access to the profile matching KrasPro’s Place ID before saving the local configuration.
3. Refresh the preview. It shows a maximum of six items in original publication order, without filtering by rating, and a link to the Google profile. Confirm the ordering against the live profile before approving any rollout.

The local configuration is ignored by Git and is never served as page data. Reviews are not retained in MySQL or written to disk by this prototype. Do not copy the development token to production. Verify Google's public-display terms and authorize a production configuration separately before deployment.
