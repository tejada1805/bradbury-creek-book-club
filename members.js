'use strict';
const db = supabase.createClient('https://yhtlfczgcdgmxpbmijoq.supabase.co','sb_publishable_y6T5Q6bPNNhRGmVtkAtVpA_38do6gDg');
const $ = id => document.getElementById(id);
const redirectTo = location.origin + '/members.html';
const year = new Date().getFullYear();
const labels = {want:'Want to Read',reading:'Currently Reading',completed:'Completed'};
let user=null, books=[], editing=null, recovering=false, generation=0;
const message = text => $('message').textContent=text;
function check(result){if(result.error) throw result.error; return result.data;}
function run(fn, target=message){return async e=>{e?.preventDefault();try{await fn(e);}catch(err){target(err.message||'Something went wrong.');}};}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function clearPrivate(){books=[];editing=null;$('books').replaceChildren();$('welcome').textContent='';$('bookForm').reset();$('search').value='';$('filter').value='all';$('goal').value=25;for(const id of ['total','reading','completed'])$(id).textContent='0';$('progress').value=0;$('progressText').textContent='';if($('editor').open)$('editor').close();}
async function sessionChanged(session){const next=session?.user||null;if(user?.id===next?.id && !recovering && !$('library').hidden)return;const token=++generation;clearPrivate();user=next;$('auth').hidden=!!user||recovering;$('reset').hidden=!recovering;$('library').hidden=true;if(!user||recovering)return;$('welcome').textContent='Welc$('welcome').textContent =
  'Welcome, ' +
  (user.user_metadata?.full_name || 'Reader') +
  '!';ome, '+user.email;$('library').hidden=false;await load(token);}
async function load(token=generation){const owner=user?.id;if(!owner)return;const [b,g]=await Promise.all([db.from('member_books').select('*').eq('user_id',owner).order('created_at',{ascending:false}),db.from('member_goals').select('goal').eq('user_id',owner).eq('year',year).maybeSingle()]);if(token!==generation||user?.id!==owner)return;books=check(b);$('goal').value=check(g)?.goal||25;render();}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function render(){const completed=books.filter(b=>b.status==='completed');$('total').textContent=books.length;$('reading').textContent=books.filter(b=>b.status==='reading').length;$('completed').textContent=completed.length;const count=completed.filter(b=>b.completed_on?.startsWith(String(year)+'-')).length;const goal=Number($('goal').value)||25;$('goalTitle').textContent=year+' Reading Challenge';$('progress').max=goal;$('progress').value=count;$('progressText').textContent=`${count} / ${goal} books completed this year`;const q=$('search').value.toLowerCase();const filter=$('filter').value;const list=books.filter(b=>(filter==='all'||b.status===filter)&&`${b.title} ${b.author}`.toLowerCase().includes(q));$('books').replaceChildren();if(!list.length)$('books').append(el('p','No books here yet. Add a book to get started!'));for(const b of list){const card=el('article',undefined,'book');const fallback=el('div',b.title,'cover');let cover=fallback;try{const url=new URL(b.cover);if(url.protocol==='https:'){cover=el('img',undefined,'cover');cover.alt=b.title+' cover';cover.referrerPolicy='no-referrer';cover.loading='lazy';cover.onerror=()=>cover.replaceWith(fallback);cover.src=url.href;}}catch{}const actions=el('div',undefined,'actions');const edit=el('button','Edit');edit.onclick=()=>openEditor(b);const del=el('button','Delete');del.onclick=run(async()=>{if(!confirm('Delete this book?'))return;check(await db.from('member_books').delete().eq('id',b.id).eq('user_id',user.id));await load();});actions.append(edit,del);card.append(cover,el('h3',b.title),el('div',b.author),el('small',labels[b.status]),el('div','★'.repeat(b.rating)+'☆'.repeat(5-b.rating)),el('p',b.notes),actions);$('books').append(card);}}
function openEditor(b){editing=b||null;$('bookForm').reset();$('editorTitle').textContent=b?'Edit book':'Add book';$('editorError').textContent='';if(b)for(const key of ['title','author','genre','cover','status','rating','completed_on','notes'])$('bookForm').elements.namedItem(key).value=b[key]??'';$('editor').showModal();}
$('authForm').onsubmit=run(async()=>{check(await db.auth.signInWithPassword({email:$('email').value,password:$('password').value}));$('password').value='';message('');});
$('signup').oncl$('signup').onclick = run(async () => {
  if (!$('authForm').reportValidity()) return;

  const fullName = $('fullName').value.trim();

  if (!fullName) {
    message('Please enter your full name.');
    return;
  }

  const data = check(await db.auth.signUp({
    email: $('email').value,
    password: $('password').value,
    options: {
      emailRedirectTo: redirectTo,
      data: {
        full_name: fullName
      }
    }
  }));

  $('password').value = '';

  message(data.session
    ? 'Account created.'
    : 'Check your email to confirm your account.');
});ick=run(async()=>{if(!$('authForm').reportValidity())return;const data=check(await db.auth.signUp({email:$('email').value,password:$('password').value,options:{emailRedirectTo:redirectTo}}));$('password').value='';message(data.session?'Account created.':'Check your email to confirm your account.');});
$('forgot').onclick=run(async()=>{if(!$('email').reportValidity())return;check(await db.auth.resetPasswordForEmail($('email').value,{redirectTo}));message('If an account exists, check your email for a reset link.');});
$('resetForm').onsubmit=run(async()=>{check(await db.auth.updateUser({password:$('newPassword').value}));$('newPassword').value='';recovering=false;await sessionChanged(check(await db.auth.getSession()).session);message('Password updated.');});
$('logout').onclick=run(async()=>{check(await db.auth.signOut());await sessionChanged(null);message('Logged out.');});
$('add').onclick=()=>openEditor(null);$('cancel').onclick=()=>$('editor').close();$('search').oninput=render;$('filter').onchange=render;
$('bookForm').onsubmit=run(async()=>{if(!user)throw Error('Please log in.');const data=Object.fromEntries(new FormData($('bookForm')));data.title=data.title.trim();if(!data.title)throw Error('Enter a title.');data.rating=Number(data.rating);data.completed_on=data.status==='completed'?(data.completed_on||today()):null;if(data.cover&&new URL(data.cover).protocol!=='https:')throw Error('Use an HTTPS cover URL.');const owner=user.id;const id=editing?.id;const button=$('bookForm').querySelector('button[type=submit],button:not([type])');button.disabled=true;try{check(await(id?db.from('member_books').update(data).eq('id',id).eq('user_id',owner):db.from('member_books').insert({...data,user_id:owner})));$('editor').close();await load();}finally{button.disabled=false;}},t=>$('editorError').textContent=t);
$('goalForm').onsubmit=run(async()=>{check(await db.from('member_goals').upsert({user_id:user.id,year,goal:Number($('goal').value)},{onConflict:'user_id,year'}));render();message('Reading goal saved.');});
db.auth.onAuthStateChange((event,session)=>{if(event==='PASSWORD_RECOVERY')recovering=true;setTimeout(()=>sessionChanged(session).catch(e=>message(e.message)),0);});
                                       $('editName').onclick = run(async () => {
  if (!user) return;

  const currentName =
    user.user_metadata?.full_name || '';

  const enteredName = prompt(
    'Enter your full name:',
    currentName
  );

  if (enteredName === null) return;

  const newName = enteredName.trim();

  if (!newName || newName.length > 100) {
    message('Enter a valid name.');
    return;
  }

  const data = check(await db.auth.updateUser({
    data: {
      full_name: newName
    }
  }));

  user = data.user;

  $('welcome').textContent =
    'Welcome, ' + newName + '!';

  message('Your name has been updated.');
});
