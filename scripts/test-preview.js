const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('public/app.js', 'utf8');
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {
    innerHTML:'', value:'', dataset:{}, elements:new Proxy({}, {get:(o,k)=>o[k]||(o[k]={value:''})}),
    classList:{toggle:()=>true}, setAttribute(){}, addEventListener(){}, focus(){}, querySelector(){return null}
  });
  return elements.get(id);
}
const location = {pathname:'/'};
const document = {
  querySelector(s) {
    const html=element('#main').innerHTML;
    const conditional=['#application','#track','#edit-draft','#submit-draft','#admin-search','#admin-role','#admin-status'];
    if(conditional.includes(s)&&!html.includes('id="'+s.slice(1)+'"'))return null;
    return element(s);
  },
  addEventListener(){}, title:''
};
const window = {scrollTo(){},addEventListener(){},WONDERWILD_CONFIG:{robloxCommunity:'https://www.roblox.com/share/g/196946138',socialLinks:[],recruitment:{helper:'Open','event-host':'Open',tester:'Open','content-creator':'Open',artist:'Open',partner:'Open'}}};
class FormDataMock {
  constructor(form){this.values=form.values||{}}
  get(k){return this.values[k]??''}
}
const context=vm.createContext({document,window,location,FormData:FormDataMock,Date,console,
  history:{pushState:(_,__,path)=>location.pathname=path}});
vm.runInContext(source,context);
const run=code=>vm.runInContext(code,context);
const html=()=>element('#main').innerHTML;
assert.match(html(),/Creating Worlds/);
for(const route of ['/about','/monster-post','/careers','/contact','/privacy','/terms','/status']){
  run('go('+JSON.stringify(route)+')');
  assert.match(html(),/<h1/);
}
assert.equal(run('roles.length'),6);
assert.equal(run('roles.map(r=>r.questions.length).join(",")'),'9,8,8,9,8,10');
for(const slug of ['helper','event-host','tester','content-creator','artist','partner']){
  run('go("/positions/'+slug+'")');
  assert.match(html(),/responsibilities/i);
  run('go("/apply/'+slug+'")');
  assert.match(html(),/id="application"/);
  if(slug==='tester')assert.match(html(),/QA Leads/);
  if(slug==='artist')assert.match(html(),/Artist Manager/);
  if(slug==='partner')assert.match(html(),/Partnership request/);
  const form=element('#application');
  form.values=Object.fromEntries(Array.from({length:9},(_,i)=>['q'+i,'Sample '+i]));
  form.onsubmit({preventDefault(){}});
  assert.equal(location.pathname,'/review');
  element('#submit-draft').onclick();
  assert.equal(location.pathname,'/confirmation');
  assert.match(html(),/Preview complete/);
}
run('go("/status")');
element('#track').values={ref:'WW-PREVIEW-0001',user:'Sample 0'};
element('#track').onsubmit({preventDefault(){}});
assert.match(element('#track-result').innerHTML,/Submitted/);
assert.equal(run('demoApplications.filter(a=>a.partnership!==null).length'),1);
assert.equal(run('demoApplications.find(a=>a.partnership).partnership.communityName'),'Sample 2');
run('demoApplications[0].status="Under Review"; go("/status")');
element('#track').values={ref:'WW-PREVIEW-0001',user:'Sample 0'};
element('#track').onsubmit({preventDefault(){}});
assert.match(element('#track-result').innerHTML,/Under Review/);
run('go("/positions/fan-artist")');
assert.match(html(),/Artist Manager/);
run('go("/admin-preview")');
assert.match(html(),/Recruitment dashboard/);
run('go("/staff")');
assert.match(html(),/Recruitment dashboard/);
run('roles[0].availability="Closed"; go("/apply/helper")');
assert.match(html(),/currently closed/);
run('roles[2].availability="Paused"; go("/apply/tester")');
assert.match(html(),/currently paused/);
run('go("/admin-preview")');
element('#admin-role').value='Partner';
run('adminList()');
assert.match(element('#admin-list').innerHTML,/Partner/);
assert.doesNotMatch(element('#admin-list').innerHTML,/Helper/);
assert.equal(run('roles.filter(r=>r.kind==="partnership").length'),1);
console.log('Preview route and application-flow checks passed.');
