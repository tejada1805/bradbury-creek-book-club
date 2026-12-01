const upcomingMeetings = [
  {
    title: 'Hooked: A Dark Christmas',
    date: 'December 2026',
    description: 'An enchanting evening of dark romance, Christmas celebrations, games, holiday treats, and book discussions inspired by Emily McIntire.',
    image: 'assets/hooked-christmas.jpg',
    genre: 'romance',
    tag: 'Upcoming Meeting'
  }
];

const pastMeetings = [
  {
    title: 'BooksGiving',
    date: 'November 13, 2026',
    description: 'The Witch & Gray After Dark. A cozy Thanksgiving-inspired gathering hosted by Carla.',
    image: 'assets/grey.png',
    genre: 'thriller',
    tag: 'Past Meeting'
  },
  {
    title: 'Dear Debbie: Murder at the Book Club',
    date: 'October 9, 2026',
    description: 'Hosted by Amy. An evening of secrets, suspects, murder mystery games, and detective awards.',
    image: 'assets/debbie.png',
    genre: 'thriller',
    tag: 'Past Meeting'
  },
  {
    title: 'The Bayou Never Tells',
    date: 'August 21, 2026',
    description: 'A mysterious Southern-inspired gathering with butterflies, book discussions, and themed bingo.',
    image: 'assets/bayou.png',
    genre: 'thriller',
    tag: 'Past Meeting'
  },
  {
    title: 'Flock',
    date: 'July 31, 2026',
    description: 'An evening inspired by Kate Stewart’s Flock with themed decorations, games, and book discussions.',
    image: 'assets/flok.png',
    genre: 'romance',
    tag: 'Past Meeting'
  }
];

function renderEvents(id, events) {
  const container = document.getElementById(id);
  if (!container) return;

  container.innerHTML = '';

  for (const e of events) {
    const article = document.createElement('article');
    article.className = 'event ' + (e.genre || '');

    const banner = document.createElement('div');
    banner.className = 'banner';

    const link = document.createElement('a');
    link.href = e.image;
    link.target = '_blank';
    link.rel = 'noopener';

    const img = document.createElement('img');
    img.src = e.image;
    img.alt = e.title;
    img.loading = 'lazy';

    img.onerror = () => {
      banner.textContent = '✦';
    };

    link.appendChild(img);
    banner.appendChild(link);

    const content = document.createElement('div');
    content.className = 'content';

    const date = document.createElement('div');
    date.className = 'date';
    date.textContent = e.date;

    const title = document.createElement('h3');
    title.textContent = e.title;

    const desc = document.createElement('p');
    desc.textContent = e.description;

    const tag = document.createElement('span');
    tag.className = 'pill';
    tag.textContent = e.tag;

    content.append(date, title, desc, tag);
    article.append(banner, content);
    container.appendChild(article);
  }
}

renderEvents('upcoming-events', upcomingMeetings);
renderEvents('past-events', pastMeetings);

const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
  });
}
