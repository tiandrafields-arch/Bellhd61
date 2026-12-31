'use strict';
const root=document.querySelector('#view');
const paths={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',history:'<path d="M4 10a8.5 8.5 0 1 1 .8 7M3 4v6h6m3-3v6l4 2"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M7 3v4m10-4v4M7 14h4"/>',brief:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 11a22 22 0 0 0 18 0m-11 2h4"/>',book:'<path d="M3 5c4-1 6-1 9 1 3-2 6-2 9-1v14c-4-1-6-1-9 1-3-2-5-2-9-1zm9 1v14"/>',print:'<path d="M7 9V3h10v6M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7zm9-3h1"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 0 6m2 3q4 1 4 6"/>',ballot:'<path d="m6 9 7-7 6 6-7 7zM7 12H5l-2 5v4h18v-4l-2-5h-3M3 17h18"/>',layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',pin:'<path d="M12 21c2-3 7-8 7-12a7 7 0 1 0-14 0c0 4 5 9 7 12z"/><circle cx="12" cy="9" r="2"/>',flag:'<path d="M5 22V3c5-4 9 5 15 1v10c-6 4-10-5-15-1"/>'};
function icon(id){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[id]||'')+'</svg>'}
document.querySelectorAll('[data-ico]').forEach(e=>e.innerHTML=icon(e.dataset.ico));
const tabs=[['overview','Overview','grid'],['performance','My record','history'],['field','Candidate field','ballot'],['voterfile','Voters and outreach','users'],['atlas','District atlas','map'],['history','Election history','history'],['calendar','Calendar & finance','calendar'],['investment','Campaign investment','brief'],['sources','Sources','book']];
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const num=n=>Number(n).toLocaleString('en-US');
const pct=(n,total)=>total?(n/total*100).toFixed(1)+'%':'—';
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});
const ext=(url,label)=>'<a href="'+url.replaceAll('&','&amp;')+'" rel="noopener noreferrer" target="_blank">'+label+'</a>';
const current=DATA.registration;
const ret=DATA.sources;
DATA.calendar.push({category:'Regular',date:'2027-08-03',end:'2027-08-05',title:'Regular election qualifying',detail:'Separate from the February special election.',source:ret.election},{category:'Regular',date:'2027-10-09',title:'Regular House primary',detail:'The regular general election is November 20 if needed.',source:ret.election}); DATA.calendar.sort((a,b)=>a.date.localeCompare(b.date));
const storageKey='bell_hd61_brief_v1';
let session={};try{session=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(session))}catch{}}
const nav=document.querySelector('#nav');
nav.innerHTML=tabs.map(([id,label,ic])=>'<a href="#'+id+'" data-tab="'+id+'">'+icon(ic)+label+'</a>').join('');
let mapInstance=null,activeTab='',calendarFilter='All',electionFilter='All cycles',profileState='Party';
function head(title,sub,tag='District 61 / Internal briefing'){return '<section class="subhero"><div class="kicker">'+tag+'</div><h1>'+title+'</h1><p>'+sub+'</p></section>'}
function cardHead(kicker,title,side='',note=''){return '<div class="cardhead"><div><div class="mini">'+kicker+'</div><h2>'+title+'</h2>'+(note?'<p class="help">'+note+'</p>':'')+'</div>'+side+'</div>'}
function metric(label,value,sub,ic){return '<div class="metric"><div class="cap">'+label+'</div><span class="metricico">'+icon(ic)+'</span><strong class="val">'+value+'</strong><div class="sub">'+sub+'</div></div>'}
function titlelink(hash,label){return '<a class="textbtn" href="#'+hash+'">'+label+'</a>'}
function sourcebar(url,label,text=''){return '<div class="sourcebar">'+(text?text+' &nbsp;·&nbsp; ':'')+ext(url,label)+'</div>'}
function dateFmt(date){let [y,m,d]=date.split('-');return months[+m-1]+' '+Number(d)+', '+y}
function rangetext(a,b){return b?dateFmt(a)+' through '+dateFmt(b):dateFmt(a)}
const hero='<section class="hero"><div class="herocopy"><div class="kicker">Baton Rouge &nbsp;/&nbsp; Louisiana House of Representatives</div><h1>District 61 briefing</h1><p>Alfred Bell</p><div class="asof">Prepared by Provisional Consulting LLC &nbsp;·&nbsp; Updated December 31, 2026</div></div><div class="heroart" aria-hidden="true"><span class="big61">61</span><div class="portraitsash"><div class="portraitimg"><svg viewBox="360 250 630 890" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><svg x="360" y="250" width="630" height="890" viewBox="360 250 630 890" overflow="hidden"><image href="bell.jpg" width="1706" height="1693"/></svg></svg></div></div></div></section>';
function mix(){
 const party=[['Democratic',current.democratic,'#224876'],['No party',current.noParty,'#93a3b4'],['Republican',current.republican,'#ad3d50'],['Other parties',current.otherParties,'#c5ced6']];
 const race=[['Black',current.black,'#224876'],['White',current.white,'#728ca7'],['Other',current.otherRace,'#b7c4d0']];
 const groups=profileState==='Party'?party:race;
 return '<div class="seg" aria-label="Registration breakdown">'+['Party','Race'].map(t=>'<button aria-pressed="'+(t===profileState)+'" class="'+(t===profileState?'on':'')+'" data-mix="'+t+'">'+t+'</button>').join('')+'</div><div class="barall" aria-hidden="true">'+groups.map(g=>'<span style="width:'+pct(g[1],current.total)+';background:'+g[2]+'"></span>').join('')+'</div>'+groups.map(([name,n,color])=>'<div class="legendrow"><i class="swatch" style="background:'+color+'"></i><span>'+name+'</span><b>'+pct(n,current.total)+'</b><span class="count">'+num(n)+'</span></div>').join('')+'<p class="fieldnote">Active and inactive registrants. Categories follow the Secretary of State report.</p>';
}
function bindMix(){const p=document.querySelector('#mix');if(!p)return;p.innerHTML=mix();p.querySelectorAll('button').forEach(b=>b.onclick=()=>{profileState=b.dataset.mix;bindMix();document.querySelector('[data-mix="'+profileState+'"]').focus()})}
function bindMap(compact){const t=document.getElementById('atlasMap');if(t&&typeof window.mountAtlas==='function'){mapInstance=window.mountAtlas(t,{compact,mode:'dec26'})}}
function raceField(){
 root.innerHTML=head('Candidate field','December 31, 2026 • Qualifying has not opened. Check the state list again after January 7 at 4:30 p.m.')+
 '<div id="privateBox" class="candidate-brief sectiongap"></div><div class="split sectiongap">'+
 profile('Campaign website','Alfred Bell','Bell has announced for House District 61. A campaign announcement is separate from filing for office.',DATA.refs.bell,'Campaign website')+
 profile('Campaign website','Jamie Robinson','His campaign page names District 61. The page has no publication date. His prior council and school board filings do not establish House qualification.',DATA.refs.jamie,'Campaign website')+
 profile('December 12 result','Taneshia Flowers','Flowers received 7,436 votes, or 41.66%, to Marcelle’s 10,413 in Justice of the Peace District 4. In November Flowers had 11,212 votes, or 33.98%. That district covers a different area. House qualification is pending.',DATA.refs.dec,'December returns')+
 profile('Official record','Who has filed?','The state list showed no candidates on December 31. Anyone considering the race must still qualify. Check the list before relying on a name.',DATA.refs.cand,'Check candidate list')+'</div><p>'+ext('election-history.html','Other prior races')+' • '+ext(DATA.refs.nov,'November returns')+'</p>';
 window.BellCandidateBrief.render(document.getElementById('privateBox'));
}
function profile(tag,name,body,url,label){return '<section class="panel panelpad"><div class="mini">'+tag+'</div><h2>'+name+'</h2><p class="wideintro">'+body+'</p>'+ext(url,label)+'</section>'}
function watch(){return '<div class="watch">'+icon('flag')+'<div><p><b>Special election called.</b> C. Denise Marcelle won the December 12 runoff for Justice of the Peace. She resigned December 21, effective January 4 at 9:30 a.m. The Speaker called the election December 22.</p>'+ext(ret.watch,'Signed proclamation')+'</div></div>'}
function performance(){
 root.innerHTML=head('Alfred Bell’s record','Five contested elections and one unopposed race. Tap a race to see the Election Day count by precinct.')+
 '<div class="split">'+profile('Strength','A win in District 61','You won the state committee seat by 219 votes in 2020. In 2024 you came within 711 votes of winning the council seat. You have experience running close races.',DATA.races[0].url,'2020 state committee results')+
 profile('Weakness','The council vote has limits','You lost the 2024 state committee race to Corey Smith by 231 votes. The council race that year covered only 16 of the 24 House precinct areas. Those 6,092 votes cannot predict the House result.',DATA.races[3].url,'2024 state committee results')+'</div>'+
 '<section class="panel panelpad sectiongap"><div class="mini">Previous races</div><h2>What each result means</h2><p>State committee elections are for party voters. Council elections cover a different district. Boundaries and opponents changed between elections.</p>'+
 [...DATA.races].reverse().map(r=>'<details class="raceRow"><summary><span>'+r.date+' • '+r.office+'</span><b>'+r.status+' &nbsp; '+num(r.b)+' of '+num(r.t)+' &nbsp; '+(100*r.b/r.t).toFixed(2)+'%</b></summary><p>Ward 1 reporting sections with the same precinct number are combined. The early vote pool cannot be assigned to home precincts.</p><div class="tblwrap"><table class="tbl"><thead><tr><th>Precinct</th><th>Bell</th><th>All votes</th><th>Share</th></tr></thead><tbody>'+Object.entries(r.rows).map(([k,[b,t]])=>'<tr><td>'+(k==='999'?'Early pool':k)+'</td><td>'+num(b)+'</td><td>'+num(t)+'</td><td>'+pct(b,t)+'</td></tr>').join('')+'</tbody></table></div>'+ext(r.url,'State returns • CSV')+'</details>').join('')+
 '<p>March 23, 2024 • Parish Democratic Committee, District 7. Elected without opposition. There was no vote count.</p>'+ext(DATA.refs.c329,'State qualifying record')+'</section>'+
 '<div class="split sectiongap">'+profile('Public communications','Facebook and account safety','The review could not verify individual posts. Keep campaign and party accounts separate. Identify the official page, check facts before posting and keep private messages private.',DATA.refs.bell,'Campaign website')+
 profile('Finance review','Check the paperwork','Three 2024 council reports show February 20, 2025 filing dates and zero contributions and expenditures on their summary lines. Compare them with receipts and any amendments before drawing conclusions.','https://ethics.la.gov/CampaignFinanceSearch/ViewScannedFiler.aspx?FilerID=249852','Board filing history')+'</div>';
}
const quick='<section class="quick"><div class="mini">Special election • 2027</div><h2>Qualify January 5 through 7</h2><p>Filing closes at <b>4:30 p.m. January 7.</b> The first finance report is also due that day.</p><div class="milestones"><span><b>Jan 23 to 30</b>Early voting except Sunday</span><span><b>Feb 6</b>Primary election</span><span><b>March 13</b>Runoff if needed</span></div><div class="shortcuts">'+[['calendar','Dates & filing'],['performance','My record'],['field','Candidate field'],['voterfile','Voter counts'],['atlas','District atlas'],['history','Turnout'],['sources','Sources']].map(([k,v])=>'<a href="#'+k+'">'+v+'</a>').join('')+'</div></section>';
const runoff=DATA.turnout.find(row=>row.label.includes('2026 / 12'));
const lastPrimary=DATA.turnout.find(row=>row.label.includes('2026 / 11'));
const rate=row=>(row.votes*100/row.registered).toFixed(2)+'%';
function stateSummary(short=false){
 const monthsAgo=25681;
 return `<section class="runoffCard" aria-label="December election results">
 <div class="mini">Louisiana Secretary of State • House District 61</div>
 <h2>December 12 runoff</h2>
 <div class="runoffTotals"><div><strong>${num(runoff.registered)}</strong>Registered</div><div><strong>${num(runoff.votes)}</strong>Voted</div><div><strong>${rate(runoff)}</strong>Turnout</div></div>
 <p>On November 3, ${num(lastPrimary.votes)} of ${num(lastPrimary.registered)} voted (${rate(lastPrimary)}). The runoff drew ${num(lastPrimary.votes-runoff.votes)} fewer voters.</p>
 <p class="explain">These figures count District 61 voters who participated in any race. The Justice of the Peace race covered a different area.</p>
 <div class="runoffLinks">${ext(runoff.source,'State runoff report')} ${ext(ret.turnout,'Precinct report')} ${titlelink('atlas','Runoff map')}</div>
 ${short?'':`<h3>How many people are registered?</h3>
 <p>The latest monthly report counts <b>${num(current.total)}</b> active and inactive registrations on December 1. That is a net increase of <b>${num(current.total-monthsAgo)}</b> since November 1. A net change does not tell us how many people registered for the first time.</p>
 <p>The December 12 election report counted <b>${num(runoff.registered)}</b> registrations, seven more than the monthly report. Both counts include inactive voters.</p>
 <div class="runoffLinks">${ext('https://electionstatistics.sos.la.gov/Data/Registration_Statistics/parish/2026_1101_par_comb.xlsx','November 1')} ${ext(current.source,'December 1')} ${ext(lastPrimary.source,'November turnout')}</div>
 ${turnoutTable()}
 <h3>Why does the planner show 19,721?</h3><p>It uses the November 23 active voter file. The December reports give totals only. They cannot update individual voting histories or tell us which addresses to add or remove. The three dates below are unchanged.</p>`}
 <div class="explain">State reports checked December 31, 2026 at 4:47 p.m. CST.</div></section>`;
}
function voterfile(){
  const file = DATA.voterFile;
  const [none, one, two, three] = file.tiers;
  const dates = ['October 14, 2023 · State primary', 'December 7, 2024 · Runoff election', 'March 29, 2025 · Constitutional amendment election'];
  const datesRows = dates.map((label,i) => bar(label,file.participation[i],file.records,'#365c83')).join('');
  root.innerHTML = head('Voters and outreach','State registration, runoff turnout and the date of the campaign file.','District 61 / December 31, 2026')+stateSummary()+head('November 23 active file','The planner uses three earlier elections. It does not include the December 12 runoff.','Campaign records / 2026')
    + '<section class="split voter-summary" aria-label="Active voters and their election participation">'
    + metric('Active registered voters', num(file.records), 'People listed as active in the District 61 voter file on November 23, 2026. This is the total used for the percentage.', 'users')
    + metric('Voted in at least 2 of the 3 elections', num(two + three), pct(two + three, file.records) + ' of all ' + num(file.records) + ' active voters.'
      + '<ul class="voter-breakdown"><li><strong>' + num(three) + '</strong> voted in all three elections.</li><li><strong>' + num(two) + '</strong> voted in exactly two elections.</li></ul>', 'ballot') + '</section>'
    + '<section class="panel precinct-plan" id="precinctPlan" aria-label="Precinct outreach planner"></section>'
    + '<div class="split"><section class="panel panelpad"><h2>Which three elections?</h2><p class="help">Each bar shows how many people in the November 23 file voted on that date. Someone who voted in all three appears in each bar and counts once in the total above.</p>' + datesRows + '</section>'
    + '<section class="panel panelpad"><h2>What about the other ' + num(none + one) + ' voters?</h2><p>They are also registered as active. Of this group, ' + num(one) + ' have a recorded vote in exactly one of these elections and ' + num(none) + ' have no recorded vote in these three elections.</p>'
    + '<p>New registrants had fewer opportunities to vote. The state supplies up to 20 entries per voter, so older votes can fall outside this file. A recorded date shows that a person cast a ballot in Louisiana. Their candidate choices are private.</p></section></div>'
    + '<section class="panel panelpad sectiongap"><h2>Registration baseline</h2><p>The December 1 state report counted ' + num(current.total) + ' active and inactive registrations. The November 23 analysis counts ' + num(file.records) + ' active voter records in the purchased file. The two totals have different dates and coverage.</p>'
    + ext('https://www.sos.la.gov/electionsandvoting/publisheddocuments/recordformatsheet.pdf','State voter file format')+'</section>';
  mapInstance = PrecinctOutreach.mount(document.getElementById('precinctPlan'));
}

