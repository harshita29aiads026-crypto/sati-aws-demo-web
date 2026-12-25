# AWS Club SATI — Events Content Guide

The Events page reads event content from `js/events.js`. Add only verified club events. Keep the lists empty until details are confirmed.

## Categories
Use one of these exact category keys: `workshop`, `technical`, `competition`, `community`.

## Upcoming event fields
- `title` (required): official event title.
- `category` (required): one of the category keys above.
- `date` (required): human-readable date.
- `dateISO` (recommended): `YYYY-MM-DD`, used for sorting.
- `time` (optional): confirmed event time.
- `venue` (optional): confirmed location.
- `description` (required): concise and factual summary.
- `image` (optional): project-relative image path.
- `imageAlt` (optional): meaningful image description.
- `registrationUrl` (optional): verified registration URL.

## Past event fields
- `title`, `category`, `date` or `year`, and `description`.
- `venue` (optional).
- `image` and `imageAlt` (optional, but recommended for the archive).
- `detailsUrl` (optional): verified recap or photo-gallery URL.

## Example (replace with real information before publishing)

```js
const events = {
  upcoming: [
    {
      title: 'Official event title',
      category: 'workshop',
      date: '18 March 2027',
      dateISO: '2027-03-18',
      time: '10:00 AM',
      venue: 'Confirmed venue',
      description: 'A short, factual event description.',
      image: 'assets/images/events/event-cover.jpg',
      registrationUrl: 'https://example.com/registration'
    }
  ],
  past: []
};
```

The example values above are illustrative only. Do not publish them as actual club information.
