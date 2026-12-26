const main = document.querySelector('#main');
const icons = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
  helper:'<path d="M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  creator:'<rect x="3" y="5" width="14" height="14" rx="3"/><path d="m17 10 4-3v10l-4-3Z"/>',
  event:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M7 3v6m10-6v6M3 11h18m-13 4h3m3 0h3"/>',
  artist:'<path d="m14 4 6 6-9 9-6-6Z M5 13l-2 8 8-2m1-12 6 6"/>',
  tester:'<path d="M8 8h8l3 4v5l-3 3H8l-3-3v-5Zm4 0V4m-4 7H3m18 0h-5M5 16H2m20 0h-3m-12 3-3 3m13-3 3 3"/>',
  partner:'<path d="m2 12 5-6 5 2 4-2 6 6-7 7-3-2-3 2-7-7Zm5-6 5 2-3 4 2 2 4-4 6 5"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
const mark = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="mark" x2="1" y2="1"><stop stop-color="#e2d6ff"/><stop offset="1" stop-color="#9b7df2"/></linearGradient></defs><path d="M24 2 44 13v22L24 46 4 35V13Z" fill="#251e3b" stroke="#a58af5" stroke-width="1.5"/><path d="m24 7 4.5 12.5L41 24l-12.5 4.5L24 41l-4.5-12.5L7 24l12.5-4.5Z" fill="url(#mark)"/><path d="m24 14 2.5 7.5L34 24l-7.5 2.5L24 34l-2.5-7.5L14 24l7.5-2.5Z" fill="#292043"/></svg>';
const brand = '<a class="brand" href="/" data-route>'+mark+'<span class="brand-name">Wonderwild<small>STUDIO</small></span></a>';
const roleDetails={
 helper:{desc:'Helpers support the Wonderwild Studio community by assisting members, answering questions and helping maintain a welcoming and respectful environment.',duties:['Help members with questions and problems.','Direct members to appropriate channels and resources.','Report rule violations to the staff team.','Maintain a friendly and respectful environment.','Assist staff when necessary.']},
 'event-host':{desc:'Event Hosts organise and host community events, competitions, activities and giveaways for Wonderwild Studio.',duties:['Host community events.','Organise competitions and activities.','Interact with participants.','Keep events organised and enjoyable.','Coordinate with the Event Host Manager.','Follow event guidelines.']},
 tester:{name:'Tester',dept:'Quality Assurance',icon:'tester',kind:'interest',label:'Interest applications',selection:'QA Leads review interest applications and make the final selection. Applying does not grant the Tester role or guarantee selection.',desc:'Testers help identify, reproduce and report gameplay bugs in Monster Post, providing feedback on updates and features.',duties:['Test new updates and features.','Identify bugs and unexpected behaviour.','Submit clear and detailed gameplay bug reports.','Provide gameplay feedback.','Follow testing instructions.','Communicate findings with QA Leads.'],questions:['Discord username.','Roblox username.','Previous testing or QA experience.','Have you tested Roblox games before?','How would you explain and report a bug?','What would you do if you discovered a major gameplay issue?','What makes a useful and detailed bug report?','Availability and timezone.']},
 'content-creator':{desc:'Content Creators promote Monster Post and Wonderwild Studio through engaging videos, edits, showcases and other social media content.',duties:['Create content related to Monster Post.','Produce promotional videos, edits and showcases.','Help increase awareness of the game.','Follow studio branding and creative direction.','Collaborate with the Content Creator Manager.']},
 artist:{name:'Artist',dept:'Artist Community',icon:'artist',kind:'interest',label:'Fan Artist community',selection:'The Artist Manager reviews applications and selects new Fan Artists. Applying does not grant the Artist role or guarantee selection.',desc:'Artists contribute original artwork inspired by Monster Post, including its creatures, characters, environments and overall universe.',duties:['Create original Monster Post-inspired artwork.','Share artwork for community showcases.','Follow the game’s general creative direction.','Respect intellectual property and artistic ownership.','Collaborate with the Artist Manager.','Participate in art-related community activities.']},
 partner:{name:'Partner',dept:'Partnerships',icon:'partner',kind:'partnership',label:'Partnership request',selection:'For community representatives seeking an official partnership. Authorised management reviews requests. Applying does not establish a partnership or grant a staff role.',desc:'Partners represent communities seeking an official partnership with Wonderwild Studio.',duties:['Represent their community professionally.','Maintain communication between both communities.','Help coordinate partnership announcements.','Follow partnership requirements and guidelines.','Maintain a respectful and mutually beneficial relationship.'],questions:['Discord username.','Roblox username.','Name of the community or server you represent.','Discord server invitation or relevant community link.','What is your role in that community?','Approximate community size.','What does your community focus on?','Why would you like to partner with Wonderwild Studio?','What could both communities offer each other?','Additional information.']}
};
const orderedSlugs=['helper','event-host','tester','content-creator','artist','partner'];
const defaults={
 helper:{name:'Helper',dept:'Community Team',icon:'helper',questions:['Discord username.','Roblox username.','Age range.','Previous moderation or community experience.','Why do you want to become a Helper?','How would you handle someone repeatedly breaking server rules?','How would you handle a disagreement between two members?',"What would you do if you did not know how to answer a question?",'Availability and timezone.']},
 'event-host':{name:'Event Host',dept:'Events Team',icon:'event',questions:['Discord username.','Roblox username.','Previous event-hosting experience.','What types of events would you like to host?','How would you handle disruptive participants?','How would you keep an event entertaining?','Describe one original event idea for Wonderwild Studio.','Availability and timezone.']},
 'content-creator':{name:'Content Creator',dept:'Content Creation',icon:'creator',questions:['Discord username.','Roblox username.','Which platforms do you create content for?','What type of content do you specialise in?','Links to previous content.','What editing software or tools do you use?','Why do you want to become an official Content Creator?','How frequently can you create content?','What content ideas would you bring to Monster Post?']},
 artist:{questions:['Discord username.','Roblox username.','What type of artwork do you specialise in?','Which software or tools do you use?','Provide links to your portfolio or previous artwork.','What inspires your artwork?','Why would you like to become an official Monster Post Artist?','Would you be interested in participating in art showcases or community projects?']}
};
const roles=orderedSlugs.map(slug=>({slug,kind:'staff',...defaults[slug],...roleDetails[slug]}));
const legacySlugs={'fan-artist':'artist'};
const regions=[
 ['Verdant Hollow','verdant','A lush forest of enormous trees, dense greenery and abundant wildlife.',['#10282c','#60b991','#a7e4b1']],
 ['Emberfall','ember','A volcanic landscape of dark mountains, molten lava and fiery terrain.',['#291727','#eb7049','#ffab6c']],
 ['Frostveil','frost','Snow-covered mountains, icy forests and glaciers define this frozen landscape.',['#13283e','#7cbde9','#d0f5ff']],
 ['Duskmire','dusk','Foggy swamp forests conceal ancient ruins and unusual creatures.',['#1e2034','#8772b0','#c7e3a6']],
 ['Celestia','celestia','Floating islands drift beneath beautiful celestial skies.',['#201a40','#ad83e8','#ffd7a7']]
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label,cls='text-link')=>'<a data-route class="'+cls+'" href="'+url+'">'+label+'</a>';
const button=(url,label,primary=true)=>link(url,label+' '+icon('arrow'),'btn '+(primary?'btn-primary':'btn-secondary'));
const eyebrow=t=>'<div class="eyebrow">'+t+'</div>';
const intro=(k,t,p)=>'<div class="page-intro">'+eyebrow(k)+'<h1 class="page-title">'+t+'</h1><p>'+p+'</p></div>';
let draft=null;
let demoApplications=[];
function header(){
 const items=[['/','Home'],['/about','About Us'],['/monster-post','Monster Post'],['/careers','Careers'],['/contact','Contact']];
 document.querySelector('#header').innerHTML='<nav class="nav" aria-label="Main navigation">'+brand+'<button class="menu-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button><div class="nav-links" id="nav-links">'+items.map(([url,label])=>'<a data-route href="'+url+'" class="'+(location.pathname===url?'active':'')+'">'+label+'</a>').join('')+link('/careers','Apply Now '+icon('arrow'),'btn btn-primary btn-small')+'</div></nav>';
 document.querySelector('.menu-toggle').onclick=e=>{let open=document.querySelector('.nav-links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open)};
 document.querySelector('#footer').innerHTML='<div class="footer-inner"><div>'+brand+'<p>Discover. Befriend. Protect.</p></div><div class="footer-links">'+link('/status','Track Application')+link('/privacy','Privacy Policy')+link('/terms','Terms of Use')+link('/contact','Contact')+link('/staff','Staff Access')+'</div></div>';
}
function roleCard(r,full=false){
 return '<article class="role-card"><div class="role-icon">'+icon(r.icon)+'</div><div class="department">'+r.dept+'</div><h3>'+r.name+'</h3>'+(r.label?'<span class="pill">'+r.label+'</span>':'')+'<p>'+esc(r.desc)+'</p>'+(full?'<p class="status '+(r.availability==='Open'?'':'closed')+'">'+r.availability+'</p><div class="card-actions">'+button('/positions/'+r.slug,'View Details',false)+(r.availability==='Open'?button('/apply/'+r.slug,'Apply Now'):'<span class="pill">Applications unavailable</span>')+'</div>':link('/positions/'+r.slug,'View position '+icon('arrow')))+'</article>';
}
function home(){
 return '<section class="hero"><div class="hero-art" role="img" aria-label="Illustrated fantasy landscape with a glowing arch and floating islands"></div><div class="hero-inner">'+eyebrow('Wonderwild Studio')+'<h1>Creating Worlds<br>Worth <em>Discovering.</em></h1><p>We are an independent game development studio focused on creating immersive experiences, memorable worlds and original adventures.</p><div class="actions">'+button('/monster-post','Discover Monster Post')+button('/careers','Join Our Team',false)+'</div></div><div class="hero-caption">Monster Post · World concept</div></section>'+
 '<section class="section"><div class="section-head"><div><div class="kicker">Flagship project</div><h2>Featured Game</h2></div></div><article class="feature"><div class="feature-art"><img src="/art/monster-post-logo.svg" alt="Monster Post game logo"></div><div class="feature-body"><span class="pill">Creature-Collecting Adventure</span><h3 class="feature-title">Monster Post</h3><div class="tagline">Discover. Befriend. Protect.</div><p>Explore mysterious regions, discover unique creatures, befriend them and build your own personal sanctuary.</p>'+link('/monster-post','Explore Monster Post '+icon('arrow'))+'</div></article></section>'+
 '<section class="section"><div class="section-head"><div><div class="kicker">Community recruitment</div><h2>Become Part of Wonderwild.</h2><p>We’re looking for dedicated and creative individuals who want to contribute to our community and help make Monster Post a memorable experience.</p></div>'+button('/careers','Explore Opportunities',false)+'</div><div class="role-grid">'+roles.map(r=>roleCard(r)).join('')+'</div></section>';
}
function about(){return '<div class="page">'+intro('The studio','About Wonderwild','An independent game development studio bringing imaginative worlds and community together.')+'<div class="prose"><h2>Who we are</h2><p>Wonderwild Studio creates original game experiences inspired by exploration, creativity and player connection. Our flagship project is Monster Post, a fantasy creature-collecting adventure for Roblox.</p><h2>Our vision</h2><p>We want to build worlds that invite curiosity and make space for players to create meaningful experiences of their own.</p><h2>Our goals</h2><p>We aim to make exploration rewarding, give creatures distinct identities and create a welcoming community around shared adventures.</p><h2>Our development philosophy</h2><p>We value thoughtful iteration, clear creative direction and collaboration. Planned features guide the project as it develops and may change along the way.</p>'+button('/monster-post','Explore Monster Post')+'</div></div>'}
function monster(){return '<div class="page">'+intro('Flagship project','Monster Post','Discover. Befriend. Protect.')+'<div class="feature"><div class="feature-art"></div><div class="feature-body"><span class="pill">Fantasy creature-collecting adventure</span><h2 class="feature-title">A world to discover</h2><p>Explore a mysterious world, discover creatures, befriend them and protect them in a sanctuary of your own.</p></div></div><div class="section-head" style="margin-top:38px"><div><div class="kicker">World concept</div><h2>Five regions</h2></div></div><div class="region-grid">'+regions.map(([n,f,d,colors])=>'<article class="region"><img loading="lazy" src="/art/'+f+'.svg" alt="Illustrated concept for '+n+'"><div class="region-body"><h3>'+n+'</h3><p>'+d+'</p><div class="swatches" aria-label="Colour palette">'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</div></div></article>').join('')+'</div><div class="panel" style="margin-top:25px"><div class="kicker">Development plans</div><h3>Planned gameplay features</h3><ul class="list"><li>Creature discovery, collection and befriending</li><li>Exploration and a creature encyclopedia</li><li>Personal sanctuaries and habitat building</li><li>Creature interactions, quests and progression</li></ul><p class="department">These features are planned and may change during development.</p></div></div>'}
function careers(){return '<div class="page">'+intro('Community recruitment','Find Your Place at Wonderwild.','Explore community opportunities, interest applications and partnership requests at Wonderwild Studio.')+'<div class="filters"><input id="search" type="search" placeholder="Search positions" aria-label="Search positions"><select id="category" aria-label="Filter by department"><option value="">All departments</option>'+roles.map(r=>'<option>'+r.dept+'</option>').join('')+'</select></div><div class="role-grid recruitment-grid" id="roles">'+roles.map(r=>roleCard(r,true)).join('')+'</div></div>'}
function selectionNote(r){return r.selection?'<div class="notice">'+esc(r.selection)+'</div>':''}
function position(r){return '<div class="page">'+link('/careers','← All opportunities','back')+intro(r.dept,r.name,esc(r.desc))+'<div class="panel form-wrap"><span class="status '+(r.availability==='Open'?'':'closed')+'">'+r.availability+'</span>'+selectionNote(r)+'<h3 style="margin-top:18px">'+(r.kind==='partnership'?'Partner responsibilities':'Responsibilities')+'</h3><ul class="list">'+r.duties.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul><h3>Application requirements</h3><p class="department">Provide your Discord and Roblox usernames and answer the questions about '+(r.kind==='partnership'?'your community and proposed partnership.':'your relevant experience and interests.')+'</p>'+(r.availability==='Open'?button('/apply/'+r.slug,r.kind==='partnership'?'Request partnership':'Apply for '+r.name):button('/careers','View opportunities',false))+'</div></div>'}
function applyPage(r){
 if(r.availability!=='Open')return '<div class="page">'+intro('Recruitment',r.name,'Applications are currently '+r.availability.toLowerCase()+'.')+button('/careers','View opportunities',false)+'</div>';
 return '<div class="page">'+link('/positions/'+r.slug,'← Position details','back')+intro(r.kind==='partnership'?'Partnership request':'Application form',r.name,'Complete the questions below, then review your answers before continuing.')+'<div class="panel form-wrap">'+selectionNote(r)+'<div class="notice">Preview mode. Answers stay in this page session and are not sent to the studio. Avoid sharing sensitive information.</div><form id="application">'+r.questions.map((q,i)=>{
 let input;
 if(r.slug==='helper'&&i===2)input='<select name="q'+i+'" required><option value="">Select an age range</option><option>Under 13</option><option>13–15</option><option>16–17</option><option>18 or older</option><option>Prefer not to say</option></select>';
 else if(i<2)input='<input name="q'+i+'" required maxlength="80" autocomplete="off">';
 else input='<textarea name="q'+i+'" '+(i===4&&['content-creator','artist'].includes(r.slug)||r.slug==='partner'&&i===9?'':'required')+' maxlength="1500" placeholder="Your answer"></textarea>';
 return '<label class="field"><span>'+(i+1)+'. '+esc(q)+'</span>'+input+'</label>';
 }).join('')+'<button class="btn btn-primary" type="submit">Review answers '+icon('arrow')+'</button></form></div></div>';
}
function reviewPage(){
 if(!draft)return missing();
 return '<div class="page">'+intro('Application review','Review your answers','Check your responses before completing this preview.')+'<div class="panel form-wrap">'+selectionNote(draft.role)+'<h3>'+esc(draft.role.name)+'</h3><dl class="review-list">'+draft.role.questions.map((q,i)=>'<dt>'+esc(q)+'</dt><dd>'+esc(draft.answers[i])+'</dd>').join('')+'</dl><div class="actions"><button class="btn btn-secondary" id="edit-draft">Edit answers</button><button class="btn btn-primary" id="submit-draft">Complete preview</button></div></div></div>';
}
function confirmation(){
 const a=demoApplications[demoApplications.length-1];
 if(!a)return missing();
 return '<div class="page">'+intro('Application preview','Preview complete','Your sample '+(a.partnership?'partnership request':'application')+' has been added to this session only.')+'<div class="panel form-wrap"><div class="kicker">Preview reference</div><h3>'+esc(a.ref)+'</h3><p class="department">Save this reference to try the status preview during this session.</p><div class="actions">'+button('/status','Check status')+button('/careers','Back to opportunities',false)+'</div></div></div>';
}
function statusPage(){
 return '<div class="page">'+intro('Application tracking','Track your application','Use your reference and Discord username to look up a session preview.')+'<div class="panel form-wrap"><div class="notice">Tracking is available for previews in this browser session only.</div><form id="track"><label class="field"><span>Reference ID</span><input name="ref" required maxlength="60"></label><label class="field"><span>Discord username</span><input name="user" required maxlength="80"></label><button class="btn btn-primary">Check status</button></form><div id="track-result" aria-live="polite"></div></div></div>';
}
const statuses=['Submitted','Under Review','Shortlisted','Interview / Discussion','Accepted','Rejected','Withdrawn'];
const explanations={'Submitted':'The application has been submitted.','Under Review':'The team is reviewing the application.','Shortlisted':'The application has been shortlisted.','Interview / Discussion':'The application has reached the discussion stage.','Accepted':'The application has been accepted.','Rejected':'The application was not selected.','Withdrawn':'The application has been withdrawn.'};
function contact(){
 const c=window.WONDERWILD_CONFIG;
 const external=(url,label)=>/^(https?:\/\/|mailto:)/i.test(url||'')?'<a class="text-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':'<p class="department">Contact link not yet configured.</p>';
 return '<div class="page">'+intro('Get in touch','Contact Wonderwild','Find the right place for studio, community and recruitment enquiries.')+'<div class="split">'+['General studio enquiries','Community enquiries','Recruitment enquiries'].map((t,i)=>'<article class="panel"><div class="role-icon">'+icon(['compass','helper','event'][i])+'</div><h3>'+t+'</h3><p class="department">'+['Studio and project questions.','Community activities and participation.','Questions about the application process.'][i]+'</p>'+(i===1?external(c.robloxCommunity,'Visit Roblox community'):i===2?(c.recruitmentContact?external(c.recruitmentContact,'Contact recruitment'):link('/careers','Explore recruitment '+icon('arrow'))):external(c.generalContact,'Contact the studio'))+'</article>').join('')+'</div>'+(c.socialLinks.length?'<div class="panel" style="margin-top:18px"><h3>Social links</h3>'+c.socialLinks.map(s=>external(s.url,s.label)).join(' · ')+'</div>':'')+'</div>';
}
function legal(type){
 const privacy=type==='privacy';
 return '<div class="page">'+intro('Studio policies',privacy?'Privacy Policy':'Terms of Use','Information for visitors and community applicants.')+'<div class="prose">'+(privacy?
 '<h2>Recruitment information</h2><p>The application questions cover Discord and Roblox usernames, role-related experience, availability and relevant creative work. Helpers may be asked for an age range. Portfolio links are optional where applicable.</p><h2>How information is used</h2><p>Recruitment information is intended for evaluating applications and communicating about the recruitment process. This preview keeps answers in the current browser session and does not send them to the studio.</p><h2>For younger applicants</h2><p>Share only information relevant to the position. Never include passwords, government IDs, home addresses, phone numbers or other sensitive details. Ask a trusted adult if you are unsure about sharing information.</p><h2>Questions</h2><p>Use the contact page for available studio and community links. A production privacy policy should specify the operator, retention periods and applicable privacy rights before real submissions open.</p>':
 '<h2>Using this website</h2><p>This website introduces Wonderwild Studio and the planned Monster Post project. Content and features may change as development progresses.</p><h2>Community participation</h2><p>Provide accurate, relevant application answers and respect other community members and their creative work. Only share material you have permission to share.</p><h2>Recruitment</h2><p>Applications do not guarantee acceptance or a response within a particular time. Recruitment availability may change.</p><h2>Preview limitations</h2><p>The application and tracking demonstrations are local to this session. They do not constitute a real submission.</p>')+'</div></div>';
}
roles.forEach(r=>{
 const configured=window.WONDERWILD_CONFIG.recruitment?.[r.slug];
 r.availability=['Open','Paused','Closed'].includes(configured)?configured:'Closed';
});
function dashboard(){
 return '<div class="page">'+intro('Local preview','Recruitment dashboard','Demonstration workspace with session-only sample data. No private application records are connected.')+'<div class="role-grid">'+[['Total',demoApplications.length],['Submitted',demoApplications.filter(a=>a.status==='Submitted').length],['Under Review',demoApplications.filter(a=>a.status==='Under Review').length],['Accepted',demoApplications.filter(a=>a.status==='Accepted').length],['Rejected',demoApplications.filter(a=>a.status==='Rejected').length],['Shortlisted',demoApplications.filter(a=>a.status==='Shortlisted').length],['Open positions',roles.filter(r=>r.availability==='Open').length]].map(([n,v])=>'<div class="panel"><div class="kicker">'+n+'</div><h3>'+v+'</h3></div>').join('')+'</div><h2 class="page-title" style="font-size:32px">Applications</h2><div class="filters"><input id="admin-search" placeholder="Search preview applicants" aria-label="Search preview applicants"><select id="admin-role" aria-label="Filter position"><option value="">All positions</option>'+roles.map(r=>'<option>'+r.name+'</option>').join('')+'</select><select id="admin-status" aria-label="Filter status"><option value="">All statuses</option>'+statuses.map(s=>'<option>'+s+'</option>').join('')+'</select></div><div id="admin-list"></div><h2 class="page-title" style="font-size:32px">Position availability</h2><div class="role-grid">'+roles.map(r=>'<div class="panel"><h3>'+r.name+'</h3><label class="field"><span>Recruitment status</span><select data-availability="'+r.slug+'">'+['Open','Paused','Closed'].map(s=>'<option '+(r.availability===s?'selected':'')+'>'+s+'</option>').join('')+'</select></label><button class="btn btn-secondary btn-small" data-edit-role="'+r.slug+'">Edit preview details</button></div>').join('')+'</div><div id="role-editor"></div></div>';
}
function adminList(){
 const q=document.querySelector('#admin-search').value.toLowerCase(),r=document.querySelector('#admin-role').value,s=document.querySelector('#admin-status').value;
 const list=demoApplications.filter(a=>(!q||(a.ref+' '+a.answers[0]).toLowerCase().includes(q))&&(!r||a.role.name===r)&&(!s||a.status===s));
 document.querySelector('#admin-list').innerHTML=list.length?list.map(a=>'<article class="panel" style="margin:10px 0"><h3>'+esc(a.role.name)+' · '+esc(a.ref)+'</h3><p class="department">'+(a.partnership?'Partnership request':a.role.kind==='interest'?'Interest application':'Community application')+'</p><label class="field"><span>Status</span><select data-change-status="'+a.ref+'">'+statuses.map(t=>'<option '+(t===a.status?'selected':'')+'>'+t+'</option>').join('')+'</select></label><details><summary>Review answers</summary><dl class="review-list">'+a.role.questions.map((q,i)=>'<dt>'+esc(q)+'</dt><dd>'+esc(a.answers[i])+'</dd>').join('')+'</dl></details><label class="field"><span>Preview note</span><textarea data-note="'+a.ref+'">'+esc(a.note||'')+'</textarea></label><label><input style="width:auto" type="checkbox" data-archive="'+a.ref+'" '+(a.archived?'checked':'')+'> Archived</label><p class="department">'+esc((a.log||[]).join(' · '))+'</p></article>').join(''):'<div class="empty">No matching preview applications.</div>';
}
function missing(){return '<div class="page">'+intro('Page unavailable','Page not found','This page or session preview is unavailable.')+button('/','Return home')+'</div>'}
function render(){
 const path=location.pathname.replace(/\/$/,'')||'/';
 const parts=path.split('/').filter(Boolean);
 const slug=legacySlugs[parts[1]]||parts[1];
 const r=roles.find(x=>x.slug===slug);
 let html;
 if(path==='/')html=home();
 else if(path==='/about')html=about();
 else if(path==='/monster-post')html=monster();
 else if(path==='/careers')html=careers();
 else if(parts.length===2&&parts[0]==='positions'&&r)html=position(r);
 else if(parts.length===2&&parts[0]==='apply'&&r)html=applyPage(r);
 else if(path==='/review')html=reviewPage();
 else if(path==='/confirmation')html=confirmation();
 else if(path==='/status')html=statusPage();
 else if(path==='/contact')html=contact();
 else if(path==='/privacy'||path==='/terms')html=legal(path.slice(1));
 else if(path==='/admin-preview'||path==='/staff')html=dashboard();
 else html=missing();
 main.innerHTML=html; header();
 document.title=(path==='/'?'Wonderwild Studio':(main.querySelector('h1')?.textContent||'Wonderwild Studio')+' — Wonderwild Studio');
 if(path==='/careers'){
  const filter=()=>{const q=document.querySelector('#search').value.toLowerCase(),c=document.querySelector('#category').value;const matches=roles.filter(r=>(r.name+' '+r.dept).toLowerCase().includes(q)&&(!c||r.dept===c));document.querySelector('#roles').innerHTML=matches.length?matches.map(r=>roleCard(r,true)).join(''):'<div class="empty">No matching positions.</div>'};
  document.querySelector('#search').oninput=filter;document.querySelector('#category').onchange=filter;
 }
 const form=document.querySelector('#application');
 if(form){
  if(draft&&draft.role===r)r.questions.forEach((q,i)=>form.elements['q'+i].value=draft.answers[i]||'');
  form.onsubmit=e=>{e.preventDefault();const data=new FormData(form);const answers=r.questions.map((q,i)=>String(data.get('q'+i)).trim());
   const optional=i=>i===4&&['content-creator','artist'].includes(r.slug)||r.slug==='partner'&&i===9;
   if(answers.some((a,i)=>!a&&!optional(i))){let message=form.querySelector('.error');if(!message){message=document.createElement('p');message.className='error';message.setAttribute('role','alert');form.append(message)}message.textContent='Please complete every required answer.';return}
   draft={role:r,answers};go('/review')};
 }
 const edit=document.querySelector('#edit-draft');if(edit)edit.onclick=()=>go('/apply/'+draft.role.slug);
 const submit=document.querySelector('#submit-draft');if(submit)submit.onclick=()=>{
  if(draft.role.availability!=='Open'){go('/careers');return}
  if(demoApplications.some(a=>a.role.slug===draft.role.slug&&a.answers[0].toLowerCase()===draft.answers[0].toLowerCase())){
   if(!document.querySelector('#duplicate'))submit.insertAdjacentHTML('beforebegin','<p id="duplicate" class="notice" role="alert">This username already has a preview for this position.</p>');return
  }
  const ref='WW-PREVIEW-'+String(demoApplications.length+1).padStart(4,'0');
  const partnership=draft.role.kind==='partnership'?{communityName:draft.answers[2],communityLink:draft.answers[3],representativeRole:draft.answers[4],size:draft.answers[5],focus:draft.answers[6],reason:draft.answers[7],mutualBenefits:draft.answers[8],additionalInformation:draft.answers[9]}:null;
  demoApplications.push({...draft,partnership,role:{...draft.role,questions:[...draft.role.questions]},ref,status:'Submitted',date:new Date().toLocaleDateString(),log:['Submitted']});draft=null;go('/confirmation');
 };
 const track=document.querySelector('#track');if(track)track.onsubmit=e=>{
  e.preventDefault();const f=new FormData(track),a=demoApplications.find(x=>x.ref.toLowerCase()===String(f.get('ref')).trim().toLowerCase()&&x.answers[0].toLowerCase()===String(f.get('user')).trim().toLowerCase());
  const stage=a?({Submitted:1,'Under Review':2,Shortlisted:3,'Interview / Discussion':4,Accepted:5,Rejected:5,Withdrawn:5}[a.status]):0;
  document.querySelector('#track-result').innerHTML=a?'<div class="notice"><strong>'+esc(a.role.name)+'</strong><br>Submitted '+esc(a.date)+'<br>Status: '+esc(a.status)+'<br>'+esc(explanations[a.status])+'<progress aria-label="Application progress" style="width:100%;margin-top:12px" max="5" value="'+stage+'"></progress></div>':'<p class="error">No matching preview application was found.</p>';
 };
 if(path==='/admin-preview'||path==='/staff'){
  adminList();['admin-search','admin-role','admin-status'].forEach(id=>document.querySelector('#'+id).addEventListener('input',adminList));
 }
}
function go(path){history.pushState({},'',path);render();window.scrollTo(0,0);main.focus({preventScroll:true})}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-route]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();go(a.getAttribute('href'));return}
 const edit=e.target.closest('[data-edit-role]');
 if(edit){const r=roles.find(x=>x.slug===edit.dataset.editRole);document.querySelector('#role-editor').innerHTML='<form class="panel" id="edit-role-form"><h3>Edit '+esc(r.name)+'</h3><label class="field"><span>Description</span><textarea name="desc" required>'+esc(r.desc)+'</textarea></label><label class="field"><span>Questions, one per line</span><textarea name="questions" required>'+esc(r.questions.join('\n'))+'</textarea></label><button class="btn btn-primary">Save preview</button></form>';
 document.querySelector('#edit-role-form').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target);r.desc=String(f.get('desc'));r.questions=String(f.get('questions')).split('\n').map(x=>x.trim()).filter(Boolean);render()};}
});
document.addEventListener('change',e=>{
 const d=e.target.dataset;
 if(d.availability){roles.find(r=>r.slug===d.availability).availability=e.target.value;render()}
 if(d.changeStatus){const a=demoApplications.find(x=>x.ref===d.changeStatus);a.status=e.target.value;a.log.push(a.status);render()}
 if(d.note){demoApplications.find(x=>x.ref===d.note).note=e.target.value}
 if(d.archive){demoApplications.find(x=>x.ref===d.archive).archived=e.target.checked}
});
window.addEventListener('popstate',render);
render();
async function loadPublishedPositions(){
 if(typeof fetch!=='function')return;
 try{
  const response=await fetch('/api/positions');
  if(!response.headers.get('content-type')?.includes('application/json'))return;
  if(!response.ok)throw new Error('Position data unavailable');
  const data=await response.json();
  if(data.mode!=='database')return;
  for(const role of roles){
   const position=data.positions.find(item=>item.slug===role.slug);
   if(!position){role.availability='Closed';continue}
   role.name=position.name;
   role.dept=position.department;
   role.desc=position.description;
   role.duties=position.responsibilities;
   role.questions=position.questions;
   role.availability=position.availability;
  }
  if(location.pathname==='/'||location.pathname==='/careers'||location.pathname.startsWith('/positions/'))render();
 }catch{
  for(const role of roles)role.availability='Closed';
  if(location.pathname==='/careers'||location.pathname.startsWith('/positions/'))render();
 }
}
loadPublishedPositions();
