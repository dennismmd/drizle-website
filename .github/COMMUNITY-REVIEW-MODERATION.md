# Community Reviews — moderation workflow

The public page is `community-reviews.html`. New submissions are sent to the Drizle moderation inbox through the existing Web3Forms integration. The form does not publish submissions automatically.

## Review a submission

1. Read the submission and check that the reviewer describes a first-hand experience.
2. Check for personal data, abusive language, unsupported accusations, spam, undisclosed commercial relationships and photo-rights concerns.
3. If details are unclear, contact the reviewer using the email address supplied. Never publish that address.
4. Approve, decline or request clarification. Only approved reviews belong in the public data file.
5. Do not treat a business owner's response as an independent traveller review. If a response is later added, label it clearly as a business response.

## Publish an approved review

Edit `community-reviews.json` and add an object to the array:

```json
[
  {
    "status": "approved",
    "display_name": "Traveller display name",
    "destination": "Destination visited",
    "rating": 5,
    "visit_date": "Month YYYY",
    "operator": "Tour operator, if supplied",
    "transport": "Transport method, if supplied",
    "accommodation": "Accommodation, if supplied",
    "experience": "Approved review text",
    "photo_url": "https://example.com/photo.jpg"
  }
]
```

Use an empty string for optional fields not supplied. Keep reviewer email addresses and private moderation notes out of this public JSON file. The page only displays entries with `status` set to `approved`.

## Recommendation and photo fields\n\nFor each approved review, include `verdict` (`Absolutely worth it`, `Worth considering`, or `Not worth it`) and `verdict_reason`. Use a `photos` array for up to three approved image URLs. Keep photo links public, safe, relevant and permission-cleared. The public page validates HTTP(S) links and displays a gallery.\n\n## Community Discoveries\n\nSuggestions arrive through the `community-discovery` form. Check first-hand experience or source attribution, exact location, access directions, costs, best time to visit, safety considerations and photo permissions. Do not publish a discovery as verified until key facts have been checked. Approved discoveries can later be added to a curated public data file or destination guide; submissions are not auto-published.\n\n## Current platform limits

- The website is static and hosted on GitHub Pages. Approved reviews are published by updating the JSON file after moderation.
- The current Web3Forms form flow sends text fields to email and has no configured direct-photo upload/storage workflow. Reviewers and discovery contributors can submit up to three photo links instead. Do not claim direct uploads are supported.
- Do not promise automatic public posting, user accounts, business-owner dashboards or photo uploads until a suitable storage and moderation backend is configured.
