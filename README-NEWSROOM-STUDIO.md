# Newsroom Studio

A source-led news discovery and social drafting workspace built on the original Flask Social Media Automation repository.

## Current features
- Topic-based recent news discovery through Google News RSS.
- Political keyword exclusion in the feed API and editorial review reminders.
- Source links, publisher attribution and publication dates.
- Gemini-powered social draft generation for Facebook, Instagram, LinkedIn and X.
- Platform-specific practical length targets.
- Image search suggestions through Unsplash; image licensing and accuracy must be checked.
- Human approval workflow; no automatic publishing in this version.

## Deploy on Vercel
This repository now includes a Next.js app in `app/`. Import the repository into Vercel and use the default Next.js framework settings. No environment variables are required to load news.

## AI key
Open Settings in the app and add a Google Gemini API key from https://aistudio.google.com/app/apikey. The key is saved in browser localStorage and sent directly from the browser to Google's Gemini API. Do not use this on a shared device. Google API usage and free-tier limits may change.

## Editorial limitations
Google News RSS is an aggregation feed, not a verified measure of social virality. Political screening is keyword-based and cannot catch every political story or avoid every false positive. AI rewriting is not fact verification. Check the original article and independent sources before publication. Respect platform policies, copyright, image licensing and disclosure rules.
