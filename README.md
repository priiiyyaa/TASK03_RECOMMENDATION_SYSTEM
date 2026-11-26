# Reel Good — Movie Recommendation System

A browser-based movie recommender built for **CodSoft Artificial Intelligence Internship — Task 4**. Select movies you enjoy and Reel Good ranks other titles in its catalog by shared genres and themes.

## Run it

Open `index.html` in a modern browser. No installation, build step, server, API key, or account is required. The catalog is bundled in `app.js`; no data leaves your browser.

## Try it

1. The results section starts with six top-rated starter picks, so there is something to explore immediately.
2. Select a few favorites in the catalog.
3. Read the ranked personalized picks below. Each result shows a match percentage and a short explanation of shared genres or themes.
4. Add or remove a favorite to see the ranking update immediately.
5. Use **Reset taste** to clear your selections.

## How recommendations are scored

This is a content-based recommender. Each catalog item has genre and theme tags. The system compares a candidate movie to the combined set of tags from selected favorites, then calculates a weighted overlap score:

- 68% genre overlap
- 32% theme overlap

The denominator accounts for the size of both the candidate's tags and the taste profile. Candidates already selected as favorites are excluded. The six highest scoring candidates are shown; rating is used as a tie-breaker. This is a transparent teaching model, not a claim about personal taste certainty. Sparse profiles can produce ties or broad matches.

The catalog contains 18 curated titles with sample metadata and stylized, locally generated poster art. It is intentionally small so the scoring can be understood and demonstrated. A larger production system could use a licensed dataset, richer metadata, and user feedback to refine a profile.

## Project files

- `index.html` — semantic app structure
- `styles.css` — responsive visual design
- `app.js` — catalog, similarity scoring, explanations, and interactions

## Suggested demo recording

Select a science-fiction favorite and show the ranked matches and shared-tag explanations. Add a comedy or animation favorite and point out how results shift. Finish by resetting the taste profile. Add your GitHub repository link to the LinkedIn video post and include `#codsoft`, as requested in the internship brief.


