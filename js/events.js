/*
 * AWS CLUB SATI — Events data and rendering
 *
 * Add only confirmed club information to the arrays below.
 * Keep the arrays empty until event details are verified.
 *
 * Upcoming event example:
 * {
 *   title: 'AWS Cloud Foundations Workshop',
 *   category: 'workshop', // workshop | technical | competition | community
 *   date: '18 March 2027',
 *   dateISO: '2027-03-18', // YYYY-MM-DD; used for sorting when supplied
 *   time: '10:00 AM',
 *   venue: 'SATI, Vidisha',
 *   description: 'A short, factual description of the session.',
 *   image: 'assets/images/events/workshop-cover.jpg',
 *   registrationUrl: 'https://example.com/registration'
 * }
 *
 * Past event example:
 * {
 *   title: 'Introduction to Cloud Computing',
 *   category: 'workshop',
 *   date: '12 February 2027',
 *   year: '2027',
 *   venue: 'SATI, Vidisha',
 *   description: 'A short summary of what took place.',
 *   image: 'assets/images/events/cloud-session.jpg',
 *   detailsUrl: 'https://example.com/event-recap' // optional
 * }
 */
(() => {
  'use strict';

  const events = {
    upcoming: [],
    past: []
  };

  const categoryLabels = {
    workshop: 'Workshop',
    technical: 'Tech talk',
    competition: 'Competition',
    community: 'Community'
  };

  const upcomingRoot = document.querySelector('[data-event-list="upcoming"]');
  const pastRoot = document.querySelector('[data-event-list="past"]');
  const archiveCount = document.querySelector('#archive-count');
  const filterButtons = [...document.querySelectorAll('[data-event-filter]')];
  let activeArchiveFilter = 'all';

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeEmptyVisual = (kind) => {
    const visual = makeElement('div', `event-empty-visual event-empty-visual-${kind}`);
    visual.setAttribute('aria-hidden', 'true');

    if (kind === 'upcoming') {
      const paper = makeElement('div', 'mini-calendar');
      const top = makeElement('div', 'mini-calendar-top');
      top.append(makeElement('span', '', 'A LOOK AHEAD'), makeElement('span', '', '— —'));
      const month = makeElement('strong', 'mini-calendar-month', 'NEXT');
      const grid = makeElement('div', 'mini-calendar-grid');
      for (let index = 0; index < 12; index += 1) {
        const cell = makeElement('span', index === 5 ? 'is-marked' : '', index === 5 ? '·' : '');
        grid.append(cell);
      }
      paper.append(top, month, grid);
      visual.append(paper, makeElement('span', 'calendar-side-note', 'DATE TO BE ANNOUNCED'));
      return visual;
    }

    const collage = makeElement('div', 'archive-collage');
    const tiles = [
      ['collage-tile collage-tile-large', 'MOMENTS'],
      ['collage-tile collage-tile-small collage-tile-sage', 'PEOPLE'],
      ['collage-tile collage-tile-small collage-tile-amber', 'IDEAS']
    ];
    tiles.forEach(([className, label], index) => {
      const tile = makeElement('span', className, label);
      tile.dataset.tile = String(index + 1);
      collage.append(tile);
    });
    visual.append(collage);
    return visual;
  };

  const makeEmptyState = (kind, filtered = false) => {
    const wrapper = makeElement('div', `event-empty-state ${kind === 'upcoming' ? 'event-empty-upcoming' : 'event-empty-archive'}`);
    const visual = makeEmptyVisual(kind);
    const copy = makeElement('div', 'event-empty-copy');
    const label = makeElement('p', 'event-empty-label', filtered ? 'NO MATCHES' : (kind === 'upcoming' ? 'CALENDAR UPDATES' : 'THE ARCHIVE'));
    const title = makeElement('h3', '', filtered ? 'No stories in this category yet.' : (kind === 'upcoming' ? 'The next date is still being planned.' : 'The first event story is waiting to be added.'));
    const description = makeElement('p', '', filtered
      ? 'Try another category, or return when more event stories have been added.'
      : (kind === 'upcoming'
        ? 'There are no confirmed upcoming events to publish right now. Check back for official dates, venues and registration details.'
        : 'When the club archive is ready, this space will bring together real photographs, short recaps and memorable moments.'));

    copy.append(label, title, description);
    wrapper.append(visual, copy);
    return wrapper;
  };

  const makeEventCard = (event, kind, index) => {
    const article = makeElement('article', `event-story-card event-story-${kind}`);

    const media = makeElement('div', 'event-story-media');
    const showMediaFallback = () => {
      media.classList.add('event-media-fallback');
      media.replaceChildren(
        makeElement('span', 'event-media-index', String(index + 1).padStart(2, '0')),
        makeElement('span', 'event-media-caption', kind === 'past' ? 'EVENT STORY' : 'UPCOMING EVENT')
      );
    };
    if (event.image) {
      const image = makeElement('img', 'event-story-image');
      image.src = event.image;
      image.alt = event.imageAlt || `${event.title} event photograph`;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('error', showMediaFallback, { once: true });
      media.append(image);
    } else {
      showMediaFallback();
    }

    const meta = makeElement('div', 'event-story-meta');
    const category = makeElement('span', 'event-category', categoryLabels[event.category] || 'Club event');
    const date = makeElement('span', 'event-story-date', event.date || event.year || 'Date to be confirmed');
    meta.append(category, date);

    const content = makeElement('div', 'event-story-content');
    const title = makeElement('h3', '', event.title || 'Untitled event');
    const description = makeElement('p', '', event.description || 'Event details will be shared soon.');
    content.append(meta, title, description);

    const details = [];
    if (event.time) details.push(event.time);
    if (event.venue) details.push(event.venue);
    if (details.length) content.append(makeElement('p', 'event-story-details', details.join(' · ')));

    if (event.registrationUrl || event.detailsUrl) {
      const link = makeElement('a', 'event-story-link', event.registrationUrl ? 'Registration details ↗' : 'Read the story ↗');
      link.href = event.registrationUrl || event.detailsUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      content.append(link);
    }

    article.append(media, content);
    return article;
  };

  const renderUpcoming = () => {
    if (!upcomingRoot) return;
    upcomingRoot.replaceChildren();
    const sorted = [...events.upcoming].sort((a, b) => {
      if (!a.dateISO || !b.dateISO) return 0;
      return new Date(a.dateISO) - new Date(b.dateISO);
    });

    if (!sorted.length) {
      upcomingRoot.append(makeEmptyState('upcoming'));
      return;
    }

    const grid = makeElement('div', 'upcoming-event-grid');
    sorted.forEach((event, index) => grid.append(makeEventCard(event, 'upcoming', index)));
    upcomingRoot.append(grid);
  };

  const renderArchive = () => {
    if (!pastRoot) return;
    pastRoot.replaceChildren();
    const filtered = events.past.filter((event) => activeArchiveFilter === 'all' || event.category === activeArchiveFilter);

    if (archiveCount) {
      archiveCount.textContent = events.past.length
        ? `${filtered.length} ${filtered.length === 1 ? 'story' : 'stories'} shown`
        : 'Waiting for the first story';
    }

    if (!events.past.length) {
      pastRoot.append(makeEmptyState('past'));
      return;
    }

    if (!filtered.length) {
      pastRoot.append(makeEmptyState('past', true));
      return;
    }

    const grid = makeElement('div', 'past-event-grid');
    filtered.forEach((event, index) => grid.append(makeEventCard(event, 'past', index)));
    pastRoot.append(grid);
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeArchiveFilter = button.dataset.eventFilter || 'all';
      filterButtons.forEach((candidate) => {
        const isActive = candidate === button;
        candidate.classList.toggle('is-active', isActive);
        candidate.setAttribute('aria-pressed', String(isActive));
      });
      renderArchive();
    });
  });

  renderUpcoming();
  renderArchive();
})();