function overview(){
 root.innerHTML=hero+stateSummary(true)+quick+'<section class="stats" aria-label="District indicators">'+metric('Monthly registration',num(current.total),'Dec 1, 2026 · Active and inactive','users')+metric('Net change','+158','November 1 to December 1','ballot')+metric('Active voter file',num(DATA.voterFile.records),'District 61 · Nov 23, 2026','users')+metric('Bell’s council vote','47.2%','6,092 votes · Council District 7, 2024','flag')+'</section><section class="panel voterupdate"><div><h2>November 23 active file</h2><p>'+num(DATA.voterFile.tiers[2]+DATA.voterFile.tiers[3])+' active voters cast a ballot in at least two of the three elections we reviewed.</p></div>'+titlelink('voterfile','Compare voter counts')+'</section><div class="gridmain"><section class="panel">'+cardHead('Geography','District atlas',titlelink('atlas','Open atlas'))+'<div id="atlasMap"></div></section><section class="panel">'+cardHead('December 1 monthly report','Who is registered?')+'<div class="partyblock" id="mix"></div>'+sourcebar(ret.registration,'Louisiana Secretary of State','District 61')+'</section></div><div class="sectiontop"><div class="mini">Campaign decisions</div></div><div class="split">'+watch()+'<div class="panel story"><div class="mini">Council overlap</div><h3>Reach beyond the council footprint</h3><p>Eight House precinct areas, home to 9,243 registered voters on December 1, were outside Bell’s 2024 council contest. All four Ward 1 areas in the brief were outside that race.</p>'+titlelink('performance','Check past results')+'</div></div>';
 bindMix();bindMap(true);
}
function atlas(){
 root.innerHTML=head('District atlas','Explore the adopted House boundary, current precinct registration and Bell’s 2024 council results.')+'<section class="panel"><div id="atlasMap"></div></section><div class="triple sectiongap"><div class="panel story"><div class="mini">Overlap</div><h3>16,596 registered on Dec 1</h3><p>Sixteen of the 24 House precinct areas also appeared in the 2024 Council District 7 contest. They hold 64.2% of December 1 House registration.</p></div><div class="panel story"><div class="mini">Election Day</div><h3>2,228 votes for Bell</h3><p>Bell received 45.0% of 4,951 Election Day votes in the shared precincts. Harris received 2,723 votes.</p></div><div class="panel story"><div class="mini">Ballot geography</div><h3>5,460 ballots pooled</h3><p>Early and absentee votes were reported together across the council contest. Their home precincts cannot be assigned from these returns.</p></div></div>'+turnoutTable();
 bindMap(false);
}
const houseHistory=[
 [2023,'Primary','C. Denise Marcelle',null,null,null,'Unopposed'],
 [2019,'Primary','C. Denise Marcelle',null,null,null,'Unopposed'],
 [2015,'Primary','C. Denise Marcelle',4971,3237,'Donna Collins Lewis','Won'],
 [2011,'Runoff','Alfred C. Williams',2052,1836,'Denise Marcelle','Won'],
 [2011,'Primary','Denise Marcelle',2780,3989,'Two other candidates','Advanced'],
 [2007,'Primary','Michael Jackson',5987,2939,'Byron Nigel Sharper','Won'],
 [2003,'Primary','Michael Jackson',null,null,null,'Unopposed'],
 [1999,'Primary','Michael Jackson',4995,3854,'Three other candidates','Won'],
 [1995,'Primary','Raymond A. Jetson',7666,1592,'Verna M. Bradley Jackson','Won'],
 [1991,'Primary','Raymond A. Jetson',null,null,null,'Unopposed'],
 [1987,'Primary','Raymond A. Jetson',6667,1940,'Fred Reed','Won'],
 [1983,'Runoff','Louis Jetson',4091,3878,'Walter C. Dumas','Won'],
 [1983,'Primary','Walter C. Dumas',2595,7398,'Four other candidates','Advanced']
];
function houseTable(){
 const selected=houseHistory.filter(r=>electionFilter==='All cycles'||(electionFilter==='Contested'?r[3]!=null:r[3]==null));
 return '<table class="tbl"><thead><tr><th>Year</th><th>Contest</th><th>Leading candidate</th><th class="num">Votes won</th><th class="num">Contest votes</th><th>Result</th></tr></thead><tbody>'+selected.map(([y,phase,name,n,other,ignored,result])=>'<tr><td>'+y+'</td><td>'+phase+'</td><td>'+name+'</td><td class="num">'+(n==null?'N/A':num(n))+'</td><td class="num">'+(n==null?'N/A':num(n+other))+'</td><td>'+result+'</td></tr>').join('')+'</tbody></table>';
}
function bar(name,n,all,color){return '<div class="barcomp"><div class="pair"><b>'+name+'</b><span>'+num(n)+' &nbsp;·&nbsp; '+pct(n,all)+'</span></div><div class="track"><span style="width:'+pct(n,all)+';background:'+color+'"></span></div></div>'}
function history(){
 const council20=DATA.council2020;
 root.innerHTML=head('Election history','Read Bell’s council vote alongside the House race history and actual participation in recent elections.')+'<div class="split"><section class="panel">'+cardHead('Metro Council District 7','Bell’s 2024 result')+'<div class="partyblock">'+bar('Alfred Bell',6092,12895,'#2e5584')+bar('Twahna P. Harris',6803,12895,'#8191a3')+'<p class="help">711 votes separated the candidates. The districtwide totals include early and absentee ballots.</p>'+(council20?'<p class="fieldnote">'+council20+'</p>':'')+'</div>'+sourcebar(ret.aggregateVotes,'2024 council returns')+'</section><section class="panel panelpad"><div class="mini">House District 61</div><h2>Turnout by election</h2><div id="turnoutHistory">'+(DATA.turnout||[]).map(r=>bar(r.label,r.votes,r.registered,'#466687')).join('')+'</div><p class="fieldnote">Each percentage uses that election’s registration count. The October 2023 House race was unopposed. These figures count district residents voting in the election across all offices.</p></section></div><section class="panel sectiongap">'+cardHead('1983 through 2023','House election record','<label class="sr" for="hfilter">Filter election history</label><select id="hfilter" class="historyselect">'+['All cycles','Contested','Unopposed'].map(n=>'<option '+(n===electionFilter?'selected':'')+'>'+n+'</option>').join('')+'</select>')+'<div class="historyintro"><p>Marcelle was unopposed in 2019 and 2023. The 2015 contest recorded 8,208 votes under earlier boundaries. An unopposed election provides no contested vote total.</p></div><div class="tblwrap" id="hrows">'+houseTable()+'</div>'+sourcebar(ret.history,'MultiState Elections','Earlier cycles used earlier boundaries')+'</section><div class="sectiongap">'+scenario()+'</div>';
 document.getElementById('hfilter').onchange=e=>{electionFilter=e.target.value;document.getElementById('hrows').innerHTML=houseTable()};bindScenario();
}
function turnoutTable(){if(!DATA.precinctTurnout?.length)return '';return '<details class="panel sectiongap"><summary class="story" style="cursor:pointer;font-weight:650">December 12 turnout by precinct</summary><div class="tblwrap"><table class="tbl"><thead><tr><th>Precinct area</th><th class="num">Election registration</th><th class="num">Voted</th><th class="num">Turnout</th></tr></thead><tbody>'+DATA.precinctTurnout.map(r=>'<tr><td>'+r.id+'</td><td class="num">'+num(r.registered)+'</td><td class="num">'+num(r.votes)+'</td><td class="num">'+rate(r)+'</td></tr>').join('')+'</tbody></table></div>'+sourcebar(ret.turnout,'December 2026 official turnout')+'</details>'}
function scenario(){return '<section class="panel panelpad"><div class="mini">Planning tool</div><h2>Majority vote calculator</h2><p class="wideintro">This example is not a forecast. It uses December 1 registration. Adjust the assumptions for turnout and the share of participating voters who cast a valid vote in this race.</p><div class="split sectiongap"><div class="scen"><label><span class="scenlabel">Turnout assumption <b id="turnval"></b></span><input id="turnslide" type="range" min="5" max="90" step=".1" value="24.9"></label><label><span class="scenlabel">Voting in this contest <b id="castval"></b></span><input id="castslide" type="range" min="50" max="100" step="1" value="95"></label></div><div class="outputbox" style="margin:0" aria-live="polite"><span class="mini">Votes for an outright majority</span><div id="majority" class="outbig"></div><p id="castcount"></p></div></div><p class="fieldnote">The initial turnout assumption is the December 2026 district turnout rounded to 24.9%. The 95% contest participation assumption is illustrative. An outright majority is one vote above half the valid votes cast for the office, rounded down before adding one.</p></section>'}
function bindScenario(){function calc(){let a=+document.querySelector('#turnslide').value,b=+document.querySelector('#castslide').value;let v=Math.round(current.total*a*b/10000);document.querySelector('#turnval').textContent=a+'%';document.querySelector('#castval').textContent=b+'%';document.querySelector('#majority').textContent=num(Math.floor(v/2)+1);document.querySelector('#castcount').textContent=num(v)+' modeled contest votes from '+num(current.total)+' registered voters.'}document.querySelector('#turnslide').oninput=calc;document.querySelector('#castslide').oninput=calc;calc()}
const setupTasks=['Confirm the treasurer and electronic filing access','Reconcile the first contribution and first expense','Review the reporting schedule with the treasurer','Decide whether Bell would contest a special election'];
function calendarRows(){
 return DATA.calendar.filter(r=>calendarFilter==='All'||r.category===calendarFilter).map(r=>{let d=r.date.split('-');return '<details class="dateitem"><summary><span class="datebox"><small>'+months[+d[1]-1]+'</small><b>'+Number(d[2])+'</b></span><span><span class="type">'+r.category+' &nbsp;·&nbsp; '+rangetext(r.date,r.end)+'</span><strong>'+r.title+'</strong></span><span class="plus" aria-hidden="true">+</span></summary><div class="datebody"><p>'+r.detail+'</p><div class="linkline">'+ext(r.source,'Source')+(r.supportingSources||[]).map((s,i)=>ext(s,'Reference '+(i+1))).join('')+'</div></div></details>'}).join('');
}
function calendar(){
 root.innerHTML=head('Calendar & finance','Voting dates, filing obligations and campaign cash planning. All voting times are Central.')+'<div class="calgrid"><section class="panel">'+cardHead('Special election • 2027','Campaign calendar','<button class="btn noprint" id="ics">Export dates</button>')+'<div style="padding:0 22px 16px" class="filterrow" id="cfilters"></div><div class="dates" id="dateRows"></div></section><div class="stack"><section class="panel panelpad"><div class="mini">State House contest</div><h2>Open primary</h2><p class="wideintro">All qualified candidates appear on one ballot. A majority wins outright. If no candidate earns a majority, the top two advance to the general election.</p><a class="isource" rel="noopener noreferrer" target="_blank" href="'+ret.rules+'">Secretary of State election rules</a></section><section class="panel panelpad"><div class="mini">Treasurer worksheet</div><h2>Available cash</h2><p class="help" style="margin:8px 0 15px">Enter reconciled figures to estimate funds available after commitments. Values are saved in this browser.</p><div class="fields"><label class="field">Cash on hand ($)<input class="input" type="number" min="0" step=".01" id="cash" placeholder="Enter current balance"></label><label class="field">Unpaid commitments ($)<input class="input" type="number" min="0" step=".01" id="unpaid" placeholder="Enter committed amount"></label></div><div class="outputbox" aria-live="polite"><div class="mini">Available after commitments</div><b id="cashavailable"></b></div><p class="fieldnote">Source of record: campaign bank reconciliation and treasurer’s ledger.</p></section><section class="panel panelpad"><div class="mini">Campaign administration</div><h2>Intake decisions</h2><div id="tasks"></div><p class="fieldnote">Checklist progress stays in this browser.</p></section></div></div>';
 const drawFilters=()=>{document.getElementById('cfilters').innerHTML=['All','Election','Finance','Watch','Regular'].map(c=>'<button class="chip '+(c===calendarFilter?'on':'')+'" aria-pressed="'+(c===calendarFilter)+'" data-c="'+c+'">'+c+'</button>').join('');document.getElementById('dateRows').innerHTML=calendarRows();document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{calendarFilter=b.dataset.c;drawFilters();document.querySelector('[data-c="'+calendarFilter+'"]').focus()})};drawFilters();
 document.querySelector('#ics').onclick=exportICS;
 const cash=document.querySelector('#cash'),unpaid=document.querySelector('#unpaid'),cashOut=document.querySelector('#cashavailable');cash.value=session.cash??'';unpaid.value=session.unpaid??'';
 function cashcalc(){cashOut.textContent=(!cash.validity.valid||!unpaid.validity.valid)?'Enter a valid amount':cash.value===''||unpaid.value===''?'Awaiting both amounts':money(Number(cash.value)-Number(unpaid.value))}
 [cash,unpaid].forEach(i=>i.oninput=()=>{if(i.validity.valid){session[i.id]=i.value;save()}cashcalc()});cashcalc();
 document.querySelector('#tasks').innerHTML=setupTasks.map((s,i)=>'<label class="checkrow"><input type="checkbox" data-task="'+i+'" '+(session['task'+i]?'checked':'')+'>'+s+'</label>').join('');document.querySelectorAll('[data-task]').forEach(i=>i.onchange=()=>{session['task'+i.dataset.task]=i.checked;save()});
}
function downloadFile(name,type,text){const blob=new Blob([text],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function exportICS(){
 const esc=s=>s.replaceAll('\\','\\\\').replaceAll('\n','\\n').replaceAll(',','\\,').replaceAll(';','\\;');
 const clean=s=>s.replaceAll('-','');
 const after=s=>{let d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);return clean(d.toISOString().slice(0,10))};
 const rows=DATA.calendar.filter(r=>calendarFilter==='All'||calendarFilter===r.category);
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Provisional Consulting LLC//Bell District 61//EN','CALSCALE:GREGORIAN'];
 rows.forEach(r=>{let id=DATA.calendar.indexOf(r);lines.push('BEGIN:VEVENT','UID:bell61-'+id+'-'+clean(r.date)+'@provisionalconsulting','DTSTAMP:20261231T000000Z','DTSTART;VALUE=DATE:'+clean(r.date),'DTEND;VALUE=DATE:'+after(r.end||r.date),'SUMMARY:'+esc('Bell HD61 | '+r.title),'DESCRIPTION:'+esc(r.detail+' Source: '+r.source),'END:VEVENT')});
 lines.push('END:VCALENDAR');const folded=lines.flatMap(l=>{let arr=[],part='';for(const c of l){if(new TextEncoder().encode(part+c).length>74){arr.push(part);part=' '}part+=c}arr.push(part);return arr});
 downloadFile('Bell_District_61_'+calendarFilter+'_dates.ics','text/calendar;charset=utf-8',folded.join('\r\n')+'\r\n');
}
const scopes=[
 {title:'Precinct field plan',hours:10,tag:'Research & field',desc:'Build a contact plan for all 24 House precinct areas, with separate starting assumptions for the eight outside the council footprint.',out:'A precinct workbook, turnout scenarios and a first month field calendar.'},
 {title:'Candidate message guide',hours:8,tag:'Communications',desc:'Interview Bell, document examples of his work and connect his priorities on wages, teacher pay and accountability to specific legislative actions.',out:'An approved biography, a one minute introduction and three sourced issue statements.'},
 {title:'Campaign oversight',hours:8,tag:'Operations & finance',desc:'Review the calendar with the treasurer, reconcile aggregate field and finance updates and prepare decisions for Bell each week.',out:'Four weekly candidate briefs, a deadline review and an updated dashboard.'}
];
function investment(){
 const selected=session.scope??[true,true,true];
 root.innerHTML=head('Campaign investment','A proposed first month of work with Provisional Consulting LLC. Select the work Bell wants to fund and price it for discussion.','Provisional Consulting LLC / Proposed scope')+'<div class="triple">'+scopes.map((s,i)=>'<section class="panel workcard"><label class="checkrow"><span class="mini">'+s.tag+'</span><input type="checkbox" class="scopecb" aria-label="Include '+s.title+'" data-index="'+i+'" '+(selected[i]?'checked':'')+'></label><h3>'+s.title+'</h3><p>'+s.desc+'</p><div class="result">'+s.out+'</div><span class="amount">Planning allowance &nbsp;·&nbsp; '+s.hours+' hours</span></section>').join('')+'</div><section class="panel investsum sectiongap"><div><div class="mini">Scope calculator</div><h2>Proposed consulting fee</h2><p class="help">Planning hours are estimates. Enter a rate agreed for discussion. Vendor, design and media costs are separate.</p></div><label class="field">Hourly rate ($)<input id="rate" class="input" type="number" min="0" step=".01" placeholder="Enter a rate"></label><div aria-live="polite"><strong id="feeout" class="outbig"></strong><span id="hoursout" class="help"></span></div></section><div class="split sectiongap"><section class="panel panelpad"><div class="mini">What Bell gets in 30 days</div><h2>Delivery schedule</h2><div class="grouphead">Week 1 &nbsp;·&nbsp; Agree on the race and the budget</div><p class="help">Bell confirms election plans, key issues and the staff member responsible for finance. Provisional records his decisions and checks supporting facts.</p><div class="grouphead">Week 2 &nbsp;·&nbsp; Review the first drafts</div><p class="help">Review the proposed field calendar, the candidate introduction and a working list of legislative commitments.</p><div class="grouphead">Weeks 3 and 4 &nbsp;·&nbsp; Put the plan to work</div><p class="help">Track contacts and commitments, revise assignments and give Bell a written decision on where staff time and funds are needed next.</p></section><section class="panel panelpad"><div class="mini">Candidate interview</div><h2>From council to Capitol</h2><p class="question">“What problem did a Baton Rouge resident bring to you that requires action at the State Capitol?”</p><p class="help">Start with Bell’s answer. For each public position, identify the state action, his reason for taking it and how residents would see progress.</p><div class="detailbox"><b>Working issue areas</b><p>Wages for working families, sustained teacher pay and accountability to residents appear on Bell’s issues page. Final language requires his review.</p></div><a class="isource" href="'+ret.issues+'" rel="noopener noreferrer" target="_blank">Bell’s published priorities</a></section></div>';
 const rate=document.querySelector('#rate');rate.value=session.rate??'';
 const calc=()=>{const flags=[...document.querySelectorAll('.scopecb')].map(e=>e.checked);let hours=scopes.reduce((n,s,i)=>n+(flags[i]?s.hours:0),0);const value=rate.value!==''&&rate.validity.valid;document.querySelector('#feeout').textContent=!rate.validity.valid?'Check rate':value?money(hours*Number(rate.value)):hours+' hours';document.querySelector('#hoursout').textContent=value?hours+' proposed hours · estimated fee':'Selected first month scope';session.scope=flags;if(rate.validity.valid)session.rate=rate.value;save()};document.querySelectorAll('.scopecb').forEach(e=>e.onchange=calc);rate.oninput=calc;calc();
}
function sources(){
 const rows=[
 ['Monthly registration index','https://electionstatistics.sos.la.gov/default.aspx?Stats=Registration_Statistics&Type=Parish','December 1 was the latest monthly file listed at 4:46 p.m. CST December 31.'],
 ['December 12 runoff',runoff.source,'House District 61, REP 061. All voting methods. Checked December 31 at 4:46 p.m. CST.'],
 ...DATA.races.map(r=>[r.office+' • '+r.date,r.url,'Secretary of State precinct returns.']),['Candidate inquiry',DATA.refs.cand,'Checked December 31, 2026 at 3:46 p.m. CST.'],['Polling changes',DATA.refs.changes,'State list through December 15. Confirm the February location in GeauxVote.'],['December 2026 registration',ret.registration,'Parish 17, representative district 061. The December 1 snapshot combines active and inactive registration. Thirty two reporting rows reconcile to 24 mapped precinct areas.'],
 ['Adopted House map',ret.enactedMap,'Act 4 of the 2022 First Extraordinary Session. The supplied District61.pdf is the adopted map. The supplied 2011 working draft is an archival reference.'],
 ['East Baton Rouge precincts',ret.precincts,'City Parish precinct polygons supply the interactive area boundaries. Geographic identifiers are retained as published.'],
 ['Council District 7 boundary',ret.council,'City Parish council geometry locates Bell’s former electoral footprint. Registration counts refer to the 2026 House electorate.'],
 ['2024 council precinct returns',ret.precinctVotes,'City Parish Election Day counts cover the votes that can be assigned to precincts. Close line discrepancies between GIS layers were reconciled against registration totals.'],
 ['2024 complete council returns',ret.aggregateVotes,'District contest totals include early and absentee ballots. Percentages describe the participating council electorate.'],
 ['Bell’s 2020 council race','https://ballotpedia.org/Alfred_Bell_(Louisiana)','Primary and runoff results for Bell’s earlier Metro Council District 7 campaign.'],
 ['Post election turnout',ret.turnout,'Election day registration and participating voters are taken from Secretary of State post election statistics. Each election uses its own registration count.'],
 ...DATA.turnout.map(r=>[r.label,r.source,'Statewide post election report, representative district 061.']),
 ['Active voter file format','https://www.sos.la.gov/electionsandvoting/publisheddocuments/recordformatsheet.pdf','District 61 active file analyzed November 23, 2026. Up to twenty dates per voter. Counts by current precinct include any Louisiana participation on the selected dates.'],
 ['Historical registration',DATA.baseline.source,'The December 2022 adopted plan report showed 25,589 registrants, compared with 25,839 in December 2026.'],
 ['House election history',ret.history,'The supplied MultiState election history documents earlier contests. Boundary changes limit comparisons. Alfred C. Williams and Alfred Bell are different people.'],
 ['State primary rules',ret.rules,'The state House race uses the open primary procedure. The closed primary note in the supplied historical screenshot does not apply to this office.'],
 ['2027 election dates',ret.election,'Secretary of State calendar revised December 2026. Voting locations should be checked in GeauxVote for the relevant election.'],
 ['Campaign finance schedule',ret.finance,'Louisiana Board of Ethics schedule for the February 6 primary and March 13 general. Election specific filings vary with participation and transactions.'],
 ['Candidate priorities',ret.issues,'Public issue themes come from Bell’s campaign site. The candidate interview and proposed deliverables are Provisional recommendations.'],
 ['December 22 proclamation',ret.watch,'The House proclamation sets the special election and qualifying dates.']
 ];
 root.innerHTML=head('Sources & methods','Public records, reporting periods and assumptions behind this briefing.')+'<section class="panel panelpad"><div class="mini">Source register</div><h2>Research record</h2><div class="sectiongap">'+rows.map(([n,u,d])=>'<div class="srcrow"><div>'+ext(u,n)+'</div><p>'+d+'</p></div>').join('')+'</div></section><div class="split sectiongap"><section class="panel panelpad"><div class="mini">Candidate information</div><h2>Campaign attribution</h2><p class="wideintro">Bell’s title as chair of the East Baton Rouge Democratic Parish Executive Committee is supplied by the campaign. The portrait was supplied for this briefing. The proposed paid scope is prepared by Provisional Consulting LLC.</p></section><section class="panel panelpad"><div class="mini">Data use</div><h2>Aggregate reporting</h2><p class="wideintro">The dashboard combines published reports with aggregate counts from the campaign’s November 23 voter file. Cash worksheet entries, scope selections and checklist progress are saved in the current browser. Official campaign finance reports are filed separately with the Board of Ethics.</p></section></div>';
}
const renderers={overview,performance,field:raceField,voterfile,atlas,history,calendar,investment,sources};
function showTab(){
  const hash = location.hash.slice(1);
  const tab = hash.startsWith('field/') ? 'field' : (hash === 'outreach' ? 'voterfile' : hash);
  activeTab = Object.hasOwn(renderers, tab) ? tab : 'overview';
  mapInstance?.destroy();
  mapInstance = null;
  document.body.classList.toggle('printcalendar', activeTab === 'calendar');
  for (const link of nav.querySelectorAll('a')) {
    const selected = link.dataset.tab === activeTab;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  renderers[activeTab]();
nav.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'center'});
  document.title = (hash === 'outreach' ? 'Precinct outreach planner' : tabs.find(row => row[0] === activeTab)[1]) + ' | Alfred Bell | District 61';
  if (hash === 'outreach') document.getElementById('precinctPlan')?.scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',showTab);
let printDetails=[];window.addEventListener('beforeprint',()=>{printDetails=[...root.querySelectorAll('details:not([open])')];for(const el of printDetails)el.open=true});window.addEventListener('afterprint',()=>{for(const el of printDetails)el.open=false;printDetails=[]});document.querySelector('#print').onclick=()=>window.print();document.querySelector('.skip').onclick=e=>{e.preventDefault();document.querySelector('#main').focus()};showTab();
