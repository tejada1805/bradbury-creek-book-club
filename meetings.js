const upcomingMeetings = [
  {
    title: 'Hooked: A Dark Christmas',
    date: 'December 2026 — Date to be announced',
    description: 'Join us for a dark and enchanting Christmas gathering inspired by Hooked by Emily McIntire. Enjoy festive decorations, book discussions, holiday treats, games, and awards.',
    genre: 'romance',
    icon: '❄',
    tag: 'Upcoming Meeting'
  }
];

const pastMeetings = [
  {
    title: 'BooksGiving: The Witch & Gray After Dark',
    date: 'November 13, 2026',
    description: 'A cozy Thanksgiving-inspired gathering hosted by Carla, combining thrilling stories, good food, games, and gratitude for our bookish community.',
    genre: 'thriller',
    icon: '🍂',
    tag: 'Past Meeting'
  },
  {
    title: 'Dear Debbie: Murder at the Book Club',
    date: 'October 9, 2026',
    description: 'Hosted by Amy, an unforgettable evening of secrets, suspects, murder mystery investigations, and detective awards.',
    genre: 'thriller',
    icon: '✧',
    tag: 'Past Meeting'
  },
  {
    title: 'The Bayou Never Tells',
    date: 'August 21, 2026',
    description: 'A mysterious Southern-inspired gathering filled with butterflies, book discussions, and themed bingo.',
    genre: 'thriller',
    icon: '🦋',
    tag: 'Past Meeting'
  },
  {
    title: 'Flock',
    date: 'July 31, 2026',
    description: 'An evening inspired by Kate Stewart’s Flock, featuring themed decorations, book discussions, and bingo.',
    genre: 'romance',
    icon: '♥',
    tag: 'Past Meeting'
  }
];

// Replace or remove past entries if your final club records differ.
function renderEvents(id,events){const container=document.getElementById(id);for(const e of events){const article=document.createElement('article');article.className='event '+(e.genre||'');const banner=document.createElement('div');banner.className='banner';banner.textContent=e.icon||'✦';const content=document.createElement('div');content.className='content';const date=document.createElement('div');date.className='date';date.textContent=e.date;const title=document.createElement('h3');title.textContent=e.title;const desc=document.createElement('p');desc.textContent=e.description;const tag=document.createElement('span');tag.className='pill';tag.textContent=e.tag||'Meeting';content.append(date,title,desc,tag);article.append(banner,content);container.append(article)}}
renderEvents('upcoming-events',upcomingMeetings);renderEvents('past-events',pastMeetings);
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened))});
