(function(){
'use strict';
var LOGO=window.FD_LOGO||'assets/logo.png', $=function(id){return document.getElementById(id);};
var fmt=function(d){d=d||new Date();return d.toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});}, today=function(){return new Date().toISOString().slice(0,10);}, uid=function(p){return p+'-'+Math.random().toString(36).slice(2,8).toUpperCase();};
var role=localStorage.getItem('fdProfileSettings3DFinalRole')||'', email=localStorage.getItem('fdProfileSettings3DFinalEmail')||''; if(localStorage.getItem('fdProfileSettings3DFinalTheme')==='dark')document.body.classList.add('dark');
var defaults={users:[{role:'super',email:'super@company.com',pass:'',name:'Super Admin',color:'#281668',photo:''},{role:'manager',email:'manager@branch.com',pass:'',name:'Branch Manager',emp:'EMP-MGR',color:'#281668',photo:''},{role:'employee',email:'employee@company.com',pass:'',name:'John Doe',emp:'EMP-001',color:'#281668',photo:''},{role:'sales',email:'sales@company.com',pass:'',name:'Amit Sales',emp:'EMP-002',color:'#e63946',photo:''},{role:'client',email:'client@tech.com',pass:'',name:'Sanjeevani Multy Care',client:'CL-001',color:'#281668',photo:''}],
branches:[{id:'BR-001',name:'Meerut Head Office',city:'Meerut',manager:'Branch Manager',phone:'9876543210',status:'Active'}],
employees:[{id:'EMP-MGR',name:'Branch Manager',designation:'Branch Manager',team:'Management',branch:'BR-001',phone:'9876543210',email:'manager@branch.com',salary:35000,joining:'2026-06-01',address:'Meerut',bank:'HDFC XXXX9900',target:0,incentive:0,status:'Active'},{id:'EMP-001',name:'John Doe',designation:'SEO Executive',team:'Operations',branch:'BR-001',phone:'9876543210',email:'employee@company.com',salary:25000,joining:'2026-06-01',address:'Meerut',bank:'HDFC XXXX2211',target:0,incentive:0,status:'Active'},{id:'EMP-002',name:'Amit Sales',designation:'Sales Executive',team:'Sales',branch:'BR-001',phone:'9876500000',email:'sales@company.com',salary:18000,joining:'2026-06-02',address:'Meerut',bank:'ICICI XXXX8811',target:20,incentive:500,status:'Active'}],
clients:[{id:'CL-001',name:'Sanjeevani multy care',contact:'Sanjeevani',phone:'9690651088',email:'Sanjeevani123@gmail.com',location:'Meerut',branch:'BR-001',package:'PKG-001',services:'Website SEO, Social Media Posts, Reels / Videos, GMB Updates, Digital Visiting Card, NFC Card, Review Card',monthly:5000,start:'2026-06-15',status:'active',notes:'Gold package'}],
packages:[{id:'PKG-001',name:'Digital Marketing Services (Gold)',price:5000,points:['Website SEO|-','Social Media Posts|15','Reels / Videos|5','GMB Updates|1','Digital Visiting Card|-','NFC Card|-','Review Card|-']}],
tasks:[{id:'TSK-001',client:'CL-001',title:'Website SEO Setup',service:'Website SEO',assignedTo:'EMP-001',assignedBy:'Branch Manager',assignedAt:fmt(),deadline:'2026-06-28',status:'Completed',startedAt:fmt(),completedAt:fmt(),updates:['SEO task completed']},{id:'TSK-002',client:'CL-001',title:'Social Media Posts',service:'Social Media',assignedTo:'EMP-001',assignedBy:'Branch Manager',assignedAt:fmt(),deadline:'2026-06-29',status:'Pending',startedAt:'',completedAt:'',updates:['15 posts assigned']},{id:'TSK-003',client:'CL-001',title:'Sales Follow-up',service:'Sales',assignedTo:'EMP-002',assignedBy:'Branch Manager',assignedAt:fmt(),deadline:'2026-06-29',status:'Pending',startedAt:'',completedAt:'',updates:['Sales task assigned']}],
attendance:[],leaves:[],leads:[],meetings:[],expenses:[],invoices:[{id:'INV-00034',client:'CL-001',amount:5000,paid:0,tax:'-',branch:'Meerut',status:'active',date:'19 Jun 2026',items:'Digital Marketing Services (Gold)',start:'15 Jun 2026'}],
invoiceSettings:{gstin:'09DYUPP5045P2Z7',accountNumber:'922010060753399',accountName:'SACHIN PATHAK',ifsc:'UTIB0001470',bankName:'AXIS Bank',website:'www.flourishdigital.in',phone:'+91 886 583 5643',signature:'MANSI KAUSHIK',designation:'ADMINISTRATOR',upiId:'flourishdigital@upi',paymentNote:'Scan QR or pay via UPI and share payment screenshot on WhatsApp.',qrImage:''},notifications:['V20 fresh enterprise reports ready'],audit:['System started']};
var db;try{db=JSON.parse(localStorage.getItem('fdProfileSettings3DFinalData')||'null')||defaults;}catch(e){db=defaults;} if(!db.invoiceSettings)db.invoiceSettings=defaults.invoiceSettings;if(!db.payrollReleases)db.payrollReleases=[];if(!db.officeSettings)db.officeSettings={lat:28.9845,lng:77.7064,radius:250,lock:false,name:'Meerut Office'};if(!db.loginLogs)db.loginLogs=[];if(!db.employeeStatus)db.employeeStatus={};if(!db.announcements)db.announcements=[];if(!db.workCalendar)db.workCalendar=[];
function save(){localStorage.setItem('fdProfileSettings3DFinalData',JSON.stringify(db));} function user(){return db.users.find(function(u){return u.role===role&&u.email===email;})||db.users[0];} function emp(){var u=user();return db.employees.find(function(e){return e.id===u.emp;})||db.employees[0];} function client(){var u=user();return db.clients.find(function(c){return c.id===u.client;})||db.clients[0];}

function getDeviceInfo(){return (navigator.userAgent||'Browser').slice(0,120);}
function officeDistanceMeters(lat1,lon1,lat2,lon2){var R=6371000,dLat=(lat2-lat1)*Math.PI/180,dLon=(lon2-lon1)*Math.PI/180;var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)*Math.sin(dLon/2);return Math.round(R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)));}
function captureLocation(cb){if(!navigator.geolocation){cb({ok:false,msg:'GPS not supported',lat:null,lng:null,distance:null,inside:false});return;}navigator.geolocation.getCurrentPosition(function(pos){var s=db.officeSettings||{},lat=pos.coords.latitude,lng=pos.coords.longitude,dist=officeDistanceMeters(lat,lng,Number(s.lat),Number(s.lng));cb({ok:true,msg:'GPS captured',lat:lat,lng:lng,distance:dist,inside:dist<=Number(s.radius||250)});},function(err){cb({ok:false,msg:err&&err.message?err.message:'Location permission denied',lat:null,lng:null,distance:null,inside:false});},{enableHighAccuracy:true,timeout:8000,maximumAge:30000});}
function employeeKeyForUser(u){return u.emp||u.client||u.email;}
function recordLoginStatus(action,u,loc){var key=employeeKeyForUser(u),now=fmt(),status=action==='login'?'Online':(action==='blocked'?'Blocked':'Offline');var rec={id:uid('LOG'),user:u.name,role:u.role,email:u.email,emp:u.emp||'',client:u.client||'',action:action,time:now,date:today(),lat:loc.lat,lng:loc.lng,distance:loc.distance,inside:!!loc.inside,msg:loc.msg,device:getDeviceInfo()};db.loginLogs.unshift(rec);db.employeeStatus[key]={name:u.name,role:u.role,email:u.email,emp:u.emp||'',client:u.client||'',status:status,lastAction:action,lastTime:now,inside:!!loc.inside,distance:loc.distance,msg:loc.msg,device:rec.device};save();return rec;}
function officeStatusBadge(inside,distance,msg){if(inside)return '<span class="location-pill"><span class="status-dot status-online"></span>Office Verified '+(distance!==null&&distance!==undefined?'('+distance+'m)':'')+'</span>';if(distance!==null&&distance!==undefined)return '<span class="location-pill out"><span class="status-dot status-warning"></span>Outside Office '+distance+'m</span>';return '<span class="location-pill block"><span class="status-dot status-warning"></span>'+(msg||'Location unavailable')+'</span>';}
function renderLiveStatusWidget(){var rows=Object.keys(db.employeeStatus||{}).map(function(k){return db.employeeStatus[k];});if(!rows.length){rows=db.users.filter(function(u){return u.role!=='client';}).map(function(u){return {name:u.name,role:u.role,email:u.email,status:'Offline',lastTime:'-',inside:false,distance:null,msg:'No login yet',device:'-'};});}return '<div class="card"><div class="toolbar"><h3>Live Employee Login Status</h3><button class="btn secondary liveAttendBtn">View Attendance</button></div>'+table(rows,['Employee','Status','Last Time','Office Location','Device'],function(r){var online=r.status==='Online';return '<tr><td><b>'+r.name+'</b><br><span class="small">'+r.role+'</span></td><td><span class="status-dot '+(online?'status-online':'status-offline')+'"></span><b>'+(r.status||'Offline')+'</b></td><td>'+(r.lastTime||'-')+'</td><td>'+officeStatusBadge(r.inside,r.distance,r.msg)+'</td><td><span class="small">'+(r.device||'-')+'</span></td></tr>';})+'</div>';}
function bindLiveAttendanceButtons(){document.querySelectorAll('.liveAttendBtn').forEach(function(b){b.onclick=function(){openSection('attendance');};});}
function renderOfficeSettingsCard(){var s=db.officeSettings;return '<div class="card"><h3>Office Login Security</h3><div class="location-grid"><div><label>Office Name</label><input id="officeName" value="'+(s.name||'Office')+'"></div><div><label>Latitude</label><input id="officeLat" type="number" step="0.000001" value="'+s.lat+'"></div><div><label>Longitude</label><input id="officeLng" type="number" step="0.000001" value="'+s.lng+'"></div><div><label>Allowed Radius Meter</label><input id="officeRadius" type="number" value="'+(s.radius||250)+'"></div><div><label>Strict Office Lock</label><select id="officeLock"><option value="false">Off - Track Only</option><option value="true">On - Block Outside Office</option></select></div><div style="display:flex;align-items:end"><button class="btn" id="saveOfficeSet">Save Office Location</button></div></div><p class="small">Strict lock ON hone par employee office radius ke bahar login nahi kar paayega. Demo/testing ke liye default OFF hai.</p></div>';}
function bindOfficeSettings(){if(!$('saveOfficeSet'))return;$('officeLock').value=String(!!db.officeSettings.lock);$('saveOfficeSet').onclick=function(){db.officeSettings={name:v('officeName'),lat:Number(v('officeLat')),lng:Number(v('officeLng')),radius:Number(v('officeRadius')),lock:v('officeLock')==='true'};save();alert('Office location settings saved');openSection('attendance');};}

function log(t){db.audit.unshift(fmt()+': '+t);db.notifications.unshift(t);save();if($('notiCount'))$('notiCount').textContent=db.notifications.length;}
var labels={dashboard:'Dashboard',branches:'Branches',employees:'Employees',clients:'Clients',packages:'Packages',tasks:'Tasks / Work',attendance:'Attendance Punch',leave:'Leave / Half Day',expenses:'Company Expenses',sales:'Sales CRM',payroll:'Payroll',invoices:'Invoices',reports:'Reports',notifications:'Notifications',settings:'Profile Settings'},icons={dashboard:'🏠',branches:'🏢',employees:'👥',clients:'🤝',packages:'📦',tasks:'✅',attendance:'🕒',leave:'📝',expenses:'💸',sales:'📍',payroll:'💰',invoices:'🧾',reports:'📊',notifications:'🔔',settings:'⚙️'},menus={super:['dashboard','branches','employees','clients','packages','workcalendar','tasks','attendance','leave','expenses','sales','payroll','invoices','reports','notifications','settings'],manager:['dashboard','employees','clients','packages','tasks','attendance','leave','expenses','sales','payroll','invoices','reports','notifications','settings'],employee:['dashboard','workcalendar','tasks','attendance','leave','expenses','payroll','notifications','settings'],sales:['dashboard','workcalendar','tasks','attendance','leave','expenses','sales','payroll','notifications','settings'],client:['dashboard','workcalendar','tasks','invoices','reports','notifications','settings']};
function rname(){return {super:'Super Admin',manager:'Branch Manager',employee:'Employee',sales:'Sales Employee',client:'Client'}[role]||'User';} function initials(n){return(n||'FD').split(' ').map(function(x){return x[0];}).join('').slice(0,2).toUpperCase();} function applyColor(c){document.documentElement.style.setProperty('--p',c||'#281668');}
function setUI(){var u=user();if(u.photo&&$('avatar'))$('avatar').src=u.photo;$('userName').textContent=u.name;$('userRole').textContent=rname();applyColor(u.color);try{applyUserSidebarTheme(u);}catch(e){}document.documentElement.style.setProperty('--p2',u.buttonColor||'#e63946');document.documentElement.style.setProperty('--side',u.sidebarColor||'#07040a');document.documentElement.style.setProperty('--side2',u.sidebarColor2||'#251023');var safe=(u.color||'#281668').replace('#','%23');$('avatar').src=u.photo||'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="100%" height="100%" fill="'+safe+'"/><text x="50%" y="56%" text-anchor="middle" font-size="28" fill="white" font-family="Arial">'+initials(u.name)+'</text></svg>';$('topLine').textContent='Logged in as '+rname()+' • '+fmt();$('notiCount').textContent=db.notifications.length;}
function branchName(id){var b=db.branches.find(function(x){return x.id===id;});return b?b.name:id;} function empName(id){var e=db.employees.find(function(x){return x.id===id;});return e?e.name:id;} function clientName(id){var c=db.clients.find(function(x){return x.id===id;});return c?c.name:id;}
function visibleEmployees(){return role==='manager'?db.employees.filter(function(e){return e.branch==='BR-001';}):db.employees;} function visibleClients(){return role==='client'?[client()]:role==='manager'?db.clients.filter(function(c){return c.branch==='BR-001';}):db.clients;} function visibleTasks(){if(role==='employee'||role==='sales')return db.tasks.filter(function(t){return t.assignedTo===emp().id;});if(role==='manager')return db.tasks.filter(function(t){return visibleClients().some(function(c){return c.id===t.client;});});if(role==='client')return db.tasks.filter(function(t){return t.client===client().id;});return db.tasks;}
function kpi(t,n,s){return'<div class="card"><small>'+t+'</small><div class="num">'+n+'</div><small>'+s+'</small></div>';} function table(rows,heads,fn){return'<div class="table-wrap"><table class="table"><tr>'+heads.map(function(h){return'<th>'+h+'</th>';}).join('')+'</tr>'+rows.map(fn).join('')+'</table></div>';} function badge(st){return'<span class="badge '+((st==='Completed'||st==='Paid'||st==='Approved'||st==='active'||st==='Active'||st==='Login'||st==='Attendance')?'done':st==='In Progress'?'progress':st==='Rejected'?'reject':'pending')+'">'+st+'</span>';}
function renderNav(){try{ensureProfileSettings3DFinal();}catch(e){}try{ensureMyPayrollFinal();}catch(e){}try{cleanMenusStrictFinal();applyRoleBodyClassFinal();}catch(e){}try{cleanClientMenuFinal();}catch(e){}var list=menus[role]||menus.super;$('nav').innerHTML=list.map(function(m,i){return'<button class="'+(i===0?'active':'')+'" data-section="'+m+'">'+icons[m]+' '+labels[m]+'</button>';}).join('');document.querySelectorAll('#nav button').forEach(function(b){b.onclick=function(){openSection(b.dataset.section);};});}
function openSection(n){document.querySelectorAll('.section').forEach(function(s){s.classList.remove('active');});$('sec_'+n).classList.add('active');document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('active',b.dataset.section===n);});$('pageTitle').textContent=labels[n];renders[n]();if(typeof renderMobileFooter==='function'){renderMobileFooter(n);} if(typeof renderMobileFabMenu==='function'){renderMobileFabMenu();}}
function renderApp(){try{ensureProfileSettings3DFinal();}catch(e){}try{ensureMyPayrollFinal();}catch(e){}try{cleanMenusStrictFinal();applyRoleBodyClassFinal();}catch(e){}try{cleanClientMenuFinal();}catch(e){}try{if(typeof renders!=='undefined')renders.workcalendar=renderWorkCalendarFinal2;}catch(e){}try{ensureCredentialVaultFinal();}catch(e){}try{ensureUserLoginManagementFinal();}catch(e){}try{ensureDocumentsFinal();}catch(e){}try{ensureCompanyRulesFinal();try{cleanClientMenuFinal();}catch(e){}}catch(e){}try{normalizeNotificationsFinal();$('notiCount').textContent=visibleNotificationsFinal().filter(function(n){return !(n.readBy||[]).includes(user().email);}).length;}catch(e){}try{ensureRemindersFinal();try{cleanClientMenuFinal();}catch(e){}}catch(e){}try{ensureSmartCalendarFinal();}catch(e){}setUI();renderNav();openSection('dashboard');setTimeout(setupMobileApp,50);}

function renderAnnouncementWidget(){
 var visible=(db.announcements||[]).slice(0,5);
 var can=(role==='super'||role==='manager');
 return '<div class="card"><div class="toolbar"><h3>Company Announcements</h3>'+(can?'<button class="btn secondary" id="addAnnBtn">+ Add</button>':'')+'</div>'+(visible.length?table(visible,['Title','Message','By / Time'],function(a){return '<tr><td><b>'+a.title+'</b></td><td>'+a.msg+'</td><td>'+a.by+'<br><span class="small">'+a.time+'</span></td></tr>';}):'<p class="small">No announcements yet.</p>')+'</div>';
}
function bindAnnouncement(){
 if(!$('addAnnBtn'))return;
 $('addAnnBtn').onclick=function(){modalOpen('Add Announcement',inp('Title','anntitle')+area('Message','annmsg')+'<br><button class="btn" id="saveAnn">Publish</button>',function(){$('saveAnn').onclick=function(){db.announcements.unshift({id:uid('ANN'),title:v('anntitle'),msg:v('annmsg'),by:user().name,time:fmt()});log('Announcement published');save();modalClose();openSection('dashboard');};});};
}



function announcementApplies(a){
 if(!a)return false;
 if(role==='super')return true;
 var u=user();
 var e=u.emp?db.employees.find(function(x){return x.id===u.emp;}):null;
 var c=u.client?db.clients.find(function(x){return x.id===u.client;}):null;
 if(a.target==='all')return true;
 if(a.target==='allEmployees' && (role==='employee'||role==='sales'||role==='manager'))return true;
 if(a.target==='allClients' && role==='client')return true;
 if(a.target==='allBranches' && (role==='employee'||role==='sales'||role==='manager'))return true;
 if(a.target==='branch' && e && e.branch===a.branch)return true;
 if(a.target==='selectedEmployee' && e && e.id===a.employee)return true;
 if(a.target==='selectedClient' && c && c.id===a.client)return true;
 return false;
}
function activeAnnouncements(){
 var now=new Date();
 return (db.announcements||[]).filter(function(a){
   if(!announcementApplies(a))return false;
   if(!a.expireAt)return true;
   return new Date(a.expireAt) >= now;
 }).sort(function(a,b){return new Date(b.createdAtRaw||0)-new Date(a.createdAtRaw||0);});
}
function announcementTargetText(a){
 if(a.target==='all')return 'All';
 if(a.target==='allEmployees')return 'All Employees';
 if(a.target==='allClients')return 'All Clients';
 if(a.target==='allBranches')return 'All Branches';
 if(a.target==='branch')return 'Branch - '+branchName(a.branch);
 if(a.target==='selectedEmployee')return 'Employee - '+empName(a.employee);
 if(a.target==='selectedClient')return 'Client - '+clientName(a.client);
 return a.target||'-';
}
function renderAnnouncementTopBanner(){
 var list=activeAnnouncements().slice(0,2);
 if(!list.length)return '';
 return list.map(function(a){
   return '<div class="ann-top-banner"><span class="ann-type '+a.type+'">'+a.type+'</span><b>'+a.title+'</b><div class="small">'+a.message+'</div><div class="ann-target">For: '+announcementTargetText(a)+' • '+(a.createdAt||'')+'</div></div>';
 }).join('');
}
function renderAnnouncementWidget(){
 if(!db.announcements)db.announcements=[];if(!db.workCalendar)db.workCalendar=[];
 var list=activeAnnouncements();
 var can=(role==='super');
 var out='<div class="card"><div class="toolbar"><h3>Announcements</h3>'+(can?'<button class="btn" id="addAnnBtn" type="button">+ Create Announcement</button>':'')+'</div>';
 if(list.length){
   out+='<div class="ann-grid">'+list.map(function(a){
     return '<div class="ann-card"><span class="ann-type '+a.type+'">'+a.type+'</span><h3>'+a.title+'</h3><p>'+a.message+'</p><div class="ann-target">Target: '+announcementTargetText(a)+'<br>Show till: '+(a.expireAt||'No expiry')+'<br>By: '+(a.by||'-')+'</div></div>';
   }).join('')+'</div>';
 }else{
   out+='<p class="small">No announcement for you.</p>';
 }
 out+='</div>';
 return out;
}
function bindAnnouncement(){
 var btn=$('addAnnBtn');
 if(btn){btn.onclick=function(ev){if(ev)ev.preventDefault();announcementForm();};}
}
function announcementForm(){
 var branchOptions=db.branches.map(function(b){return b.id+'|'+b.name;});
 var empOptions=db.employees.map(function(e){return e.id+'|'+e.name+' - '+branchName(e.branch);});
 var clientOptions=db.clients.map(function(c){return c.id+'|'+c.name;});
 if(!branchOptions.length)branchOptions=['none|No Branch'];
 if(!empOptions.length)empOptions=['none|No Employee'];
 if(!clientOptions.length)clientOptions=['none|No Client'];
 modalOpen('Create Announcement / Holiday / Notice / WFH',
 '<div class="formgrid3">'+
 sel('Announcement Type','annType',['Holiday','Notice','WFH','Important'])+
 inp('Title','annTitle','text','Important Notice')+
 inp('Show on Top Till','annExpire','datetime-local')+
 sel('Target Audience','annTarget',['all|All','allEmployees|All Employees','allClients|All Clients','allBranches|All Branches','branch|Selected Branch','selectedEmployee|Selected Employee','selectedClient|Selected Client'])+
 sel('Select Branch','annBranch',branchOptions)+
 sel('Select Employee','annEmp',empOptions)+
 sel('Select Client','annClient',clientOptions)+
 '</div>'+area('Announcement Message','annMsg')+
 '<div class="notice" style="margin-top:12px">Announcement selected users ke dashboard top, notification aur announcement section me show hoga.</div>'+
 '<br><button class="btn" id="saveAnn" type="button">Publish Announcement</button>',
 function(){
   var saveBtn=$('saveAnn');
   if(saveBtn){saveBtn.onclick=function(ev){
     if(ev)ev.preventDefault();
     var target=selectValueBeforePipe('annTarget')||'all';
     var a={id:uid('ANN'),type:v('annType')||'Notice',title:v('annTitle')||'Announcement',message:v('annMsg')||'Please check this announcement.',target:target,branch:selectValueBeforePipe('annBranch'),employee:selectValueBeforePipe('annEmp'),client:selectValueBeforePipe('annClient'),expireAt:v('annExpire'),by:user().name,createdAt:fmt(),createdAtRaw:new Date().toISOString()};
     if(!db.announcements)db.announcements=[];if(!db.workCalendar)db.workCalendar=[];
     db.announcements.unshift(a);
     db.notifications.unshift('Announcement: '+a.title);
     save();log('Announcement published: '+a.title);
     modalClose();openSection('dashboard');
   };}
 });
}

function sparkBars(vals){return '<div class="spark">'+vals.map(function(v){return '<i style="--h:'+Math.max(8,v)+'px"></i>';}).join('')+'</div>';}
function proKpi(label,value,trend,vals){return '<div class="pro-kpi"><div class="k-label">'+label+'</div><div class="k-value">'+value+'</div><div class="k-trend">'+trend+'</div>'+sparkBars(vals||[12,18,14,25,22,30])+'</div>';}
function barChart(labels,vals){var mx=Math.max.apply(null,vals.concat([1]));return '<div class="bar-chart">'+labels.map(function(l,i){var h=Math.max(10,Math.round(vals[i]/mx*165));return '<div class="bar-col"><b>'+vals[i]+'</b><div class="bar" style="--h:'+h+'px"></div><small>'+l+'</small></div>';}).join('')+'</div>';}
function lineChart(vals,labels){var mx=Math.max.apply(null,vals.concat([1])),pts=vals.map(function(v,i){var x=(i/(vals.length-1))*100,y=100-(v/mx*88);return x+','+y;}).join(' ');return '<div class="line-chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-width="3" style="color:var(--p2)" vector-effect="non-scaling-stroke"></polyline>'+vals.map(function(v,i){var x=(i/(vals.length-1))*100,y=100-(v/mx*88);return '<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="currentColor" style="color:var(--p2)"></circle>';}).join('')+'</svg></div><div class="line-labels">'+labels.map(function(l){return '<span>'+l+'</span>';}).join('')+'</div>';}
function enterpriseDashboardHTML(scopeTitle){
 var tasks=visibleTasks(), totalTasks=tasks.length, done=tasks.filter(function(t){return t.status==='Completed';}).length, pending=tasks.filter(function(t){return t.status!=='Completed';}).length;
 var clients=visibleClients().length, emps=visibleEmployees().length, invoices=(role==='client')?db.invoices.filter(function(i){return i.client===client().id;}):db.invoices, revenue=invoices.reduce(function(s,i){return s+Number(i.amount||0);},0);
 var att=(db.attendance||[]), present=att.filter(function(a){return a.status==='Present';}).length, late=att.filter(function(a){return a.status==='Late';}).length;
 var completion=totalTasks?Math.round(done/totalTasks*100):0, pendingPct=totalTasks?completion+Math.round(pending/totalTasks*100):100;
 var empRows=visibleEmployees().map(function(e){var et=db.tasks.filter(function(t){return t.assignedTo===e.id;}),ed=et.filter(function(t){return t.status==='Completed';}).length,score=et.length?Math.round(ed/et.length*100):0;return {name:e.name,des:e.designation,done:ed,total:et.length,score:score};}).sort(function(a,b){return b.score-a.score;}).slice(0,4);
 var monthVals=[18,25,31,38,44,Math.max(48,Math.round(revenue/100)+30)], monthLabels=['Jan','Feb','Mar','Apr','May','Jun'];
 var weekDone=[Math.max(1,done+1),done+3,done+5,done+8], weekPending=[pending+5,pending+3,pending+1,pending];
 return '<div class="exec-hero"><div><span class="exec-chip">🏢 Enterprise Control Center</span><h2>'+scopeTitle+'</h2><p>Real-time business overview with revenue, tasks, attendance, employee performance and client operations.</p></div><div class="exec-mini"><div><small>Total Revenue</small><b>₹'+revenue.toLocaleString('en-IN')+'</b></div><div><small>Task Score</small><b>'+completion+'%</b></div><div><small>Employees</small><b>'+emps+'</b></div><div><small>Clients</small><b>'+clients+'</b></div></div></div>'+
 '<div class="grid4">'+proKpi('Revenue','₹'+revenue.toLocaleString('en-IN'),'+12% this month',[18,22,16,28,24,34])+proKpi('Active Clients',clients,'Managed accounts',[8,14,15,18,20,24])+proKpi('Task Completion',completion+'%',done+' completed / '+pending+' pending',[10,18,26,30,35,42])+proKpi('Attendance',present+' Present',late+' late login',[12,20,18,25,24,28])+'</div><br>'+
 '<div class="grid2"><div class="graph-card"><div class="graph-head"><h3>Monthly Revenue Trend</h3><span class="graph-badge">Last 6 months</span></div>'+lineChart(monthVals,monthLabels)+'</div><div class="graph-card"><div class="graph-head"><h3>Weekly Task Comparison</h3><span class="graph-badge">Completed</span></div>'+barChart(['W1','W2','W3','W4'],weekDone)+'</div></div><br>'+
 '<div class="grid2"><div class="graph-card"><div class="graph-head"><h3>Task Status Distribution</h3><span class="graph-badge">Live</span></div><div class="donut-pro" style="--done:'+completion+'%;--pending:'+pendingPct+'%"><div class="donut-core"><div><b>'+completion+'%</b><br><span class="small">Complete</span></div></div></div><div class="legend-row"><span><i class="legend-dot" style="background:var(--green)"></i>Completed '+done+'</span><span><i class="legend-dot" style="background:var(--p2)"></i>Pending '+pending+'</span><span><i class="legend-dot" style="background:var(--gold)"></i>Review 0</span></div></div><div class="graph-card"><div class="graph-head"><h3>Top Employee Performance</h3><span class="graph-badge">Ranking</span></div><div class="rank-list">'+empRows.map(function(r,i){return '<div class="rank-card"><div class="rank-num">'+(i+1)+'</div><div style="flex:1"><b>'+r.name+'</b><br><span class="small">'+r.des+' • '+r.done+'/'+r.total+' tasks</span><div class="track"><div class="fill" style="width:'+r.score+'%"></div></div></div><b>'+r.score+'%</b></div>';}).join('')+'</div></div></div><br>'+
 '<div class="card"><h3>Business Insights</h3><div class="insight-grid"><div class="insight"><b>Client Work Health</b><span>'+clients+' active clients under monitoring with task progress tracking.</span></div><div class="insight"><b>Payroll Readiness</b><span>Attendance, leave, late login and task deduction data connected with payroll.</span></div><div class="insight"><b>Operations Focus</b><span>'+pending+' pending tasks need follow-up for better monthly performance.</span></div></div></div>';
}

function renderDashboard(){if(role==='super'||role==='manager'){renderAdminManager3DDashboardFinal();return;}if(role==='employee'||role==='sales'){renderStaffProDashboardFinal();return;}if(role==='client'){renderClientProDashboardFinal();return;}
 var tasks=visibleTasks(),pend=tasks.filter(function(t){return t.status!=='Completed';}).length,done=tasks.filter(function(t){return t.status==='Completed';}).length;
 if(role==='client'){
   var c=client(),inv=db.invoices.filter(function(i){return i.client===c.id;}),pkg=db.packages.find(function(p){return p.id===c.package;})||{};
   set('sec_dashboard',superCrudPanelFinal()+renderRulesTopAlertFinal()+renderReminderTopAlertFinal()+renderRulesTopAlertFinal()+renderAnnouncementTopBanner()+enterpriseDashboardHTML('Client Work Dashboard')+'<br><div class="grid2"><div class="card"><h3>Package & Services</h3><p><b>Client:</b> '+c.name+'</p><p><b>Package:</b> '+(pkg.name||c.package)+'</p><p><b>Monthly:</b> ₹'+Number(c.monthly||0).toLocaleString('en-IN')+'</p><p><b>Services:</b> '+c.services+'</p></div><div class="card"><h3>My Work Progress</h3>'+taskTable(tasks)+'</div></div><br><div class="card"><h3>My Invoices</h3>'+invoiceMiniTable(inv)+'</div>');
   bindInvoiceBtns();bindTaskBtns();try{bindQuickActionsFinal();}catch(e){}return;
 }
 var title=(role==='super')?'Company Command Dashboard':(role==='manager')?'Branch Operations Dashboard':(role==='sales')?'Sales Performance Dashboard':'Employee Work Dashboard';
 set('sec_dashboard',renderRulesTopAlertFinal()+renderReminderTopAlertFinal()+renderRulesTopAlertFinal()+renderAnnouncementTopBanner()+enterpriseDashboardHTML(title)+'<br><div class="grid2"><div class="card"><h3>Smart Quick Actions</h3><div class="quick">'+(menus[role]||[]).filter(function(x){return x!=='dashboard';}).slice(0,10).map(function(x){return '<div class="action-tile go" data-go="'+x+'"><div class="action-icon">'+icons[x]+'</div><div><b>'+labels[x]+'</b><br><span class="small">Open module</span></div></div>';}).join('')+'</div></div><div class="card"><h3>Recent Work</h3>'+taskTable(tasks.slice(0,6))+'</div></div>');
 document.querySelectorAll('.go').forEach(function(b){b.onclick=function(){openSection(b.dataset.go);};});
 bindTaskBtns();try{bindQuickActionsFinal();}catch(e){}
 if(role==='super'||role==='manager'){$('sec_dashboard').innerHTML += '<br>'+renderLiveStatusWidget()+'<br>'+renderAnnouncementWidget();bindAnnouncement();bindLiveAttendanceButtons();bindAnnouncement();}else{$('sec_dashboard').innerHTML += '<br>'+renderAnnouncementWidget();bindAnnouncement();}
}
function renderBranches(){set('sec_branches','<div class="card"><div class="toolbar"><h3>Branches</h3><button class="btn" id="addBranch">+ Add Branch</button></div>'+table(db.branches,['Branch','City','Manager','Phone','Status'],function(b){return'<tr><td><b>'+b.name+'</b><br>'+b.id+'</td><td>'+b.city+'</td><td>'+b.manager+'</td><td>'+b.phone+'</td><td>'+badge(b.status)+'</td></tr>';})+'</div>');$('addBranch').onclick=function(){modalOpen('Add Branch','<div class="formgrid">'+inp('Branch Name','bname')+inp('City','bcity')+inp('Manager','bmanager')+inp('Phone','bphone')+'</div><br><button class="btn" id="saveBranch">Save</button>',function(){$('saveBranch').onclick=function(){db.branches.push({id:uid('BR'),name:v('bname'),city:v('bcity'),manager:v('bmanager'),phone:v('bphone'),status:'Active'});log('Branch added');modalClose();renderBranches();};});};}
function renderEmployees(){
 var btn=(role==='super'||role==='manager')?'<button class="btn" id="addEmp">+ Add Employee / Manager Login</button>':'';
 set('sec_employees','<div class="card"><div class="toolbar"><h3>Employee Master</h3>'+btn+'</div>'+table(visibleEmployees(),['ID','Employee','Team/Branch','Contact','Salary','Login Access'],function(e){var u=db.users.find(function(x){return x.emp===e.id;});return '<tr><td>'+e.id+'</td><td><b>'+e.name+'</b><br>'+e.designation+'<br>'+badge(e.status)+'</td><td>'+e.team+'<br>'+branchName(e.branch)+'</td><td>'+e.phone+'<br>'+e.email+'</td><td>₹'+e.salary+'<br>'+e.bank+'</td><td>'+(u?'<span class="login-created-badge">Login Active</span><br><span class="small">'+u.role+'<br>'+u.email+'</span>':'<span class="small">No login</span>')+'</td></tr>';})+'</div>');
 if($('addEmp'))$('addEmp').onclick=employeeForm;
}

function safeVal(id){var x=$(id);return x?String(x.value||'').trim():'';}
function safeNum(id){var n=Number(safeVal(id));return isNaN(n)?0:n;}
function userExistsByEmail(email){email=String(email||'').trim().toLowerCase();return db.users.some(function(u){return String(u.email||'').toLowerCase()===email;});}
function addUserLoginFinal(role,email,pass,name,empId,clientId){
 email=String(email||'').trim().toLowerCase();
 if(!email){alert('Login ID / Email required');return false;}
 if(userExistsByEmail(email)){alert('This Login ID already exists. Please use another Login ID.');return false;}
 db.users.push({role:role,email:email,pass:pass||'',name:name,emp:empId||'',client:clientId||'',color:'#281668',photo:''});
 return true;
}
function selectValueBeforePipe(id){var val=safeVal(id);return val.indexOf('|')>-1?val.split('|')[0]:val;}


function packageById(id){return db.packages.find(function(p){return p.id===id;})||null;}
function packageServicesText(pkg){
 if(!pkg)return '';
 return (pkg.points||[]).filter(function(x){return String(x).indexOf('Notes|')!==0;}).map(function(x){
   var sp=String(x).split('|');
   return sp[0]+(sp[1]?' - '+sp[1]:'');
 }).join(', ');
}
function bindClientPackageAutoFill(){
 var selEl=$('cpackage');
 if(!selEl)return;
 function fill(){
   var pkg=packageById(selectValueBeforePipe('cpackage'));
   if(!pkg)return;
   if($('cmonthly'))$('cmonthly').value=pkg.price||0;
   if($('cservices'))$('cservices').value=packageServicesText(pkg);
 }
 selEl.onchange=fill;
 fill();
}
function bindInvoicePackageAutoFill(){
 var cSel=$('iclient'), pSel=$('ipackage');
 function fillFromPackage(){
   var pkg=packageById(pSel?selectValueBeforePipe('ipackage'):'');
   if(!pkg && cSel){
     var c=db.clients.find(function(x){return x.id===selectValueBeforePipe('iclient');});
     if(c)pkg=packageById(c.package);
   }
   if(pkg){
     if($('iamount'))$('iamount').value=pkg.price||0;
     if($('iitems'))$('iitems').value=packageServicesText(pkg);
   }
 }
 function fillFromClient(){
   if(!cSel)return;
   var c=db.clients.find(function(x){return x.id===selectValueBeforePipe('iclient');});
   if(!c)return;
   if($('ibranch'))$('ibranch').value=branchName(c.branch);
   if($('iamount'))$('iamount').value=c.monthly||0;
   if($('iitems'))$('iitems').value=c.services||'';
   if(pSel && c.package)pSel.value=c.package+'|'+(((db.packages.find(function(p){return p.id===c.package;})||{}).name)||c.package);
 }
 if(cSel)cSel.onchange=function(){fillFromClient();fillFromPackage();};
 if(pSel)pSel.onchange=fillFromPackage;
 fillFromClient();
 fillFromPackage();
}

function employeeForm(){
 modalOpen('Add Employee / Manager With Login',
 '<div class="formgrid3">'+
 inp('Employee Name *','ename')+
 inp('Designation','edes')+
 sel('Team','eteam',['Operations','Sales','Design','SEO','Accounts','HR','Management'])+
 sel('Dashboard Role','eloginrole',['employee|Employee Dashboard','sales|Sales Dashboard','manager|Manager Dashboard'])+
 sel('Branch','ebranch',db.branches.map(function(b){return b.id+'|'+b.name;}))+
 inp('Phone','ephone')+
 inp('Email','eemail','email')+
 inp('Monthly Salary','esalary','number')+
 inp('Joining Date','ejoining','date')+
 inp('Address','eaddress')+
 inp('Bank Details','ebank')+
 inp('Sales Target','etarget','number')+
 inp('Incentive Per Extra Client','eincentive','number')+
 '</div>'+
 '<div class="credential-section"><h3>Login Credential</h3><span class="small">Yahi ID/password se user apna dashboard login karega.</span><div class="formgrid">'+inp('Login ID / Email *','eloginid','email')+inp('Login Password *','eloginpass','text','')+'</div></div>'+
 '<br><button class="btn" id="saveEmp" type="button">Save Employee & Create Login</button>',
 function(){
   if($('eemail')){$('eemail').oninput=function(){ if(!safeVal('eloginid')) $('eloginid').value=safeVal('eemail');};}
   if($('eteam')){$('eteam').onchange=function(){ if(safeVal('eteam')==='Sales') $('eloginrole').value='sales|Sales Dashboard'; if(safeVal('eteam')==='Management') $('eloginrole').value='manager|Manager Dashboard';};}
   $('saveEmp').onclick=function(ev){
     ev.preventDefault();
     var name=safeVal('ename');
     var loginEmail=(safeVal('eloginid')||safeVal('eemail')).toLowerCase();
     var pass=safeVal('eloginpass')||'';
     if(!name){alert('Employee name required');return;}
     if(!loginEmail){alert('Login ID / Email required');return;}
     if(userExistsByEmail(loginEmail)){alert('This Login ID already exists. Please use another Login ID.');return;}
     var roleVal=selectValueBeforePipe('eloginrole')||'employee';
     var branchId=selectValueBeforePipe('ebranch')||'BR-001';
     var e={id:uid('EMP'),name:name,designation:safeVal('edes')||roleVal,team:safeVal('eteam')||'Operations',branch:branchId,phone:safeVal('ephone'),email:safeVal('eemail')||loginEmail,salary:safeNum('esalary'),joining:safeVal('ejoining')||today(),address:safeVal('eaddress'),bank:safeVal('ebank'),target:safeNum('etarget'),incentive:safeNum('eincentive'),status:'Active'};
     db.employees.push(e);
     db.users.push({role:roleVal,email:loginEmail,pass:pass,name:e.name,emp:e.id,client:'',color:'#281668',photo:''});
     save();
     log(e.name+' employee/manager login created');
     alert('Employee Created Successfully\\nLogin ID: '+loginEmail+'\\nPassword: '+pass);
     modalClose();
     renderEmployees();
   };
 });
}
function renderClients(){
 var btn=(role==='super'||role==='manager')?'<button class="btn" id="addClient">+ Add Client Login</button>':'';
 set('sec_clients','<div class="card"><div class="toolbar"><h3>Client Master</h3>'+btn+'</div>'+table(visibleClients(),['Client','Contact','Package','Services','Billing','Login Access'],function(c){var u=db.users.find(function(x){return x.client===c.id;});return '<tr><td><b>'+c.name+'</b><br>'+c.location+'<br>'+badge(c.status)+'</td><td>'+c.contact+'<br>'+c.phone+'<br>'+c.email+'</td><td>'+((db.packages.find(function(p){return p.id===c.package;})||{}).name||c.package)+'</td><td>'+c.services+'</td><td>₹'+c.monthly+'/month<br>'+c.start+'</td><td>'+(u?'<span class="login-created-badge">Login Active</span><br><span class="small">'+u.email+'</span>':'<span class="small">No login</span>')+'</td></tr>';})+'</div>');
 if($('addClient'))$('addClient').onclick=clientForm;
}
function clientForm(){
 modalOpen('Add Client With Login',
 '<div class="formgrid3">'+
 inp('Client Name *','cname')+
 inp('Contact Person','ccontact')+
 inp('Phone','cphone')+
 inp('Email','cemail','email')+
 inp('Location','clocation')+
 sel('Branch','cbranch',db.branches.map(function(b){return b.id+'|'+b.name;}))+
 sel('Package','cpackage',db.packages.map(function(p){return p.id+'|'+p.name;}))+
 inp('Monthly Amount','cmonthly','number')+
 inp('Start Date','cstart','date')+
 '</div>'+area('Services Required','cservices')+area('Notes','cnotes')+
 '<div class="credential-section"><h3>Client Login Credential</h3><span class="small">Client apni ID/password se sirf apna dashboard dekh paayega.</span><div class="formgrid">'+inp('Client Login ID / Email *','cloginid','email')+inp('Client Login Password *','cloginpass','text','')+'</div></div>'+
 '<br><button class="btn" id="saveClient" type="button">Save Client & Create Login</button>',
 function(){
   if($('cemail')){$('cemail').oninput=function(){ if(!safeVal('cloginid')) $('cloginid').value=safeVal('cemail');};}
   bindClientPackageAutoFill();
   $('saveClient').onclick=function(ev){
     ev.preventDefault();
     var name=safeVal('cname');
     var loginEmail=(safeVal('cloginid')||safeVal('cemail')).toLowerCase();
     var pass=safeVal('cloginpass')||'';
     if(!name){alert('Client name required');return;}
     if(!loginEmail){alert('Client Login ID / Email required');return;}
     if(userExistsByEmail(loginEmail)){alert('This Login ID already exists. Please use another Login ID.');return;}
     var branchId=selectValueBeforePipe('cbranch')||'BR-001';
     var pkgId=selectValueBeforePipe('cpackage')||(db.packages[0]?db.packages[0].id:'');
     var c={id:uid('CL'),name:name,contact:safeVal('ccontact'),phone:safeVal('cphone'),email:safeVal('cemail')||loginEmail,location:safeVal('clocation'),branch:branchId,package:pkgId,monthly:safeNum('cmonthly'),start:safeVal('cstart')||today(),services:safeVal('cservices'),notes:safeVal('cnotes'),status:'active'};
     db.clients.push(c);
     db.users.push({role:'client',email:loginEmail,pass:pass,name:c.name,emp:'',client:c.id,color:'#281668',photo:''});
     db.invoices.push({id:uid('INV'),client:c.id,amount:c.monthly,paid:0,tax:'-',branch:branchName(c.branch),status:'active',date:today(),items:c.services,start:c.start});
     save();
     log(c.name+' client login created');
     alert('Client Created Successfully\\nLogin ID: '+loginEmail+'\\nPassword: '+pass);
     modalClose();
     renderClients();
   };
 });
}
function renderPackages(){
 var btn=(role==='super'||role==='manager')?'<button class="btn" id="addPkg">+ Create Professional Package</button>':'';
 var cards=db.packages.map(function(p){
   var pts=(p.points||[]), serviceCount=pts.length, qtyTotal=pts.reduce(function(s,x){var q=String(x).split('|')[1];var n=parseInt(q||0);return s+(isNaN(n)?0:n);},0);
   return '<div class="pkg-item"><div class="pkg-title">'+p.name+'</div><div class="small">Package ID: '+p.id+'</div><div class="pkg-price">₹'+Number(p.price||0).toLocaleString('en-IN')+'</div><div class="pkg-tags"><span class="pkg-tag">'+serviceCount+' Services</span><span class="pkg-tag">'+qtyTotal+' Qty</span><span class="pkg-tag">Customizable</span></div><ul>'+pts.slice(0,7).map(function(x){var sp=String(x).split('|');return '<li><b>'+sp[0]+'</b> <span class="small">Qty: '+(sp[1]||'-')+'</span></li>';}).join('')+'</ul></div>';
 }).join('');
 set('sec_packages','<div class="pkg-hero"><div><h2>Professional Package Builder</h2><p>Create client packages with services, platform count, post/video quantity, campaign days, WhatsApp marketing, GMB and custom deliverables.</p></div><span class="pkg-chip">Fast Package Setup</span></div><div class="pkg-card"><div class="toolbar"><h3>Active Packages</h3>'+btn+'</div><div class="pkg-list">'+(cards||'<p class="small">No package created yet.</p>')+'</div></div>');
 if($('addPkg'))$('addPkg').onclick=packageBuilderForm;
}
function packageBuilderForm(){
 modalOpen('Create Professional Package',
 '<div class="pkg-form-head"><div><h3 style="margin:0">Package Details</h3><span class="small">Service quantity, platforms and client deliverables add karein.</span></div><span class="pkg-chip" style="color:white;background:linear-gradient(135deg,var(--p),var(--p2))">Package Builder</span></div>'+
 '<div class="formgrid3">'+
 inp('Package Name','pname','text','Social Media Growth Package')+
 inp('Monthly Price','pprice','number','5000')+
 sel('Package Category','pcat',['Social Media Handling','Website SEO','Complete Digital Marketing','GMB Management','Custom Package'])+
 inp('Package Duration Days','pduration','number','30')+
 inp('Revision Limit','prev','number','2')+
 inp('Campaign Days','pcampaign','number','7')+
 '</div>'+
 '<div class="pkg-section-title">Platform & Marketing Options</div>'+
 '<div class="formgrid3">'+
 sel('Facebook','pfb',['Yes','No'])+sel('Instagram','pig',['Yes','No'])+sel('YouTube','pyt',['No','Yes'])+sel('Google My Business','pgmb',['Yes','No'])+sel('WhatsApp Marketing','pwa',['No','Yes'])+sel('Ad Campaign Support','pads',['No','Yes'])+
 '</div>'+
 '<div class="pkg-section-title">Service Builder</div>'+
 '<div id="serviceBuilder" class="service-builder"></div>'+
 '<button class="btn secondary" id="addServiceRow">+ Add Service Row</button>'+
 '<div class="grid2" style="margin-top:14px"><div>'+area('Package Notes / Terms','pnotes')+'</div><div class="package-summary"><h3>Live Summary</h3><div id="pkgSummary"></div></div></div>'+
 '<br><button class="btn" id="savePkg">Save Professional Package</button>',
 function(){
   var defaults=[['Social Media Posts','15','Monthly'],['Reels / Videos','5','Monthly'],['GMB Updates','4','Monthly'],['Creative Design','15','Monthly']];
   function row(service,qty,cycle){return '<div class="service-row"><div><label>Service Name</label><input class="svcName" value="'+(service||'')+'"></div><div><label>Qty</label><input class="svcQty" type="number" value="'+(qty||'1')+'"></div><div><label>Cycle</label><select class="svcCycle"><option '+(cycle==='Monthly'?'selected':'')+'>Monthly</option><option '+(cycle==='Weekly'?'selected':'')+'>Weekly</option><option '+(cycle==='One Time'?'selected':'')+'>One Time</option></select></div><button class="remove-service" type="button">×</button></div>';}
   function refreshSummary(){var names=[].slice.call(document.querySelectorAll('.svcName')).map(function(x){return x.value;}).filter(Boolean);var qty=[].slice.call(document.querySelectorAll('.svcQty')).reduce(function(s,x){return s+(parseInt(x.value||0)||0);},0);$('pkgSummary').innerHTML='<div class="summary-line"><b>Total Services</b><span>'+names.length+'</span></div><div class="summary-line"><b>Total Quantity</b><span>'+qty+'</span></div><div class="summary-line"><b>Price</b><span>₹'+Number(v('pprice')||0).toLocaleString('en-IN')+'</span></div><div class="summary-line"><b>Platforms</b><span>'+['pfb','pig','pyt','pgmb','pwa','pads'].filter(function(id){return v(id)==='Yes';}).length+'</span></div>';}
   function bindRows(){document.querySelectorAll('.remove-service').forEach(function(b){b.onclick=function(){b.closest('.service-row').remove();refreshSummary();};});document.querySelectorAll('.svcName,.svcQty,.svcCycle,#pprice,#pfb,#pig,#pyt,#pgmb,#pwa,#pads').forEach(function(x){x.oninput=refreshSummary;x.onchange=refreshSummary;});}
   $('serviceBuilder').innerHTML=defaults.map(function(d){return row(d[0],d[1],d[2]);}).join('');
   bindRows();refreshSummary();
   $('addServiceRow').onclick=function(){$('serviceBuilder').insertAdjacentHTML('beforeend',row('Custom Service','1','Monthly'));bindRows();refreshSummary();};
   $('savePkg').onclick=function(){
     var points=[];
     document.querySelectorAll('.service-row').forEach(function(r){var n=r.querySelector('.svcName').value,q=r.querySelector('.svcQty').value,c=r.querySelector('.svcCycle').value;if(n)points.push(n+'|'+q+' '+c);});
     var platforms=['Facebook:'+v('pfb'),'Instagram:'+v('pig'),'YouTube:'+v('pyt'),'GMB:'+v('pgmb'),'WhatsApp:'+v('pwa'),'Ads:'+v('pads')];
     points=points.concat(platforms).concat(['Duration|'+v('pduration')+' Days','Revision Limit|'+v('prev'),'Campaign Days|'+v('pcampaign'),'Notes|'+v('pnotes')]);
     db.packages.push({id:uid('PKG'),name:v('pname'),price:+v('pprice'),category:v('pcat'),points:points});
     log('Professional package created');modalClose();renderPackages();
   };
 });
}
function taskTable(rows){return table(rows,['Task','Client/Service','Employee','Timing','Status','Action'],function(t){return'<tr><td><b>'+t.title+'</b><br><span class="small">Assigned: '+t.assignedAt+'<br>Deadline: '+t.deadline+'</span></td><td>'+clientName(t.client)+'<br>'+t.service+'</td><td>'+empName(t.assignedTo)+'</td><td>Start: '+(t.startedAt||'-')+'<br>Done: '+(t.completedAt||'-')+'</td><td>'+badge(t.status)+'</td><td>'+taskActions(t)+'</td></tr>';});}
function taskActions(t){if(role==='employee'||role==='sales')return(t.status==='Pending'?'<button class="btn secondary taskStart" data-id="'+t.id+'">Start</button> ':'')+(t.status!=='Completed'?'<button class="btn green taskDone" data-id="'+t.id+'">Done</button> <button class="btn secondary taskUpd" data-id="'+t.id+'">Update</button>':'');return'<button class="btn secondary taskUpd" data-id="'+t.id+'">View</button>';}
function bindTaskBtns(){document.querySelectorAll('.taskStart').forEach(function(b){b.onclick=function(){var t=db.tasks.find(function(x){return x.id===b.dataset.id;});t.status='In Progress';t.startedAt=fmt();log('Task started');renderTasks();};});document.querySelectorAll('.taskDone').forEach(function(b){b.onclick=function(){var t=db.tasks.find(function(x){return x.id===b.dataset.id;});t.status='Completed';t.completedAt=fmt();t.updates.push('Completed at '+t.completedAt);log('Task completed');renderTasks();};});document.querySelectorAll('.taskUpd').forEach(function(b){b.onclick=function(){taskUpdate(b.dataset.id);};});}
function renderTasks(){var can=role==='super'||role==='manager';set('sec_tasks','<div class="card"><div class="toolbar"><h3>'+(can?'Task Assignment & Monitoring':'My Tasks')+'</h3>'+(can?'<button class="btn" id="assignTask">+ Assign Task</button>':'')+'</div>'+taskTable(visibleTasks())+'</div>');bindTaskBtns();try{bindQuickActionsFinal();}catch(e){}if($('assignTask'))$('assignTask').onclick=taskForm;}
function taskForm(){modalOpen('Assign Task','<div class="formgrid">'+sel('Client','tclient',clientOptionsScopedFinal())+sel('Employee','temp',empOptionsScopedFinal())+inp('Task Title','ttitle')+inp('Service / Work Type','tservice')+inp('Deadline','tdeadline','date')+'</div>'+area('Instructions','tinstructions')+'<br><button class="btn" id="saveTask">Assign Task</button>',function(){$('saveTask').onclick=function(){var t={id:uid('TSK'),client:v('tclient').split('|')[0],assignedTo:v('temp').split('|')[0],title:v('ttitle'),service:v('tservice'),deadline:v('tdeadline'),assignedBy:rname(),assignedAt:fmt(),status:'Pending',startedAt:'',completedAt:'',updates:[v('tinstructions')]};db.tasks.push(t);log('Task assigned');modalClose();renderTasks();};});}
function taskUpdate(id){var t=db.tasks.find(function(x){return x.id===id;});modalOpen('Task Update / History','<p><b>'+t.title+'</b></p><ul>'+(t.updates||[]).map(function(u){return'<li>'+u+'</li>';}).join('')+'</ul>'+((role==='employee'||role==='sales')?area('Add Update','tupd')+'<br><button class="btn" id="saveTupd">Save Update</button>':''),function(){if($('saveTupd'))$('saveTupd').onclick=function(){t.updates.push(fmt()+': '+v('tupd'));log('Task update submitted');modalClose();renderTasks();};});}

function getOfficeLocationText(loc){
 if(!loc)return '<span class="verified-badge block">Location missing</span>';
 if(loc.inside)return '<span class="verified-badge">Office Verified '+(loc.distance!==null?'('+loc.distance+'m)':'')+'</span>';
 if(loc.distance!==null)return '<span class="verified-badge warn">Outside Office '+loc.distance+'m</span>';
 return '<span class="verified-badge block">'+(loc.msg||'GPS unavailable')+'</span>';
}
function startFaceAttendance(action){
 var e=emp();
 modalOpen((action==='in'?'Punch In':'Punch Out')+' - Face & Office Verification',
 '<div class="verify-grid"><div class="face-box"><h3>Face Verification</h3><video id="faceVideo" class="face-camera" autoplay playsinline></video><canvas id="faceCanvas" style="display:none"></canvas><br><br><button class="btn secondary" id="captureFace">📷 Capture Face</button> <button class="btn" id="finalPunch" disabled>Verify & '+(action==='in'?'Punch In':'Punch Out')+'</button><p class="small">Camera permission allow karein. Face capture ke bina attendance save nahi hogi.</p></div><div class="face-box"><h3>Verification Status</h3><div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><img id="facePreview" class="face-preview"><div><b>'+e.name+'</b><br><span class="small">'+e.designation+'</span></div></div><div class="verify-status"><div class="verify-line"><b>Face Status</b><span id="faceStatus" class="verified-badge warn">Pending</span></div><div class="verify-line"><b>GPS Status</b><span id="gpsStatus" class="verified-badge warn">Checking...</span></div><div class="verify-line"><b>Office Radius</b><span id="radiusStatus">-</span></div><div class="verify-line"><b>Device</b><span class="small">'+getDeviceInfo()+'</span></div><div class="verify-line"><b>Time</b><span>'+fmt()+'</span></div></div><div id="officeLockMsg"></div></div></div>',
 function(){
   var stream=null, faceData='', locData=null;
   var video=$('faceVideo'), canvas=$('faceCanvas');
   navigator.mediaDevices&&navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false}).then(function(s){stream=s;video.srcObject=s;}).catch(function(){ $('faceStatus').className='verified-badge block';$('faceStatus').textContent='Camera blocked'; }):($('faceStatus').textContent='Camera not supported');
   captureLocation(function(loc){
     locData=loc;
     $('gpsStatus').outerHTML=getOfficeLocationText(loc);
     $('radiusStatus').textContent=(loc.distance!==null&&loc.distance!==undefined)?loc.distance+' meter from office':'-';
     if(db.officeSettings&&db.officeSettings.lock&&!loc.inside){
       $('officeLockMsg').innerHTML='<div class="office-alert">Strict office lock ON hai. Office location ke bahar attendance block rahegi.</div>';
     }
   });
   $('captureFace').onclick=function(){
     if(!video.videoWidth){alert('Camera loading. Please try again.');return;}
     canvas.width=video.videoWidth;canvas.height=video.videoHeight;
     canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
     faceData=canvas.toDataURL('image/jpeg',0.75);
     $('facePreview').src=faceData;
     $('faceStatus').className='verified-badge';
     $('faceStatus').textContent='Face Captured';
     $('finalPunch').disabled=false;
   };
   $('finalPunch').onclick=function(){
     if(!faceData){alert('Please capture face first.');return;}
     if(!locData){alert('Location checking. Please wait.');return;}
     if(db.officeSettings&&db.officeSettings.lock&&!locData.inside){alert('Attendance blocked: You are outside office premises.');return;}
     if(stream){stream.getTracks().forEach(function(t){t.stop();});}
     modalClose();
     if(action==='in')savePunchIn(faceData,locData);else savePunchOut(faceData,locData);
   };
 });
}
function savePunchIn(faceData,loc){
 var e=emp();
 if(db.attendance.some(function(a){return a.emp===e.id&&a.date===today();}))return alert('Today attendance already punched.');
 var d=new Date(),late=(d.getHours()>10||(d.getHours()===10&&d.getMinutes()>15));
 db.attendance.push({id:uid('ATT'),emp:e.id,date:today(),in:fmt(d),out:'',status:late?'Late':'Present',penalty:late?'Late deduction rule applicable':'None',inFace:faceData,inLat:loc.lat,inLng:loc.lng,inDistance:loc.distance,inInside:loc.inside,inLocationMsg:loc.msg,inDevice:getDeviceInfo()});
 log(e.name+' punched in with face and GPS');renderAttendance();
}
function savePunchOut(faceData,loc){
 var e=emp(),a=db.attendance.find(function(x){return x.emp===e.id&&x.date===today();});
 if(!a)return alert('Punch In first.');
 a.out=fmt();a.outFace=faceData;a.outLat=loc.lat;a.outLng=loc.lng;a.outDistance=loc.distance;a.outInside=loc.inside;a.outLocationMsg=loc.msg;a.outDevice=getDeviceInfo();
 log(e.name+' punched out with face and GPS');renderAttendance();
}


function attendanceFilteredRows(){
 var rows=db.attendance||[];
 if(role==='manager'||role==='employee'||role==='sales')rows=rows.filter(function(a){return a.emp===emp().id;});
 var branch=$('attBranchFilter')?safeVal('attBranchFilter'):'all';
 var empF=$('attEmpFilter')?safeVal('attEmpFilter'):'all';
 var status=$('attStatusFilter')?safeVal('attStatusFilter'):'all';
 var date=$('attDateFilter')?safeVal('attDateFilter'):'';
 if(branch&&branch!=='all')rows=rows.filter(function(a){var e=db.employees.find(function(x){return x.id===a.emp;});return e&&e.branch===branch;});
 if(empF&&empF!=='all')rows=rows.filter(function(a){return a.emp===empF;});
 if(status&&status!=='all')rows=rows.filter(function(a){return a.status===status;});
 if(date)rows=rows.filter(function(a){return a.date===date;});
 return rows;
}
function renderAdminAttendanceFilters(){
 if(!(role==='super'||role==='manager'))return '';
 var branchOptions='<option value="all">All Branches</option>'+db.branches.map(function(b){return '<option value="'+b.id+'">'+b.name+'</option>';}).join('');
 var empOptions='<option value="all">All Employees</option>'+visibleEmployees().map(function(e){return '<option value="'+e.id+'">'+e.name+' - '+e.designation+'</option>';}).join('');
 return '<div class="att-filter-card"><h3>Super Admin Attendance Filter</h3><div class="att-filter-grid"><div><label>Branch</label><select id="attBranchFilter">'+branchOptions+'</select></div><div><label>Employee</label><select id="attEmpFilter">'+empOptions+'</select></div><div><label>Status</label><select id="attStatusFilter"><option value="all">All Status</option><option value="Present">On Time / Present</option><option value="Late">Late</option></select></div><div><label>Date</label><input id="attDateFilter" type="date"></div><button class="btn" id="applyAttFilter">Apply Filter</button></div><div id="attFilterSummary"></div></div>';
}
function bindAdminAttendanceFilters(){
 ['attBranchFilter','attEmpFilter','attStatusFilter','attDateFilter'].forEach(function(id){if($(id))$(id).onchange=updateAttendanceFilterTable;});
 if($('applyAttFilter'))$('applyAttFilter').onclick=updateAttendanceFilterTable;
 updateAttendanceFilterTable();
}
function updateAttendanceFilterTable(){
 if(!$('attFilterSummary'))return;
 var rows=attendanceFilteredRows();
 var present=rows.filter(function(a){return a.status==='Present';}).length;
 var late=rows.filter(function(a){return a.status==='Late';}).length;
 var verified=rows.filter(function(a){return a.inInside===true;}).length;
 $('attFilterSummary').innerHTML='<div class="att-summary-grid"><div class="att-summary">Total Records<b>'+rows.length+'</b></div><div class="att-summary">On Time<b style="color:var(--green)">'+present+'</b></div><div class="att-summary">Late<b style="color:var(--red)">'+late+'</b></div><div class="att-summary">Office Verified<b>'+verified+'</b></div></div><div class="card" style="box-shadow:none"><h3>Filtered Attendance Details</h3>'+attendanceTable(rows)+'</div>';
 bindFaceViewButtons();
}
function bindFaceViewButtons(){
 document.querySelectorAll('.viewFacePhoto').forEach(function(img){
   img.onclick=function(){
     modalOpen('Face Attendance Photo','<div class="center"><img src="'+img.src+'" style="max-width:100%;border-radius:24px;border:1px solid var(--line)"><p class="small">'+(img.dataset.info||'Face attendance photo')+'</p></div>');
   };
 });
}

function renderAttendance(){
 var can=role==='manager'||role==='employee'||role==='sales',e=emp(),a=db.attendance.find(function(x){return x.emp===e.id&&x.date===today();});
 var adminFilter=renderAdminAttendanceFilters();
 var adminBlock=(role==='super'||role==='manager')?'<br>'+renderLiveStatusWidget()+'<br>'+renderOfficeSettingsCard()+'<br><div class="card"><h3>Login / Logout Location Activity</h3>'+table((db.loginLogs||[]).slice(0,20),['User','Action','Time','Office Status','Device'],function(l){return '<tr><td><b>'+l.user+'</b><br><span class="small">'+l.role+'</span></td><td>'+badge(l.action)+'</td><td>'+l.time+'</td><td>'+officeStatusBadge(l.inside,l.distance,l.msg)+'</td><td><span class="small">'+l.device+'</span></td></tr>';})+'</div>':'';
 set('sec_attendance','<div class="grid2"><div class="card"><h3>Face + GPS Attendance</h3><div class="office-alert">Super Admin branch-wise filter se check kar sakta hai kaun time par aaya, kaun late aaya aur face attendance photo ke saath details.</div>'+(can?'<button class="btn green" id="pin">📷 Face Verify & Punch In</button> <button class="btn orange" id="pout">📷 Face Verify & Punch Out</button><br><br><h3>Today Status</h3><p>'+(a?'In: <b>'+a.in+'</b><br>Out: <b>'+(a.out||'-')+'</b><br>Status: <b>'+a.status+'</b><br>Office In: '+getOfficeLocationText({inside:a.inInside,distance:a.inDistance,msg:a.inLocationMsg})+(a.out?'<br>Office Out: '+getOfficeLocationText({inside:a.outInside,distance:a.outDistance,msg:a.outLocationMsg}):''):'Attendance not punched yet.')+'</p>':'<p>Monitoring view only.</p>')+'</div><div class="card"><h3>Attendance Records</h3>'+attendanceTable()+'</div></div><br>'+adminFilter+adminBlock);
 if($('pin'))$('pin').onclick=function(){startFaceAttendance('in');};
 if($('pout'))$('pout').onclick=function(){startFaceAttendance('out');};
 bindOfficeSettings(); if(typeof bindLiveAttendanceButtons==='function')bindLiveAttendanceButtons(); bindAdminAttendanceFilters(); bindFaceViewButtons();
}
function attendanceTable(customRows){
 var rows=customRows||((role==='manager'||role==='employee'||role==='sales')?db.attendance.filter(function(a){return a.emp===emp().id;}):db.attendance);
 return table(rows,['Employee / Branch','Face Photo','Date','Punch Timing','Office Location','Status','Details'],function(a){
   var e=db.employees.find(function(x){return x.id===a.emp;})||{};
   var branch=branchName(e.branch||'');
   var face=(a.inFace?'<img class="face-photo-big viewFacePhoto" data-info="Punch In - '+empName(a.emp)+'" src="'+a.inFace+'">':'<span class="small">No Face</span>')+(a.outFace?'<br><img class="face-photo-big viewFacePhoto" data-info="Punch Out - '+empName(a.emp)+'" src="'+a.outFace+'">':'');
   var loc='In: '+getOfficeLocationText({inside:a.inInside,distance:a.inDistance,msg:a.inLocationMsg})+(a.out?'<br>Out: '+getOfficeLocationText({inside:a.outInside,distance:a.outDistance,msg:a.outLocationMsg}):'');
   var timing='<b>In:</b> '+(a.in||'-')+'<br><b>Out:</b> '+(a.out||'-');
   var details='<div class="att-detail-line"><b>Device In:</b> '+(a.inDevice||'-')+'<br><b>Lat/Lng:</b> '+(a.inLat||'-')+', '+(a.inLng||'-')+'<br><b>Payroll:</b> '+(a.penalty||'None')+'</div>';
   return '<tr><td><b>'+empName(a.emp)+'</b><br><span class="small">'+(e.designation||'')+'<br>'+branch+'</span></td><td>'+face+'</td><td>'+a.date+'</td><td>'+timing+'</td><td>'+loc+'</td><td>'+badge(a.status)+'</td><td>'+details+'</td></tr>';
 });
}
function punchIn(){var e=emp();if(db.attendance.some(function(a){return a.emp===e.id&&a.date===today();}))return alert('Today attendance already punched.');var d=new Date(),late=(d.getHours()>10||(d.getHours()===10&&d.getMinutes()>15));db.attendance.push({id:uid('ATT'),emp:e.id,date:today(),in:fmt(d),out:'',status:late?'Late':'Present',penalty:late?'Late deduction rule applicable':'None'});log(e.name+' punched in');renderAttendance();}
function punchOut(){var e=emp(),a=db.attendance.find(function(x){return x.emp===e.id&&x.date===today();});if(!a)return alert('Punch In first.');a.out=fmt();log(e.name+' punched out');renderAttendance();}

function dateRangeListFinal(from,to){
 var out=[], start=new Date((from||today())+'T00:00:00'), end=new Date((to||from||today())+'T00:00:00');
 if(isNaN(start.getTime()))start=new Date(today()+'T00:00:00');
 if(isNaN(end.getTime()))end=new Date(start);
 if(end<start)end=start;
 for(var d=new Date(start); d<=end; d.setDate(d.getDate()+1)){out.push(d.toISOString().slice(0,10));}
 return out;
}
function leaveDaysCountFinal(l){
 var days=dateRangeListFinal(l.fromDate||l.date,l.toDate||l.date).length;
 var type=String(l.type||'Full Day').toLowerCase();
 if(type.indexOf('half')>-1)return days*0.5;
 return days;
}
function isWFHLeaveFinal(l){
 return String(l.leaveMode||'').toLowerCase().indexOf('work from home')>-1 || String(l.type||'').toLowerCase().indexOf('work from home')>-1 || String(l.type||'').toLowerCase()==='wfh';
}


function isWFHLeaveFinal(l){
 return String(l.leaveMode||'').toLowerCase().indexOf('work from home')>-1 || String(l.type||'').toLowerCase().indexOf('work from home')>-1 || String(l.type||'').toLowerCase()==='wfh';
}
function wfhDeductionAppliesFinal(l){
 return isWFHLeaveFinal(l) && l.status==='Rejected' && (l.wfhTakenAfterReject===true || l.wfhTakenAfterReject==='Yes');
}
function markWFHTakenAfterRejectFinal(id){
 var l=db.leaves.find(function(x){return x.id===id;});
 if(!l)return;
 l.wfhTakenAfterReject=true;l.wfhTakenAt=fmt();l.wfhTakenMarkedBy=user().name;
 save();alert('WFH taken after rejection marked. Payroll deduction will apply now.');renderLeave();
}
function clearWFHTakenAfterRejectFinal(id){
 var l=db.leaves.find(function(x){return x.id===id;});
 if(!l)return;
 l.wfhTakenAfterReject=false;l.wfhTakenAt='';l.wfhTakenMarkedBy='';
 save();alert('WFH deduction mark removed.');renderLeave();
}

function renderLeave(){
 var rows=(role==='super'||role==='manager')?db.leaves:db.leaves.filter(function(x){return x.emp===emp().id;});
 set('sec_leave','<div class="card"><div class="toolbar"><h3>Leave / Half Day / Work From Home Applications</h3><button class="btn" id="applyLeave">+ Apply</button></div>'+table(rows,['Employee','Date Range','Type','Reason','Status','Payroll Effect','Action'],function(l){
   var isWFH=isWFHLeaveFinal(l);
   var days=(typeof leaveDaysCountFinal==='function')?leaveDaysCountFinal(l):1;
   var effect=''; if(typeof isSundayDateFinal==='function' && isSundayDateFinal(l.date)){effect='<span class="sunday-paid-badge">Sunday Paid Off - No Deduction</span>';}
   if(typeof isSundayDateFinal==='function' && isSundayDateFinal(l.date)){effect='<span class="sunday-paid-badge">Sunday Paid Off - No Deduction</span><br><span class="small">Company paid weekly off</span>';} else if(isWFH){
     if(l.status==='Approved')effect='<span class="wfh-safe-badge">No Salary Deduction</span><br><span class="small">Approved WFH: home attendance valid</span>';
     else if(l.status==='Rejected' && wfhDeductionAppliesFinal(l))effect='<span class="wfh-deduct-badge">Deduction Applicable</span><br><span class="small">Rejected WFH ke baad bhi WFH/absence mark hua</span>';
     else if(l.status==='Rejected')effect='<span class="wfh-risk-badge">No Deduction Yet</span><br><span class="small">Deduction tabhi hogi jab rejected WFH ke baad bhi employee WFH/absence le</span>';
     else effect='<span class="wfh-risk-badge">Pending Approval</span><br><span class="small">Approval ke baad WFH par deduction nahi hogi</span>';
   }else{
     effect=(l.status==='Approved'?'<span class="small">Deduction: '+days+' day(s)</span>':(l.status==='Rejected'?'<span class="small">Leave + additional deduction rule</span>':'<span class="small">Pending approval</span>'));
   }
   var actions='-';
   if(role==='super'||role==='manager'){
     actions='<button class="btn green leaveAct" data-id="'+l.id+'" data-st="Approved">Approve</button> <button class="btn red leaveAct" data-id="'+l.id+'" data-st="Rejected">Reject</button> ';
     if(isWFH && l.status==='Rejected' && !wfhDeductionAppliesFinal(l))actions+='<button class="btn orange wfhTakenBtn" data-id="'+l.id+'">Mark WFH Taken</button> ';
     if(isWFH && wfhDeductionAppliesFinal(l))actions+='<button class="btn secondary wfhClearBtn" data-id="'+l.id+'">Remove Deduction Mark</button>';
   }
   return '<tr><td>'+empName(l.emp)+'</td><td><span class="leave-range-chip">'+(l.fromDate||l.date)+' to '+(l.toDate||l.date)+'</span><br><span class="small">Applied date: '+l.date+'</span></td><td>'+(isWFH?'<span class="wfh-badge">Work From Home</span>':l.type)+'<br><span class="small">'+(l.wfhReason||'')+'</span></td><td>'+l.reason+'</td><td>'+badge(l.status)+'</td><td>'+effect+'</td><td>'+actions+'</td></tr>';
 })+'</div>');
 if($('applyLeave'))$('applyLeave').onclick=leaveForm;
 document.querySelectorAll('.leaveAct').forEach(function(b){b.onclick=function(){var l=db.leaves.find(function(x){return x.id===b.dataset.id;});l.status=b.dataset.st;if(b.dataset.st!=='Rejected'){l.wfhTakenAfterReject=false;}log('Leave '+b.dataset.st);save();renderLeave();};});
 document.querySelectorAll('.wfhTakenBtn').forEach(function(b){b.onclick=function(){markWFHTakenAfterRejectFinal(b.dataset.id);};});
 document.querySelectorAll('.wfhClearBtn').forEach(function(b){b.onclick=function(){clearWFHTakenAfterRejectFinal(b.dataset.id);};});
}
function leaveForm(){
 modalOpen('Apply Leave / Half Day / Work From Home',
 '<div class="leave-policy-box"><b>Leave Policy</b><br><span class="small">From Date aur To Date select karein. Approved WFH par salary deduct nahi hogi; employee ghar se same work karega aur attendance home location ke saath valid rahegi.</span></div>'+
 '<div class="formgrid3">'+
 sel('Application Type','lmode',['Leave','Work From Home'])+
 sel('Leave Type','ltype',['Full Day','Half Day','Emergency Full Day','Emergency Half Day'])+
 inp('From Date','lfrom','date',today())+
 inp('To Date','lto','date',today())+
 sel('Work From Home Reason','lwfhreason',['Company Assigned WFH','Employee Requested WFH','Not Applicable'])+
 '</div>'+area('Reason / Details','lreason')+
 '<br><button class="btn" id="saveLeave" type="button">Submit Application</button>',
 function(){
   $('lmode').onchange=function(){
     if(v('lmode')==='Work From Home'){
       $('lwfhreason').value='Employee Requested WFH';
     }else{
       $('lwfhreason').value='Not Applicable';
     }
   };
   $('saveLeave').onclick=function(){
     var dates=dateRangeListFinal(v('lfrom'),v('lto'));
     var mode=v('lmode');
     var type=(mode==='Work From Home')?'Work From Home':v('ltype');
     dates.forEach(function(dt){
       db.leaves.push({id:uid('LV'),emp:emp().id,date:dt,fromDate:v('lfrom'),toDate:v('lto'),type:type,leaveMode:mode,wfhReason:v('lwfhreason'),reason:v('lreason'),status:'Pending',createdAt:new Date().toISOString()});
     });
     log(mode+' application submitted from '+v('lfrom')+' to '+v('lto'));
     save();modalClose();renderLeave();
   };
 });
}
function renderExpenses(){
 var rows=(role==='super'||role==='manager')?db.expenses:db.expenses.filter(function(x){return x.emp===emp().id;});
 set('sec_expenses','<div class="card"><div class="toolbar"><h3>Company Expenses / Claims</h3><button class="btn" id="addExp">+ Add Expense</button></div>'+table(rows,['Employee','Category','Amount','Date','Slip','Status','Payment','Action'],function(x){
   var pay=x.paidStatus==='Paid'?'<span class="paid-badge">Paid</span><br><span class="small">Mode: '+(x.paidMode||'-')+'<br>Date: '+(x.paidDate||'-')+'<br>Ref: '+(x.paidRef||'-')+'</span>':'<span class="small">Not Paid</span>';
   var actions='-';
   if(role==='super'||role==='manager'){
     actions='';
     if(x.status==='Pending')actions+='<button class="btn green expStatus" data-id="'+x.id+'" data-st="Approved">Approve</button> <button class="btn red expStatus" data-id="'+x.id+'" data-st="Rejected">Reject</button> ';
     if(x.status==='Approved'&&x.paidStatus!=='Paid')actions+='<button class="btn expPaid" data-id="'+x.id+'">Mark Paid</button>';
     if(!actions)actions='-';
   }
   return '<tr><td>'+empName(x.emp)+'</td><td><b>'+x.category+'</b><br>'+x.details+'</td><td>₹'+Number(x.amount||0).toLocaleString('en-IN')+'</td><td>'+x.date+'</td><td>'+(x.slip||'-')+'</td><td>'+badge(x.status)+'</td><td>'+pay+'</td><td>'+actions+'</td></tr>';
 })+'</div>');
 $('addExp').onclick=expenseForm;
 document.querySelectorAll('.expStatus').forEach(function(b){b.onclick=function(){var x=db.expenses.find(function(e){return e.id===b.dataset.id;});x.status=b.dataset.st;log('Expense '+b.dataset.st);save();renderExpenses();};});
 document.querySelectorAll('.expPaid').forEach(function(b){b.onclick=function(){markExpensePaid(b.dataset.id);};});
}
function markExpensePaid(id){
 var x=db.expenses.find(function(e){return e.id===id;});
 if(!x)return;
 modalOpen('Mark Expense Paid',
 '<div class="payment-box"><b>Expense:</b> '+x.category+'<br><b>Employee:</b> '+empName(x.emp)+'<br><b>Amount:</b> ₹'+Number(x.amount||0).toLocaleString('en-IN')+'</div>'+
 '<div class="formgrid">'+
 sel('Payment Mode','paidMode',['Cash','UPI','Bank Transfer','Cheque','Other'])+
 inp('Paid Date','paidDate','date',today())+
 inp('Reference / UTR No.','paidRef')+
 '</div>'+area('Payment Note','paidNote')+
 '<br><button class="btn" id="savePaid">Save Paid Status</button>',
 function(){
   $('savePaid').onclick=function(){
     x.paidStatus='Paid';
     x.paidMode=v('paidMode');
     x.paidDate=v('paidDate')||today();
     x.paidRef=v('paidRef');
     x.paidNote=v('paidNote');
     x.paidBy=user().name;
     x.paidAt=fmt();
     log('Expense paid: '+empName(x.emp)+' ₹'+x.amount);
     save();
     modalClose();
     renderExpenses();
   };
 });
}
function expenseForm(){modalOpen('Add Company Expense',sel('Category','excat',['Sleeper Expense','Travel Expense','Food Expense','Client Meeting Expense','Office Purchase','Other Expense'])+inp('Amount','examount','number')+inp('Expense Date','exdate','date')+inp('Slip Photo / File','exslip','file')+area('Details / Reason','exdetails')+'<br><button class="btn" id="saveExp">Submit Expense</button>',function(){$('saveExp').onclick=function(){var file=$('exslip').files[0];db.expenses.push({id:uid('EXP'),emp:emp().id,category:v('excat'),amount:+v('examount'),date:v('exdate')||today(),details:v('exdetails'),slip:file?file.name:'',status:'Pending',paidStatus:'Not Paid',createdAt:fmt()});log('Expense submitted');modalClose();renderExpenses();};});}

function salesEmployeeList(){
 return db.employees.filter(function(e){return e.team==='Sales'||String(e.designation||'').toLowerCase().indexOf('sales')>-1;});
}
function salesLeadFilteredRows(){
 var rows=db.leads||[];
 if(role==='sales')rows=rows.filter(function(l){return l.emp===emp().id;});
 var branch=$('salesBranchFilter')?safeVal('salesBranchFilter'):'all';
 var empF=$('salesEmpFilter')?safeVal('salesEmpFilter'):'all';
 var status=$('salesStatusFilter')?safeVal('salesStatusFilter'):'all';
 var q=$('salesSearchFilter')?safeVal('salesSearchFilter').toLowerCase():'';
 if(branch&&branch!=='all')rows=rows.filter(function(l){var e=db.employees.find(function(x){return x.id===l.emp;});return e&&e.branch===branch;});
 if(empF&&empF!=='all')rows=rows.filter(function(l){return l.emp===empF;});
 if(status&&status!=='all')rows=rows.filter(function(l){return l.status===status;});
 if(q)rows=rows.filter(function(l){return String(l.name+' '+l.phone+' '+l.loc+' '+l.note).toLowerCase().indexOf(q)>-1;});
 return rows;
}
function renderSalesFilterCard(){
 if(!(role==='super'||role==='manager'))return '';
 var branchOptions='<option value="all">All Branches</option>'+db.branches.map(function(b){return '<option value="'+b.id+'">'+b.name+'</option>';}).join('');
 var empOptions='<option value="all">All Sales Employees</option>'+salesEmployeeList().map(function(e){return '<option value="'+e.id+'">'+e.name+' - '+branchName(e.branch)+'</option>';}).join('');
 return '<div class="sales-filter-card"><h3>Sales CRM Branch & Employee Filter</h3><div class="sales-filter-grid"><div><label>Branch</label><select id="salesBranchFilter">'+branchOptions+'</select></div><div><label>Sales Employee</label><select id="salesEmpFilter">'+empOptions+'</select></div><div><label>Lead Status</label><select id="salesStatusFilter"><option value="all">All Status</option><option>New</option><option>Follow-up</option><option>Interested</option><option>Converted</option><option>Not Interested</option></select></div><div><label>Search Lead</label><input id="salesSearchFilter" placeholder="Name, phone, location"></div><button class="btn" id="applySalesFilter">Apply Filter</button></div><div id="salesFilterSummary"></div></div>';
}
function bindSalesFilters(){
 ['salesBranchFilter','salesEmpFilter','salesStatusFilter','salesSearchFilter'].forEach(function(id){if($(id)){$(id).oninput=updateSalesFilterTable;$(id).onchange=updateSalesFilterTable;}});
 if($('applySalesFilter'))$('applySalesFilter').onclick=updateSalesFilterTable;
 updateSalesFilterTable();
}
function updateSalesFilterTable(){
 if(!$('salesFilterSummary'))return;
 var rows=salesLeadFilteredRows();
 var total=rows.length;
 var converted=rows.filter(function(l){return l.status==='Converted';}).length;
 var follow=rows.filter(function(l){return l.status==='Follow-up';}).length;
 var interested=rows.filter(function(l){return l.status==='Interested';}).length;
 var newLead=rows.filter(function(l){return l.status==='New';}).length;
 $('salesFilterSummary').innerHTML='<div class="sales-summary-grid"><div class="sales-summary">Total Leads<b>'+total+'</b></div><div class="sales-summary">New<b>'+newLead+'</b></div><div class="sales-summary">Follow-up<b>'+follow+'</b></div><div class="sales-summary">Interested<b>'+interested+'</b></div><div class="sales-summary">Converted<b style="color:var(--green)">'+converted+'</b></div></div><div class="card" style="box-shadow:none"><h3>Filtered Lead Details</h3>'+salesLeadTable(rows)+'</div><br><div class="card" style="box-shadow:none"><h3>Employee Wise Lead Summary</h3>'+salesEmployeeSummaryTable(rows)+'</div>';
}
function salesLeadTable(rows){
 return table(rows,['Sales Employee','Lead','Contact / Location','Status','Last Update','Latest Note'],function(l){
   var e=db.employees.find(function(x){return x.id===l.emp;})||{};
   return '<tr><td><b>'+empName(l.emp)+'</b><br><span class="small">'+(e.designation||'')+'<br>'+branchName(e.branch||'')+'</span></td><td><b>'+l.name+'</b></td><td>'+l.phone+'<br>'+l.loc+'</td><td>'+badge(l.status)+'</td><td>'+l.last+'</td><td><div class="lead-update-box">'+(l.note||'-')+'</div></td></tr>';
 });
}
function salesEmployeeSummaryTable(rows){
 var map={};
 rows.forEach(function(l){if(!map[l.emp])map[l.emp]={total:0,converted:0,follow:0,newLead:0,interested:0};map[l.emp].total++;if(l.status==='Converted')map[l.emp].converted++;if(l.status==='Follow-up')map[l.emp].follow++;if(l.status==='New')map[l.emp].newLead++;if(l.status==='Interested')map[l.emp].interested++;});
 var data=Object.keys(map).map(function(k){return {emp:k,data:map[k]};});
 return table(data,['Employee','Branch','Total','New','Follow-up','Interested','Converted'],function(r){var e=db.employees.find(function(x){return x.id===r.emp;})||{};return '<tr><td><b>'+empName(r.emp)+'</b><br><span class="small">'+(e.designation||'')+'</span></td><td>'+branchName(e.branch||'')+'</td><td>'+r.data.total+'</td><td>'+r.data.newLead+'</td><td>'+r.data.follow+'</td><td>'+r.data.interested+'</td><td><b style="color:var(--green)">'+r.data.converted+'</b></td></tr>';});
}

function renderSales(){
 var filterBlock=renderSalesFilterCard();
 var visibleRows=(role==='sales')?db.leads.filter(function(l){return l.emp===emp().id;}):db.leads;
 var converted=visibleRows.filter(function(l){return l.status==='Converted';}).length;
 var follow=visibleRows.filter(function(l){return l.status==='Follow-up';}).length;
 set('sec_sales','<div class="grid4">'+kpi('Target',emp().target||20,'clients')+kpi('Total Leads',visibleRows.length,'pipeline')+kpi('Converted',converted,'clients')+kpi('Follow-up',follow,'pending updates')+'</div><br>'+filterBlock+'<div class="grid2"><div class="card"><div class="toolbar"><h3>Leads</h3>'+(role==='sales'||role==='employee'?'<button class="btn" id="addLead">+ Add Lead</button>':'')+'</div>'+leadTable()+'</div><div class="card"><div class="toolbar"><h3>Meetings</h3>'+(role==='sales'||role==='employee'?'<button class="btn" id="addMeet">+ Add Meeting</button>':'')+'</div>'+meetingTable()+'</div></div>');
 if($('addLead'))$('addLead').onclick=leadForm;
 if($('addMeet'))$('addMeet').onclick=meetingForm;
 bindSalesFilters();
}
function salesIncentive(){var e=emp(),conv=db.leads.filter(function(l){return l.emp===e.id&&l.status==='Converted';}).length;return Math.max(conv-(e.target||0),0)*(e.incentive||0);}
function leadTable(){var rows=role==='sales'?db.leads.filter(function(l){return l.emp===emp().id;}):db.leads;return table(rows,['Lead','Contact','Status','Update'],function(l){return'<tr><td>'+l.name+'<br>'+l.loc+'</td><td>'+l.phone+'</td><td>'+l.status+'</td><td>'+l.last+'<br>'+l.note+'</td></tr>';});}
function meetingTable(){var rows=role==='sales'?db.meetings.filter(function(m){return m.emp===emp().id;}):db.meetings;return table(rows,['Employee','Client/Location','Time','Status'],function(m){return'<tr><td>'+empName(m.emp)+'</td><td>'+m.client+'<br>'+m.loc+'</td><td>'+m.time+'</td><td>'+m.status+'</td></tr>';});}
function leadForm(){modalOpen('Add Lead',inp('Lead Name','leadname')+inp('Contact','leadphone')+inp('Location','leadloc')+sel('Status','leadstatus',['New','Follow-up','Interested','Converted','Not Interested'])+area('Update','leadnote')+'<br><button class="btn" id="saveLead">Save Lead</button>',function(){$('saveLead').onclick=function(){db.leads.push({id:uid('LED'),emp:emp().id,name:v('leadname'),phone:v('leadphone'),loc:v('leadloc'),status:v('leadstatus'),last:fmt(),note:v('leadnote')});log('Lead saved');modalClose();renderSales();};});}
function meetingForm(){modalOpen('Add Meeting',inp('Client/Lead','mclient')+inp('Location','mloc')+inp('Date & Time','mtime','datetime-local')+sel('Status','mstatus',['Scheduled','Visited','Follow-up','Closed'])+area('Notes','mnotes')+'<br><button class="btn" id="saveMeet">Save Meeting</button>',function(){$('saveMeet').onclick=function(){db.meetings.push({id:uid('MET'),emp:emp().id,client:v('mclient'),loc:v('mloc'),time:v('mtime'),status:v('mstatus'),notes:v('mnotes')});log('Meeting saved');modalClose();renderSales();};});}

function payrollDaysInMonth(){return 30;}
function payrollEmployeeRows(){var rows=(role==='manager'||role==='employee'||role==='sales')?[emp()]:visibleEmployees();return rows.map(function(e){return payrollCalc(e);});}
function payrollCalc(e){
 var salary=Number(e.salary||0), perDay=salary/payrollDaysInMonth();
 var tasks=db.tasks.filter(function(t){return t.assignedTo===e.id;});
 var incomplete=tasks.filter(function(t){return t.status!=='Completed';}).length;
 var completed=tasks.filter(function(t){return t.status==='Completed';}).length;
 var att=db.attendance.filter(function(a){return a.emp===e.id;});
 var lateCount=att.filter(function(a){return a.status==='Late';}).length;
 var leaves=db.leaves.filter(function(l){return l.emp===e.id;});
 var approvedLeave=leaves.filter(function(l){return l.status==='Approved';}).length;
 var pendingLeave=leaves.filter(function(l){return l.status==='Pending';}).length;
 var rejectedLeave=leaves.filter(function(l){return l.status==='Rejected';}).length;
 var halfDay=leaves.filter(function(l){return l.type==='Half Day'&&l.status==='Approved';}).length;
 var unpaidLeave=pendingLeave+rejectedLeave;
 var absentWithoutInfo=Math.max(0, 0); 
 var lateDeduction=Math.round(perDay*0.25*lateCount);
 var halfDayDeduction=Math.round(perDay*0.5*halfDay);
 var leaveDeduction=Math.round(perDay*unpaidLeave);
 var absentDeduction=Math.round(perDay*absentWithoutInfo);
 var taskDeduction=Math.round(perDay*0.10*incomplete);
 var conv=db.leads.filter(function(l){return l.emp===e.id&&l.status==='Converted';}).length;
 var incentive=Math.max(conv-(e.target||0),0)*(e.incentive||0);
 var totalDeduction=lateDeduction+halfDayDeduction+leaveDeduction+absentDeduction+taskDeduction;
 var net=Math.max(0, salary-totalDeduction+incentive);
 var score=tasks.length?Math.round(completed/tasks.length*100):0;
 return {e:e,salary:salary,perDay:perDay,tasks:tasks,completed:completed,incomplete:incomplete,att:att,lateCount:lateCount,leaves:leaves,approvedLeave:approvedLeave,pendingLeave:pendingLeave,rejectedLeave:rejectedLeave,halfDay:halfDay,unpaidLeave:unpaidLeave,absentWithoutInfo:absentWithoutInfo,lateDeduction:lateDeduction,halfDayDeduction:halfDayDeduction,leaveDeduction:leaveDeduction,absentDeduction:absentDeduction,taskDeduction:taskDeduction,totalDeduction:totalDeduction,incentive:incentive,conv:conv,net:net,score:score};
}
function payrollCalcV20(e){
 var salary=Number(e.salary||0), perDay=salary/30;
 var tasks=db.tasks.filter(function(t){return t.assignedTo===e.id;});
 var completed=tasks.filter(function(t){return t.status==='Completed';}).length;
 var incomplete=tasks.length-completed;
 var att=db.attendance.filter(function(a){return a.emp===e.id;});
 var late=att.filter(function(a){return a.status==='Late';}).length;
 var leaves=db.leaves.filter(function(l){return l.emp===e.id;});
 var approved=leaves.filter(function(l){return l.status==='Approved';}).length;
 var pending=leaves.filter(function(l){return l.status==='Pending';}).length;
 var rejected=leaves.filter(function(l){return l.status==='Rejected';}).length;
 var half=leaves.filter(function(l){return l.type==='Half Day'&&l.status==='Approved';}).length;
 var unpaid=pending+rejected;
 var absent=0;
 var lateDed=Math.round(perDay*0.25*late);
 var halfDed=Math.round(perDay*0.5*half);
 var leaveDed=Math.round(perDay*unpaid);
 var absentDed=Math.round(perDay*absent);
 var taskDed=Math.round(perDay*0.10*incomplete);
 var conv=db.leads.filter(function(l){return l.emp===e.id&&l.status==='Converted';}).length;
 var incentive=Math.max(conv-(e.target||0),0)*(e.incentive||0);
 var deduction=lateDed+halfDed+leaveDed+absentDed+taskDed;
 var net=Math.max(0,salary-deduction+incentive);
 var score=tasks.length?Math.round(completed/tasks.length*100):0;
 return {e:e,salary:salary,perDay:perDay,tasks:tasks,completed:completed,incomplete:incomplete,att:att,late:late,leaves:leaves,approved:approved,pending:pending,rejected:rejected,half:half,unpaid:unpaid,absent:absent,lateDed:lateDed,halfDed:halfDed,leaveDed:leaveDed,absentDed:absentDed,taskDed:taskDed,conv:conv,incentive:incentive,deduction:deduction,net:net,score:score};
}

function parseDateOnly(d){var x=new Date(d+'T00:00:00');return isNaN(x.getTime())?null:x;}
function isSundayDate(d){var x=parseDateOnly(d);return x?x.getDay()===0:false;}
function daysBetweenDates(a,b){var da=parseDateOnly(a),dbb=parseDateOnly(b);if(!da||!dbb)return 0;return Math.round((dbb-da)/(24*3600*1000));}
function isLeaveAppliedBeforeRule(l){
 if(!l.createdAt)return true;
 var leaveDate=parseDateOnly(l.date);var created=new Date(l.createdAt);
 if(!leaveDate||isNaN(created.getTime()))return true;
 var priorNoon=new Date(leaveDate);priorNoon.setDate(priorNoon.getDate()-1);priorNoon.setHours(12,0,0,0);
 return created<=priorNoon;
}
function branchOfficeTime(empObj){return {hour:10,minute:15,label:'10:15 AM'};}
function attendanceLateByRule(a,e){
 if(!a||!a.in)return false;
 if(a.status==='Late')return true;
 var m=String(a.in).match(/(\d{1,2}):(\d{2})/);
 if(!m)return false;
 var h=Number(m[1]), min=Number(m[2]);
 var rule=branchOfficeTime(e);
 return h>rule.hour || (h===rule.hour && min>rule.minute);
}
function employeePerDaySalary(e){return Number(e.salary||0)/30;}
function payrollReleasedAmount(empId){
 return (db.payrollReleases||[]).filter(function(r){return r.emp===empId;}).reduce(function(s,r){return s+Number(r.amount||0);},0);
}
function calcPayrollRules(e){
 var perDay=employeePerDaySalary(e), deductions=[], incentives=[];
 var att=db.attendance.filter(function(a){return a.emp===e.id;});
 var leaves=db.leaves.filter(function(l){return l.emp===e.id;});
 var tasks=db.tasks.filter(function(t){return t.assignedTo===e.id;});
 var lateRecords=att.filter(function(a){return !isSundayDate(a.date)&&attendanceLateByRule(a,e);});
 lateRecords.forEach(function(a){deductions.push({type:'Late Attendance',date:a.date,days:0.25,amount:Math.round(perDay*0.25),reason:'Branch timing 10:00 AM, attendance compulsory before 10:15 AM. Late punch detected.'});});
 leaves.forEach(function(l){
   if((typeof isSundayDateFinal==='function'&&isSundayDateFinal(l.date)) || (typeof isSundayDate==='function'&&isSundayDate(l.date)))return;
   if(typeof isWFHLeaveFinal==='function' && isWFHLeaveFinal(l) && l.status==='Approved'){return;} if(typeof isWFHLeaveFinal==='function' && isWFHLeaveFinal(l) && l.status==='Rejected' && !(typeof wfhDeductionAppliesFinal==='function' && wfhDeductionAppliesFinal(l))){return;}
   var type=String(l.type||'Full Day Leave');
   var isHalf=type.toLowerCase().indexOf('half')>-1;
   var leaveDays=isHalf?0.5:1;
   var beforeRule=isLeaveAppliedBeforeRule(l);
   var emergency=String(l.reason||'').toLowerCase().indexOf('emergency')>-1 || String(l.type||'').toLowerCase().indexOf('emergency')>-1;
   if(l.status==='Approved'){
     deductions.push({type:isHalf?'Approved Half Day Leave':'Approved Full Day Leave',date:l.date,days:leaveDays,amount:Math.round(perDay*leaveDays),reason:(emergency?'Emergency approved leave. ':'Approved leave. ')+(isHalf?'Half day salary deducted.':'Full day salary deducted.')});
     if(!beforeRule && !emergency){deductions.push({type:'Late Leave Application',date:l.date,days:0,amount:0,reason:'Leave application was not submitted one day before 12 PM. Approved, no extra penalty applied.'});}
   }else if(l.status==='Rejected'){
     deductions.push({type:(isWFHLeaveFinal(l)?'Rejected WFH Taken':'Rejected Leave / Without Information'),date:l.date,days:leaveDays+1,amount:Math.round(perDay*(leaveDays+1)),reason:(isWFHLeaveFinal(l)?'WFH application rejected thi, phir bhi employee ne WFH/absence li. Deduction applied.':'Leave rejected and employee still absent. One additional leave deducted.')});
   }else{
     deductions.push({type:'Pending / Not Approved Leave',date:l.date,days:leaveDays+1,amount:Math.round(perDay*(leaveDays+1)),reason:'Leave not approved yet. Leave day + one additional leave deduction applied until approval.'});
   }
 });
 tasks.forEach(function(t){
   if(t.status!=='Completed' && t.deadline && daysBetweenDates(t.deadline,today())>=1 && !isSundayDate(t.deadline)){
     deductions.push({type:'Task Not Completed',date:t.deadline,days:0.10,amount:Math.round(perDay*0.10),reason:'Assigned task not completed by next day/deadline. Work based deduction applied.',task:t.title});
   }
 });
 var conv=db.leads.filter(function(l){return l.emp===e.id&&l.status==='Converted';}).length;
 var inc=Math.max(conv-(e.target||0),0)*(e.incentive||0);
 if(inc>0)incentives.push({type:'Sales Incentive',amount:inc,reason:conv+' converted clients above target.'});
 var totalDed=deductions.reduce(function(s,d){return s+Number(d.amount||0);},0);
 var totalInc=incentives.reduce(function(s,i){return s+Number(i.amount||0);},0);
 var release=payrollReleasedAmount(e.id);
 var net=Math.max(0,Number(e.salary||0)-totalDed+totalInc+release);
 return {e:e,perDay:perDay,deductions:deductions,incentives:incentives,totalDed:totalDed,totalInc:totalInc,release:release,net:net};
}
function renderPayrollRulesInfo(){
 return '<div class="rule-engine-card"><h3>Company Payroll Rules Engine</h3><div class="rule-grid-pay">'+
 '<div class="rule-pay-box"><b>Attendance Rule</b><span class="small">Branch time 10:00 AM. Attendance 10:15 AM tak compulsory. Late par automatic deduction.</span></div>'+
 '<div class="rule-pay-box"><b>Leave Rule</b><span class="small">Approved leave par leave ke according salary deduct. Half day = 0.5 day, full day = 1 day.</span></div>'+
 '<div class="rule-pay-box"><b>Rejected / Without Info</b><span class="small">Rejected leave ya bina bataye chutti par leave + 1 additional day deduction.</span></div>'+
 '<div class="rule-pay-box"><b>Application Timing</b><span class="small">Half/full day leave ek din pehle 12 PM tak submit honi chahiye. Emergency same day allowed if approved.</span></div>'+
 '<div class="rule-pay-box"><b>Task Deduction</b><span class="small">Task next day/deadline tak complete nahi hua to work based deduction.</span></div>'+
 '<div class="rule-pay-box"><b>Sunday Paid Off</b><span class="small">Sunday company paid weekly off hai. Sunday ki salary deduct nahi hogi.</span></div>'+
 '</div></div>';
}
function showPayrollRuleDetail(empId){
 var e=db.employees.find(function(x){return x.id===empId;})||emp(),r=calcPayrollRules(e);
 var ded=r.deductions.map(function(d){return '<div class="deduction-row"><b>'+d.type+' — ₹'+Number(d.amount||0).toLocaleString('en-IN')+'</b><span class="small">Date: '+(d.date||'-')+' | Days: '+d.days+'<br>Reason: '+d.reason+(d.task?'<br>Task: '+d.task:'')+'</span></div>';}).join('')||'<p class="small">No deduction found.</p>';
 var inc=r.incentives.map(function(i){return '<div class="release-row"><b>'+i.type+' — ₹'+Number(i.amount||0).toLocaleString('en-IN')+'</b><span class="small">'+i.reason+'</span></div>';}).join('')||'<p class="small">No incentive found.</p>';
 var rel=(db.payrollReleases||[]).filter(function(x){return x.emp===e.id;}).map(function(x){return '<div class="release-row"><b>Released ₹'+Number(x.amount||0).toLocaleString('en-IN')+'</b><span class="small">By: '+x.by+' | Date: '+x.date+'<br>Reason: '+x.reason+'</span></div>';}).join('')||'<p class="small">No release adjustment.</p>';
 modalOpen('Payroll Rule Details - '+e.name,
 '<div class="grid4">'+reportMetric('Gross Salary','₹'+Number(e.salary||0).toLocaleString('en-IN'),'monthly')+reportMetric('Deduction','₹'+r.totalDed.toLocaleString('en-IN'),r.deductions.length+' rules')+reportMetric('Release','₹'+r.release.toLocaleString('en-IN'),'admin adjustment')+reportMetric('Net Payable','₹'+r.net.toLocaleString('en-IN'),'final')+'</div><br>'+
 '<div class="grid2"><div class="card"><h3>Automatic Deductions</h3><div class="deduction-list">'+ded+'</div></div><div class="card"><h3>Incentives</h3><div class="deduction-list">'+inc+'</div><br><h3>Released / Restored Salary</h3><div class="deduction-list">'+rel+'</div></div></div>');
}
function releaseSalaryAdjustment(empId){
 var e=db.employees.find(function(x){return x.id===empId;})||emp();
 modalOpen('Release Deducted Salary - '+e.name,
 '<div class="formgrid">'+inp('Release Amount','relAmount','number')+inp('Release Date','relDate','date',today())+'</div>'+area('Release Reason','relReason')+'<br><button class="btn" id="saveRelease">Release Salary</button>',
 function(){$('saveRelease').onclick=function(){var amt=Number(v('relAmount')||0);if(!amt){alert('Amount required');return;}db.payrollReleases.push({id:uid('REL'),emp:e.id,amount:amt,date:v('relDate')||today(),reason:v('relReason'),by:user().name,createdAt:fmt()});save();log('Salary release adjustment for '+e.name+' ₹'+amt);modalClose();renderPayroll();};});
}


function calendarServices(){
 return ['Social Media Post','Reel / Video','Story','Website SEO','Blog Upload','GMB Work','Campaign','WhatsApp Marketing','Local Listing','Review Card','NFC Card','Website Update','Keyword Report','Monthly Report','Custom Service'];
}
function currentMonthDays(){
 var d=new Date(), y=d.getFullYear(), m=d.getMonth();
 return new Date(y,m+1,0).getDate();
}
function workVisibleRows(){
 var rows=db.workCalendar||[];
 if(role==='employee'||role==='sales')rows=rows.filter(function(w){return w.emp===emp().id;});
 if(role==='client')rows=rows.filter(function(w){return w.client===client().id;});
 if(role==='manager')rows=rows.filter(function(w){var e=db.employees.find(function(x){return x.id===w.emp;});return e&&e.branch==='BR-001';});
 return rows;
}
function workCalendarForm(){
 modalOpen('Create Monthly Client Work Chart',
 '<div class="formgrid3">'+
 sel('Client','wcClient',clientOptionsScopedFinal())+
 sel('Employee','wcEmp',empOptionsScopedFinal())+
 sel('Service','wcService',calendarServices())+
 inp('Work Date','wcDate','date',today())+
 inp('Topic / Work Title','wcTitle','text','Social Media Post')+
 sel('Priority','wcPriority',['Normal','High','Urgent'])+
 '</div>'+area('Work Details / Instructions','wcDetails')+
 '<br><button class="btn" id="saveWorkCalendar">Save & Auto Assign Task</button>',
 function(){
   $('saveWorkCalendar').onclick=function(){
     var w={id:uid('WC'),client:selectValueBeforePipe('wcClient'),emp:selectValueBeforePipe('wcEmp'),service:v('wcService'),date:v('wcDate')||today(),title:v('wcTitle')||v('wcService'),priority:v('wcPriority'),details:v('wcDetails'),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
     db.workCalendar.push(w);
     db.tasks.push({id:uid('TSK'),title:w.service+' - '+w.title,client:w.client,assignedTo:w.emp,deadline:w.date,priority:w.priority,status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     pushRoleNotificationFinal('Task','New calendar task assigned: '+w.title,{target:'emp',emp:w.emp,client:w.client});
     save();log('Calendar work assigned: '+w.title);modalClose();renderWorkCalendar();
   };
 });
}
function autoGenerateMonthlyChart(){
 modalOpen('Auto Generate Monthly Work Chart',
 '<div class="formgrid3">'+
 sel('Client','agClient',clientOptionsScopedFinal())+
 sel('Default Employee','agEmp',empOptionsScopedFinal())+
 inp('Start Date','agStart','date',today())+
 '</div><div class="service-chip-list">'+calendarServices().map(function(s,i){return '<label class="service-chip"><input type="checkbox" class="agSvc" value="'+s+'" '+(i<8?'checked':'')+'> '+s+'</label>';}).join('')+'</div><br><button class="btn" id="generateChart">Generate Calendar & Assign Tasks</button>',
 function(){
   $('generateChart').onclick=function(){
     var clientId=selectValueBeforePipe('agClient'), empId=selectValueBeforePipe('agEmp'), start=new Date(v('agStart')||today());
     var services=[].slice.call(document.querySelectorAll('.agSvc:checked')).map(function(x){return x.value;});
     if(!services.length){alert('Select at least one service');return;}
     services.forEach(function(s,i){
       var d=new Date(start);d.setDate(start.getDate()+i*3);
       var date=d.toISOString().slice(0,10);
       var w={id:uid('WC'),client:clientId,emp:empId,service:s,date:date,title:s,priority:'Normal',details:'Auto generated monthly work for '+clientName(clientId),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
       db.workCalendar.push(w);
       db.tasks.push({id:uid('TSK'),title:s+' - '+clientName(clientId),client:clientId,assignedTo:empId,deadline:date,priority:'Normal',status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     });
     db.notifications.unshift('Monthly work calendar generated for '+clientName(clientId));
     save();log('Monthly work chart generated');modalClose();renderWorkCalendar();
   };
 });
}
function calendarStatusAction(id,st){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 w.status=st; if(st==='Working')w.startAt=fmt(); if(st==='Submitted')w.submittedAt=fmt(); if(st==='Completed')w.completedAt=fmt();
 var t=db.tasks.find(function(x){return x.fromCalendar===id;}); if(t){t.status=(st==='Completed'||st==='Submitted')?'Completed':st;}
 save();renderWorkCalendar();
}
function calendarSubmitForm(id){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Submit Work - '+w.title,
 '<div class="calendar-submit-box"><b>'+w.service+'</b><br>'+clientName(w.client)+' • '+w.date+'</div>'+
 area('Submission / Work Link / Caption / Topic','wcSubmit')+
 area('Client Approval Note / Feedback','wcFeedback')+
 area('Result / GMB Keyword / Campaign Result','wcResult')+
 '<br><button class="btn" id="submitWorkFinal">Submit Work</button> <button class="btn secondary" id="sendApprovalFinal">Send Client Approval</button>',
 function(){
   $('wcSubmit').value=w.submission||'';$('wcFeedback').value=w.feedback||'';$('wcResult').value=w.result||'';
   $('submitWorkFinal').onclick=function(){w.submission=v('wcSubmit');w.feedback=v('wcFeedback');w.result=v('wcResult');w.status='Submitted';w.submittedAt=fmt();pushRoleNotificationFinal('Task','Work submitted: '+w.title,{target:'managerBranch',branch:(db.employees.find(function(e){return e.id===w.emp;})||{}).branch,client:w.client});save();modalClose();renderWorkCalendar();};
   $('sendApprovalFinal').onclick=function(){w.submission=v('wcSubmit');w.feedback=v('wcFeedback');w.result=v('wcResult');w.status='Approval';w.approvalAt=fmt();pushRoleNotificationFinal('Client','Client approval requested: '+w.title,{target:'client',client:w.client});save();modalClose();renderWorkCalendar();};
 });
}
function calendarDetail(id){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Work Calendar Detail',
 '<div class="grid2"><div class="card"><h3>'+w.title+'</h3><p><b>Client:</b> '+clientName(w.client)+'</p><p><b>Employee:</b> '+empName(w.emp)+'</p><p><b>Service:</b> '+w.service+'</p><p><b>Date:</b> '+w.date+'</p><p><b>Status:</b> '+badge(w.status)+'</p></div><div class="card"><h3>Submission / Results</h3><p><b>Submission:</b><br>'+(w.submission||'-')+'</p><p><b>Feedback:</b><br>'+(w.feedback||'-')+'</p><p><b>Result:</b><br>'+(w.result||'-')+'</p></div></div>');
}
function renderWorkCalendar(){
 var rows=workVisibleRows();
 var canManage=(role==='super'||role==='manager');
 var days=currentMonthDays(), now=new Date(), y=now.getFullYear(), m=String(now.getMonth()+1).padStart(2,'0');
 var calendar='';
 for(var d=1;d<=days;d++){
   var date=y+'-'+m+'-'+String(d).padStart(2,'0');
   var dayRows=rows.filter(function(w){return w.date===date;});
   calendar+='<div class="day-card"><div class="day-num">'+d+'</div>'+dayRows.slice(0,4).map(function(w){return '<span class="work-pill '+w.status+'" data-wid="'+w.id+'"><b>'+w.service+'</b><br>'+clientName(w.client)+'<br><small>'+empName(w.emp)+' • '+w.status+'</small></span>';}).join('')+'</div>';
 }
 set('sec_workcalendar','<div class="calendar-hero"><h2>Smart Work Calendar & Auto Task Assignment</h2><p>Client-wise monthly working chart, employee task assignment, submission, approval, feedback and campaign/GMB result tracking.</p></div>'+
 '<div class="calendar-toolbar">'+(canManage?'<button class="btn" id="addCalendarWork">+ Add Work</button><button class="btn secondary" id="autoGenerateChart">Auto Generate Monthly Chart</button>':'')+'<button class="btn secondary" id="calendarRefresh">Refresh</button></div>'+
 '<div class="grid4">'+kpi('Total Work',rows.length,'calendar items')+kpi('Pending',rows.filter(function(w){return w.status==='Pending';}).length,'assigned')+kpi('Submitted',rows.filter(function(w){return w.status==='Submitted'||w.status==='Approval';}).length,'approval')+kpi('Completed',rows.filter(function(w){return w.status==='Completed';}).length,'done')+'</div><br>'+
 '<div class="card"><h3>Monthly Work Chart</h3><div class="month-grid">'+calendar+'</div></div><br>'+
 '<div class="card"><h3>Work List</h3>'+table(rows,['Date','Client','Employee','Service','Status','Action'],function(w){var actions='<button class="btn secondary wcDetail" data-id="'+w.id+'">View</button> ';if(role==='employee'||role==='sales'||role==='manager'||role==='super'){actions+='<button class="btn green wcStart" data-id="'+w.id+'">Start</button> <button class="btn wcSubmitBtn" data-id="'+w.id+'">Submit</button> ';}if(canManage){actions+='<button class="btn secondary wcDone" data-id="'+w.id+'">Complete</button>';}return '<tr><td>'+w.date+'</td><td>'+clientName(w.client)+'</td><td>'+empName(w.emp)+'</td><td><b>'+w.service+'</b><br><span class="small">'+w.title+'</span></td><td>'+badge(w.status)+'</td><td>'+actions+'</td></tr>';})+'</div>');
 if($('addCalendarWork'))$('addCalendarWork').onclick=workCalendarForm;
 if($('autoGenerateChart'))$('autoGenerateChart').onclick=autoGenerateMonthlyChart;
 if($('calendarRefresh'))$('calendarRefresh').onclick=renderWorkCalendar;
 document.querySelectorAll('.work-pill,.wcDetail').forEach(function(b){b.onclick=function(){calendarDetail(b.dataset.wid||b.dataset.id);};});
 document.querySelectorAll('.wcStart').forEach(function(b){b.onclick=function(){calendarStatusAction(b.dataset.id,'Working');};});
 document.querySelectorAll('.wcDone').forEach(function(b){b.onclick=function(){calendarStatusAction(b.dataset.id,'Completed');};});
 document.querySelectorAll('.wcSubmitBtn').forEach(function(b){b.onclick=function(){calendarSubmitForm(b.dataset.id);};});
}


function branchAnalyticsData(branchId){
 var branches=(branchId&&branchId!=='all')?db.branches.filter(function(b){return b.id===branchId;}):db.branches;
 var ids=branches.map(function(b){return b.id;});
 var employees=db.employees.filter(function(e){return ids.indexOf(e.branch)>-1;});
 var clients=db.clients.filter(function(c){return ids.indexOf(c.branch)>-1;});
 var invoices=db.invoices.filter(function(i){var c=db.clients.find(function(x){return x.id===i.client;});return c&&ids.indexOf(c.branch)>-1;});
 var expenses=db.expenses.filter(function(x){var e=db.employees.find(function(emp){return emp.id===x.emp;});return e&&ids.indexOf(e.branch)>-1;});
 var revenue=invoices.reduce(function(s,i){return s+Number(i.amount||0);},0);
 var expense=expenses.reduce(function(s,x){return s+Number(x.amount||0);},0);
 var payroll=employees.reduce(function(s,e){return s+Number(e.salary||0);},0);
 var tasks=db.tasks.filter(function(t){var e=db.employees.find(function(x){return x.id===t.assignedTo;});return e&&ids.indexOf(e.branch)>-1;});
 var done=tasks.filter(function(t){return t.status==='Completed';}).length;
 var pending=tasks.filter(function(t){return t.status!=='Completed';}).length;
 var attendance=db.attendance.filter(function(a){var e=db.employees.find(function(x){return x.id===a.emp;});return e&&ids.indexOf(e.branch)>-1;});
 var present=attendance.filter(function(a){return a.status==='Present';}).length;
 var attPct=attendance.length?Math.round(present/attendance.length*100):0;
 return {branches:branches,employees:employees,clients:clients,invoices:invoices,expenses:expenses,revenue:revenue,expense:expense,payroll:payroll,profit:revenue-expense-payroll,tasks:tasks,done:done,pending:pending,attendance:attendance,attPct:attPct};
}
function renderBranchAnalyticsFilter(){
 if(role!=='super')return '';
 var opts='<option value="all">All Branches</option>'+db.branches.map(function(b){return '<option value="'+b.id+'">'+b.name+'</option>';}).join('');
 return '<div class="branch-analytics-card"><div class="toolbar"><h3>Branch Profit / Expense Analytics</h3><button class="btn secondary" onclick="window.print()">Print</button></div><div class="branch-filter-grid"><div><label>Branch Filter</label><select id="payBranchFilter">'+opts+'</select></div><div><label>Month</label><input id="payMonthFilter" type="month"></div><div><label>Report Type</label><select id="payReportType"><option>Summary</option><option>Payroll</option><option>Profit & Loss</option></select></div><button class="btn" id="applyPayBranch">Apply Filter</button></div><div id="branchAnalyticsOutput"></div></div>';
}
function updateBranchAnalytics(){
 if(!$('branchAnalyticsOutput'))return;
 var d=branchAnalyticsData(v('payBranchFilter')||'all');
 var mx=Math.max(d.revenue,d.expense,d.profit,d.payroll,1);
 function bh(n){return Math.max(8,Math.round(Math.abs(n)/mx*150));}
 var rows=d.branches.map(function(b){var bd=branchAnalyticsData(b.id);return {b:b,data:bd};});
 $('branchAnalyticsOutput').innerHTML='<div class="branch-analytics-kpis">'+
 '<div class="branch-analytics-kpi"><small>Total Revenue</small><b>₹'+d.revenue.toLocaleString('en-IN')+'</b></div>'+
 '<div class="branch-analytics-kpi"><small>Total Expenses</small><b>₹'+d.expense.toLocaleString('en-IN')+'</b></div>'+
 '<div class="branch-analytics-kpi"><small>Net Profit</small><b>₹'+d.profit.toLocaleString('en-IN')+'</b></div>'+
 '<div class="branch-analytics-kpi"><small>Employees</small><b>'+d.employees.length+'</b></div>'+
 '<div class="branch-analytics-kpi"><small>Clients</small><b>'+d.clients.length+'</b></div>'+
 '<div class="branch-analytics-kpi"><small>Payroll</small><b>₹'+d.payroll.toLocaleString('en-IN')+'</b></div>'+
 '</div>'+
 '<div class="branch-graph-grid"><div class="graph-card"><div class="graph-head"><h3>Revenue vs Expense vs Profit</h3><span class="graph-badge">Branch Filter</span></div><div class="branch-bar-chart"><div class="branch-bar-item"><b>Revenue</b><div class="branch-bar" style="--h:'+bh(d.revenue)+'px"></div><small>₹'+d.revenue.toLocaleString('en-IN')+'</small></div><div class="branch-bar-item"><b>Expense</b><div class="branch-bar exp" style="--h:'+bh(d.expense)+'px"></div><small>₹'+d.expense.toLocaleString('en-IN')+'</small></div><div class="branch-bar-item"><b>Profit</b><div class="branch-bar profit" style="--h:'+bh(d.profit)+'px"></div><small>₹'+d.profit.toLocaleString('en-IN')+'</small></div></div></div>'+
 '<div class="graph-card"><div class="graph-head"><h3>Operations Summary</h3><span class="graph-badge">Live</span></div><div class="rank-list"><div class="rank-card"><div class="rank-num">👥</div><div><b>'+d.employees.length+' Employees</b><br><span class="small">Branch workforce</span></div></div><div class="rank-card"><div class="rank-num">🤝</div><div><b>'+d.clients.length+' Clients</b><br><span class="small">Active client base</span></div></div><div class="rank-card"><div class="rank-num">✅</div><div><b>'+d.done+' Completed / '+d.pending+' Pending</b><br><span class="small">Task status</span></div></div><div class="rank-card"><div class="rank-num">📅</div><div><b>'+d.attPct+'% Attendance</b><br><span class="small">Present percentage</span></div></div></div></div></div>'+
 '<br><div class="card"><h3>Branch Comparison</h3>'+table(rows,['Branch','Revenue','Expense','Payroll','Profit','Employees','Clients','Tasks','Attendance'],function(r){var x=r.data;return '<tr><td><b>'+r.b.name+'</b></td><td>₹'+x.revenue.toLocaleString('en-IN')+'</td><td>₹'+x.expense.toLocaleString('en-IN')+'</td><td>₹'+x.payroll.toLocaleString('en-IN')+'</td><td><b>₹'+x.profit.toLocaleString('en-IN')+'</b></td><td>'+x.employees.length+'</td><td>'+x.clients.length+'</td><td>'+x.done+' / '+x.pending+'</td><td>'+x.attPct+'%</td></tr>';})+'</div>';
}
function bindBranchAnalytics(){
 if($('applyPayBranch'))$('applyPayBranch').onclick=updateBranchAnalytics;
 if($('payBranchFilter'))$('payBranchFilter').onchange=updateBranchAnalytics;
 updateBranchAnalytics();
}

function renderPayroll(){
 var baseRows=(role==='manager'||role==='employee'||role==='sales')?[emp()]:visibleEmployees();
 var rows=baseRows.map(function(e){return calcPayrollRules(e);});
 var gross=rows.reduce(function(s,r){return s+Number(r.e.salary||0);},0),ded=rows.reduce(function(s,r){return s+r.totalDed;},0),inc=rows.reduce(function(s,r){return s+r.totalInc;},0),rel=rows.reduce(function(s,r){return s+r.release;},0),net=rows.reduce(function(s,r){return s+r.net;},0);
 var body=rows.map(function(r){return '<tr><td><b>'+r.e.name+'</b><br><span class="small">'+r.e.designation+'<br>'+branchName(r.e.branch)+'</span></td><td>₹'+Number(r.e.salary||0).toLocaleString('en-IN')+'</td><td class="red-text">₹'+r.totalDed.toLocaleString('en-IN')+'<br><span class="small">'+r.deductions.length+' rule(s)</span></td><td class="green-text">₹'+r.totalInc.toLocaleString('en-IN')+'</td><td>₹'+r.release.toLocaleString('en-IN')+'</td><td><b>₹'+r.net.toLocaleString('en-IN')+'</b></td><td><button class="btn secondary payRuleDetail" data-id="'+r.e.id+'">View Rules</button> '+((role==='super')?'<button class="btn green releaseSalary" data-id="'+r.e.id+'">Release</button>':'')+'</td></tr>';}).join('');
 set('sec_payroll','<div class="payroll-hero"><div><h2>Payroll Rules & Salary Calculation</h2><p>Late attendance, approved leave, rejected leave, half day, task pending deduction, Sunday paid off and Super Admin salary release management.</p></div><span class="payroll-pill">Auto Rule Engine</span></div>'+
 renderPayrollRulesInfo()+
 '<div class="grid4"><div class="pay-kpi"><small>Gross Salary</small><div class="amt">₹'+gross.toLocaleString('en-IN')+'</div></div><div class="pay-kpi"><small>Total Deductions</small><div class="amt red-text">₹'+ded.toLocaleString('en-IN')+'</div></div><div class="pay-kpi"><small>Incentives</small><div class="amt green-text">₹'+inc.toLocaleString('en-IN')+'</div></div><div class="pay-kpi"><small>Net Payable</small><div class="amt gold-text">₹'+net.toLocaleString('en-IN')+'</div><span class="small">Release: ₹'+rel.toLocaleString('en-IN')+'</span></div></div><br>'+
 '<div class="card"><div class="toolbar"><h3>Employee Payroll Rule Sheet</h3><button class="btn" onclick="window.print()">Print Payroll</button></div><div class="table-wrap"><table class="table payroll-table"><tr><th>Employee</th><th>Gross</th><th>Auto Deductions</th><th>Incentive</th><th>Released</th><th>Net Pay</th><th>Manage</th></tr>'+body+'</table></div></div>');
 document.querySelectorAll('.payRuleDetail').forEach(function(b){b.onclick=function(){showPayrollRuleDetail(b.dataset.id);};});
 document.querySelectorAll('.releaseSalary').forEach(function(b){b.onclick=function(){releaseSalaryAdjustment(b.dataset.id);};});
}
function invoiceMiniTable(rows){return table(rows,['Invoice','Items','Amount','Status','Action'],function(i){return'<tr><td><b>'+i.id+'</b><br>'+i.date+'</td><td>'+i.items+'</td><td>₹'+Number(i.amount).toLocaleString('en-IN')+'</td><td>'+badge(i.status)+'</td><td><button class="btn secondary invView" data-id="'+i.id+'">View</button> <button class="btn invPrint" data-id="'+i.id+'">Print/PDF</button></td></tr>';});}
function renderInvoices(){var rows=role==='client'?db.invoices.filter(function(i){return i.client===client().id;}):db.invoices,btn=(role==='super'||role==='manager')?'<button class="btn" id="addInv">+ Create Invoice</button> <button class="btn secondary" id="invSettings">Invoice Account Settings</button>':'';set('sec_invoices','<div class="card"><div class="toolbar"><h3>Invoices & Payments</h3>'+btn+'</div>'+invoiceMiniTable(rows)+'<p class="small">PDF ke liye Print/PDF click karke browser print window me “Save as PDF” select karein.</p></div>');bindInvoiceBtns();if($('addInv'))$('addInv').onclick=invoiceForm;if($('invSettings'))$('invSettings').onclick=invoiceSettingsForm;}
function bindInvoiceBtns(){document.querySelectorAll('.invView').forEach(function(b){b.onclick=function(){viewInvoice(b.dataset.id);};});document.querySelectorAll('.invPrint').forEach(function(b){b.onclick=function(){printInvoice(b.dataset.id);};});}
function invoiceSettingsForm(){
 var s=db.invoiceSettings;
 modalOpen('Invoice Account / UPI / QR Settings',
 '<div class="formgrid">'+
 inp('GSTIN','sgstin','text',s.gstin)+
 inp('Account Number','sacc','text',s.accountNumber)+
 inp('Account Name','sname','text',s.accountName)+
 inp('IFS Code','sifsc','text',s.ifsc)+
 inp('Bank Name','sbank','text',s.bankName)+
 inp('UPI ID','supi','text',s.upiId||'')+
 inp('QR / Scan Code Image','sqr','file')+
 inp('Website','sweb','text',s.website)+
 inp('Phone','sphone','text',s.phone)+
 inp('Signature Name','ssign','text',s.signature)+
 inp('Designation','sdes','text',s.designation)+
 '</div>'+area('Payment Note','snote')+
 '<div style="margin-top:12px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div><label>Current QR Preview</label><img id="qrPreview" src="'+(s.qrImage||'')+'" style="width:120px;height:120px;object-fit:contain;border:1px solid var(--line);border-radius:12px;background:white"></div><p class="small">QR upload karne ke baad invoice me scan code show hoga.</p></div>'+
 '<br><button class="btn" id="saveInvSet">Save Settings</button>',
 function(){
   $('snote').value=s.paymentNote||'';
   $('sqr').onchange=function(){var f=this.files[0];if(f){var rd=new FileReader();rd.onload=function(e){$('qrPreview').src=e.target.result;};rd.readAsDataURL(f);}};
   $('saveInvSet').onclick=function(){
     function finish(qr){
       db.invoiceSettings={gstin:v('sgstin'),accountNumber:v('sacc'),accountName:v('sname'),ifsc:v('sifsc'),bankName:v('sbank'),upiId:v('supi'),paymentNote:v('snote'),qrImage:qr,website:v('sweb'),phone:v('sphone'),signature:v('ssign'),designation:v('sdes')};
       log('Invoice account and UPI settings updated');modalClose();renderInvoices();
     }
     var file=$('sqr').files[0];
     if(file){var rd=new FileReader();rd.onload=function(e){finish(e.target.result);};rd.readAsDataURL(file);}
     else{finish(s.qrImage||'');}
   };
 });
}
function invoiceForm(){
 modalOpen('Create Invoice',
 sel('Client','iclient',clientOptionsScopedFinal())+
 sel('Package','ipackage',db.packages.map(function(p){return p.id+'|'+p.name;}))+
 inp('Invoice No','ino','text','INV-'+String(Math.floor(Math.random()*90000)+10000))+
 inp('Date','idate','date',today())+
 inp('Amount','iamount','number')+
 inp('Payment Done','ipaid','number','0')+
 inp('Branch','ibranch','text','Meerut')+
 sel('Status','istatus',['active','Pending','Paid'])+
 area('Items / Package Description','iitems')+
 '<div class="notice" style="margin-top:12px">Package choose karte hi amount aur services automatic fill ho jayenge.</div>'+
 '<br><button class="btn" id="saveInv">Save Invoice</button>',
 function(){
   bindInvoicePackageAutoFill();
   $('saveInv').onclick=function(){
     db.invoices.push({
       id:v('ino'),
       client:selectValueBeforePipe('iclient'),
       package:selectValueBeforePipe('ipackage'),
       amount:+v('iamount'),
       paid:+v('ipaid'),
       tax:'-',
       branch:v('ibranch'),
       status:v('istatus'),
       date:v('idate')||today(),
       items:v('iitems'),
       start:today()
     });
     log('Invoice created');
     modalClose();
     renderInvoices();
   };
 });
}
function invoiceHTML(id){var i=db.invoices.find(function(x){return x.id===id;}),c=db.clients.find(function(x){return x.id===i.client;})||{},pkg=db.packages.find(function(p){return p.id===c.package;})||{},points=pkg.points||[],s=db.invoiceSettings,balance=Number(i.amount||0)-Number(i.paid||0),rows=points.length?points.map(function(p){var sp=String(p).split('|');return'<tr><td>'+sp[0]+'</td><td>'+(sp[1]||'-')+'</td></tr>';}).join(''):'<tr><td>'+i.items+'</td><td>-</td></tr>';return'<div class="invoice-preview"><div class="inv-head"><div><img src="'+LOGO+'" style="width:160px;background:#fff"></div><div class="inv-title"><h1>INVOICE</h1><p>PROFESSIONAL TAX INVOICE</p></div></div><div class="inv-line"></div><div class="inv-meta"><div>Invoice No: <b>'+i.id+'</b></div><div>Invoice Date: <b>'+i.date+'</b></div><div>Branch: <b>'+(i.branch||'Meerut')+'</b></div><div>Status: <b>'+(i.status||'active')+'</b></div></div><div class="inv-top"><div class="inv-to"><small>INVOICE TO</small><h2>'+c.name+'</h2><p>Ph. No. ☎ <b style="color:#e5394d">'+(c.phone||'')+'</b><br>'+(c.email||'')+'</p></div><div class="inv-total"><small>TOTAL DUE</small><h2>₹'+Number(i.amount||0).toLocaleString('en-IN')+'/-</h2></div></div><div class="section-title">| PACKAGE DETAILS</div><table class="inv-table"><tr><th>DESCRIPTION</th><th>QTY.</th></tr><tr><td><b>'+(pkg.name||i.items)+'</b><br><span style="color:#777">Start Date: '+(i.start||c.start||'-')+'</span></td><td></td></tr>'+rows+'</table><div class="pay-grid"><div class="pay-box"><h3>PAYMENT METHOD</h3><div class="pay-row"><b>GSTIN</b><b>'+s.gstin+'</b></div><div class="pay-row"><b>Account Number</b><b>'+s.accountNumber+'</b></div><div class="pay-row"><b>Account Name</b><b>'+s.accountName+'</b></div><div class="pay-row"><b>IFS Code</b><b>'+s.ifsc+'</b></div><div class="pay-row"><b>Bank Name</b><b>'+s.bankName+'</b></div><div class="pay-row"><b>UPI ID</b><b>'+((s.upiId)||'-')+'</b></div></div><div class="qr-box"><h3>SCAN & PAY</h3>'+(s.qrImage?'<img src="'+s.qrImage+'">':'<div style="height:140px;display:grid;place-items:center;border:1px dashed #ccc;border-radius:12px;color:#777">QR Not Added</div>')+'<div class="pay-note">'+(s.paymentNote||'')+'</div></div><div class="sum-box"><div class="sum-row"><span>Sub Total</span><b>₹'+Number(i.amount||0).toLocaleString('en-IN')+'/-</b></div><div class="sum-row"><span>Payment Done</span><b style="color:#16a34a">₹'+Number(i.paid||0).toLocaleString('en-IN')+'/-</b></div><div class="sum-row"><span>Tax</span><b>'+(i.tax||'-')+'</b></div><div class="sum-row"><span>Balance Due</span><b style="color:#e5394d">₹'+balance.toLocaleString('en-IN')+'/-</b></div><div class="sum-row sum-total"><span>TOTAL</span><b>₹'+Number(i.amount||0).toLocaleString('en-IN')+'/-</b></div></div></div><div class="inv-foot"><div><b>Flourish Digital Pvt. Ltd.</b><p>Branch Meerut, H. Office – Delhi<br>'+s.website+' | '+s.phone+'</p></div><div class="sign">'+s.signature+'<br><span style="font-family:Arial;font-weight:400;letter-spacing:2px">'+s.designation+'</span></div></div></div>';}
function viewInvoice(id){modalOpen('Invoice Preview',invoiceHTML(id)+'<br><button class="btn no-print" id="printNow">Print / Save PDF</button>',function(){$('printNow').onclick=function(){printInvoice(id);};});} function printInvoice(id){var w=window.open('','_blank','width=950,height=750');w.document.write('<html><head><title>Invoice '+id+'</title><style>'+document.querySelector('style').innerHTML+'</style></head><body>'+invoiceHTML(id)+'<script>window.onload=function(){window.print()}<\\/script></body></html>');w.document.close();}
function reportMetric(t,v,s){return'<div class="metric"><div class="label">'+t+'</div><div class="value">'+v+'</div><div class="trend">'+s+'</div></div>';} function reportBar(labels,values,maxVal){maxVal=maxVal||Math.max.apply(null,values.concat([1]));return'<div class="bars">'+labels.map(function(l,i){var h=Math.max(10,Math.round((values[i]/maxVal)*145));return'<div class="bar-wrap"><div class="bar-value">'+values[i]+'</div><div class="bar" style="--h:'+h+'px"></div><div class="bar-label">'+l+'</div></div>';}).join('')+'</div>';} function reportProgress(name,pct){pct=Math.max(0,Math.min(100,pct));return'<div class="progress-row"><b>'+name+'</b><div class="track"><div class="fill" style="width:'+pct+'%"></div></div><span>'+pct+'%</span></div>';}
function employeeReportRows(){return visibleEmployees().map(function(e){var tasks=db.tasks.filter(function(t){return t.assignedTo===e.id;}),done=tasks.filter(function(t){return t.status==='Completed';}).length,pending=tasks.length-done,att=db.attendance.filter(function(a){return a.emp===e.id;}),late=att.filter(function(a){return a.status==='Late';}).length,expenses=db.expenses.filter(function(x){return x.emp===e.id;}),expAmt=expenses.reduce(function(s,x){return s+Number(x.amount||0);},0),pct=tasks.length?Math.round(done/tasks.length*100):0;return{emp:e,tasks:tasks.length,done:done,pending:pending,att:att.length,late:late,exp:expAmt,pct:pct};});}
function renderReports(){if(role==='client'){renderClientOnlyReportsFinal();return;}var tasks=visibleTasks(),totalTasks=tasks.length,completed=tasks.filter(function(t){return t.status==='Completed';}).length,pending=tasks.filter(function(t){return t.status!=='Completed';}).length,clients=visibleClients().length,employees=visibleEmployees().length,invoices=(role==='client')?db.invoices.filter(function(i){return i.client===client().id;}):db.invoices,revenue=invoices.reduce(function(s,i){return s+Number(i.amount||0);},0),expenses=(role==='client')?[]:((role==='employee'||role==='sales')?db.expenses.filter(function(x){return x.emp===emp().id;}):db.expenses),expTotal=expenses.reduce(function(s,x){return s+Number(x.amount||0);},0),completion=totalTasks?Math.round(completed/totalTasks*100):0,empRows=employeeReportRows(),topEmp=empRows.slice().sort(function(a,b){return b.done-a.done;}).slice(0,5),present=db.attendance.filter(function(a){return a.status==='Present';}).length,late=db.attendance.filter(function(a){return a.status==='Late';}).length,totalAtt=Math.max(1,db.attendance.length),presentPct=Math.round(present/totalAtt*100),latePct=Math.round(late/totalAtt*100),absentPct=Math.max(0,100-presentPct-latePct);
var rowsHtml=empRows.map(function(r){return'<tr><td><b>'+r.emp.name+'</b><br><span class="small">'+r.emp.designation+'</span></td><td>'+r.tasks+'</td><td>'+r.done+'</td><td>'+r.pending+'</td><td>'+r.att+'</td><td>'+r.late+'</td><td>₹'+r.exp.toLocaleString('en-IN')+'</td><td>'+r.pct+'%</td></tr>';}).join(''),clientTaskRows=visibleClients().map(function(c){var ct=db.tasks.filter(function(t){return t.client===c.id;}),cd=ct.filter(function(t){return t.status==='Completed';}).length;return'<tr><td><b>'+c.name+'</b></td><td>'+ct.length+'</td><td>'+cd+'</td><td>'+(ct.length-cd)+'</td><td>'+(ct.length?Math.round(cd/ct.length*100):0)+'%</td></tr>';}).join('');
set('sec_reports','<div class="report-hero"><div><h2>Enterprise Reports & Analytics</h2><p>Attendance, tasks, employee productivity, revenue, expenses and client-wise reports.</p></div><div><button class="btn secondary">Daily</button> <button class="btn secondary">Weekly</button> <button class="btn secondary">Monthly</button> <button class="btn" onclick="window.print()">Print Report</button></div></div><div class="card" style="margin-bottom:16px"><div class="formgrid3"><div><label>Report Type</label><select><option>Overall Company Report</option><option>Employee Performance Report</option><option>Attendance Report</option><option>Task Report</option></select></div><div><label>Employee</label><select id="reportEmp">'+visibleEmployees().map(function(e){return'<option value="'+e.id+'">'+e.name+' - '+e.designation+'</option>';}).join('')+'</select></div><div><label>Period</label><select><option>This Week</option><option>This Month</option><option>Last Month</option></select></div></div><br><button class="btn" id="viewEmpReport">View Employee Report</button></div><div class="grid4">'+reportMetric('Task Completion',completion+'%','Completed '+completed+' of '+totalTasks)+reportMetric('Monthly Revenue','₹'+revenue.toLocaleString('en-IN'),'Invoice value')+reportMetric('Total Expenses','₹'+expTotal.toLocaleString('en-IN'),'Submitted')+reportMetric('Attendance',presentPct+'%','Present ratio')+'</div><br><div class="grid2"><div class="chart-card"><h3>Weekly Task Comparison</h3>'+reportBar(['Week 1','Week 2','Week 3','Week 4'],[completed+1,completed+3,completed+5,completed+8])+'</div><div class="chart-card"><h3>Task Status Overview</h3><div class="donut" style="--complete:'+completion+'%"><div class="donut-inner"><div><b>'+completion+'%</b><br><span class="small">Complete</span></div></div></div><br><div class="quick" style="justify-content:center"><span>'+badge('Completed')+' '+completed+'</span><span>'+badge('Pending')+' '+pending+'</span></div></div></div><br><div class="grid2"><div class="chart-card"><h3>Monthly Growth Comparison</h3>'+reportBar(['Jan','Feb','Mar','Apr','May','Jun'],[12,18,24,31,38,completed+pending+15])+'</div><div class="chart-card"><h3>Attendance Analytics</h3><div class="progress-list">'+reportProgress('Present',presentPct)+reportProgress('Late',latePct)+reportProgress('Absent',absentPct)+'</div></div></div><br><div class="grid2"><div class="card"><h3>Employee Performance Report</h3><div class="table-wrap"><table class="table"><tr><th>Employee</th><th>Total</th><th>Completed</th><th>Pending</th><th>Attendance</th><th>Late</th><th>Expenses</th><th>Score</th></tr>'+rowsHtml+'</table></div></div><div class="card"><h3>Top Performers</h3>'+topEmp.map(function(r,i){return'<div class="rank"><div class="rank-no">'+(i+1)+'</div><div style="flex:1"><b>'+r.emp.name+'</b><br><span class="small">'+r.done+' tasks completed • '+r.pct+'% score</span></div><b>'+r.pct+'%</b></div>';}).join('')+'</div></div><br><div class="grid2"><div class="card"><h3>Client Wise Task Report</h3><table class="table"><tr><th>Client</th><th>Total</th><th>Completed</th><th>Pending</th><th>Progress</th></tr>'+clientTaskRows+'</table></div><div class="card"><h3>Clean Activity Timeline</h3><table class="table"><tr><th>Time</th><th>Activity</th><th>Type</th></tr>'+db.audit.slice(0,8).map(function(a){var p=a.split(': '),type=a.toLowerCase().indexOf('login')>-1?'Login':a.toLowerCase().indexOf('punch')>-1?'Attendance':'Activity';return'<tr><td>'+p[0]+'</td><td>'+p.slice(1).join(': ')+'</td><td>'+badge(type)+'</td></tr>';}).join('')+'</table></div></div>');$('viewEmpReport').onclick=function(){showEmployeeDetailedReport($('reportEmp').value);};}
function showEmployeeDetailedReport(empId){var e=db.employees.find(function(x){return x.id===empId;})||emp(),tasks=db.tasks.filter(function(t){return t.assignedTo===e.id;}),done=tasks.filter(function(t){return t.status==='Completed';}).length,pending=tasks.length-done,att=db.attendance.filter(function(a){return a.emp===e.id;}),exp=db.expenses.filter(function(x){return x.emp===e.id;}),score=tasks.length?Math.round(done/tasks.length*100):0;modalOpen('Employee Detailed Report - '+e.name,'<div class="grid4">'+reportMetric('Total Tasks',tasks.length,'assigned')+reportMetric('Completed',done,'finished')+reportMetric('Pending',pending,'remaining')+reportMetric('Score',score+'%','performance')+'</div><br><div class="grid2"><div class="chart-card"><h3>Weekly Work Comparison</h3>'+reportBar(['W1','W2','W3','W4'],[done+1,done+2,done+3,done+4])+'</div><div class="chart-card"><h3>Performance</h3><div class="progress-list">'+reportProgress('Attendance',Math.min(100,att.length*20))+reportProgress('Task Score',score)+reportProgress('Expense Control',Math.max(0,100-exp.length*10))+'</div></div></div><br><div class="grid2"><div class="card"><h3>Task Details</h3>'+taskTable(tasks)+'</div><div class="card"><h3>Attendance Records</h3>'+table(att,['Date','In','Out','Status'],function(a){return'<tr><td>'+a.date+'</td><td>'+a.in+'</td><td>'+(a.out||'-')+'</td><td>'+a.status+'</td></tr>';})+'<br><h3>Expense Claims</h3>'+table(exp,['Category','Amount','Status'],function(x){return'<tr><td>'+x.category+'</td><td>₹'+x.amount+'</td><td>'+badge(x.status)+'</td></tr>';})+'</div></div>',function(){bindTaskBtns();try{bindQuickActionsFinal();}catch(e){}});}


/* STRICT ROLE-WISE NOTIFICATION ENGINE */
function normalizeNotificationsFinal(){
 if(!db.notificationsEx)db.notificationsEx=[];
 if(db.notifications && db.notifications.length){
   db.notifications.forEach(function(n){
     if(!db.notificationsEx.some(function(x){return x.message===n;})){
       db.notificationsEx.push({id:uid('NOT'),type:'General',message:n,target:'super',createdAt:fmt(),readBy:[]});
     }
   });
 }
 db.notifications=[];
}
function pushRoleNotificationFinal(type,message,opt){
 normalizeNotificationsFinal(); opt=opt||{};
 db.notificationsEx.unshift({id:uid('NOT'),type:type||'General',message:message,target:opt.target||'super',branch:opt.branch||'',emp:opt.emp||'',client:opt.client||'',createdAt:fmt(),readBy:[]});
 save();
}
function notificationVisibleFinal(n){
 var u=user();
 if(role==='super')return true;
 var e=u.emp?db.employees.find(function(x){return x.id===u.emp;}):null;
 var c=u.client?db.clients.find(function(x){return x.id===u.client;}):null;
 if(role==='manager'){
   if(!e)return false;
   return (n.target==='managerBranch'||n.target==='branch') && n.branch===e.branch || (n.target==='manager' && n.emp===e.id);
 }
 if(role==='sales'){
   if(!e)return false;
   return (n.target==='sales'||n.target==='emp') && n.emp===e.id;
 }
 if(role==='employee'){
   if(!e)return false;
   return n.target==='emp' && n.emp===e.id;
 }
 if(role==='client'){
   if(!c)return false;
   return n.target==='client' && n.client===c.id;
 }
 return false;
}
function visibleNotificationsFinal(){
 normalizeNotificationsFinal();
 return (db.notificationsEx||[]).filter(notificationVisibleFinal).sort(function(a,b){return new Date(b.createdAt)-new Date(a.createdAt);});
}
function markNotificationReadFinal(id){
 var n=db.notificationsEx.find(function(x){return x.id===id;});if(!n)return;
 var u=user().email;if(!n.readBy)n.readBy=[];if(n.readBy.indexOf(u)===-1)n.readBy.push(u);
 save();renderNotifications();
}
function clearOwnNotificationsFinal(){
 var u=user().email;
 (db.notificationsEx||[]).forEach(function(n){if(notificationVisibleFinal(n)){if(!n.readBy)n.readBy=[];if(n.readBy.indexOf(u)===-1)n.readBy.push(u);}});
 save();renderNotifications();
}
function autoGenerateRoleNotificationsFinal(){
 normalizeNotificationsFinal();
 var existing=db.notificationsEx.map(function(n){return n.message+'|'+n.target+'|'+(n.emp||'')+'|'+(n.client||'')+'|'+(n.branch||'');});
 function addOnce(type,msg,opt){
   opt=opt||{}; var key=msg+'|'+(opt.target||'super')+'|'+(opt.emp||'')+'|'+(opt.client||'')+'|'+(opt.branch||'');
   if(existing.indexOf(key)===-1){db.notificationsEx.unshift({id:uid('NOT'),type:type,message:msg,target:opt.target||'super',branch:opt.branch||'',emp:opt.emp||'',client:opt.client||'',createdAt:fmt(),readBy:[]});existing.push(key);}
 }
 db.tasks.forEach(function(t){
   var e=db.employees.find(function(x){return x.id===t.assignedTo;});
   var c=db.clients.find(function(x){return x.id===t.client;});
   if(e)addOnce('Task','Task assigned: '+t.title,{target:'emp',emp:e.id});
   if(e&&e.team==='Sales')addOnce('Sales','Sales task assigned: '+t.title,{target:'sales',emp:e.id});
   if(e)addOnce('Branch','Branch task update: '+empName(e.id)+' - '+t.title,{target:'managerBranch',branch:e.branch});
   if(c)addOnce('Client','Client work update: '+t.title,{target:'client',client:c.id});
 });
 (db.leads||[]).forEach(function(l){
   var e=db.employees.find(function(x){return x.id===l.emp;});
   if(e)addOnce('Sales','Lead update: '+l.name+' - '+l.status,{target:'sales',emp:e.id});
   if(e)addOnce('Branch','Branch sales update: '+empName(e.id)+' - '+l.name,{target:'managerBranch',branch:e.branch});
 });
 (db.reminders||[]).forEach(function(r){
   if(r.target==='employee')addOnce('Reminder','Reminder: '+r.title,{target:'emp',emp:r.employee});
   else if(r.target==='client')addOnce('Reminder','Reminder: '+r.title,{target:'client',client:r.client});
   else if(r.target==='branch')addOnce('Reminder','Branch reminder: '+r.title,{target:'managerBranch',branch:r.branch});
   else if(r.target==='self'){
     var creator=db.users.find(function(u){return u.email===r.createdByEmail;});
     if(creator&&creator.emp)addOnce('Reminder','Reminder: '+r.title,{target:(creator.role==='sales'?'sales':'emp'),emp:creator.emp});
     else if(creator&&creator.client)addOnce('Reminder','Reminder: '+r.title,{target:'client',client:creator.client});
     else addOnce('Reminder','Reminder: '+r.title,{target:'super'});
   }
 });
 (db.leaves||[]).forEach(function(l){
   var e=db.employees.find(function(x){return x.id===l.emp;});
   if(e)addOnce('Leave','Leave/WFH update: '+empName(l.emp)+' - '+l.status,{target:'emp',emp:e.id});
   if(e)addOnce('Branch','Branch leave update: '+empName(l.emp)+' - '+l.status,{target:'managerBranch',branch:e.branch});
 });
 save();
}
function renderNotifications(){
 autoGenerateRoleNotificationsFinal();
 var rows=visibleNotificationsFinal();
 var unread=rows.filter(function(n){return !(n.readBy||[]).includes(user().email);}).length;
 var task=rows.filter(function(n){return n.type==='Task';}).length;
 var rem=rows.filter(function(n){return n.type==='Reminder';}).length;
 set('sec_notifications','<div class="notify-filter-card"><div class="toolbar"><h3>My Notification Center</h3><button class="btn secondary" id="clearOwnNoti">Mark All Read</button></div><p class="small">Strict filter active: Sales ko sirf apni, Employee ko apni, Manager ko apni branch, Client ko apni aur Super Admin ko complete notifications.</p><div class="notify-kpis"><div class="notify-kpi">Total<b>'+rows.length+'</b></div><div class="notify-kpi">Unread<b>'+unread+'</b></div><div class="notify-kpi">Task<b>'+task+'</b></div><div class="notify-kpi">Reminder<b>'+rem+'</b></div></div></div>'+
 '<div class="card"><h3>Related Notifications</h3>'+ (rows.length?rows.map(function(n){var read=(n.readBy||[]).includes(user().email);return '<div class="notify-row"><span class="notify-type '+n.type+'">'+n.type+'</span> '+(!read?'<b style="color:var(--p2)">NEW</b>':'')+'<h3>'+n.message+'</h3><div class="notify-meta">Scope: '+(n.target||'-')+' • Branch: '+(n.branch?branchName(n.branch):'-')+' • Employee: '+(n.emp?empName(n.emp):'-')+' • Client: '+(n.client?clientName(n.client):'-')+'<br>'+n.createdAt+'</div><br><button class="btn secondary markReadNoti" data-id="'+n.id+'">Mark Read</button></div>';}).join(''):'<p class="small">No related notifications for your dashboard.</p>')+'</div>');
 if($('clearOwnNoti'))$('clearOwnNoti').onclick=clearOwnNotificationsFinal;
 document.querySelectorAll('.markReadNoti').forEach(function(b){b.onclick=function(){markNotificationReadFinal(b.dataset.id);};});
 $('notiCount').textContent=unread;
}


/* RESTORED PROFILE SETTINGS */
function restoredProfileSettingsHTML(){
 var u=user();
 var avatarSrc=u.photo||(($('avatar')&&$('avatar').src)||'');
 return '<div class="profile-settings-grid">'+
 '<div class="profile-card-final"><h3>Profile Update</h3><div class="profile-preview-box"><img id="profilePreviewFinal" class="profile-preview-img" src="'+avatarSrc+'"><div class="profile-mini-info"><b>'+u.name+'</b><br><span>'+rname()+'</span><br><span>'+u.email+'</span></div></div>'+
 '<div class="formgrid">'+
 inp('Full Name','pNameFinal','text',u.name||'')+
 inp('Email / Login ID','pEmailFinal','email',u.email||'')+
 inp('Mobile Number','pMobileFinal','text',u.mobile||'')+
 inp('Address','pAddressFinal','text',u.address||'')+
 inp('Date of Birth','pDobFinal','date',u.dob||'')+
 inp('Emergency Contact','pEmergencyFinal','text',u.emergency||'')+
 inp('Profile Photo','pPhotoFinal','file')+
 inp('Change Password','pPassFinal','password','')+
 '</div><div class="profile-save-row"><button class="btn" id="saveProfileFinal" type="button">Save Profile</button><button class="btn secondary" id="resetProfileFormFinal" type="button">Reset</button></div></div>'+
 '<div class="profile-card-final"><h3>Dashboard Theme & Sidebar</h3><p class="small">Profile ke saath dashboard color, sidebar color aur button color bhi save hoga.</p>'+
 '<div class="formgrid">'+
 inp('Primary Color','pPrimaryFinal','color',u.color||'#281668')+
 inp('Button Color','pButtonFinal','color',u.buttonColor||'#e63946')+
 inp('Sidebar Top Color','pSideTopFinal','color',u.sidebarColor||'#07040a')+
 inp('Sidebar Bottom Color','pSideBottomFinal','color',u.sidebarColor2||'#251023')+
 '</div><div class="profile-theme-box"><b>Quick Presets</b><div class="theme-preset-grid">'+
 (typeof sidebarThemePresets==='function'?sidebarThemePresets():[
  {name:'Purple Pro',side:'#10002b',side2:'#3c096c',btn:'#8b5cf6'},
  {name:'Blue Corporate',side:'#071a3d',side2:'#123c69',btn:'#0ea5e9'},
  {name:'Emerald Growth',side:'#052e16',side2:'#166534',btn:'#22c55e'},
  {name:'Rose Premium',side:'#4a044e',side2:'#9f1239',btn:'#f43f5e'}
 ]).map(function(t,i){return '<div class="theme-preset-card restoredPresetFinal" data-i="'+i+'"><div class="theme-color-strip" style="background:linear-gradient(135deg,'+t.side+','+t.side2+','+t.btn+')"></div>'+t.name+'</div>';}).join('')+
 '</div></div><div class="profile-save-row"><button class="btn" id="saveThemeProfileFinal" type="button">Save Theme</button><button class="btn secondary" id="toggleModeProfileFinal" type="button">Light / Dark Mode</button></div></div></div>';
}
function bindRestoredProfileSettings(){
 var u=user();
 function liveTheme(){
   document.documentElement.style.setProperty('--p',v('pPrimaryFinal')||u.color||'#281668');
   document.documentElement.style.setProperty('--p2',v('pButtonFinal')||u.buttonColor||'#e63946');
   document.documentElement.style.setProperty('--side',v('pSideTopFinal')||u.sidebarColor||'#07040a');
   document.documentElement.style.setProperty('--side2',v('pSideBottomFinal')||u.sidebarColor2||'#251023');
 }
 ['pPrimaryFinal','pButtonFinal','pSideTopFinal','pSideBottomFinal'].forEach(function(id){if($(id)){ $(id).oninput=liveTheme; $(id).onchange=liveTheme; }});
 if($('pPhotoFinal'))$('pPhotoFinal').onchange=function(){
   var f=this.files[0]; if(!f)return;
   var rd=new FileReader();
   rd.onload=function(e){$('profilePreviewFinal').src=e.target.result;};
   rd.readAsDataURL(f);
 };
 document.querySelectorAll('.restoredPresetFinal').forEach(function(card){
   card.onclick=function(){
     var presets=(typeof sidebarThemePresets==='function'?sidebarThemePresets():[
       {side:'#10002b',side2:'#3c096c',btn:'#8b5cf6'},
       {side:'#071a3d',side2:'#123c69',btn:'#0ea5e9'},
       {side:'#052e16',side2:'#166534',btn:'#22c55e'},
       {side:'#4a044e',side2:'#9f1239',btn:'#f43f5e'}
     ]);
     var t=presets[Number(card.dataset.i)];
     $('pSideTopFinal').value=t.side;
     $('pSideBottomFinal').value=t.side2;
     $('pButtonFinal').value=t.btn;
     liveTheme();
   };
 });
 if($('saveProfileFinal'))$('saveProfileFinal').onclick=function(){
   u.name=v('pNameFinal')||u.name;
   u.email=v('pEmailFinal')||u.email;
   u.mobile=v('pMobileFinal');
   u.address=v('pAddressFinal');
   u.dob=v('pDobFinal');
   u.emergency=v('pEmergencyFinal');
   if(v('pPassFinal'))u.pass=v('pPassFinal');
   var file=$('pPhotoFinal')&&$('pPhotoFinal').files?$('pPhotoFinal').files[0]:null;
   function finish(){
     email=u.email;
     localStorage.setItem('fdProfileSettings3DFinalEmail',email);
     save();setUI();renderNav();alert('Profile updated successfully');log('Profile updated');renderSettings();
   }
   if(file){
     var rd=new FileReader();
     rd.onload=function(e){u.photo=e.target.result;finish();};
     rd.readAsDataURL(file);
   }else finish();
 };
 if($('saveThemeProfileFinal'))$('saveThemeProfileFinal').onclick=function(){
   u.color=v('pPrimaryFinal')||u.color;
   u.buttonColor=v('pButtonFinal')||u.buttonColor;
   u.sidebarColor=v('pSideTopFinal')||u.sidebarColor;
   u.sidebarColor2=v('pSideBottomFinal')||u.sidebarColor2;
   save();setUI();renderNav();alert('Theme saved successfully');log('Dashboard theme updated');
 };
 if($('toggleModeProfileFinal'))$('toggleModeProfileFinal').onclick=function(){try{toggleTheme();}catch(e){document.body.classList.toggle('dark');}};
 if($('resetProfileFormFinal'))$('resetProfileFormFinal').onclick=function(){renderSettings();};
 liveTheme();
}
function renderSettings(){
 var extra='';
 if(typeof renderSidebarColorPanelFinal==='function')extra+=renderSidebarColorPanelFinal();
 set('sec_settings',extra+restoredProfileSettingsHTML()+'<br><div class="card"><h3>Extra Utilities</h3><div class="utility-grid"><div class="utility-box"><b>Quick Notes</b><span class="small">Personal dashboard notes save karein.</span><br><br><textarea id="userNote">'+(user().note||'')+'</textarea></div><div class="utility-box"><b>Work Preference</b><span class="small">Daily focus area set karein.</span><br><br><select id="workPref"><option>Task Priority</option><option>Sales Follow-up</option><option>Client Work</option><option>Payroll Review</option></select></div><div class="utility-box"><b>Dashboard View</b><span class="small">Compact ya comfortable layout.</span><br><br><select id="dashDensity"><option>Comfortable</option><option>Compact</option></select></div></div><br><button class="btn" id="saveUtility">Save Utilities</button></div>');
 bindRestoredProfileSettings();
 if(typeof bindSidebarColorPanelFinal==='function')try{bindSidebarColorPanelFinal();}catch(e){}
 if($('saveUtility'))$('saveUtility').onclick=function(){var u=user();u.note=v('userNote');u.workPref=v('workPref');u.dashDensity=v('dashDensity');save();alert('Utilities saved');log('Dashboard utilities updated');};
}

function saveSettings(){
 var u=user();
 u.name=v('sname')||u.name;
 u.email=v('semail')||u.email;
 u.color=v('scolor')||u.color;
 u.buttonColor=(v('sideButtonFinal')||v('sbtncolor'))||u.buttonColor||'#e63946';
 u.sidebarColor=(v('sideTopFinal')||v('ssidebar'))||u.sidebarColor||'#07040a';
 u.sidebarColor2=(v('sideBottomFinal')||v('ssidebar2'))||u.sidebarColor2||'#251023';
 if(v('spass'))u.pass=v('spass');
 var file=$('sphoto')&&$('sphoto').files?$('sphoto').files[0]:null;
 function finish(){
   email=u.email;
   localStorage.setItem('fdProfileSettings3DFinalEmail',email);
   save();setUI();renderNav();alert('Theme saved successfully');log('Profile theme updated');renderSettings();
 }
 if(file){
   var rd=new FileReader();
   rd.onload=function(e){u.photo=e.target.result;finish();};
   rd.onerror=function(){alert('Photo upload failed. Use JPG/PNG image.');};
   rd.readAsDataURL(file);
 }else finish();
}
var renders={workcalendar:renderWorkCalendar,dashboard:renderDashboard,branches:renderBranches,employees:renderEmployees,clients:renderClients,packages:renderPackages,tasks:renderTasks,attendance:renderAttendance,leave:renderLeave,expenses:renderExpenses,sales:renderSales,payroll:renderPayroll,invoices:renderInvoices,reports:renderReports,notifications:renderNotifications,settings:renderSettings};

/* SMART WORK CALENDAR HARD FIX */
labels.workcalendar='Smart Work Calendar';
icons.workcalendar='📅';
['super','manager','employee','sales','client'].forEach(function(r){
  if(menus[r] && menus[r].indexOf('workcalendar')===-1){
    var pos=menus[r].indexOf('tasks');
    if(pos<0)pos=1;
    menus[r].splice(pos,0,'workcalendar');
  }
});
if(!db.workCalendar)db.workCalendar=[];
function calendarServicesFinal(){
 return ['Social Media Post','Reel / Video','Story','Website SEO','Blog Upload','GMB Work','Campaign','WhatsApp Marketing','Local Listing','Review Card','NFC Card','Website Update','Keyword Report','Monthly Report','Custom Service'];
}
function currentMonthDaysFinal(){var d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate();}
function workVisibleRowsFinal(){
 var rows=db.workCalendar||[];
 if(role==='employee'||role==='sales')rows=rows.filter(function(w){return w.emp===emp().id;});
 if(role==='client')rows=rows.filter(function(w){return w.client===client().id;});
 if(role==='manager')rows=rows.filter(function(w){var e=db.employees.find(function(x){return x.id===w.emp;});return e&&e.branch==='BR-001';});
 return rows;
}
function wcSelectVal(id){var x=$(id);var val=x?String(x.value||''):'';return val.indexOf('|')>-1?val.split('|')[0]:val;}
function workCalendarFormFinal(){
 modalOpen('Create Client Work Calendar Task',
 '<div class="formgrid3">'+
 sel('Client','wcClientFinal',clientOptionsScopedFinal())+
 sel('Employee','wcEmpFinal',empOptionsScopedFinal())+
 sel('Service','wcServiceFinal',calendarServicesFinal())+
 inp('Work Date','wcDateFinal','date',today())+
 inp('Topic / Work Title','wcTitleFinal','text','Social Media Post')+
 sel('Priority','wcPriorityFinal',['Normal','High','Urgent'])+
 '</div>'+area('Work Details / Instructions','wcDetailsFinal')+
 '<br><button class="btn" id="saveWorkCalendarFinal" type="button">Save & Auto Assign Task</button>',
 function(){
   $('saveWorkCalendarFinal').onclick=function(){
     var w={id:uid('WC'),client:wcSelectVal('wcClientFinal'),emp:wcSelectVal('wcEmpFinal'),service:v('wcServiceFinal'),date:v('wcDateFinal')||today(),title:v('wcTitleFinal')||v('wcServiceFinal'),priority:v('wcPriorityFinal'),details:v('wcDetailsFinal'),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
     db.workCalendar.push(w);
     db.tasks.push({id:uid('TSK'),title:w.service+' - '+w.title,client:w.client,assignedTo:w.emp,deadline:w.date,priority:w.priority,status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     pushRoleNotificationFinal('Task','New calendar task assigned: '+w.title,{target:'emp',emp:w.emp,client:w.client});
     save();log('Smart calendar work assigned: '+w.title);modalClose();renderWorkCalendar();
   };
 });
}
function autoGenerateMonthlyChartFinal(){
 modalOpen('Auto Generate Monthly Work Chart',
 '<div class="formgrid3">'+
 sel('Client','agClientFinal',clientOptionsScopedFinal())+
 sel('Default Employee','agEmpFinal',empOptionsScopedFinal())+
 inp('Start Date','agStartFinal','date',today())+
 '</div><div class="service-chip-list">'+calendarServicesFinal().map(function(s,i){return '<label class="service-chip"><input type="checkbox" class="agSvcFinal" value="'+s+'" '+(i<8?'checked':'')+'> '+s+'</label>';}).join('')+'</div><br><button class="btn" id="generateChartFinal" type="button">Generate Calendar & Assign Tasks</button>',
 function(){
   $('generateChartFinal').onclick=function(){
     var clientId=wcSelectVal('agClientFinal'), empId=wcSelectVal('agEmpFinal'), start=new Date(v('agStartFinal')||today());
     var services=[].slice.call(document.querySelectorAll('.agSvcFinal:checked')).map(function(x){return x.value;});
     if(!services.length){alert('Select at least one service');return;}
     services.forEach(function(s,i){
       var d=new Date(start); d.setDate(start.getDate()+i*3);
       var date=d.toISOString().slice(0,10);
       var w={id:uid('WC'),client:clientId,emp:empId,service:s,date:date,title:s,priority:'Normal',details:'Auto generated monthly work for '+clientName(clientId),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
       db.workCalendar.push(w);
       db.tasks.push({id:uid('TSK'),title:s+' - '+clientName(clientId),client:clientId,assignedTo:empId,deadline:date,priority:'Normal',status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     });
     db.notifications.unshift('Monthly work calendar generated for '+clientName(clientId));
     save();log('Monthly work chart generated');modalClose();renderWorkCalendar();
   };
 });
}
function calendarStatusActionFinal(id,st){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 w.status=st; if(st==='Working')w.startAt=fmt(); if(st==='Submitted')w.submittedAt=fmt(); if(st==='Completed')w.completedAt=fmt();
 var t=db.tasks.find(function(x){return x.fromCalendar===id;}); if(t){t.status=(st==='Completed'||st==='Submitted')?'Completed':st;}
 save();renderWorkCalendar();
}
function calendarSubmitFormFinal(id){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Submit Work - '+w.title,
 '<div class="calendar-submit-box"><b>'+w.service+'</b><br>'+clientName(w.client)+' • '+w.date+'</div>'+
 area('Submission / Work Link / Caption / Topic','wcSubmitFinal')+
 area('Client Approval Note / Feedback','wcFeedbackFinal')+
 area('Result / GMB Keyword / Campaign Result','wcResultFinal')+
 '<br><button class="btn" id="submitWorkFinalBtn" type="button">Submit Work</button> <button class="btn secondary" id="sendApprovalFinalBtn" type="button">Send Client Approval</button>',
 function(){
   $('wcSubmitFinal').value=w.submission||'';$('wcFeedbackFinal').value=w.feedback||'';$('wcResultFinal').value=w.result||'';
   $('submitWorkFinalBtn').onclick=function(){w.submission=v('wcSubmitFinal');w.feedback=v('wcFeedbackFinal');w.result=v('wcResultFinal');w.status='Submitted';w.submittedAt=fmt();pushRoleNotificationFinal('Task','Work submitted: '+w.title,{target:'managerBranch',branch:(db.employees.find(function(e){return e.id===w.emp;})||{}).branch,client:w.client});save();modalClose();renderWorkCalendar();};
   $('sendApprovalFinalBtn').onclick=function(){w.submission=v('wcSubmitFinal');w.feedback=v('wcFeedbackFinal');w.result=v('wcResultFinal');w.status='Approval';w.approvalAt=fmt();pushRoleNotificationFinal('Client','Client approval requested: '+w.title,{target:'client',client:w.client});save();modalClose();renderWorkCalendar();};
 });
}
function calendarDetailFinal(id){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Work Calendar Detail',
 '<div class="grid2"><div class="card"><h3>'+w.title+'</h3><p><b>Client:</b> '+clientName(w.client)+'</p><p><b>Employee:</b> '+empName(w.emp)+'</p><p><b>Service:</b> '+w.service+'</p><p><b>Date:</b> '+w.date+'</p><p><b>Status:</b> '+badge(w.status)+'</p></div><div class="card"><h3>Submission / Results</h3><p><b>Submission:</b><br>'+(w.submission||'-')+'</p><p><b>Feedback:</b><br>'+(w.feedback||'-')+'</p><p><b>Result:</b><br>'+(w.result||'-')+'</p></div></div>');
}
function renderWorkCalendar(){
 var rows=workVisibleRowsFinal();
 var canManage=(role==='super'||role==='manager');
 var days=currentMonthDaysFinal(), now=new Date(), y=now.getFullYear(), m=String(now.getMonth()+1).padStart(2,'0');
 var calendar='';
 for(var d=1;d<=days;d++){
   var date=y+'-'+m+'-'+String(d).padStart(2,'0');
   var dayRows=rows.filter(function(w){return w.date===date;});
   calendar+='<div class="day-card"><div class="day-num">'+d+'</div>'+dayRows.slice(0,5).map(function(w){return '<span class="work-pill '+w.status+'" data-wid="'+w.id+'"><b>'+w.service+'</b><br>'+clientName(w.client)+'<br><small>'+empName(w.emp)+' • '+w.status+'</small></span>';}).join('')+'</div>';
 }
 set('sec_workcalendar','<div class="calendar-hero"><h2>Smart Work Calendar & Auto Task Assignment</h2><p>Client-wise monthly working chart, employee auto task assignment, submission, client approval, feedback and campaign/GMB result tracking.</p></div>'+
 '<div class="calendar-toolbar">'+(canManage?'<button class="btn" id="addCalendarWorkFinal" type="button">+ Add Work</button><button class="btn secondary" id="autoGenerateChartFinal" type="button">Auto Generate Monthly Chart</button>':'')+'<button class="btn secondary" id="calendarRefreshFinal" type="button">Refresh</button></div>'+
 '<div class="grid4">'+kpi('Total Work',rows.length,'calendar items')+kpi('Pending',rows.filter(function(w){return w.status==='Pending';}).length,'assigned')+kpi('Submitted',rows.filter(function(w){return w.status==='Submitted'||w.status==='Approval';}).length,'approval')+kpi('Completed',rows.filter(function(w){return w.status==='Completed';}).length,'done')+'</div><br>'+
 '<div class="card"><h3>Monthly Work Chart</h3><div class="month-grid">'+calendar+'</div></div><br>'+
 '<div class="card"><h3>Work List</h3>'+table(rows,['Date','Client','Employee','Service','Status','Action'],function(w){var actions='<button class="btn secondary wcDetailFinal" data-id="'+w.id+'" type="button">View</button> ';if(role==='employee'||role==='sales'||role==='manager'||role==='super'){actions+='<button class="btn green wcStartFinal" data-id="'+w.id+'" type="button">Start</button> <button class="btn wcSubmitBtnFinal" data-id="'+w.id+'" type="button">Submit</button> ';}if(canManage){actions+='<button class="btn secondary wcDoneFinal" data-id="'+w.id+'" type="button">Complete</button>';}return '<tr><td>'+w.date+'</td><td>'+clientName(w.client)+'</td><td>'+empName(w.emp)+'</td><td><b>'+w.service+'</b><br><span class="small">'+w.title+'</span></td><td>'+badge(w.status)+'</td><td>'+actions+'</td></tr>';})+'</div>');
 if($('addCalendarWorkFinal'))$('addCalendarWorkFinal').onclick=workCalendarFormFinal;
 if($('autoGenerateChartFinal'))$('autoGenerateChartFinal').onclick=autoGenerateMonthlyChartFinal;
 if($('calendarRefreshFinal'))$('calendarRefreshFinal').onclick=renderWorkCalendar;
 document.querySelectorAll('.work-pill,.wcDetailFinal').forEach(function(b){b.onclick=function(){calendarDetailFinal(b.dataset.wid||b.dataset.id);};});
 document.querySelectorAll('.wcStartFinal').forEach(function(b){b.onclick=function(){calendarStatusActionFinal(b.dataset.id,'Working');};});
 document.querySelectorAll('.wcDoneFinal').forEach(function(b){b.onclick=function(){calendarStatusActionFinal(b.dataset.id,'Completed');};});
 document.querySelectorAll('.wcSubmitBtnFinal').forEach(function(b){b.onclick=function(){calendarSubmitFormFinal(b.dataset.id);};});
}
renders.workcalendar=renderWorkCalendar;


function inp(l,id,type,val){return'<div><label>'+l+'</label><input id="'+id+'" type="'+(type||'text')+'" value="'+(val||'')+'"></div>';} function area(l,id){return'<div style="margin-top:12px"><label>'+l+'</label><textarea id="'+id+'"></textarea></div>';} function sel(l,id,opts){return'<div><label>'+l+'</label><select id="'+id+'">'+opts.map(function(o){var p=String(o).split('|');return'<option value="'+o+'">'+(p.slice(1).join('|')||o)+'</option>';}).join('')+'</select></div>';} function v(id){return $(id)?$(id).value:'';} function set(id,html){$(id).innerHTML=html;} function modalOpen(t,b,after){document.body.classList.add('modal-open');$('modalTitle').textContent=t;$('modalBody').innerHTML=b;$('modal').classList.add('show');if(after)after();} function modalClose(){document.body.classList.remove('modal-open');document.body.classList.remove('announcement-modal-open');try{restoreAnnouncementButtonFinal();}catch(e){}$('modal').classList.remove('show');} function debounceV30(fn,delay){var t;return function(){var a=arguments,ctx=this;clearTimeout(t);t=setTimeout(function(){fn.apply(ctx,a);},delay||150);};}
function searchAll(q){if(q.length<2)return;var all=db.employees.map(function(e){return'Employee: '+e.name;}).concat(db.clients.map(function(c){return'Client: '+c.name;}),db.tasks.map(function(t){return'Task: '+t.title;})).filter(function(x){return x.toLowerCase().indexOf(q.toLowerCase())>-1;});$('topLine').textContent=all[0]?'Search: '+all.slice(0,3).join(' | '):'No result found';}

function applyThemeFinal(mode){
 var m=mode||localStorage.getItem('fdProfileSettings3DFinalTheme')||'light';
 document.body.classList.toggle('dark',m==='dark');
 localStorage.setItem('fdProfileSettings3DFinalTheme',m);
 var btn=$('themeBtn');
 if(btn){btn.innerHTML=(m==='dark'?'☀️ Light Mode':'🌙 Dark Mode');btn.classList.add('theme-toggle-active');}
 var btn2=$('mode2');
 if(btn2){btn2.textContent=(m==='dark'?'Light Mode':'Dark Mode');}
}
function toggleTheme(){
 var isDark=document.body.classList.contains('dark');
 applyThemeFinal(isDark?'light':'dark');
}

function doLogin(r,e){
 if(r&&e){$('loginRole').value=r;$('loginEmail').value=e;$('loginPass').value='';}
 var rr=$('loginRole').value,ee=$('loginEmail').value.trim(),pp=$('loginPass').value;
 var u=db.users.find(function(x){return x.role===rr&&x.email===ee&&x.pass===pp&&x.status!=='Disabled';});
 if(!u){alert('Wrong login. ');return;}
 role=u.role;email=u.email;
 localStorage.setItem('fdProfileSettings3DFinalRole',role);
 localStorage.setItem('fdProfileSettings3DFinalEmail',email);
 document.body.classList.add('app-logged-in');
 $('loginScreen').style.setProperty('display','none','important');
 $('loginScreen').style.setProperty('visibility','hidden','important');
 $('appScreen').style.setProperty('display','block','important');
 try{if(typeof mobileSetVisible==='function')mobileSetVisible(true);}catch(e){}
 renderApp();
 log(u.name+' logged in');
 // location tracking runs in background and never blocks dashboard
 try{
   if(typeof captureLocation==='function'){
     captureLocation(function(loc){
       try{if(typeof recordLoginStatus==='function')recordLoginStatus('login',u,loc);}catch(e){}
     });
   }
 }catch(e){}
}
function logout(){
 var u=user();
 try{if(typeof captureLocation==='function'){captureLocation(function(loc){try{if(typeof recordLoginStatus==='function')recordLoginStatus('logout',u,loc);}catch(e){}});}}catch(e){}
 try{log(u.name+' logged out');}catch(e){}
 localStorage.removeItem('fdProfileSettings3DFinalRole');
 localStorage.removeItem('fdProfileSettings3DFinalEmail');
 document.body.classList.remove('app-logged-in');
 $('appScreen').style.setProperty('display','none','important');
 $('loginScreen').style.setProperty('display','flex','important');
 $('loginScreen').style.setProperty('visibility','visible','important');
 try{if(typeof mobileSetVisible==='function')mobileSetVisible(false);}catch(e){}
}
function forgot(){modalOpen('Forgot Password','<p>Demo password: <b></b></p><button class="btn" id="okForgot">OK</button>',function(){$('okForgot').onclick=modalClose;});} function toggleTheme(){document.body.classList.toggle('dark');localStorage.setItem('fdProfileSettings3DFinalTheme',document.body.classList.contains('dark')?'dark':'light');}


function mobSvg(name){
 var icons={
  dashboard:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"></path><path d="M5 10v10h14V10"></path><path d="M9 20v-6h6v6"></path></svg>',
  tasks:'<svg viewBox="0 0 24 24"><path d="M9 11l2 2 4-4"></path><path d="M5 4h14v16H5z"></path><path d="M8 7h8"></path></svg>',
  attendance:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v5l3 2"></path></svg>',
  payroll:'<svg viewBox="0 0 24 24"><path d="M4 7h16v10H4z"></path><path d="M8 7V5h8v2"></path><circle cx="12" cy="12" r="2"></circle></svg>',
  reports:'<svg viewBox="0 0 24 24"><path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M8 16v-5"></path><path d="M12 16V8"></path><path d="M16 16v-3"></path></svg>',
  employees:'<svg viewBox="0 0 24 24"><path d="M16 11a4 4 0 1 0-8 0"></path><path d="M4 21a8 8 0 0 1 16 0"></path><path d="M18 8a3 3 0 0 1 3 3"></path></svg>',
  clients:'<svg viewBox="0 0 24 24"><path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"></path><path d="M2 21a6 6 0 0 1 12 0"></path><path d="M16 7h6"></path><path d="M19 4v6"></path></svg>',
  sales:'<svg viewBox="0 0 24 24"><path d="M4 19l6-6 4 4 6-8"></path><path d="M14 9h6v6"></path></svg>',
  invoices:'<svg viewBox="0 0 24 24"><path d="M7 3h10v18l-2-1-2 1-2-1-2 1-2-1z"></path><path d="M9 8h6"></path><path d="M9 12h6"></path><path d="M9 16h4"></path></svg>',
  settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V20h-3v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 14H3v-3h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 2-2 .1.1A1.7 1.7 0 0 0 8.4 6a1.7 1.7 0 0 0 1-1.6V4h3v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H21v3h-.2a1.7 1.7 0 0 0-1.4 1z"></path></svg>',
  leave:'<svg viewBox="0 0 24 24"><path d="M7 3h10v4H7z"></path><path d="M6 7h12v14H6z"></path><path d="M9 12h6"></path><path d="M9 16h4"></path></svg>'
 };
 return icons[name]||icons.dashboard;
}

function mobileItemsForRole(){
 var map={
  super:[['dashboard','dashboard','Home'],['employees','employees','Staff'],['clients','clients','Clients'],['payroll','payroll','Payroll'],['reports','reports','Reports']],
  manager:[['dashboard','dashboard','Home'],['tasks','tasks','Tasks'],['attendance','attendance','Punch'],['payroll','payroll','Payroll'],['reports','reports','Reports']],
  employee:[['dashboard','dashboard','Home'],['tasks','tasks','Tasks'],['attendance','attendance','Punch'],['leave','leave','Leave'],['payroll','payroll','Payroll']],
  sales:[['dashboard','dashboard','Home'],['sales','sales','Sales'],['tasks','tasks','Tasks'],['attendance','attendance','Punch'],['payroll','payroll','Pay']],
  client:[['dashboard','dashboard','Home'],['tasks','tasks','Work'],['invoices','invoices','Invoice'],['reports','reports','Report'],['settings','settings','Profile']]
 };
 return map[role]||map.super;
}
function renderMobileFooter(active){
 var bottom=document.getElementById('mobileBottomNav');
 if(!bottom)return;
 var items=mobileItemsForRole();
 bottom.style.setProperty('--nav-count',items.length);
 bottom.innerHTML=items.map(function(it){
   return '<button data-mob="'+it[0]+'" class="'+(it[0]===active?'mob-active':'')+'"><div class="ico">'+mobSvg(it[1])+'</div><span>'+it[2]+'</span></button>';
 }).join('');
 bottom.querySelectorAll('button[data-mob]').forEach(function(btn){
   btn.onclick=function(){
     openSection(btn.dataset.mob);
     renderMobileFooter(btn.dataset.mob);
     var side=document.querySelector('.sidebar');
     if(side)side.classList.remove('mobile-open');
   };
 });
}

function mobileSetVisible(show){
 var ids=['mobileBottomNav','mobileFab','mobileFabMenu'];
 ids.forEach(function(id){var x=document.getElementById(id);if(x){x.classList.toggle('hide-on-login',!show);}});
}


function renderMobileFabMenu(){
 var menu=document.getElementById('mobileFabMenu');
 if(!menu)return;
 var allowed=(menus[role]||[]);
 var quick=[
   ['tasks','Task / Work'],
   ['attendance','Attendance'],
   ['expenses','Expense'],
   ['invoices','Invoice'],
   ['payroll','Payroll'],
   ['reports','Reports'],
   ['settings','Profile']
 ].filter(function(x){return allowed.indexOf(x[0])>-1;});
 menu.innerHTML=quick.map(function(x){return '<button data-quick="'+x[0]+'">'+x[1]+'</button>';}).join('');
 menu.querySelectorAll('button[data-quick]').forEach(function(btn){
   btn.onclick=function(){
     menu.classList.remove('show');
     openSection(btn.dataset.quick);
     renderMobileFooter(btn.dataset.quick);
   };
 });
}

function setupMobileApp(){
 mobileSetVisible(document.getElementById('appScreen')&&document.getElementById('appScreen').style.display==='block');
 renderMobileFooter('dashboard');
 var fab=document.getElementById('mobileFab'), menu=document.getElementById('mobileFabMenu');
 if(fab&&menu){
   renderMobileFabMenu();
   fab.onclick=function(){menu.classList.toggle('show');};
 }
 var menuBtn=document.getElementById('mobileMenuBtn'), side=document.querySelector('.sidebar');
 if(menuBtn&&side){
   menuBtn.onclick=function(){side.classList.toggle('mobile-open');};
 }
 if('serviceWorker' in navigator){
   window.addEventListener('load',function(){navigator.serviceWorker.register('service-worker.js').catch(function(){});});
 }
}


function loginRoleAutoFillV26(){
 var map={super:'super@company.com',manager:'manager@branch.com',employee:'employee@company.com',sales:'sales@company.com',client:'client@tech.com'};
 if($('loginRole')&&$('loginEmail')){$('loginRole').onchange=function(){$('loginEmail').value=map[$('loginRole').value]||'super@company.com';$('loginPass').value='';};}
}


function setupFinalRoleCards(){
 var cards=document.querySelectorAll('.role-card');
 var emailMap={super:'super@company.com',manager:'manager@branch.com',employee:'employee@company.com',sales:'sales@company.com',client:'client@tech.com'};
 cards.forEach(function(card){
   card.onclick=function(ev){
     ev.preventDefault();
     cards.forEach(function(c){c.classList.remove('active');});
     card.classList.add('active');
     var r=card.dataset.r;
     if($('loginRole'))$('loginRole').value=r;
     if($('loginEmail'))$('loginEmail').value=emailMap[r]||card.dataset.e||'super@company.com';
     if($('loginPass'))$('loginPass').value='';
   };
 });
 if($('loginRole')){$('loginRole').onchange=function(){
   var r=$('loginRole').value;
   if($('loginEmail'))$('loginEmail').value=emailMap[r]||'super@company.com';
   cards.forEach(function(c){c.classList.toggle('active',c.dataset.r===r);});
 };}
 if($('togglePass')){$('togglePass').onclick=function(){var p=$('loginPass');p.type=p.type==='password'?'text':'password';this.textContent=p.type==='password'?'Show':'Hide';};}
}

function init(){applyThemeFinal(localStorage.getItem('fdProfileSettings3DFinalTheme')||'light');
 ['loginLogoA','loginLogoB','sideLogo'].forEach(function(id){if($(id))$(id).src=LOGO;});
 var emailMap={super:'super@company.com',manager:'manager@branch.com',employee:'employee@company.com',sales:'sales@company.com',client:'client@tech.com'};
 function selectRole(r){
   if($('loginRole'))$('loginRole').value=r;
   if($('loginEmail'))$('loginEmail').value=emailMap[r]||'super@company.com';
   if($('loginPass'))$('loginPass').value='';
   document.querySelectorAll('.role-card').forEach(function(c){c.classList.toggle('active',c.dataset.r===r);});
 }
 if($('loginBtn'))$('loginBtn').onclick=function(ev){ev.preventDefault();doLogin();};
 if($('forgotLink'))$('forgotLink').onclick=function(e){e.preventDefault();forgot();};
 if($('togglePass'))$('togglePass').onclick=function(e){e.preventDefault();var p=$('loginPass');p.type=p.type==='password'?'text':'password';this.textContent=p.type==='password'?'Show':'Hide';};
 if($('logoutBtn'))$('logoutBtn').onclick=logout;
 if($('themeBtn'))$('themeBtn').onclick=toggleTheme;applyThemeFinal(localStorage.getItem('fdProfileSettings3DFinalTheme')||'light');
 if($('notificationBtn'))$('notificationBtn').onclick=function(){openSection('notifications');};
 if($('modalClose'))$('modalClose').onclick=modalClose;
 if($('searchInput'))$('searchInput').oninput=function(e){searchAll(e.target.value);};
 document.querySelectorAll('.role-card').forEach(function(b){b.onclick=function(e){e.preventDefault();selectRole(b.dataset.r);};});
 document.querySelectorAll('.demoBtn').forEach(function(b){b.onclick=function(e){e.preventDefault();selectRole(b.dataset.r);};});
 if($('loginRole'))$('loginRole').onchange=function(){selectRole($('loginRole').value);};
 selectRole(($('loginRole')&&$('loginRole').value)||'super');
 if(localStorage.getItem('fdProfileSettings3DFinalRole')&&localStorage.getItem('fdProfileSettings3DFinalEmail')){
   role=localStorage.getItem('fdProfileSettings3DFinalRole');email=localStorage.getItem('fdProfileSettings3DFinalEmail');
   document.body.classList.add('app-logged-in');$('loginScreen').style.setProperty('display','none','important');$('loginScreen').style.setProperty('visibility','hidden','important');$('appScreen').style.setProperty('display','block','important');
   try{if(typeof mobileSetVisible==='function')mobileSetVisible(true);}catch(e){}
   renderApp();
 }else{
   try{if(typeof mobileSetVisible==='function')mobileSetVisible(false);}catch(e){}
 }
}
document.addEventListener('DOMContentLoaded',function(){init();try{setTimeout(setupMobileApp,100);}catch(e){}});

/* HARD FIX: Announcement button event delegation */
function hardAnnouncementTargetTextFinal(a){
 if(!a)return '-';
 if(a.target==='all')return 'All';
 if(a.target==='allEmployees')return 'All Employees';
 if(a.target==='allClients')return 'All Clients';
 if(a.target==='allBranches')return 'All Branches';
 if(a.target==='branch')return 'Branch - '+branchName(a.branch);
 if(a.target==='selectedEmployee')return 'Employee - '+empName(a.employee);
 if(a.target==='selectedClient')return 'Client - '+clientName(a.client);
 return a.target||'-';
}
function hardOpenAnnouncementFormFinal(){document.body.classList.add('announcement-modal-open');var annBtn=document.getElementById('addAnnBtn');if(annBtn){annBtn.style.setProperty('display','none','important');}
 var branchOptions=(db.branches||[]).map(function(b){return b.id+'|'+b.name;});
 var empOptions=(db.employees||[]).map(function(e){return e.id+'|'+e.name+' - '+branchName(e.branch);});
 var clientOptions=(db.clients||[]).map(function(c){return c.id+'|'+c.name;});
 if(!branchOptions.length)branchOptions=['none|No Branch'];
 if(!empOptions.length)empOptions=['none|No Employee'];
 if(!clientOptions.length)clientOptions=['none|No Client'];
 modalOpen('Create Announcement',
 '<div class="formgrid3">'+
 sel('Type','annTypeFinal',['Holiday','Notice','WFH','Important'])+
 inp('Title','annTitleFinal','text','Important Notice')+
 inp('Show on Top Till','annExpireFinal','datetime-local')+
 sel('Target Audience','annTargetFinal',['all|All','allEmployees|All Employees','allClients|All Clients','allBranches|All Branches','branch|Selected Branch','selectedEmployee|Selected Employee','selectedClient|Selected Client'])+
 sel('Branch','annBranchFinal',branchOptions)+
 sel('Employee','annEmpFinal',empOptions)+
 sel('Client','annClientFinal',clientOptions)+
 '</div>'+area('Message','annMsgFinal')+
 '<div class="notice" style="margin-top:12px">Publish karne ke baad announcement selected users ke dashboard top, notifications aur announcement list me show hogi.</div>'+
 '<br><button class="btn" id="saveAnnFinal" type="button">Publish Announcement</button>',
 function(){
   var btn=$('saveAnnFinal');
   if(btn){
     btn.onclick=function(ev){
       if(ev)ev.preventDefault();
       var target=selectValueBeforePipe('annTargetFinal')||'all';
       var a={
         id:uid('ANN'),
         type:v('annTypeFinal')||'Notice',
         title:v('annTitleFinal')||'Announcement',
         message:v('annMsgFinal')||'Please check this announcement.',
         target:target,
         branch:selectValueBeforePipe('annBranchFinal'),
         employee:selectValueBeforePipe('annEmpFinal'),
         client:selectValueBeforePipe('annClientFinal'),
         expireAt:v('annExpireFinal'),
         by:user().name,
         createdAt:fmt(),
         createdAtRaw:new Date().toISOString()
       };
       if(!db.announcements)db.announcements=[];if(!db.workCalendar)db.workCalendar=[];
       db.announcements.unshift(a);
       db.notifications.unshift('Announcement: '+a.title);
       save();
       try{log('Announcement published: '+a.title);}catch(e){}
       modalClose();document.body.classList.remove('announcement-modal-open');
       alert('Announcement Published Successfully');
       openSection('dashboard');
     };
   }
 });
}
document.addEventListener('click',function(ev){
 var t=ev.target;
 if(!t)return;
 if(t.id==='addAnnBtn' || (t.closest && t.closest('#addAnnBtn'))){
   ev.preventDefault();
   ev.stopPropagation();
   hardOpenAnnouncementFormFinal();
 }
});


function restoreAnnouncementButtonFinal(){
 var btn=document.getElementById('addAnnBtn');
 if(btn){btn.style.removeProperty('display');btn.style.removeProperty('visibility');btn.style.removeProperty('opacity');btn.style.removeProperty('pointer-events');}
}


/* FINAL MODAL CLOSE RESTORE */
document.addEventListener('click',function(ev){
 var t=ev.target;
 if(t && (t.id==='modalClose' || (t.closest && t.closest('#modalClose')))){
   document.body.classList.remove('announcement-modal-open');
   document.body.classList.remove('modal-open');
   try{restoreAnnouncementButtonFinal();}catch(e){}
 }
});



/* SMART WORK CALENDAR WORKING FINAL */
function ensureSmartCalendarFinal(){
 labels.workcalendar='Smart Work Calendar';
 icons.workcalendar='📅';
 ['super','manager','employee','sales','client'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('workcalendar')===-1){
     var pos=menus[r].indexOf('tasks');
     if(pos<0)pos=1;
     menus[r].splice(pos,0,'workcalendar');
   }
 });
 if(!db.workCalendar)db.workCalendar=[];
 if(!document.getElementById('sec_workcalendar')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');
   div.className='section';
   div.id='sec_workcalendar';
   main.appendChild(div);
 }
 renders.workcalendar=renderWorkCalendarFinal2;
}
function wcValFinal2(id){var x=$(id);var val=x?String(x.value||''):'';return val.indexOf('|')>-1?val.split('|')[0]:val;}
function wcServicesFinal2(){return ['Social Media Post','Reel / Video','Story','Website SEO','Blog Upload','GMB Work','Campaign','WhatsApp Marketing','Local Listing','Review Card','NFC Card','Website Update','Keyword Report','Monthly Report','Custom Service'];}
function wcRowsFinal2(){
 var rows=db.workCalendar||[];
 if(role==='employee'||role==='sales')rows=rows.filter(function(w){return w.emp===emp().id;});
 if(role==='client')rows=rows.filter(function(w){return w.client===client().id;});
 if(role==='manager')rows=rows.filter(function(w){var e=db.employees.find(function(x){return x.id===w.emp;});return e&&e.branch==='BR-001';});
 return rows;
}
function wcMonthDaysFinal2(){var d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate();}
function addWorkCalendarFinal2(){hideCalendarActionButtonsFinal();
 modalOpen('Add Work Calendar Task',
 '<div class="formgrid3">'+
 sel('Client','wcClientF2',clientOptionsScopedFinal())+
 sel('Employee','wcEmpF2',empOptionsScopedFinal())+
 sel('Service','wcServiceF2',wcServicesFinal2())+
 inp('Work Date','wcDateF2','date',today())+
 inp('Topic / Work Title','wcTitleF2','text','Social Media Post')+
 sel('Priority','wcPriorityF2',['Normal','High','Urgent'])+
 '</div>'+area('Work Details / Instructions','wcDetailsF2')+
 '<br><button class="btn" id="saveWorkCalendarFinal2" type="button">Save & Auto Assign Task</button>',
 function(){
   $('saveWorkCalendarFinal2').onclick=function(){
     var w={id:uid('WC'),client:wcValFinal2('wcClientF2'),emp:wcValFinal2('wcEmpF2'),service:v('wcServiceF2'),date:v('wcDateF2')||today(),title:v('wcTitleF2')||v('wcServiceF2'),priority:v('wcPriorityF2'),details:v('wcDetailsF2'),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
     db.workCalendar.push(w);
     db.tasks.push({id:uid('TSK'),title:w.service+' - '+w.title,client:w.client,assignedTo:w.emp,deadline:w.date,priority:w.priority,status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     pushRoleNotificationFinal('Task','New Smart Work Calendar task assigned: '+w.title,{target:'emp',emp:w.emp,client:w.client});
     save(); log('Smart Work Calendar task assigned: '+w.title); modalClose(); restoreCalendarActionButtonsFinal(); renderWorkCalendarFinal2();
   };
 });
}
function autoGenerateCalendarFinal2(){hideCalendarActionButtonsFinal();
 modalOpen('Auto Generate Monthly Client Work Chart',
 '<div class="formgrid3">'+
 sel('Client','agClientF2',clientOptionsScopedFinal())+
 sel('Default Employee','agEmpF2',empOptionsScopedFinal())+
 inp('Start Date','agStartF2','date',today())+
 '</div><div class="service-chip-list-final">'+wcServicesFinal2().map(function(s,i){return '<label class="service-chip-final"><input type="checkbox" class="agSvcF2" value="'+s+'" '+(i<10?'checked':'')+'> '+s+'</label>';}).join('')+'</div><br><button class="btn" id="generateChartFinal2" type="button">Generate Calendar & Assign Tasks</button>',
 function(){
   $('generateChartFinal2').onclick=function(){
     var clientId=wcValFinal2('agClientF2'), empId=wcValFinal2('agEmpF2'), start=new Date(v('agStartF2')||today());
     var services=[].slice.call(document.querySelectorAll('.agSvcF2:checked')).map(function(x){return x.value;});
     if(!services.length){alert('Select at least one service');return;}
     services.forEach(function(s,i){
       var d=new Date(start); d.setDate(start.getDate()+i*2);
       var date=d.toISOString().slice(0,10);
       var w={id:uid('WC'),client:clientId,emp:empId,service:s,date:date,title:s,priority:'Normal',details:'Auto generated monthly work for '+clientName(clientId),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
       db.workCalendar.push(w);
       db.tasks.push({id:uid('TSK'),title:s+' - '+clientName(clientId),client:clientId,assignedTo:empId,deadline:date,priority:'Normal',status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     });
     db.notifications.unshift('Monthly Smart Work Calendar generated for '+clientName(clientId));
     save(); log('Smart Work Calendar monthly chart generated'); modalClose(); restoreCalendarActionButtonsFinal(); renderWorkCalendarFinal2();
   };
 });
}
function calendarSubmitFinal2(id){hideCalendarActionButtonsFinal();
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Submit Work - '+w.title,
 '<div class="calendar-submit-box-final"><b>'+w.service+'</b><br>'+clientName(w.client)+' • '+w.date+'</div>'+
 area('Submission / Work Link / Caption / Topic','wcSubmitF2')+
 area('Client Approval Note / Feedback','wcFeedbackF2')+
 area('Result / GMB Keyword / Campaign Result','wcResultF2')+
 '<br><button class="btn" id="submitWorkFinal2" type="button">Submit Work</button> <button class="btn secondary" id="sendApprovalFinal2" type="button">Send Client Approval</button>',
 function(){
   $('wcSubmitF2').value=w.submission||''; $('wcFeedbackF2').value=w.feedback||''; $('wcResultF2').value=w.result||'';
   $('submitWorkFinal2').onclick=function(){w.submission=v('wcSubmitF2');w.feedback=v('wcFeedbackF2');w.result=v('wcResultF2');w.status='Submitted';w.submittedAt=fmt();pushRoleNotificationFinal('Task','Work submitted: '+w.title,{target:'managerBranch',branch:(db.employees.find(function(e){return e.id===w.emp;})||{}).branch,client:w.client});save();modalClose();restoreCalendarActionButtonsFinal();renderWorkCalendarFinal2();};
   $('sendApprovalFinal2').onclick=function(){w.submission=v('wcSubmitF2');w.feedback=v('wcFeedbackF2');w.result=v('wcResultF2');w.status='Approval';w.approvalAt=fmt();pushRoleNotificationFinal('Client','Client approval requested: '+w.title,{target:'client',client:w.client});save();modalClose();restoreCalendarActionButtonsFinal();renderWorkCalendarFinal2();};
 });
}
function wcSetStatusFinal2(id,st){
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 w.status=st; if(st==='Working')w.startAt=fmt(); if(st==='Completed')w.completedAt=fmt();
 var t=db.tasks.find(function(x){return x.fromCalendar===id;}); if(t)t.status=(st==='Completed'||st==='Submitted')?'Completed':st;
 save(); renderWorkCalendarFinal2();
}
function wcDetailFinal2(id){hideCalendarActionButtonsFinal();
 var w=db.workCalendar.find(function(x){return x.id===id;}); if(!w)return;
 modalOpen('Work Calendar Detail',
 '<div class="grid2"><div class="card"><h3>'+w.title+'</h3><p><b>Client:</b> '+clientName(w.client)+'</p><p><b>Employee:</b> '+empName(w.emp)+'</p><p><b>Service:</b> '+w.service+'</p><p><b>Date:</b> '+w.date+'</p><p><b>Status:</b> '+badge(w.status)+'</p></div><div class="card"><h3>Submission / Results</h3><p><b>Submission:</b><br>'+(w.submission||'-')+'</p><p><b>Feedback:</b><br>'+(w.feedback||'-')+'</p><p><b>Result:</b><br>'+(w.result||'-')+'</p></div></div>');
}
function renderWorkCalendarFinal2(){
 ensureSmartCalendarFinal();
 var rows=wcRowsFinal2();
 var canManage=(role==='super'||role==='manager');
 var now=new Date(), y=now.getFullYear(), m=String(now.getMonth()+1).padStart(2,'0'), days=wcMonthDaysFinal2();
 var cal='';
 for(var d=1; d<=days; d++){
   var date=y+'-'+m+'-'+String(d).padStart(2,'0');
   var dayRows=rows.filter(function(w){return w.date===date;});
   cal+='<div class="day-card-final"><div class="day-num-final">'+d+'</div>'+dayRows.slice(0,5).map(function(w){return '<span class="work-pill-final '+w.status+'" data-wid="'+w.id+'"><b>'+w.service+'</b><br>'+clientName(w.client)+'<br><small>'+empName(w.emp)+' • '+w.status+'</small></span>';}).join('')+'</div>';
 }
 set('sec_workcalendar',
 '<div class="calendar-hero-final"><h2>Smart Work Calendar & Auto Task Assignment</h2><p>Client-wise monthly working chart, employee auto task assignment, submission, approval, feedback, campaign/GMB result tracking.</p></div>'+
 '<div class="calendar-actions-final">'+(canManage?'<button class="btn" id="addCalendarWorkFinal2" type="button">+ Add Work</button><button class="btn secondary" id="autoGenerateChartFinal2" type="button">Auto Generate Monthly Chart</button>':'')+'<button class="btn secondary" id="calendarRefreshFinal2" type="button">Refresh</button></div>'+
 '<div class="calendar-kpis-final"><div class="calendar-kpi-final">Total Work<b>'+rows.length+'</b></div><div class="calendar-kpi-final">Pending<b>'+rows.filter(function(w){return w.status==='Pending';}).length+'</b></div><div class="calendar-kpi-final">Submitted<b>'+rows.filter(function(w){return w.status==='Submitted'||w.status==='Approval';}).length+'</b></div><div class="calendar-kpi-final">Completed<b>'+rows.filter(function(w){return w.status==='Completed';}).length+'</b></div></div>'+
 '<div class="card"><h3>Monthly Work Chart</h3><div class="month-grid-final">'+cal+'</div></div><br>'+
 '<div class="card"><h3>Work List</h3>'+table(rows,['Date','Client','Employee','Service','Status','Action'],function(w){var actions='<button class="btn secondary wcDetailF2" data-id="'+w.id+'" type="button">View</button> ';if(role==='employee'||role==='sales'||role==='manager'||role==='super'){actions+='<button class="btn green wcStartF2" data-id="'+w.id+'" type="button">Start</button> <button class="btn wcSubmitF2" data-id="'+w.id+'" type="button">Submit</button> ';}if(canManage){actions+='<button class="btn secondary wcDoneF2" data-id="'+w.id+'" type="button">Complete</button>';}return '<tr><td>'+w.date+'</td><td>'+clientName(w.client)+'</td><td>'+empName(w.emp)+'</td><td><b>'+w.service+'</b><br><span class="small">'+w.title+'</span></td><td>'+badge(w.status)+'</td><td>'+actions+'</td></tr>';})+'</div>'
 );
 if($('addCalendarWorkFinal2'))$('addCalendarWorkFinal2').onclick=addWorkCalendarFinal2;
 if($('autoGenerateChartFinal2'))$('autoGenerateChartFinal2').onclick=autoGenerateCalendarFinal2;
 if($('calendarRefreshFinal2'))$('calendarRefreshFinal2').onclick=renderWorkCalendarFinal2;
 document.querySelectorAll('.work-pill-final,.wcDetailF2').forEach(function(b){b.onclick=function(){wcDetailFinal2(b.dataset.wid||b.dataset.id);};});
 document.querySelectorAll('.wcStartF2').forEach(function(b){b.onclick=function(){wcSetStatusFinal2(b.dataset.id,'Working');};});
 document.querySelectorAll('.wcDoneF2').forEach(function(b){b.onclick=function(){wcSetStatusFinal2(b.dataset.id,'Completed');};});
 document.querySelectorAll('.wcSubmitF2').forEach(function(b){b.onclick=function(){calendarSubmitFinal2(b.dataset.id);};});
}
document.addEventListener('click',function(ev){
 var t=ev.target && ev.target.closest ? ev.target.closest('[data-section="workcalendar"]') : null;
 if(t){
   ev.preventDefault();
   ensureSmartCalendarFinal();
   openSection('workcalendar');
   renderWorkCalendarFinal2();
 }
});
ensureSmartCalendarFinal();



function hideCalendarActionButtonsFinal(){
 document.body.classList.add('smart-calendar-modal-open');
 ['addCalendarWorkFinal2','autoGenerateChartFinal2','calendarRefreshFinal2'].forEach(function(id){
   var b=document.getElementById(id);
   if(b){b.style.setProperty('display','none','important');b.style.setProperty('visibility','hidden','important');}
 });
}
function restoreCalendarActionButtonsFinal(){
 document.body.classList.remove('smart-calendar-modal-open');
 ['addCalendarWorkFinal2','autoGenerateChartFinal2','calendarRefreshFinal2'].forEach(function(id){
   var b=document.getElementById(id);
   if(b){b.style.removeProperty('display');b.style.removeProperty('visibility');b.style.removeProperty('opacity');b.style.removeProperty('pointer-events');}
 });
}



/* Smart Calendar Modal Close Restore */
document.addEventListener('click',function(ev){
 var t=ev.target;
 if(t && (t.id==='modalClose' || (t.closest && t.closest('#modalClose')))){
   try{restoreCalendarActionButtonsFinal();}catch(e){}
 }
});



/* Smart Reminder Center */
function ensureRemindersFinal(){
 labels.reminders='Reminder Center';
 icons.reminders='🔔';
 ['super','manager','employee','sales','client'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('reminders')===-1){
     var pos=menus[r].indexOf('notifications');
     if(pos<0)pos=menus[r].length;
     menus[r].splice(pos,0,'reminders');
   }
 });
 if(!db.reminders)db.reminders=[];
 if(!document.getElementById('sec_reminders')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_reminders';main.appendChild(div);
 }
 renders.reminders=renderRemindersFinal;
}
function remValFinal(id){var x=$(id);var val=x?String(x.value||''):'';return val.indexOf('|')>-1?val.split('|')[0]:val;}
function reminderAppliesFinal(r){
 if(role==='super')return true;
 var u=user(), e=u.emp?db.employees.find(function(x){return x.id===u.emp;}):null, c=u.client?db.clients.find(function(x){return x.id===u.client;}):null;
 if(r.target==='self' && r.createdByEmail===u.email)return true;
 if(r.target==='all')return true;
 if(r.target==='allEmployees' && (role==='employee'||role==='sales'||role==='manager'))return true;
 if(r.target==='allClients' && role==='client')return true;
 if(r.target==='branch' && e && e.branch===r.branch)return true;
 if(r.target==='employee' && e && e.id===r.employee)return true;
 if(r.target==='client' && c && c.id===r.client)return true;
 return false;
}
function visibleRemindersFinal(){
 return (db.reminders||[]).filter(reminderAppliesFinal).sort(function(a,b){return new Date(a.dateTime)-new Date(b.dateTime);});
}
function isReminderOverdueFinal(r){
 return r.status!=='Completed' && new Date(r.dateTime)<new Date();
}
function isReminderTodayFinal(r){
 var d=new Date(r.dateTime), n=new Date();
 return d.toDateString()===n.toDateString();
}
function reminderFormFinal(){
 var empOpts=empOptionsScopedFinal();
 var clientOpts=clientOptionsScopedFinal();
 var branchOpts=branchOptionsScopedFinal();
 var targetOpts=scopedReminderTargetsFinal();
 var dt=new Date();dt.setHours(dt.getHours()+1);var val=dt.toISOString().slice(0,16);
 modalOpen('Create Smart Reminder',
 '<div class="formgrid3">'+
 sel('Reminder Type','remTypeF',['Meeting','Task','Follow-up','Client Payment','GST Return','ITR','Payroll','Attendance','Leave','Project Deadline','Website Renewal','Domain Renewal','GMB Update','SEO','Blog','Social Media Post','WhatsApp Campaign','Custom'])+
 inp('Title','remTitleF','text','Reminder')+
 inp('Date & Time','remDateF','datetime-local',val)+
 sel('Priority','remPriorityF',['Normal','High','Urgent','Low'])+
 sel('Repeat','remRepeatF',['One Time','Daily','Weekly','Monthly','Quarterly','Yearly'])+
 sel('Assign To','remTargetF',targetOpts)+
 (role==='super'||role==='manager'?sel('Branch','remBranchF',branchOpts):'')+
 (role==='super'||role==='manager'?sel('Employee','remEmpF',empOpts):'')+
 (role==='super'||role==='manager'?sel('Client','remClientF',clientOpts):'')+
 '</div>'+area('Reminder Details','remDetailsF')+
 '<br><button class="btn" id="saveReminderF" type="button">Save Reminder</button>',
 function(){
   $('saveReminderF').onclick=function(){
     var target=remValFinal('remTargetF')||'self';
     var empId=remValFinal('remEmpF'), clientId=remValFinal('remClientF'), branchId=remValFinal('remBranchF');
     if(role==='sales'||role==='employee'){target='self';empId=emp().id;branchId=emp().branch;}
     if(role==='client'){target='self';clientId=client().id;branchId=client().branch;}
     if(role==='manager'){
       var me=emp();branchId=me.branch;
       if(target==='employee' && !scopedEmployeesFinal().some(function(e){return e.id===empId;})){alert('You can assign reminder only to your branch employee');return;}
       if(target==='client' && !scopedClientsFinal().some(function(c){return c.id===clientId;})){alert('You can assign reminder only to your branch client');return;}
     }
     var r={id:uid('REM'),type:v('remTypeF'),title:v('remTitleF')||'Reminder',dateTime:v('remDateF'),priority:v('remPriorityF'),repeat:v('remRepeatF'),target:target,branch:branchId,employee:empId,client:clientId,details:v('remDetailsF'),status:'Pending',createdBy:user().name,createdByEmail:user().email,createdAt:fmt()};
     if(!r.dateTime){alert('Date & Time required');return;}
     db.reminders.unshift(r);
     if(typeof pushRoleNotificationFinal==='function'){
       var ntarget=(target==='employee'?'emp':(target==='client'?'client':(target==='branch'?'managerBranch':(target==='self'?(role==='client'?'client':(role==='sales'?'sales':'emp')):'super'))));
       pushRoleNotificationFinal('Reminder','Reminder set: '+r.title,{target:ntarget,emp:empId,client:clientId,branch:branchId});
     }
     save();log('Reminder created: '+r.title);modalClose();renderRemindersFinal();
   };
 });
}
function completeReminderFinal(id){
 var r=db.reminders.find(function(x){return x.id===id;}); if(!r)return;
 r.status='Completed';r.completedAt=fmt();r.completedBy=user().name;save();renderRemindersFinal();
}
function snoozeReminderFinal(id,mins){
 var r=db.reminders.find(function(x){return x.id===id;}); if(!r)return;
 var d=new Date();d.setMinutes(d.getMinutes()+mins);r.dateTime=d.toISOString().slice(0,16);r.status='Snoozed';r.snoozedAt=fmt();save();renderRemindersFinal();
}
function deleteReminderFinal(id){
 var i=db.reminders.findIndex(function(x){return x.id===id;}); if(i>-1){db.reminders.splice(i,1);save();renderRemindersFinal();}
}
function renderReminderTopAlertFinal(){
 var due=visibleRemindersFinal().filter(function(r){return r.status!=='Completed' && (isReminderOverdueFinal(r)||isReminderTodayFinal(r));}).slice(0,3);
 if(!due.length)return '';
 return due.map(function(r){return '<div class="reminder-top-alert"><b>🔔 '+r.title+'</b><br><span class="small">'+r.type+' • '+new Date(r.dateTime).toLocaleString()+' • '+r.priority+'</span></div>';}).join('');
}
function renderRemindersFinal(){
 ensureRemindersFinal();try{cleanClientMenuFinal();}catch(e){}
 var rows=visibleRemindersFinal();
 var pending=rows.filter(function(r){return r.status!=='Completed';}).length;
 var todayR=rows.filter(isReminderTodayFinal).length;
 var overdue=rows.filter(isReminderOverdueFinal).length;
 var done=rows.filter(function(r){return r.status==='Completed';}).length;
 set('sec_reminders','<div class="reminder-hero"><h2>Smart Reminder Center</h2><p>Meeting, task, follow-up, payment, GST, payroll, project deadline aur custom reminders manage karein.</p></div>'+renderRulesTopAlertFinal()+renderReminderTopAlertFinal()+
 '<div class="calendar-actions-final"><button class="btn" id="addReminderF" type="button">+ Create Reminder</button><button class="btn secondary" id="refreshReminderF" type="button">Refresh</button></div>'+
 '<div class="reminder-grid"><div class="reminder-kpi">Pending<b>'+pending+'</b></div><div class="reminder-kpi">Today<b>'+todayR+'</b></div><div class="reminder-kpi">Overdue<b>'+overdue+'</b></div><div class="reminder-kpi">Completed<b>'+done+'</b></div></div>'+
 '<div class="card"><h3>Reminder List</h3>'+table(rows,['Title','Type','Date / Time','Priority','Status','Assigned','Action'],function(r){var assigned=r.target==='employee'?empName(r.employee):(r.target==='client'?clientName(r.client):(r.target==='branch'?branchName(r.branch):r.target));var act='<button class="btn green remDoneF" data-id="'+r.id+'">Done</button> <button class="btn secondary remSnoozeF" data-id="'+r.id+'">Snooze 30m</button> <button class="btn red remDelF" data-id="'+r.id+'">Delete</button>';return '<tr class="'+(isReminderOverdueFinal(r)?'reminder-overdue':'')+'"><td><b>'+r.title+'</b><br><span class="small">'+(r.details||'')+'</span></td><td>'+r.type+'</td><td>'+new Date(r.dateTime).toLocaleString()+'</td><td><span class="reminder-priority '+r.priority+'">'+r.priority+'</span></td><td><span class="reminder-status">'+r.status+'</span></td><td>'+assigned+'</td><td>'+act+'</td></tr>';})+'</div>'+
 '<br><div class="card"><h3>Reminder Cards</h3><div class="reminder-card-list">'+rows.slice(0,8).map(function(r){return '<div class="reminder-card '+(isReminderOverdueFinal(r)?'reminder-overdue':'')+'"><span class="reminder-priority '+r.priority+'">'+r.priority+'</span><h3>'+r.title+'</h3><p>'+r.details+'</p><div class="small">'+r.type+' • '+new Date(r.dateTime).toLocaleString()+' • '+r.status+'</div></div>';}).join('')+'</div></div>');
 $('addReminderF').onclick=reminderFormFinal;
 $('refreshReminderF').onclick=renderRemindersFinal;
 document.querySelectorAll('.remDoneF').forEach(function(b){b.onclick=function(){completeReminderFinal(b.dataset.id);};});
 document.querySelectorAll('.remSnoozeF').forEach(function(b){b.onclick=function(){snoozeReminderFinal(b.dataset.id,30);};});
 document.querySelectorAll('.remDelF').forEach(function(b){b.onclick=function(){deleteReminderFinal(b.dataset.id);};});
}
ensureRemindersFinal();try{cleanClientMenuFinal();}catch(e){}



/* Company Rules & Regulations Engine */
function ensureCompanyRulesFinal(){
 labels.rules='Rules & Regulations';
 icons.rules='📜';
 if(menus.super && menus.super.indexOf('rules')===-1){
   var pos=menus.super.indexOf('settings');
   if(pos<0)pos=menus.super.length;
   menus.super.splice(pos,0,'rules');
 }
 ['manager','employee','sales','client'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('rules')===-1){
     var p=menus[r].indexOf('notifications');
     if(p<0)p=menus[r].length;
     menus[r].splice(p,0,'rules');
   }
 });
 if(!db.companyRules)db.companyRules=[
   {id:uid('RULE'),name:'Office Timing Rule',category:'Attendance Rules',description:'Office timing 10:00 AM hai. Attendance 10:15 AM tak compulsory hai.',target:'allEmployees',branch:'',roleTarget:'',priority:'High',mandatory:'Yes',autoApply:'Yes',status:'Active',effective:today(),expiry:'',penalty:'Late salary deduction rule applicable',requiresAcceptance:'Yes',createdBy:'System',createdAt:fmt(),acceptedBy:[]},
   {id:uid('RULE'),name:'Approved WFH Rule',category:'Work From Home Policy',description:'Approved Work From Home par salary deduction nahi hogi. Home location attendance valid rahegi.',target:'allEmployees',branch:'',roleTarget:'',priority:'Medium',mandatory:'Yes',autoApply:'Yes',status:'Active',effective:today(),expiry:'',penalty:'No deduction if approved',requiresAcceptance:'Yes',createdBy:'System',createdAt:fmt(),acceptedBy:[]}
 ];
 if(!document.getElementById('sec_rules')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_rules';main.appendChild(div);
 }
 renders.rules=renderCompanyRulesFinal;
}
function ruleAppliesFinal(rule){
 if(role==='super')return true;
 var u=user();
 var e=u.emp?db.employees.find(function(x){return x.id===u.emp;}):null;
 var c=u.client?db.clients.find(function(x){return x.id===u.client;}):null;
 if(rule.status!=='Active')return false;
 if(rule.target==='all')return true;
 if(rule.target==='allEmployees' && (role==='employee'||role==='sales'||role==='manager'))return true;
 if(rule.target==='allManagers' && role==='manager')return true;
 if(rule.target==='allSales' && role==='sales')return true;
 if(rule.target==='allClients' && role==='client')return true;
 if(rule.target==='branch' && e && e.branch===rule.branch)return true;
 if(rule.target==='employee' && e && e.id===rule.employee)return true;
 if(rule.target==='role' && rule.roleTarget===role)return true;
 if(rule.target==='client' && c && c.id===rule.client)return true;
 return false;
}
function visibleRulesFinal(){
 ensureCompanyRulesFinal();try{cleanClientMenuFinal();}catch(e){}
 return (db.companyRules||[]).filter(ruleAppliesFinal).sort(function(a,b){return new Date(b.createdAt)-new Date(a.createdAt);});
}
function ruleTargetTextFinal(r){
 if(r.target==='all')return 'All';
 if(r.target==='allEmployees')return 'All Employees';
 if(r.target==='allManagers')return 'All Managers';
 if(r.target==='allSales')return 'All Sales Employees';
 if(r.target==='allClients')return 'All Clients';
 if(r.target==='branch')return 'Branch - '+branchName(r.branch);
 if(r.target==='employee')return 'Employee - '+empName(r.employee);
 if(r.target==='role')return 'Role - '+r.roleTarget;
 if(r.target==='client')return 'Client - '+clientName(r.client);
 return r.target||'-';
}
function companyRuleFormFinal(editId){
 var edit=editId?db.companyRules.find(function(x){return x.id===editId;}):null;
 var empOpts=empOptionsScopedFinal(); if(!empOpts.length)empOpts=['none|No Employee'];
 var clientOpts=clientOptionsScopedFinal(); if(!clientOpts.length)clientOpts=['none|No Client'];
 var branchOpts=branchOptionsScopedFinal(); if(!branchOpts.length)branchOpts=['none|No Branch'];
 modalOpen(edit?'Edit Company Rule':'Add Company Rule',
 '<div class="formgrid3">'+
 inp('Rule Name','ruleNameF','text',edit?edit.name:'New Company Rule')+
 sel('Category','ruleCatF',['Attendance Rules','Leave Policy','Work From Home Policy','Payroll Rules','Incentive Rules','HR Policy','Dress Code','Office Timing','Client Handling','Sales Policy','Security Policy','IT Policy','Data Privacy','Custom Rules'])+
 sel('Priority','rulePriorityF',['High','Medium','Low'])+
 sel('Target','ruleTargetF',['all|All','allEmployees|All Employees','allManagers|All Managers','allSales|All Sales Employees','allClients|All Clients','branch|Selected Branch','employee|Selected Employee','role|Selected Role','client|Selected Client'])+
 sel('Branch','ruleBranchF',branchOpts)+
 sel('Employee','ruleEmpF',empOpts)+
 sel('Role','ruleRoleF',['manager','employee','sales','client'])+
 sel('Client','ruleClientF',clientOpts)+
 inp('Effective Date','ruleEffectiveF','date',edit?edit.effective:today())+
 inp('Expiry Date','ruleExpiryF','date',edit?edit.expiry:'')+
 sel('Mandatory','ruleMandatoryF',['Yes','No'])+
 sel('Auto Apply','ruleAutoF',['Yes','No'])+
 sel('Requires Acceptance','ruleAcceptF',['Yes','No'])+
 sel('Status','ruleStatusF',['Active','Disabled'])+
 '</div>'+area('Rule Description','ruleDescF')+area('Action / Penalty if Violated','rulePenaltyF')+
 '<br><button class="btn" id="saveRuleFinal" type="button">'+(edit?'Update Rule':'Save Rule')+'</button>',
 function(){
   if(edit){
     $('ruleCatF').value=edit.category;$('rulePriorityF').value=edit.priority;$('ruleTargetF').value=edit.target+'|';
     $('ruleDescF').value=edit.description||'';$('rulePenaltyF').value=edit.penalty||'';
     $('ruleMandatoryF').value=edit.mandatory||'Yes';$('ruleAutoF').value=edit.autoApply||'Yes';$('ruleAcceptF').value=edit.requiresAcceptance||'Yes';$('ruleStatusF').value=edit.status||'Active';
   }
   $('saveRuleFinal').onclick=function(){
     var r=edit||{id:uid('RULE'),acceptedBy:[]};
     r.name=v('ruleNameF')||'Company Rule';
     r.category=v('ruleCatF');
     r.description=v('ruleDescF');
     r.target=(v('ruleTargetF').indexOf('|')>-1?v('ruleTargetF').split('|')[0]:v('ruleTargetF'));
     r.branch=(v('ruleBranchF').indexOf('|')>-1?v('ruleBranchF').split('|')[0]:v('ruleBranchF'));
     r.employee=(v('ruleEmpF').indexOf('|')>-1?v('ruleEmpF').split('|')[0]:v('ruleEmpF'));
     r.client=(v('ruleClientF').indexOf('|')>-1?v('ruleClientF').split('|')[0]:v('ruleClientF'));
     r.roleTarget=v('ruleRoleF');
     r.priority=v('rulePriorityF');
     r.mandatory=v('ruleMandatoryF');
     r.autoApply=v('ruleAutoF');
     r.requiresAcceptance=v('ruleAcceptF');
     r.status=v('ruleStatusF');
     r.effective=v('ruleEffectiveF')||today();
     r.expiry=v('ruleExpiryF');
     r.penalty=v('rulePenaltyF');
     r.updatedBy=user().name;r.updatedAt=fmt();
     if(!edit){r.createdBy=user().name;r.createdAt=fmt();db.companyRules.unshift(r);}
     if(typeof pushRoleNotificationFinal==='function'){pushRoleNotificationFinal('Rules','Company rule updated: '+r.name,{target:r.target==='branch'?'managerBranch':(r.target==='employee'?'emp':(r.target==='client'?'client':'super')),branch:r.branch,emp:r.employee,client:r.client});}
     save();log('Company rule saved: '+r.name);modalClose();renderCompanyRulesFinal();
   };
 });
}
function acceptRuleFinal(id){
 var r=db.companyRules.find(function(x){return x.id===id;}); if(!r)return;
 var u=user().email;if(!r.acceptedBy)r.acceptedBy=[];
 if(r.acceptedBy.indexOf(u)===-1)r.acceptedBy.push(u);
 save();renderCompanyRulesFinal();
}
function toggleRuleFinal(id){
 var r=db.companyRules.find(function(x){return x.id===id;}); if(!r)return;
 r.status=r.status==='Active'?'Disabled':'Active';
 r.updatedBy=user().name;r.updatedAt=fmt();
 save();renderCompanyRulesFinal();
}
function deleteRuleFinal(id){
 var i=db.companyRules.findIndex(function(x){return x.id===id;}); if(i>-1 && confirm('Delete this rule?')){db.companyRules.splice(i,1);save();renderCompanyRulesFinal();}
}
function renderRulesTopAlertFinal(){
 var list=visibleRulesFinal().filter(function(r){return r.status==='Active' && r.requiresAcceptance==='Yes' && !(r.acceptedBy||[]).includes(user().email);}).slice(0,2);
 if(!list.length)return '';
 return list.map(function(r){return '<div class="policy-alert"><b>📜 New Company Policy: '+r.name+'</b><br><span class="small">'+r.description+'</span></div>';}).join('');
}
function renderCompanyRulesFinal(){
 ensureCompanyRulesFinal();try{cleanClientMenuFinal();}catch(e){}
 var rules=visibleRulesFinal();
 var active=rules.filter(function(r){return r.status==='Active';}).length;
 var mandatory=rules.filter(function(r){return r.mandatory==='Yes';}).length;
 var pending=rules.filter(function(r){return r.requiresAcceptance==='Yes' && !(r.acceptedBy||[]).includes(user().email);}).length;
 var can=role==='super';
 set('sec_rules','<div class="rules-hero"><h2>Company Rules & Regulations</h2><p>Super Admin company policies centrally manage karega aur applicable users par rules ka impact automatically show hoga.</p></div>'+renderRulesTopAlertFinal()+
 '<div class="calendar-actions-final">'+(can?'<button class="btn" id="addRuleFinal" type="button">+ Add New Rule</button>':'')+'<button class="btn secondary" id="refreshRulesFinal" type="button">Refresh</button></div>'+
 '<div class="rules-grid"><div class="rules-kpi">Total Rules<b>'+rules.length+'</b></div><div class="rules-kpi">Active<b>'+active+'</b></div><div class="rules-kpi">Mandatory<b>'+mandatory+'</b></div><div class="rules-kpi">Pending Acceptance<b>'+pending+'</b></div></div>'+
 '<div class="card"><h3>Rules List</h3>'+table(rules,['Rule','Category','Target','Priority','Status','Acceptance','Action'],function(r){var accepted=(r.acceptedBy||[]).includes(user().email);var act=can?'<button class="btn secondary editRuleFinal" data-id="'+r.id+'">Edit</button> <button class="btn orange toggleRuleFinal" data-id="'+r.id+'">'+(r.status==='Active'?'Disable':'Enable')+'</button> <button class="btn red deleteRuleFinal" data-id="'+r.id+'">Delete</button>':(r.requiresAcceptance==='Yes'&&!accepted?'<button class="btn green acceptRuleFinal" data-id="'+r.id+'">Accept Rule</button>':'-');return '<tr><td><b>'+r.name+'</b><br><span class="small">'+r.description+'</span></td><td>'+r.category+'</td><td>'+ruleTargetTextFinal(r)+'</td><td><span class="rule-tag rule-priority '+r.priority+'">'+r.priority+'</span></td><td>'+badge(r.status)+'</td><td>'+(accepted?'<span class="wfh-safe-badge">Accepted</span>':(r.requiresAcceptance==='Yes'?'<span class="wfh-risk-badge">Pending</span>':'Not Required'))+'</td><td>'+act+'</td></tr>';})+'</div><br>'+
 '<div class="card"><h3>Policy Cards</h3><div class="rule-card-grid">'+rules.map(function(r){return '<div class="rule-card '+(r.status!=='Active'?'disabled':'')+'"><span class="rule-tag">'+r.category+'</span> <span class="rule-tag rule-priority '+r.priority+'">'+r.priority+'</span><h3>'+r.name+'</h3><p>'+r.description+'</p><div class="rule-target">Target: '+ruleTargetTextFinal(r)+'<br>Effective: '+r.effective+' '+(r.expiry?'to '+r.expiry:'')+'<br>Penalty/Action: '+(r.penalty||'-')+'<br>Auto Apply: '+r.autoApply+' • Mandatory: '+r.mandatory+'</div></div>';}).join('')+'</div></div>');
 if($('addRuleFinal'))$('addRuleFinal').onclick=function(){companyRuleFormFinal();};
 if($('refreshRulesFinal'))$('refreshRulesFinal').onclick=renderCompanyRulesFinal;
 document.querySelectorAll('.editRuleFinal').forEach(function(b){b.onclick=function(){companyRuleFormFinal(b.dataset.id);};});
 document.querySelectorAll('.toggleRuleFinal').forEach(function(b){b.onclick=function(){toggleRuleFinal(b.dataset.id);};});
 document.querySelectorAll('.deleteRuleFinal').forEach(function(b){b.onclick=function(){deleteRuleFinal(b.dataset.id);};});
 document.querySelectorAll('.acceptRuleFinal').forEach(function(b){b.onclick=function(){acceptRuleFinal(b.dataset.id);};});
}
ensureCompanyRulesFinal();try{cleanClientMenuFinal();}catch(e){}



/* QUICK ACTIONS HARD FIX */
function quickActionSectionMapFinal(text){
 text=String(text||'').toLowerCase();
 if(text.indexOf('branch')>-1)return 'branches';
 if(text.indexOf('document')>-1)return 'documents';
 if(text.indexOf('employee')>-1)return 'employees';
 if(text.indexOf('client')>-1)return 'clients';
 if(text.indexOf('package')>-1)return 'packages';
 if(text.indexOf('smart work')>-1 || text.indexOf('calendar')>-1)return 'workcalendar';
 if(text.indexOf('task')>-1 || text.indexOf('work')>-1)return 'tasks';
 if(text.indexOf('attendance')>-1 || text.indexOf('punch')>-1)return 'attendance';
 if(text.indexOf('leave')>-1 || text.indexOf('half')>-1)return 'leave';
 if(text.indexOf('expense')>-1)return 'expenses';
 if(text.indexOf('sales')>-1 || text.indexOf('lead')>-1)return 'sales';
 if(text.indexOf('payroll')>-1)return 'payroll';
 if(text.indexOf('invoice')>-1)return 'invoices';
 if(text.indexOf('report')>-1)return 'reports';
 if(text.indexOf('notification')>-1)return 'notifications';
 if(text.indexOf('reminder')>-1)return 'reminders';
 if(text.indexOf('rule')>-1 || text.indexOf('regulation')>-1)return 'rules';
 if(text.indexOf('setting')>-1 || text.indexOf('profile')>-1 || text.indexOf('theme')>-1)return 'settings';
 return '';
}
function bindQuickActionsFinal(){
 var selectors=['.action-tile','.quick-action','.quick-card','.qa-card'];
 selectors.forEach(function(sel){
   document.querySelectorAll(sel).forEach(function(card){
     if(card.dataset.qaBound==='1')return;
     card.dataset.qaBound='1';
     card.setAttribute('tabindex','0');
     card.setAttribute('role','button');
     card.onclick=function(ev){
       var sec=card.dataset.section||card.dataset.sec||card.dataset.target||card.dataset.open||quickActionSectionMapFinal(card.innerText);
       if(sec && typeof openSection==='function'){
         ev.preventDefault();
         openSection(sec);
         try{
           document.querySelectorAll('.nav button').forEach(function(b){b.classList.toggle('active',b.dataset.section===sec);});
         }catch(e){}
       }
     };
     card.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();card.click();}};
   });
 });
}
document.addEventListener('click',function(ev){
 var card=ev.target && ev.target.closest ? ev.target.closest('.action-tile,.quick-action,.quick-card,.qa-card') : null;
 if(!card)return;
 var sec=card.dataset.section||card.dataset.sec||card.dataset.target||card.dataset.open||quickActionSectionMapFinal(card.innerText);
 if(sec && typeof openSection==='function'){
   ev.preventDefault();
   openSection(sec);
 }
});



/* Employee Document Submission */
function ensureDocumentsFinal(){
 labels.documents='Employee Documents';
 icons.documents='📁';
 ['super','manager','employee','sales'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('documents')===-1){
     var pos=menus[r].indexOf('employees');
     if(pos<0)pos=menus[r].indexOf('settings');
     if(pos<0)pos=menus[r].length;
     menus[r].splice(pos+1,0,'documents');
   }
 });
 if(!db.employeeDocs)db.employeeDocs=[];
 if(!document.getElementById('sec_documents')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_documents';main.appendChild(div);
 }
 renders.documents=renderDocumentsFinal;
}
function requiredDocsFinal(){
 return ['Profile Photo','PAN Card','Aadhaar Card','Bank Passbook / Cancel Cheque','Educational Marksheet','Experience Letter','Parents Aadhaar','Address Proof','Joining Form','Agreement / Offer Letter'];
}
function visibleDocsFinal(){
 ensureDocumentsFinal();
 var rows=db.employeeDocs||[];
 if(role==='employee'||role==='sales')rows=rows.filter(function(d){return d.emp===emp().id;});
 if(role==='manager')rows=rows.filter(function(d){var e=db.employees.find(function(x){return x.id===d.emp;});return e&&e.branch==='BR-001';});
 return rows;
}
function docUploadFormFinal(editId){
 var edit=editId?db.employeeDocs.find(function(x){return x.id===editId;}):null;
 var employeeOpts=(role==='super'||role==='manager')?empOptionsScopedFinal():[emp().id+'|'+emp().name];
 modalOpen(edit?'Resubmit Document':'Submit Employee Document',
 '<div class="formgrid3">'+
 sel('Employee','docEmpF',employeeOpts)+
 sel('Document Type','docTypeF',requiredDocsFinal())+
 inp('Document Number / Reference','docNoF','text',edit?edit.docNo:'')+
 inp('Issue Date','docIssueF','date',edit?edit.issueDate:'')+
 inp('Expiry Date','docExpiryF','date',edit?edit.expiryDate:'')+
 inp('Upload Document','docFileF','file')+
 '</div>'+area('Employee Note','docNoteF')+
 '<div class="doc-file-preview" id="docFilePreviewF">Upload PDF/JPG/PNG document. Browser demo me file local base64 ke रूप में save hogi.</div>'+
 '<br><button class="btn" id="saveDocF" type="button">Submit Document</button>',
 function(){
   if(edit){
     $('docTypeF').value=edit.docType;
     $('docNoteF').value=edit.note||'';
   }
   if($('docFileF'))$('docFileF').onchange=function(){
     var f=this.files[0]; if(f)$('docFilePreviewF').innerHTML='<b>Selected:</b> '+f.name+' ('+Math.round(f.size/1024)+' KB)';
   };
   $('saveDocF').onclick=function(){
     var file=$('docFileF')&&$('docFileF').files?$('docFileF').files[0]:null;
     function finish(dataUrl,fileName){
       var d=edit||{id:uid('DOC'),createdAt:fmt()};
       d.emp=(v('docEmpF').indexOf('|')>-1?v('docEmpF').split('|')[0]:v('docEmpF'));
       d.docType=v('docTypeF');
       d.docNo=v('docNoF');
       d.issueDate=v('docIssueF');
       d.expiryDate=v('docExpiryF');
       d.note=v('docNoteF');
       if(dataUrl){d.file=dataUrl;d.fileName=fileName;}
       d.status='Pending';
       d.managerResponse='';
       d.reviewedBy='';
       d.reviewedAt='';
       d.updatedAt=fmt();
       if(!edit)db.employeeDocs.unshift(d);
       if(typeof pushRoleNotificationFinal==='function'){
         var e=db.employees.find(function(x){return x.id===d.emp;});
         pushRoleNotificationFinal('Documents','Document submitted: '+empName(d.emp)+' - '+d.docType,{target:'managerBranch',branch:e?e.branch:''});
       }
       save();log('Employee document submitted: '+d.docType);modalClose();renderDocumentsFinal();
     }
     if(file){
       var rd=new FileReader();
       rd.onload=function(e){finish(e.target.result,file.name);};
       rd.readAsDataURL(file);
     }else if(edit && edit.file){finish('',edit.fileName);}
     else{alert('Please upload document file');}
   };
 });
}
function reviewDocumentFinal(id,status){
 var d=db.employeeDocs.find(function(x){return x.id===id;}); if(!d)return;
 modalOpen((status==='Approved'?'Approve Document':'Send for Resubmit'),
 area('Manager / Super Admin Response','docReviewF')+'<br><button class="btn" id="saveDocReviewF" type="button">'+(status==='Approved'?'Approve':'Send Response')+'</button>',
 function(){
   $('saveDocReviewF').onclick=function(){
     d.status=status;
     d.managerResponse=v('docReviewF')||(status==='Approved'?'Document approved':'Please resubmit document with correct details');
     d.reviewedBy=user().name;
     d.reviewedAt=fmt();
     if(typeof pushRoleNotificationFinal==='function'){
       pushRoleNotificationFinal('Documents','Document '+status+': '+d.docType,{target:'emp',emp:d.emp});
     }
     save();log('Document '+status+': '+d.docType);modalClose();renderDocumentsFinal();
   };
 });
}
function documentCompletionFinal(empId){
 var docs=db.employeeDocs.filter(function(d){return d.emp===empId&&d.status==='Approved';}).map(function(d){return d.docType;});
 var req=requiredDocsFinal();
 var done=req.filter(function(r){return docs.indexOf(r)>-1;}).length;
 return {done:done,total:req.length,pct:Math.round(done/req.length*100)};
}
function renderDocumentsFinal(){
 ensureDocumentsFinal();
 var rows=visibleDocsFinal();
 var pending=rows.filter(function(d){return d.status==='Pending';}).length;
 var approved=rows.filter(function(d){return d.status==='Approved';}).length;
 var resubmit=rows.filter(function(d){return d.status==='Resubmit';}).length;
 var canReview=(role==='super'||role==='manager');
 set('sec_documents','<div class="docs-hero"><h2>Employee Document Submission</h2><p>Employees apne documents submit karenge; Manager/Super Admin approve ya resubmit response de sakte hain.</p></div>'+
 '<div class="calendar-actions-final"><button class="btn" id="addDocF" type="button">+ Submit Document</button><button class="btn secondary" id="refreshDocsF" type="button">Refresh</button></div>'+
 '<div class="docs-grid"><div class="docs-kpi">Total Documents<b>'+rows.length+'</b></div><div class="docs-kpi">Pending<b>'+pending+'</b></div><div class="docs-kpi">Approved<b>'+approved+'</b></div><div class="docs-kpi">Resubmit<b>'+resubmit+'</b></div></div>'+
 '<div class="card"><h3>Document Records</h3>'+table(rows,['Employee','Document','File','Status','Response','Action'],function(d){var file=d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">Download/View</a><br><span class="small">'+(d.fileName||'-')+'</span>':'-';var actions='<button class="btn secondary viewDocF" data-id="'+d.id+'">View</button> ';if(canReview){actions+='<button class="btn green approveDocF" data-id="'+d.id+'">Approve</button> <button class="btn red resubmitDocF" data-id="'+d.id+'">Resubmit</button> ';}if((role==='employee'||role==='sales')&&(d.status==='Resubmit'||d.status==='Pending'))actions+='<button class="btn orange editDocF" data-id="'+d.id+'">Resubmit File</button>';return '<tr><td>'+empName(d.emp)+'</td><td><b>'+d.docType+'</b><br><span class="small">No: '+(d.docNo||'-')+'<br>Issue: '+(d.issueDate||'-')+' Expiry: '+(d.expiryDate||'-')+'</span></td><td>'+file+'</td><td><span class="doc-status '+d.status+'">'+d.status+'</span></td><td><span class="small">'+(d.managerResponse||d.note||'-')+'</span></td><td>'+actions+'</td></tr>';})+'</div><br>'+
 '<div class="card"><h3>Employee Document Completion</h3>'+table(((role==='super'||role==='manager')?visibleEmployees():[emp()]),['Employee','Branch','Approved Docs','Completion'],function(e){var c=documentCompletionFinal(e.id);return '<tr><td><b>'+e.name+'</b><br>'+e.designation+'</td><td>'+branchName(e.branch)+'</td><td>'+c.done+' / '+c.total+'</td><td><b>'+c.pct+'%</b></td></tr>';})+'</div>');
 $('addDocF').onclick=function(){docUploadFormFinal();};
 $('refreshDocsF').onclick=renderDocumentsFinal;
 document.querySelectorAll('.approveDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Approved');};});
 document.querySelectorAll('.resubmitDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Resubmit');};});
 document.querySelectorAll('.editDocF').forEach(function(b){b.onclick=function(){docUploadFormFinal(b.dataset.id);};});
 document.querySelectorAll('.viewDocF').forEach(function(b){b.onclick=function(){var d=db.employeeDocs.find(function(x){return x.id===b.dataset.id;});modalOpen('Document Detail','<div class="doc-card"><h3>'+d.docType+'</h3><p><b>Employee:</b> '+empName(d.emp)+'</p><p><b>Status:</b> '+d.status+'</p><p><b>Response:</b> '+(d.managerResponse||'-')+'</p><p><b>File:</b> '+(d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">Download/View</a>':'-')+'</p></div>');};});
}
ensureDocumentsFinal();



/* SUPER ADMIN CRUD MANAGEMENT */
function canCrudFinal(){return role==='super';}
function crudDeleteFinal(collection,id,renderFn,label){
 if(!canCrudFinal()){alert('Only Super Admin can delete');return;}
 if(!confirm('Delete '+label+'?'))return;
 var arr=db[collection]||[];
 var i=arr.findIndex(function(x){return x.id===id;});
 if(i>-1){
   var item=arr[i];
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:collection,item:item,deletedBy:user().name,deletedAt:fmt()});
   arr.splice(i,1);
   log(label+' deleted by Super Admin');
   save();
   if(typeof renderFn==='function')renderFn();
 }
}
function crudEditModalFinal(title,obj,fields,onSave){
 if(!canCrudFinal()){alert('Only Super Admin can edit');return;}
 var html='<div class="formgrid3">'+fields.map(function(f){
   var val=obj[f.key]||'';
   if(f.type==='select')return sel(f.label,f.id,f.options||[]);
   if(f.type==='textarea')return '</div>'+area(f.label,f.id)+'<div class="formgrid3">';
   return inp(f.label,f.id,f.type||'text',val);
 }).join('')+'</div><br><button class="btn" id="crudSaveFinal" type="button">Save Changes</button>';
 modalOpen('Edit '+title,html,function(){
   fields.forEach(function(f){if($(f.id) && obj[f.key]!==undefined)$(f.id).value=obj[f.key];});
   $('crudSaveFinal').onclick=function(){onSave();save();modalClose();alert(title+' updated');log(title+' edited by Super Admin');};
 });
}
function superCrudPanelFinal(){
 if(!canCrudFinal())return '';
 return '<div class="super-crud-panel"><span class="crud-badge">Super Admin Management</span><p class="small">Edit/Delete buttons active hain. Delete items Trash me move honge aur audit log me entry hogi.</p></div>';
}
function editEmployeeFinal(id){
 var e=db.employees.find(function(x){return x.id===id;}); if(!e)return;
 crudEditModalFinal('Employee',e,[{label:'Name',id:'ceName',key:'name'},{label:'Designation',id:'ceDes',key:'designation'},{label:'Team',id:'ceTeam',key:'team'},{label:'Phone',id:'cePhone',key:'phone'},{label:'Email',id:'ceEmail',key:'email'},{label:'Salary',id:'ceSalary',key:'salary',type:'number'},{label:'Status',id:'ceStatus',key:'status'}],function(){e.name=v('ceName');e.designation=v('ceDes');e.team=v('ceTeam');e.phone=v('cePhone');e.email=v('ceEmail');e.salary=+v('ceSalary');e.status=v('ceStatus');renderEmployees();});
}
function editClientFinal(id){
 var c=db.clients.find(function(x){return x.id===id;}); if(!c)return;
 crudEditModalFinal('Client',c,[{label:'Name',id:'ccName',key:'name'},{label:'Contact',id:'ccContact',key:'contact'},{label:'Phone',id:'ccPhone',key:'phone'},{label:'Email',id:'ccEmail',key:'email'},{label:'Location',id:'ccLoc',key:'location'},{label:'Monthly Amount',id:'ccMonthly',key:'monthly',type:'number'},{label:'Services',id:'ccServices',key:'services',type:'textarea'}],function(){c.name=v('ccName');c.contact=v('ccContact');c.phone=v('ccPhone');c.email=v('ccEmail');c.location=v('ccLoc');c.monthly=+v('ccMonthly');c.services=v('ccServices');renderClients();});
}
function editTaskFinal(id){
 var t=db.tasks.find(function(x){return x.id===id;}); if(!t)return;
 crudEditModalFinal('Task',t,[{label:'Title',id:'ctTitle',key:'title'},{label:'Deadline',id:'ctDead',key:'deadline',type:'date'},{label:'Priority',id:'ctPriority',key:'priority'},{label:'Status',id:'ctStatus',key:'status'},{label:'Description',id:'ctDesc',key:'desc',type:'textarea'}],function(){t.title=v('ctTitle');t.deadline=v('ctDead');t.priority=v('ctPriority');t.status=v('ctStatus');t.desc=v('ctDesc');renderTasks();});
}
function editPackageFinal(id){
 var p=db.packages.find(function(x){return x.id===id;}); if(!p)return;
 crudEditModalFinal('Package',p,[{label:'Package Name',id:'cpName',key:'name'},{label:'Price',id:'cpPrice',key:'price',type:'number'},{label:'Notes',id:'cpNotes',key:'notes',type:'textarea'}],function(){p.name=v('cpName');p.price=+v('cpPrice');p.notes=v('cpNotes');renderPackages();});
}
function editInvoiceFinal(id){
 var inv=db.invoices.find(function(x){return x.id===id;}); if(!inv)return;
 crudEditModalFinal('Invoice',inv,[{label:'Invoice No',id:'ciId',key:'id'},{label:'Amount',id:'ciAmount',key:'amount',type:'number'},{label:'Paid',id:'ciPaid',key:'paid',type:'number'},{label:'Date',id:'ciDate',key:'date',type:'date'},{label:'Status',id:'ciStatus',key:'status'},{label:'Items',id:'ciItems',key:'items',type:'textarea'}],function(){inv.id=v('ciId');inv.amount=+v('ciAmount');inv.paid=+v('ciPaid');inv.date=v('ciDate');inv.status=v('ciStatus');inv.items=v('ciItems');renderInvoices();});
}
function editCalendarFinal(id){
 var w=(db.workCalendar||[]).find(function(x){return x.id===id;}); if(!w)return;
 crudEditModalFinal('Calendar Work',w,[{label:'Title',id:'cwTitle',key:'title'},{label:'Service',id:'cwService',key:'service'},{label:'Date',id:'cwDate',key:'date',type:'date'},{label:'Priority',id:'cwPriority',key:'priority'},{label:'Status',id:'cwStatus',key:'status'},{label:'Details',id:'cwDetails',key:'details',type:'textarea'}],function(){w.title=v('cwTitle');w.service=v('cwService');w.date=v('cwDate');w.priority=v('cwPriority');w.status=v('cwStatus');w.details=v('cwDetails');renderWorkCalendarFinal2?renderWorkCalendarFinal2():renderWorkCalendar();});
}
function editAnnouncementFinal(id){
 var a=(db.announcements||[]).find(function(x){return x.id===id;}); if(!a)return;
 crudEditModalFinal('Announcement',a,[{label:'Type',id:'caType',key:'type'},{label:'Title',id:'caTitle',key:'title'},{label:'Expiry',id:'caExp',key:'expireAt',type:'datetime-local'},{label:'Message',id:'caMsg',key:'message',type:'textarea'}],function(){a.type=v('caType');a.title=v('caTitle');a.expireAt=v('caExp');a.message=v('caMsg');openSection('notifications');});
}
function bindSuperCrudFinal(){
 if(!canCrudFinal())return;
 document.querySelectorAll('[data-crud-edit]').forEach(function(b){
   if(b.dataset.boundCrud==='1')return;b.dataset.boundCrud='1';
   b.onclick=function(){var type=b.dataset.crudEdit,id=b.dataset.id;({employee:editEmployeeFinal,client:editClientFinal,task:editTaskFinal,package:editPackageFinal,invoice:editInvoiceFinal,calendar:editCalendarFinal,announcement:editAnnouncementFinal}[type]||function(){})(id);};
 });
 document.querySelectorAll('[data-crud-delete]').forEach(function(b){
   if(b.dataset.boundCrudDel==='1')return;b.dataset.boundCrudDel='1';
   b.onclick=function(){var type=b.dataset.crudDelete,id=b.dataset.id,map={employee:['employees',renderEmployees,'Employee'],client:['clients',renderClients,'Client'],task:['tasks',renderTasks,'Task'],package:['packages',renderPackages,'Package'],invoice:['invoices',renderInvoices,'Invoice'],calendar:['workCalendar',(typeof renderWorkCalendarFinal2==='function'?renderWorkCalendarFinal2:renderWorkCalendar),'Calendar Work'],announcement:['announcements',renderNotifications,'Announcement']};var m=map[type];if(m)crudDeleteFinal(m[0],id,m[1],m[2]);};
 });
}
function crudButtonsFinal(type,id){
 if(!canCrudFinal())return '';
 return '<div class="crud-action-row"><button class="btn secondary" data-crud-edit="'+type+'" data-id="'+id+'">Edit</button><button class="btn red" data-crud-delete="'+type+'" data-id="'+id+'">Delete</button></div>';
}



/* CRUD RENDER WRAPPERS */
function addCrudToTablesFinal(){
 if(!canCrudFinal())return;
 // Employee rows
 document.querySelectorAll('#sec_employees table tr').forEach(function(tr,i){if(i===0||tr.dataset.crudRow)return;tr.dataset.crudRow='1';var id=(tr.cells[0]&&tr.cells[0].innerText.trim().split(/\s+/)[0])||'';if(id){var td=document.createElement('td');td.innerHTML=crudButtonsFinal('employee',id);tr.appendChild(td);}});
 var empHead=document.querySelector('#sec_employees table tr:first-child'); if(empHead&&!empHead.dataset.crudHead){empHead.dataset.crudHead='1';var th=document.createElement('th');th.textContent='Manage';empHead.appendChild(th);}
 // Generic table patches based on sections
 var maps=[['#sec_clients','client','clients'],['#sec_tasks','task','tasks'],['#sec_packages','package','packages'],['#sec_invoices','invoice','invoices']];
 maps.forEach(function(m){
   var head=document.querySelector(m[0]+' table tr:first-child'); if(head&&!head.dataset.crudHead){head.dataset.crudHead='1';var th=document.createElement('th');th.textContent='Manage';head.appendChild(th);}
   var rows=document.querySelectorAll(m[0]+' table tr'); rows.forEach(function(tr,i){if(i===0||tr.dataset.crudRow)return;tr.dataset.crudRow='1';var txt=tr.innerText;var arr=db[m[2]]||[];var found=arr.find(function(x){return txt.indexOf(x.id)>-1 || (x.name&&txt.indexOf(x.name)>-1) || (x.title&&txt.indexOf(x.title)>-1);});if(found){var td=document.createElement('td');td.innerHTML=crudButtonsFinal(m[1],found.id);tr.appendChild(td);}});
 });
 // Calendar
 document.querySelectorAll('#sec_workcalendar table tr').forEach(function(tr,i){if(i===0||tr.dataset.crudRow)return;tr.dataset.crudRow='1';var txt=tr.innerText;var found=(db.workCalendar||[]).find(function(x){return txt.indexOf(x.title)>-1 && txt.indexOf(x.date)>-1;});if(found){var td=document.createElement('td');td.innerHTML=crudButtonsFinal('calendar',found.id);tr.appendChild(td);}});
 var ch=document.querySelector('#sec_workcalendar table tr:first-child'); if(ch&&!ch.dataset.crudHead){ch.dataset.crudHead='1';var th=document.createElement('th');th.textContent='Super Manage';ch.appendChild(th);}
 bindSuperCrudFinal();
}
document.addEventListener('click',function(){setTimeout(addCrudToTablesFinal,100);});
setInterval(function(){try{addCrudToTablesFinal();}catch(e){}},1200);



/* STRICT ROLE PRIVACY ACCESS CONTROL */
function currentEmployeeFinal(){
 var u=user();
 return u.emp?db.employees.find(function(e){return e.id===u.emp;}):null;
}
function currentClientFinal(){
 var u=user();
 return u.client?db.clients.find(function(c){return c.id===u.client;}):null;
}
function scopedEmployeesFinal(){
 if(role==='super')return db.employees||[];
 var e=currentEmployeeFinal();
 if(!e)return [];
 if(role==='manager')return (db.employees||[]).filter(function(x){return x.branch===e.branch;});
 return [e];
}
function scopedClientsFinal(){
 if(role==='super')return db.clients||[];
 var e=currentEmployeeFinal(), c=currentClientFinal();
 if(role==='client')return c?[c]:[];
 if(role==='manager' && e)return (db.clients||[]).filter(function(x){return x.branch===e.branch;});
 if((role==='employee'||role==='sales') && e){
   var clientIds={};
   (db.tasks||[]).forEach(function(t){if(t.assignedTo===e.id)clientIds[t.client]=1;});
   (db.workCalendar||[]).forEach(function(w){if(w.emp===e.id)clientIds[w.client]=1;});
   (db.leads||[]).forEach(function(l){if(l.emp===e.id && l.client)clientIds[l.client]=1;});
   return (db.clients||[]).filter(function(c){return clientIds[c.id];});
 }
 return [];
}
function scopedBranchesFinal(){
 if(role==='super')return db.branches||[];
 var e=currentEmployeeFinal();
 if(e)return (db.branches||[]).filter(function(b){return b.id===e.branch;});
 var c=currentClientFinal();
 if(c)return (db.branches||[]).filter(function(b){return b.id===c.branch;});
 return [];
}
function scopedReminderTargetsFinal(){
 if(role==='super')return ['self|Myself','all|All','allEmployees|All Employees','allClients|All Clients','branch|Selected Branch','employee|Selected Employee','client|Selected Client'];
 if(role==='manager')return ['self|Myself','branch|My Branch','employee|My Branch Employee','client|My Branch Client'];
 if(role==='sales'||role==='employee')return ['self|Myself'];
 if(role==='client')return ['self|Myself'];
 return ['self|Myself'];
}
function empOptionsScopedFinal(){
 var arr=scopedEmployeesFinal();
 return arr.length?arr.map(function(e){return e.id+'|'+e.name+' - '+branchName(e.branch);}):['none|No Employee'];
}
function clientOptionsScopedFinal(){
 var arr=scopedClientsFinal();
 return arr.length?arr.map(function(c){return c.id+'|'+c.name;}):['none|No Client'];
}
function branchOptionsScopedFinal(){
 var arr=scopedBranchesFinal();
 return arr.length?arr.map(function(b){return b.id+'|'+b.name;}):['none|No Branch'];
}



function sanitizeRolePrivacyModalFinal(){
 if(role==='super')return;
 ['remBranchF','remEmpF','remClientF','agEmpF2','agClientF2','wcEmpF2','wcClientF2','wcEmpFinal','wcClientFinal','docEmpF'].forEach(function(id){
   var el=document.getElementById(id);
   if(!el)return;
   var allowed=[];
   if(id.toLowerCase().indexOf('emp')>-1)allowed=scopedEmployeesFinal().map(function(e){return e.id;});
   else if(id.toLowerCase().indexOf('client')>-1)allowed=scopedClientsFinal().map(function(c){return c.id;});
   else if(id.toLowerCase().indexOf('branch')>-1)allowed=scopedBranchesFinal().map(function(b){return b.id;});
   Array.from(el.options).forEach(function(o){
     var val=String(o.value||'').split('|')[0];
     if(allowed.length && allowed.indexOf(val)===-1 && val!=='none')o.remove();
   });
 });
}
document.addEventListener('click',function(){setTimeout(sanitizeRolePrivacyModalFinal,150);});



/* BRANCH + PACKAGE CRUD FIX */
function superManageButtonsFinal(type,id){
 if(role!=='super')return '';
 return '<div class="super-manage-btns"><button class="btn secondary superEditFinal" data-type="'+type+'" data-id="'+id+'">Edit</button><button class="btn red superDeleteFinal" data-type="'+type+'" data-id="'+id+'">Delete</button></div>';
}
function editBranchFinal(id){
 var b=db.branches.find(function(x){return x.id===id;}); if(!b)return;
 modalOpen('Edit Branch',
 '<div class="formgrid">'+
 inp('Branch Name','ebName','text',b.name||'')+
 inp('City','ebCity','text',b.city||'')+
 inp('Address','ebAddress','text',b.address||'')+
 inp('Manager Name','ebManager','text',b.manager||'')+
 inp('Phone','ebPhone','text',b.phone||'')+
 inp('Office Latitude','ebLat','number',b.lat||'')+
 inp('Office Longitude','ebLng','number',b.lng||'')+
 '</div><br><button class="btn" id="saveBranchEditFinal" type="button">Save Branch</button>',
 function(){
   $('saveBranchEditFinal').onclick=function(){
     b.name=v('ebName');b.city=v('ebCity');b.address=v('ebAddress');b.manager=v('ebManager');b.phone=v('ebPhone');b.lat=v('ebLat');b.lng=v('ebLng');
     save();log('Branch edited: '+b.name);modalClose();renderBranches();
   };
 });
}
function deleteBranchFinal(id){
 if(role!=='super')return;
 var hasEmp=db.employees.some(function(e){return e.branch===id;});
 var hasClient=db.clients.some(function(c){return c.branch===id;});
 if(hasEmp||hasClient){
   alert('Is branch me employee/client linked hain. Pehle unhe shift/delete karein.');
   return;
 }
 if(!confirm('Delete this branch?'))return;
 var i=db.branches.findIndex(function(x){return x.id===id;});
 if(i>-1){
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:'branches',item:db.branches[i],deletedBy:user().name,deletedAt:fmt()});
   db.branches.splice(i,1);save();log('Branch deleted');renderBranches();
 }
}
function editPackageFinal2(id){
 var p=db.packages.find(function(x){return x.id===id;}); if(!p)return;
 modalOpen('Edit Package',
 '<div class="formgrid">'+
 inp('Package Name','epName','text',p.name||'')+
 inp('Price','epPrice','number',p.price||0)+
 inp('Posts','epPosts','number',p.posts||0)+
 inp('Videos','epVideos','number',p.videos||0)+
 inp('Campaign Days','epCampaign','number',p.campaign||0)+
 '</div>'+area('Services / Points','epPoints')+area('Notes','epNotes')+
 '<br><button class="btn" id="savePackageEditFinal" type="button">Save Package</button>',
 function(){
   $('epPoints').value=Array.isArray(p.points)?p.points.join('\\n'):(p.points||'');
   $('epNotes').value=p.notes||'';
   $('savePackageEditFinal').onclick=function(){
     p.name=v('epName');p.price=+v('epPrice');p.posts=+v('epPosts');p.videos=+v('epVideos');p.campaign=+v('epCampaign');p.points=v('epPoints').split('\\n').filter(Boolean);p.notes=v('epNotes');
     save();log('Package edited: '+p.name);modalClose();renderPackages();
   };
 });
}
function deletePackageFinal(id){
 if(role!=='super')return;
 var used=db.clients.some(function(c){return c.package===id;});
 if(used){alert('Ye package client me used hai. Pehle client package change karein.');return;}
 if(!confirm('Delete this package?'))return;
 var i=db.packages.findIndex(function(x){return x.id===id;});
 if(i>-1){
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:'packages',item:db.packages[i],deletedBy:user().name,deletedAt:fmt()});
   db.packages.splice(i,1);save();log('Package deleted');renderPackages();
 }
}
function bindBranchPackageCrudFinal(){
 if(role!=='super')return;
 document.querySelectorAll('.superEditFinal').forEach(function(b){
   if(b.dataset.bound==='1')return;b.dataset.bound='1';
   b.onclick=function(){if(b.dataset.type==='branch')editBranchFinal(b.dataset.id); if(b.dataset.type==='package')editPackageFinal2(b.dataset.id);};
 });
 document.querySelectorAll('.superDeleteFinal').forEach(function(b){
   if(b.dataset.bound==='1')return;b.dataset.bound='1';
   b.onclick=function(){if(b.dataset.type==='branch')deleteBranchFinal(b.dataset.id); if(b.dataset.type==='package')deletePackageFinal(b.dataset.id);};
 });
}
function patchBranchPackageTablesFinal(){
 if(role!=='super')return;
 var bh=document.querySelector('#sec_branches table tr:first-child');
 if(bh&&!bh.dataset.manageHead){bh.dataset.manageHead='1';var th=document.createElement('th');th.textContent='Manage';bh.appendChild(th);}
 document.querySelectorAll('#sec_branches table tr').forEach(function(tr,i){
   if(i===0||tr.dataset.manageRow)return;tr.dataset.manageRow='1';
   var txt=tr.innerText;
   var found=db.branches.find(function(x){return txt.indexOf(x.id)>-1 || txt.indexOf(x.name)>-1;});
   if(found){var td=document.createElement('td');td.innerHTML=superManageButtonsFinal('branch',found.id);tr.appendChild(td);}
 });
 var ph=document.querySelector('#sec_packages table tr:first-child');
 if(ph&&!ph.dataset.manageHead){ph.dataset.manageHead='1';var th=document.createElement('th');th.textContent='Manage';ph.appendChild(th);}
 document.querySelectorAll('#sec_packages table tr').forEach(function(tr,i){
   if(i===0||tr.dataset.manageRow)return;tr.dataset.manageRow='1';
   var txt=tr.innerText;
   var found=db.packages.find(function(x){return txt.indexOf(x.id)>-1 || txt.indexOf(x.name)>-1;});
   if(found){var td=document.createElement('td');td.innerHTML=superManageButtonsFinal('package',found.id);tr.appendChild(td);}
 });
 bindBranchPackageCrudFinal();
}
document.addEventListener('click',function(){setTimeout(patchBranchPackageTablesFinal,100);});
setInterval(function(){try{patchBranchPackageTablesFinal();}catch(e){}},1000);



/* PROFESSIONAL PACKAGE BUILDER CRUD */
function editPackageBuilderFinal(id){
 var p=db.packages.find(function(x){return x.id===id;});
 if(!p){alert('Package not found');return;}
 modalOpen('Edit Professional Package',
 '<div class="formgrid3">'+
 inp('Package Name','pkgEditName','text',p.name||'')+
 inp('Monthly Price','pkgEditPrice','number',p.price||0)+
 inp('Posts','pkgEditPosts','number',p.posts||0)+
 inp('Videos / Reels','pkgEditVideos','number',p.videos||0)+
 inp('Campaign Days','pkgEditCampaign','number',p.campaign||0)+
 inp('WhatsApp Marketing','pkgEditWhatsapp','text',p.whatsapp||'')+
 inp('GMB Updates','pkgEditGmb','number',p.gmb||0)+
 inp('SEO Keywords','pkgEditSeo','number',p.seo||0)+
 '</div>'+area('Package Services / Points (one per line)','pkgEditPoints')+area('Custom Notes','pkgEditNotes')+
 '<br><button class="btn" id="savePkgBuilderFinal" type="button">Save Package Changes</button>',
 function(){
   $('pkgEditPoints').value=Array.isArray(p.points)?p.points.join('\\n'):(p.points||'');
   $('pkgEditNotes').value=p.notes||'';
   $('savePkgBuilderFinal').onclick=function(){
     p.name=v('pkgEditName')||p.name;
     p.price=+v('pkgEditPrice')||0;
     p.posts=+v('pkgEditPosts')||0;
     p.videos=+v('pkgEditVideos')||0;
     p.campaign=+v('pkgEditCampaign')||0;
     p.whatsapp=v('pkgEditWhatsapp');
     p.gmb=+v('pkgEditGmb')||0;
     p.seo=+v('pkgEditSeo')||0;
     p.points=v('pkgEditPoints').split('\\n').filter(function(x){return x.trim();});
     p.notes=v('pkgEditNotes');
     p.updatedBy=user().name;
     p.updatedAt=fmt();
     save();log('Professional package edited: '+p.name);modalClose();renderPackages();
   };
 });
}
function deletePackageBuilderFinal(id){
 if(role!=='super'){alert('Only Super Admin can delete package');return;}
 var used=db.clients.some(function(c){return c.package===id;});
 if(used){alert('Ye package client me used hai. Pehle client ka package change karein.');return;}
 if(!confirm('Delete this professional package?'))return;
 var i=db.packages.findIndex(function(x){return x.id===id;});
 if(i>-1){
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:'packages',item:db.packages[i],deletedBy:user().name,deletedAt:fmt()});
   db.packages.splice(i,1);
   save();log('Professional package deleted');renderPackages();
 }
}
function packageBuilderButtonsFinal(id){
 if(role!=='super')return '';
 return '<div class="package-builder-manage"><button class="btn secondary pkgBuilderEditFinal" data-id="'+id+'" type="button">Edit</button><button class="btn red pkgBuilderDeleteFinal" data-id="'+id+'" type="button">Delete</button></div>';
}
function bindPackageBuilderCrudFinal(){
 if(role!=='super')return;
 document.querySelectorAll('.pkgBuilderEditFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){editPackageBuilderFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgBuilderDeleteFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){deletePackageBuilderFinal(b.dataset.id);};});
}
function patchProfessionalPackageBuilderFinal(){
 if(role!=='super')return;
 var sec=document.getElementById('sec_packages');
 if(!sec)return;
 // Add manage buttons to package table rows
 var head=sec.querySelector('table tr:first-child');
 if(head && !head.dataset.pkgBuilderHead){head.dataset.pkgBuilderHead='1';var th=document.createElement('th');th.textContent='Builder Manage';head.appendChild(th);}
 sec.querySelectorAll('table tr').forEach(function(tr,i){
   if(i===0||tr.dataset.pkgBuilderRow)return;
   var txt=tr.innerText||'';
   var p=db.packages.find(function(x){return txt.indexOf(x.id)>-1 || (x.name&&txt.indexOf(x.name)>-1);});
   if(p){
     tr.dataset.pkgBuilderRow='1';
     var td=document.createElement('td');td.innerHTML=packageBuilderButtonsFinal(p.id);tr.appendChild(td);
   }
 });
 // Add manage block under package cards/boxes in Professional Package Builder
 (db.packages||[]).forEach(function(p){
   if(sec.querySelector('[data-pkg-manage-card="'+p.id+'"]'))return;
   var candidates=Array.from(sec.querySelectorAll('.package-card,.pkg-card,.pricing-card,.card,.dash-card')).filter(function(el){
     return (el.innerText||'').indexOf(p.name)>-1 && !el.querySelector('.pkgBuilderEditFinal');
   });
   if(candidates.length){
     var div=document.createElement('div');
     div.className='package-manage-card';
     div.dataset.pkgManageCard=p.id;
     div.innerHTML='<b>Super Admin Package Builder Manage</b>'+packageBuilderButtonsFinal(p.id);
     candidates[0].appendChild(div);
   }
 });
 bindPackageBuilderCrudFinal();
}
document.addEventListener('click',function(){setTimeout(patchProfessionalPackageBuilderFinal,120);});
setInterval(function(){try{patchProfessionalPackageBuilderFinal();}catch(e){}},1000);



/* SUPER ADMIN USER LOGIN MANAGEMENT */
function ensureUserLoginManagementFinal(){
 labels.users='User Login Management';
 icons.users='🔐';
 if(menus.super && menus.super.indexOf('users')===-1){
   var pos=menus.super.indexOf('settings');
   if(pos<0)pos=menus.super.length;
   menus.super.splice(pos,0,'users');
 }
 if(!document.getElementById('sec_users')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_users';main.appendChild(div);
 }
 renders.users=renderUserLoginManagementFinal;
}
function linkedPersonNameFinal(u){
 if(u.emp)return empName(u.emp);
 if(u.client)return clientName(u.client);
 return u.name||'-';
}
function linkedBranchFinal(u){
 if(u.emp){var e=db.employees.find(function(x){return x.id===u.emp;});return e?branchName(e.branch):'-';}
 if(u.client){var c=db.clients.find(function(x){return x.id===u.client;});return c?branchName(c.branch):'-';}
 return 'Company';
}
function editUserLoginFinal(email){
 if(role!=='super'){alert('Only Super Admin can change login ID/password');return;}
 var u=db.users.find(function(x){return x.email===email;});
 if(!u)return;
 modalOpen('Change Login ID / Password',
 '<div class="formgrid">'+
 inp('Name','luName','text',u.name||'')+
 inp('Login ID / Email','luEmail','email',u.email||'')+
 inp('New Password','luPass','text',u.pass||'')+
 sel('Role','luRole',['super','manager','employee','sales','client'])+
 sel('Login Status','luStatus',['Active','Disabled'])+
 '</div><br><button class="btn" id="saveLoginUserFinal" type="button">Save Login Details</button>',
 function(){
   $('luRole').value=u.role;
   $('luStatus').value=u.status||'Active';
   $('saveLoginUserFinal').onclick=function(){
     var newEmail=v('luEmail').trim().toLowerCase();
     if(!newEmail){alert('Login ID required');return;}
     var duplicate=db.users.some(function(x){return x.email===newEmail && x!==u;});
     if(duplicate){alert('This login ID already exists. Use another login ID.');return;}
     u.name=v('luName')||u.name;
     u.email=newEmail;
     u.pass=v('luPass')||u.pass;
     u.role=v('luRole')||u.role;
     u.status=v('luStatus')||'Active';
     u.updatedBy=user().name;
     u.updatedAt=fmt();
     save();log('User login changed: '+u.email);
     alert('Login details updated successfully');
     modalClose();renderUserLoginManagementFinal();
   };
 });
}
function resetUserPasswordFinal(email){
 if(role!=='super')return;
 var u=db.users.find(function(x){return x.email===email;}); if(!u)return;
 var pass='FLR'+Math.floor(100000+Math.random()*900000);
 u.pass=pass;u.updatedBy=user().name;u.updatedAt=fmt();
 save();log('Password reset: '+u.email);
 alert('New password for '+u.email+' is: '+pass);
 renderUserLoginManagementFinal();
}
function toggleUserLoginFinal(email){
 if(role!=='super')return;
 var u=db.users.find(function(x){return x.email===email;}); if(!u)return;
 if(u.role==='super' && u.email===user().email){alert('You cannot disable your own Super Admin login.');return;}
 u.status=(u.status==='Disabled')?'Active':'Disabled';
 u.updatedBy=user().name;u.updatedAt=fmt();
 save();log('Login status changed: '+u.email);
 renderUserLoginManagementFinal();
}
function renderUserLoginManagementFinal(){
 ensureUserLoginManagementFinal();
 if(role!=='super'){set('sec_users','<div class="card"><h3>Access Denied</h3><p>Only Super Admin can manage login IDs and passwords.</p></div>');return;}
 var rows=db.users||[];
 var managers=rows.filter(function(u){return u.role==='manager';}).length;
 var employees=rows.filter(function(u){return u.role==='employee'||u.role==='sales';}).length;
 var clients=rows.filter(function(u){return u.role==='client';}).length;
 var disabled=rows.filter(function(u){return u.status==='Disabled';}).length;
 set('sec_users','<div class="user-login-hero"><h2>User Login Management</h2><p>Super Admin kisi bhi Branch Manager, Employee, Sales Employee aur Client ki login ID/password change kar sakta hai.</p></div>'+
 '<div class="user-login-grid"><div class="user-login-kpi">Total Users<b>'+rows.length+'</b></div><div class="user-login-kpi">Managers<b>'+managers+'</b></div><div class="user-login-kpi">Employees/Sales<b>'+employees+'</b></div><div class="user-login-kpi">Clients<b>'+clients+'</b></div></div>'+
 '<div class="card"><div class="toolbar"><h3>Login Accounts</h3><span class="small">Disabled: '+disabled+'</span></div>'+
 table(rows,['User','Role','Login ID','Password','Branch / Link','Status','Action'],function(u){
   var status=u.status||'Active';
   return '<tr><td><b>'+linkedPersonNameFinal(u)+'</b><br><span class="small">'+(u.name||'')+'</span></td><td><span class="login-role-badge">'+u.role+'</span></td><td>'+u.email+'</td><td><code>'+u.pass+'</code></td><td>'+linkedBranchFinal(u)+'<br><span class="small">'+(u.emp?'EMP: '+u.emp:(u.client?'CLIENT: '+u.client:'Company Login'))+'</span></td><td><span class="login-status-badge '+(status==='Disabled'?'disabled':'')+'">'+status+'</span></td><td><button class="btn secondary editLoginUserFinal" data-email="'+u.email+'">Edit</button> <button class="btn orange resetLoginPassFinal" data-email="'+u.email+'">Reset Password</button> <button class="btn red toggleLoginUserFinal" data-email="'+u.email+'">'+(status==='Disabled'?'Enable':'Disable')+'</button></td></tr>';
 })+'</div>');
 document.querySelectorAll('.editLoginUserFinal').forEach(function(b){b.onclick=function(){editUserLoginFinal(b.dataset.email);};});
 document.querySelectorAll('.resetLoginPassFinal').forEach(function(b){b.onclick=function(){resetUserPasswordFinal(b.dataset.email);};});
 document.querySelectorAll('.toggleLoginUserFinal').forEach(function(b){b.onclick=function(){toggleUserLoginFinal(b.dataset.email);};});
}
ensureUserLoginManagementFinal();



/* EMPLOYEE FULL VIEW EDIT */
function viewEmployeeFullFinal(id){
 var e=db.employees.find(function(x){return x.id===id;}); if(!e)return;
 var u=db.users.find(function(x){return x.emp===id;})||{};
 var docs=(db.employeeDocs||[]).filter(function(d){return d.emp===id;});
 var docHtml=docs.length?table(docs,['Document','Status','File','Response'],function(d){return '<tr><td>'+d.docType+'</td><td>'+badge(d.status)+'</td><td>'+(d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">View/Download</a>':'-')+'</td><td>'+(d.managerResponse||'-')+'</td></tr>';}):'<p class="small">No documents submitted.</p>';
 modalOpen('Employee Full Details',
 '<div class="emp-full-profile"><div class="emp-photo-box"><img src="'+(u.photo||e.photo||(($('avatar')&&$('avatar').src)||''))+'"><h3>'+e.name+'</h3><span class="small">'+e.designation+'</span></div>'+
 '<div><div class="emp-info-grid">'+
 '<div class="emp-info-item"><small>Employee ID</small><b>'+e.id+'</b></div>'+
 '<div class="emp-info-item"><small>Branch</small><b>'+branchName(e.branch)+'</b></div>'+
 '<div class="emp-info-item"><small>Team</small><b>'+(e.team||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Phone</small><b>'+(e.phone||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Email</small><b>'+(e.email||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Salary</small><b>₹'+Number(e.salary||0).toLocaleString('en-IN')+'</b></div>'+
 '<div class="emp-info-item"><small>Joining Date</small><b>'+(e.joining||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Status</small><b>'+(e.status||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Login ID</small><b>'+(u.email||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>PAN</small><b>'+(e.pan||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Aadhaar</small><b>'+(e.aadhaar||'-')+'</b></div>'+
 '<div class="emp-info-item"><small>Target / Incentive</small><b>'+(e.target||0)+' / ₹'+(e.incentive||0)+'</b></div>'+
 '</div><br><div class="card" style="box-shadow:none"><h3>Address & Bank Details</h3><p><b>Address:</b> '+(e.address||'-')+'</p><p><b>Bank:</b> '+(e.bank||'-')+'</p><p><b>Emergency Contact:</b> '+(e.emergency||'-')+'</p></div></div></div><br>'+
 '<div class="card" style="box-shadow:none"><h3>Submitted Documents</h3>'+docHtml+'</div><br>'+
 (role==='super'?'<button class="btn" id="editEmpFromViewFinal" type="button">Edit Employee</button>':'') ,
 function(){ if($('editEmpFromViewFinal'))$('editEmpFromViewFinal').onclick=function(){modalClose();editEmployeeFullFinal(id);}; });
}
function editEmployeeFullFinal(id){
 if(role!=='super'){alert('Only Super Admin can edit employee details');return;}
 var e=db.employees.find(function(x){return x.id===id;}); if(!e)return;
 var branchOpts=db.branches.map(function(b){return b.id+'|'+b.name;});
 var u=db.users.find(function(x){return x.emp===id;})||{};
 modalOpen('Edit Complete Employee Details',
 '<div class="formgrid3">'+
 inp('Employee Name','efName','text',e.name||'')+
 inp('Designation','efDesignation','text',e.designation||'')+
 sel('Team / Department','efTeam',['Operations','Sales','Design','SEO','Accounts','HR','Management','Content','Video','Development'])+
 sel('Branch','efBranch',branchOpts)+
 inp('Phone','efPhone','text',e.phone||'')+
 inp('Email','efEmail','email',e.email||'')+
 inp('Monthly Salary','efSalary','number',e.salary||0)+
 inp('Joining Date','efJoining','date',e.joining||'')+
 inp('PAN Number','efPan','text',e.pan||'')+
 inp('Aadhaar Number','efAadhaar','text',e.aadhaar||'')+
 inp('Bank Account Details','efBank','text',e.bank||'')+
 inp('IFSC Code','efIfsc','text',e.ifsc||'')+
 inp('UPI ID','efUpi','text',e.upi||'')+
 inp('Sales Target','efTarget','number',e.target||0)+
 inp('Incentive Per Client','efIncentive','number',e.incentive||0)+
 inp('Emergency Contact','efEmergency','text',e.emergency||'')+
 inp('Address','efAddress','text',e.address||'')+
 inp('Qualification','efQualification','text',e.qualification||'')+
 inp('Experience','efExperience','text',e.experience||'')+
 sel('Status','efStatus',['Active','Inactive','Resigned','On Hold'])+
 inp('Login ID','efLogin','email',u.email||e.email||'')+
 inp('Login Password','efPass','text',u.pass||'')+
 '</div>'+area('Notes','efNotes')+
 '<br><button class="btn" id="saveEmpFullFinal" type="button">Save Complete Details</button>',
 function(){
   $('efTeam').value=e.team||'Operations';
   $('efBranch').value=e.branch+'|'+branchName(e.branch);
   $('efStatus').value=e.status||'Active';
   $('efNotes').value=e.notes||'';
   $('saveEmpFullFinal').onclick=function(){
     e.name=v('efName');e.designation=v('efDesignation');e.team=v('efTeam');e.branch=(v('efBranch').split('|')[0]||e.branch);
     e.phone=v('efPhone');e.email=v('efEmail');e.salary=+v('efSalary')||0;e.joining=v('efJoining');
     e.pan=v('efPan');e.aadhaar=v('efAadhaar');e.bank=v('efBank');e.ifsc=v('efIfsc');e.upi=v('efUpi');
     e.target=+v('efTarget')||0;e.incentive=+v('efIncentive')||0;e.emergency=v('efEmergency');e.address=v('efAddress');
     e.qualification=v('efQualification');e.experience=v('efExperience');e.status=v('efStatus');e.notes=v('efNotes');
     if(v('efLogin')){
       var existing=db.users.find(function(x){return x.emp===e.id;});
       if(existing){existing.email=v('efLogin');existing.pass=v('efPass')||existing.pass;existing.name=e.name;existing.role=(e.team==='Sales'?'sales':(e.team==='Management'?'manager':existing.role||'employee'));}
       else db.users.push({role:(e.team==='Sales'?'sales':'employee'),email:v('efLogin'),pass:v('efPass')||'123456',name:e.name,emp:e.id,client:'',status:'Active',color:'#281668',photo:''});
     }
     save();log('Complete employee details updated: '+e.name);modalClose();renderEmployees();
   };
 });
}
function patchEmployeeFullButtonsFinal(){
 var sec=document.getElementById('sec_employees'); if(!sec)return;
 var head=sec.querySelector('table tr:first-child');
 if(head && !head.dataset.fullEmpHead){head.dataset.fullEmpHead='1';var th=document.createElement('th');th.textContent='View / Complete Edit';head.appendChild(th);}
 sec.querySelectorAll('table tr').forEach(function(tr,i){
   if(i===0||tr.dataset.fullEmpRow)return;
   var txt=tr.innerText||'';
   var e=db.employees.find(function(x){return txt.indexOf(x.id)>-1 || (x.name&&txt.indexOf(x.name)>-1);});
   if(e){
     tr.dataset.fullEmpRow='1';
     var td=document.createElement('td');
     td.innerHTML='<div class="emp-action-row"><button class="btn secondary empViewFullFinal" data-id="'+e.id+'" type="button">View</button>'+(role==='super'?'<button class="btn empEditFullFinal" data-id="'+e.id+'" type="button">Complete Edit</button>':'')+'</div>';
     tr.appendChild(td);
   }
 });
 document.querySelectorAll('.empViewFullFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){viewEmployeeFullFinal(b.dataset.id);};});
 document.querySelectorAll('.empEditFullFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){editEmployeeFullFinal(b.dataset.id);};});
}
document.addEventListener('click',function(){setTimeout(patchEmployeeFullButtonsFinal,120);});
setInterval(function(){try{patchEmployeeFullButtonsFinal();}catch(e){}},1000);



/* CLIENT CREDENTIAL VAULT + PERMISSION MANAGEMENT */
function ensureCredentialVaultFinal(){
 labels.credentials='Credential Vault';
 icons.credentials='🔐';
 ['super','manager','employee','sales','client'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('credentials')===-1){
     var pos=menus[r].indexOf('clients');
     if(pos<0)pos=menus[r].indexOf('settings');
     if(pos<0)pos=menus[r].length;
     menus[r].splice(pos+1,0,'credentials');
   }
 });
 if(!db.clientCredentials)db.clientCredentials=[];
 if(!document.getElementById('sec_credentials')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_credentials';main.appendChild(div);
 }
 renders.credentials=renderCredentialVaultFinal;
}
function credentialPlatformsFinal(){
 return ['Facebook','Instagram','LinkedIn','X / Twitter','YouTube','Gmail','Google Business Profile','Google Ads','Meta Ads Manager','Google Analytics GA4','Google Search Console','WordPress / Website','Hosting / cPanel','Domain Registrar','WhatsApp Business','Canva','ChatGPT / AI Tools','Mailchimp','Zoho','Razorpay / Payment Gateway','Custom Platform'];
}
function currentEmpIdFinal(){var u=user();return u.emp||'';}
function currentClientIdFinal(){var u=user();return u.client||'';}
function credentialAllowedFinal(c,perm){
 if(role==='super')return true;
 var u=user(), empId=currentEmpIdFinal(), clientId=currentClientIdFinal();
 if(role==='manager'){
   var me=emp();
   var cli=db.clients.find(function(x){return x.id===c.client;});
   if(!cli || cli.branch!==me.branch)return false;
   return c.permissions && c.permissions.some(function(p){return (p.emp===empId || p.role==='manager' || p.role==='branch') && (perm==='view'?p.view:p.edit);});
 }
 if(role==='client'){
   return c.client===clientId && c.clientAccess==='View' && perm==='view';
 }
 if(role==='employee'||role==='sales'){
   return c.permissions && c.permissions.some(function(p){return p.emp===empId && (perm==='view'?p.view:p.edit);});
 }
 return false;
}
function visibleCredentialsFinal(){
 ensureCredentialVaultFinal();
 return (db.clientCredentials||[]).filter(function(c){return credentialAllowedFinal(c,'view');});
}
function credentialPermissionHTMLFinal(perms){
 if(!perms||!perms.length)return '<span class="small">No employee permission</span>';
 return perms.map(function(p){return '<span class="cred-perm">'+(p.emp?empName(p.emp):(p.role||'-'))+' '+(p.view?'View':'')+' '+(p.edit?'Edit':'')+'</span>';}).join('');
}
function credentialFormFinal(editId){
 if(!(role==='super'||role==='manager')){alert('Only Super Admin/Manager can add credentials');return;}
 var edit=editId?db.clientCredentials.find(function(x){return x.id===editId;}):null;
 var empOpts=empOptionsScopedFinal?empOptionsScopedFinal():db.employees.map(function(e){return e.id+'|'+e.name;});
 var clientOpts=clientOptionsScopedFinal?clientOptionsScopedFinal():db.clients.map(function(c){return c.id+'|'+c.name;});
 modalOpen(edit?'Edit Client Credential':'Add Client Credential',
 '<div class="formgrid3">'+
 sel('Client','credClientF',clientOpts)+
 sel('Platform','credPlatformF',credentialPlatformsFinal())+
 inp('Username / Email','credUserF','text',edit?edit.username:'')+
 inp('Password','credPassF','text',edit?edit.password:'')+
 inp('Login URL','credUrlF','text',edit?edit.url:'')+
 inp('Recovery Email','credRecoveryEmailF','text',edit?edit.recoveryEmail:'')+
 inp('Recovery Mobile','credRecoveryMobileF','text',edit?edit.recoveryMobile:'')+
 sel('2FA Status','cred2faF',['Enabled','Disabled','Unknown'])+
 sel('Client Access','credClientAccessF',['Hide','View'])+
 inp('Expiry / Review Date','credExpiryF','date',edit?edit.expiry:'')+
 '</div>'+area('Backup Codes / Notes','credNotesF')+
 '<div class="card" style="box-shadow:none;margin-top:12px"><h3>Employee Permission</h3><p class="small">Selected employee ko View/Edit access de sakte hain.</p><div class="formgrid3">'+
 sel('Employee','credEmpPermF',empOpts)+
 sel('View Access','credViewPermF',['Yes','No'])+
 sel('Edit Access','credEditPermF',['No','Yes'])+
 '</div><button class="btn secondary" id="addCredPermF" type="button">+ Add Permission</button><div id="credPermListF" style="margin-top:10px"></div></div>'+
 '<br><button class="btn" id="saveCredentialF" type="button">Save Credential</button>',
 function(){
   var tempPerms=edit?(edit.permissions||[]).slice():[];
   if(edit){
     $('credClientF').value=edit.client+'|'+clientName(edit.client);
     $('credPlatformF').value=edit.platform;
     $('cred2faF').value=edit.twofa||'Unknown';
     $('credClientAccessF').value=edit.clientAccess||'Hide';
     $('credNotesF').value=edit.notes||'';
   }
   function renderPerms(){
     $('credPermListF').innerHTML=tempPerms.map(function(p,i){return '<span class="cred-perm">'+(p.emp?empName(p.emp):(p.role||'-'))+' View:'+(p.view?'Yes':'No')+' Edit:'+(p.edit?'Yes':'No')+' <button class="btn red removePermF" data-i="'+i+'" type="button">x</button></span>';}).join('');
     document.querySelectorAll('.removePermF').forEach(function(b){b.onclick=function(){tempPerms.splice(Number(b.dataset.i),1);renderPerms();};});
   }
   renderPerms();
   $('addCredPermF').onclick=function(){
     var empId=(v('credEmpPermF').split('|')[0]||'');
     if(empId==='none'){alert('Select employee');return;}
     tempPerms.push({emp:empId,view:v('credViewPermF')==='Yes',edit:v('credEditPermF')==='Yes'});
     renderPerms();
   };
   $('saveCredentialF').onclick=function(){
     var c=edit||{id:uid('CRED'),createdAt:fmt()};
     c.client=(v('credClientF').split('|')[0]||'');
     c.platform=v('credPlatformF');
     c.username=v('credUserF');
     c.password=v('credPassF');
     c.url=v('credUrlF');
     c.recoveryEmail=v('credRecoveryEmailF');
     c.recoveryMobile=v('credRecoveryMobileF');
     c.twofa=v('cred2faF');
     c.clientAccess=v('credClientAccessF');
     c.expiry=v('credExpiryF');
     c.notes=v('credNotesF');
     c.permissions=tempPerms;
     c.updatedBy=user().name;c.updatedAt=fmt();
     if(!edit)db.clientCredentials.unshift(c);
     if(typeof pushRoleNotificationFinal==='function'){
       pushRoleNotificationFinal('Credentials','Credential saved: '+clientName(c.client)+' - '+c.platform,{target:'managerBranch',branch:(db.clients.find(function(x){return x.id===c.client;})||{}).branch});
       tempPerms.forEach(function(p){pushRoleNotificationFinal('Credentials','Credential access granted: '+c.platform,{target:'emp',emp:p.emp});});
     }
     save();log('Credential saved: '+c.platform+' for '+clientName(c.client));modalClose();renderCredentialVaultFinal();
   };
 });
}
function viewCredentialFinal(id){
 var c=db.clientCredentials.find(function(x){return x.id===id;}); if(!c || !credentialAllowedFinal(c,'view')){alert('No access');return;}
 modalOpen('Credential Detail',
 '<div class="cred-card"><span class="cred-platform">'+c.platform+'</span><h3>'+clientName(c.client)+'</h3><p><b>Username:</b> '+(c.username||'-')+'</p><p><b>Password:</b> <span class="cred-secret" id="secretPassF">••••••••</span> <button class="btn secondary" id="showPassF" type="button">Show</button> <button class="btn secondary" id="copyPassF" type="button">Copy</button></p><p><b>URL:</b> '+(c.url?'<a href="'+c.url+'" target="_blank">'+c.url+'</a>':'-')+'</p><p><b>2FA:</b> '+(c.twofa||'-')+'</p><p><b>Recovery:</b> '+(c.recoveryEmail||'-')+' / '+(c.recoveryMobile||'-')+'</p><p><b>Notes:</b><br>'+(c.notes||'-')+'</p><p><b>Permissions:</b><br>'+credentialPermissionHTMLFinal(c.permissions)+'</p></div>',
 function(){
   $('showPassF').onclick=function(){var el=$('secretPassF');el.textContent=el.textContent==='••••••••'?c.password:'••••••••';};
   $('copyPassF').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(c.password||'');alert('Password copied');};
 });
}
function deleteCredentialFinal(id){
 if(!(role==='super'||role==='manager'))return;
 var c=db.clientCredentials.find(function(x){return x.id===id;}); if(!c)return;
 if(!credentialAllowedFinal(c,'edit') && role!=='super'){alert('No edit permission');return;}
 if(!confirm('Delete credential?'))return;
 var i=db.clientCredentials.findIndex(function(x){return x.id===id;});
 if(i>-1){if(!db.trash)db.trash=[];db.trash.unshift({id:uid('TRASH'),collection:'clientCredentials',item:db.clientCredentials[i],deletedBy:user().name,deletedAt:fmt()});db.clientCredentials.splice(i,1);save();log('Credential deleted');renderCredentialVaultFinal();}
}

/* GROUPED CLIENT CREDENTIAL CARDS */

/* CREDENTIAL FILTER + COLLAPSIBLE CLIENT PROFILE FINAL */
var credentialFilterStateFinal={client:'all',platform:'all',search:''};
function credentialsGroupedByClientFinal(rows){
 var map={}; rows.forEach(function(c){ if(!map[c.client])map[c.client]=[]; map[c.client].push(c); });
 return Object.keys(map).map(function(clientId){return {client:clientId,items:map[clientId]};});
}
function platformOptionsFromCredentialsFinal(rows){
 var set={}; rows.forEach(function(c){if(c.platform)set[c.platform]=1;});
 return ['all|All Platforms'].concat(Object.keys(set).sort().map(function(x){return x+'|'+x;}));
}
function clientOptionsFromCredentialsFinal(rows){
 var set={}; rows.forEach(function(c){if(c.client)set[c.client]=1;});
 return ['all|All Clients'].concat(Object.keys(set).sort().map(function(id){return id+'|'+clientName(id);}));
}
function filteredCredentialsFinal(rows){
 var cf=credentialFilterStateFinal.client||'all', pf=credentialFilterStateFinal.platform||'all', s=String(credentialFilterStateFinal.search||'').toLowerCase();
 return rows.filter(function(c){
   if(cf!=='all' && c.client!==cf)return false;
   if(pf!=='all' && c.platform!==pf)return false;
   if(s && (clientName(c.client)+' '+c.platform+' '+(c.username||'')+' '+(c.url||'')).toLowerCase().indexOf(s)<0)return false;
   return true;
 });
}
function credentialFilterPanelFinal(allRows){
 return '<div class="cred-filter-panel"><h3>Credential Filter</h3><div class="cred-filter-grid-final">'+
 '<div><label>Client</label><select id="credClientFilterFinal">'+clientOptionsFromCredentialsFinal(allRows).map(function(o){var a=o.split('|');return '<option value="'+a[0]+'">'+a[1]+'</option>';}).join('')+'</select></div>'+
 '<div><label>Platform</label><select id="credPlatformFilterFinal">'+platformOptionsFromCredentialsFinal(allRows).map(function(o){var a=o.split('|');return '<option value="'+a[0]+'">'+a[1]+'</option>';}).join('')+'</select></div>'+
 '<div><label>Search</label><input id="credSearchFilterFinal" type="text" placeholder="Client, platform, username..."></div>'+
 '<button class="btn" id="applyCredFilterFinal" type="button">Apply Filter</button></div><p class="small">Client name par click karne par uske platforms show/hide honge.</p></div>';
}
function clientPlatformEditRowFinal(i,c){
 c=c||{};
 return '<div class="client-edit-platform-box" data-i="'+i+'" data-id="'+(c.id||'')+'"><div class="multi-cred-head"><b>Platform '+(i+1)+'</b><button class="btn red deleteClientPlatformRowFinal" type="button">Remove</button></div>'+
 '<div class="formgrid3">'+
 sel('Platform','cepPlatform_'+i,credentialPlatformsFinal())+
 inp('Username / Email','cepUser_'+i,'text',c.username||'')+
 inp('Password','cepPass_'+i,'text',c.password||'')+
 inp('Login URL','cepUrl_'+i,'text',c.url||'')+
 inp('Recovery Email','cepRecovery_'+i,'text',c.recoveryEmail||'')+
 sel('2FA','cep2fa_'+i,['Enabled','Disabled','Unknown'])+
 inp('Expiry','cepExpiry_'+i,'date',c.expiry||'')+
 sel('Client Access','cepClientAccess_'+i,['Hide','View'])+
 sel('Employee Permission','cepEmp_'+i,(typeof empOptionsScopedFinal==='function'?empOptionsScopedFinal():['none|No Employee']))+
 sel('View Access','cepView_'+i,['Yes','No'])+
 sel('Edit Access','cepEdit_'+i,['No','Yes'])+
 '</div>'+area('Notes','cepNotes_'+i)+'</div>';
}
function editClientCredentialProfileFinal(clientId){
 if(!(role==='super'||role==='manager')){alert('Only Super Admin/Manager can edit client credentials');return;}
 var clientCreds=(db.clientCredentials||[]).filter(function(c){return c.client===clientId && credentialAllowedFinal(c,'view');});
 modalOpen('Edit Client Credential Profile','<h3>'+clientName(clientId)+'</h3><div id="clientPlatformEditListFinal">'+clientCreds.map(function(c,i){return clientPlatformEditRowFinal(i,c);}).join('')+'</div><button class="btn secondary" id="addClientPlatformFinal" type="button">+ Add More Platform</button> <button class="btn" id="saveClientPlatformsFinal" type="button">Save Client Platforms</button>',function(){
   var rowCount=clientCreds.length;
   function bindDel(){document.querySelectorAll('.deleteClientPlatformRowFinal').forEach(function(b){b.onclick=function(){var row=b.closest('.client-edit-platform-box');if(row){row.dataset.deleted='1';row.style.display='none';}};});}
   bindDel();
   $('addClientPlatformFinal').onclick=function(){$('clientPlatformEditListFinal').insertAdjacentHTML('beforeend',clientPlatformEditRowFinal(rowCount,null));rowCount++;bindDel();};
   $('saveClientPlatformsFinal').onclick=function(){
     document.querySelectorAll('.client-edit-platform-box').forEach(function(row){
       var i=row.dataset.i,id=row.dataset.id;
       if(row.dataset.deleted==='1'){if(id){var idx=db.clientCredentials.findIndex(function(x){return x.id===id;});if(idx>-1)db.clientCredentials.splice(idx,1);}return;}
       var platform=v('cepPlatform_'+i), username=v('cepUser_'+i), pass=v('cepPass_'+i);
       if(!platform || (!username && !pass))return;
       var c=id?db.clientCredentials.find(function(x){return x.id===id;}):null;
       if(!c){c={id:uid('CRED'),client:clientId,createdAt:fmt(),permissions:[]};db.clientCredentials.unshift(c);}
       c.client=clientId;c.platform=platform;c.username=username;c.password=pass;c.url=v('cepUrl_'+i);c.recoveryEmail=v('cepRecovery_'+i);c.twofa=v('cep2fa_'+i);c.expiry=v('cepExpiry_'+i);c.notes=v('cepNotes_'+i);c.clientAccess=v('cepClientAccess_'+i);c.updatedAt=fmt();c.updatedBy=user().name;
       var empId=(v('cepEmp_'+i).split('|')[0]||'');
       if(empId&&empId!=='none')c.permissions=[{emp:empId,view:v('cepView_'+i)==='Yes',edit:v('cepEdit_'+i)==='Yes'}];
     });
     save();log('Client credential profile updated: '+clientName(clientId));modalClose();renderCredentialVaultFinal();
   };
 });
}
function renderCredentialVaultFinal(){
 ensureCredentialVaultFinal();
 var allRows=visibleCredentialsFinal(), rows=filteredCredentialsFinal(allRows), groups=credentialsGroupedByClientFinal(rows);
 var canAdd=(role==='super'||role==='manager');
 var cards=groups.map(function(g){
   return '<div class="group-client-card collapsed" data-client-card="'+g.client+'"><div class="group-client-head"><div class="group-client-title toggleClientCredFinal" data-client="'+g.client+'"><span class="client-toggle-icon">+</span><div><h3>'+clientName(g.client)+'</h3><span class="small">Click to view all platforms</span></div></div><div><span class="client-platform-count">'+g.items.length+' Platform(s)</span> '+(canAdd?'<button class="btn secondary editClientCredProfileFinal" data-client="'+g.client+'" type="button">Edit Client Platforms</button>':'')+'</div></div>'+
   '<div class="platform-list-grid">'+g.items.map(function(c){var canEdit=role==='super'||credentialAllowedFinal(c,'edit');return '<div class="platform-profile-card"><span class="cred-platform">'+c.platform+'</span><h3>'+c.platform+'</h3><p><b>User:</b> '+(c.username||'-')+'</p><p><b>Password:</b> <span class="cred-secret">••••••••</span></p><div class="platform-meta">2FA: '+(c.twofa||'-')+'<br>Expiry/Review: '+(c.expiry||'-')+'</div><div>'+credentialPermissionHTMLFinal(c.permissions)+'</div><div class="platform-actions"><button class="btn secondary viewCredF" data-id="'+c.id+'" type="button">View</button>'+(canEdit?'<button class="btn editCredF" data-id="'+c.id+'" type="button">Edit</button><button class="btn red delCredF" data-id="'+c.id+'" type="button">Delete</button>':'')+'</div></div>';}).join('')+'</div></div>';
 }).join('');
 set('sec_credentials','<div class="cred-hero"><h2>Client Credential Vault</h2><p>Single client profile me all platforms grouped; filter se platform/client access quickly dekhein.</p></div><div class="calendar-actions-final">'+(canAdd?'<button class="btn" id="addCredentialF" type="button">+ Add Client Credentials</button>':'')+'<button class="btn secondary" id="refreshCredentialF" type="button">Refresh</button></div>'+credentialFilterPanelFinal(allRows)+'<div class="cred-grid"><div class="cred-kpi">Clients<b>'+groups.length+'</b></div><div class="cred-kpi">Filtered Platforms<b>'+rows.length+'</b></div><div class="cred-kpi">Total Platforms<b>'+allRows.length+'</b></div><div class="cred-kpi">Filter Active<b>'+(credentialFilterStateFinal.platform!=='all'||credentialFilterStateFinal.client!=='all'?'Yes':'No')+'</b></div></div><div class="card"><h3>Client Credential Profiles</h3>'+(cards||'<p class="small">No credentials found.</p>')+'</div>');
 if($('credClientFilterFinal'))$('credClientFilterFinal').value=credentialFilterStateFinal.client;
 if($('credPlatformFilterFinal'))$('credPlatformFilterFinal').value=credentialFilterStateFinal.platform;
 if($('credSearchFilterFinal'))$('credSearchFilterFinal').value=credentialFilterStateFinal.search;
 if($('applyCredFilterFinal'))$('applyCredFilterFinal').onclick=function(){credentialFilterStateFinal.client=v('credClientFilterFinal');credentialFilterStateFinal.platform=v('credPlatformFilterFinal');credentialFilterStateFinal.search=v('credSearchFilterFinal');renderCredentialVaultFinal();};
 if($('addCredentialF'))$('addCredentialF').onclick=function(){if(typeof multiCredentialFormFinal==='function')multiCredentialFormFinal();else credentialFormFinal();};
 if($('refreshCredentialF'))$('refreshCredentialF').onclick=renderCredentialVaultFinal;
 document.querySelectorAll('.toggleClientCredFinal').forEach(function(b){b.onclick=function(){var card=document.querySelector('[data-client-card="'+b.dataset.client+'"]');if(card){card.classList.toggle('collapsed');var ic=card.querySelector('.client-toggle-icon');if(ic)ic.textContent=card.classList.contains('collapsed')?'+':'−';}};});
 document.querySelectorAll('.editClientCredProfileFinal').forEach(function(b){b.onclick=function(){editClientCredentialProfileFinal(b.dataset.client);};});
 document.querySelectorAll('.viewCredF').forEach(function(b){b.onclick=function(){viewCredentialFinal(b.dataset.id);};});
 document.querySelectorAll('.editCredF').forEach(function(b){b.onclick=function(){credentialFormFinal(b.dataset.id);};});
 document.querySelectorAll('.delCredF').forEach(function(b){b.onclick=function(){deleteCredentialFinal(b.dataset.id);};});
}

ensureCredentialVaultFinal();



/* MULTI PLATFORM CREDENTIAL ADD */
function multiCredentialRowHTMLFinal(i){
 return '<div class="multi-cred-row" data-row="'+i+'"><div class="multi-cred-head"><b><span class="multi-cred-num">'+(i+1)+'</span> Platform Credential</b><button class="btn red removeMultiCredFinal" data-row="'+i+'" type="button">Remove</button></div>'+
 '<div class="formgrid3">'+
 sel('Platform','mcPlatform_'+i,credentialPlatformsFinal())+
 inp('Username / Email','mcUser_'+i,'text')+
 inp('Password','mcPass_'+i,'text')+
 inp('Login URL','mcUrl_'+i,'text')+
 inp('Recovery Email','mcRecoveryEmail_'+i,'text')+
 inp('Recovery Mobile','mcRecoveryMobile_'+i,'text')+
 sel('2FA Status','mc2fa_'+i,['Enabled','Disabled','Unknown'])+
 inp('Expiry / Review Date','mcExpiry_'+i,'date')+
 '</div>'+area('Backup Codes / Notes','mcNotes_'+i)+'</div>';
}
function multiCredentialFormFinal(){
 if(!(role==='super'||role==='manager')){alert('Only Super Admin/Manager can add credentials');return;}
 var clientOpts=clientOptionsScopedFinal?clientOptionsScopedFinal():db.clients.map(function(c){return c.id+'|'+c.name;});
 var empOpts=empOptionsScopedFinal?empOptionsScopedFinal():db.employees.map(function(e){return e.id+'|'+e.name;});
 var rowCount=1;
 modalOpen('Add Multiple Client Credentials',
 '<div class="formgrid3">'+
 sel('Client','multiCredClientF',clientOpts)+
 sel('Client Access','multiCredClientAccessF',['Hide','View'])+
 sel('Default Employee Permission','multiCredEmpF',empOpts)+
 sel('View Access','multiCredViewF',['Yes','No'])+
 sel('Edit Access','multiCredEditF',['No','Yes'])+
 '</div><div id="multiCredentialRowsFinal">'+multiCredentialRowHTMLFinal(0)+'</div>'+
 '<button class="btn secondary" id="addMoreCredentialFinal" type="button">+ Add More Platform</button> '+
 '<button class="btn" id="saveMultiCredentialFinal" type="button">Save All Credentials</button>',
 function(){
   function bindRemove(){
     document.querySelectorAll('.removeMultiCredFinal').forEach(function(b){
       b.onclick=function(){
         var row=document.querySelector('.multi-cred-row[data-row="'+b.dataset.row+'"]');
         if(document.querySelectorAll('.multi-cred-row').length<=1){alert('At least one platform required');return;}
         if(row)row.remove();
       };
     });
   }
   bindRemove();
   $('addMoreCredentialFinal').onclick=function(){
     var wrap=$('multiCredentialRowsFinal');
     wrap.insertAdjacentHTML('beforeend',multiCredentialRowHTMLFinal(rowCount));
     rowCount++;
     bindRemove();
   };
   $('saveMultiCredentialFinal').onclick=function(){
     var clientId=(v('multiCredClientF').split('|')[0]||'');
     if(!clientId || clientId==='none'){alert('Select client');return;}
     var empId=(v('multiCredEmpF').split('|')[0]||'');
     var perms=[];
     if(empId && empId!=='none')perms.push({emp:empId,view:v('multiCredViewF')==='Yes',edit:v('multiCredEditF')==='Yes'});
     var saved=0;
     document.querySelectorAll('.multi-cred-row').forEach(function(row){
       var i=row.dataset.row;
       var platform=v('mcPlatform_'+i), username=v('mcUser_'+i), pass=v('mcPass_'+i);
       if(!platform || (!username && !pass))return;
       db.clientCredentials.unshift({
         id:uid('CRED'),
         client:clientId,
         platform:platform,
         username:username,
         password:pass,
         url:v('mcUrl_'+i),
         recoveryEmail:v('mcRecoveryEmail_'+i),
         recoveryMobile:v('mcRecoveryMobile_'+i),
         twofa:v('mc2fa_'+i),
         clientAccess:v('multiCredClientAccessF'),
         expiry:v('mcExpiry_'+i),
         notes:v('mcNotes_'+i),
         permissions:perms.slice(),
         createdAt:fmt(),
         updatedAt:fmt(),
         updatedBy:user().name
       });
       saved++;
     });
     if(!saved){alert('Please fill at least one platform username/password');return;}
     if(typeof pushRoleNotificationFinal==='function'){
       var branch=(db.clients.find(function(x){return x.id===clientId;})||{}).branch;
       pushRoleNotificationFinal('Credentials',saved+' credentials added for '+clientName(clientId),{target:'managerBranch',branch:branch});
       perms.forEach(function(p){pushRoleNotificationFinal('Credentials','Credential access granted for '+clientName(clientId),{target:'emp',emp:p.emp});});
     }
     save();log(saved+' client credentials added for '+clientName(clientId));modalClose();renderCredentialVaultFinal();
   };
 });
}



/* BULK PERMISSION FOR ALL CLIENT PLATFORMS */
function branchEmployeeOptionsForCredentialFinal(){
 var branches=(typeof scopedBranchesFinal==='function'?scopedBranchesFinal():db.branches);
 var employees=(typeof scopedEmployeesFinal==='function'?scopedEmployeesFinal():db.employees);
 return {branches:branches,employees:employees};
}
function renderBulkEmployeeListFinal(branchId,selected){
 selected=selected||[];
 var data=branchEmployeeOptionsForCredentialFinal();
 var employees=data.employees.filter(function(e){return !branchId || branchId==='all' || e.branch===branchId;});
 if(!employees.length)return '<p class="small">No employee found for selected branch.</p>';
 return employees.map(function(e){
   var checked=selected.indexOf(e.id)>-1?'checked':'';
   return '<div class="bulk-employee-item"><label><input type="checkbox" class="bulkPermEmpFinal" value="'+e.id+'" '+checked+'> <span><b>'+e.name+'</b><br>'+e.designation+' • '+branchName(e.branch)+'</span></label></div>';
 }).join('');
}
function getBulkPermissionsFinal(){
 var out=[];
 document.querySelectorAll('.bulkPermEmpFinal:checked').forEach(function(x){
   out.push({emp:x.value,view:v('bulkViewPermFinal')==='Yes',edit:v('bulkEditPermFinal')==='Yes'});
 });
 return out;
}
function bulkPermissionPanelFinal(existingPerms){
 existingPerms=existingPerms||[];
 var data=branchEmployeeOptionsForCredentialFinal();
 var branchOpts=['all|All Allowed Branches'].concat(data.branches.map(function(b){return b.id+'|'+b.name;}));
 var selected=existingPerms.map(function(p){return p.emp;}).filter(Boolean);
 return '<div class="bulk-perm-box"><h3>Bulk Permission For All Platforms</h3><p class="small">Har platform ke liye alag permission dene ki zarurat nahi. Branch filter se employees select karein aur same View/Edit access sabhi added platforms par apply hoga.</p>'+
 '<div class="formgrid3">'+
 sel('Filter Branch','bulkBranchFilterFinal',branchOpts)+
 sel('View Access','bulkViewPermFinal',['Yes','No'])+
 sel('Edit Access','bulkEditPermFinal',['No','Yes'])+
 '</div><div id="bulkEmployeeListFinal" class="bulk-employee-list">'+renderBulkEmployeeListFinal('all',selected)+'</div></div>';
}
function bindBulkPermissionPanelFinal(existingPerms){
 existingPerms=existingPerms||[];
 var selected=existingPerms.map(function(p){return p.emp;}).filter(Boolean);
 if($('bulkBranchFilterFinal'))$('bulkBranchFilterFinal').onchange=function(){
   $('bulkEmployeeListFinal').innerHTML=renderBulkEmployeeListFinal(v('bulkBranchFilterFinal'),selected);
 };
}

/* Override multi credential form with bulk permission */
function multiCredentialFormFinal(){
 if(!(role==='super'||role==='manager')){alert('Only Super Admin/Manager can add credentials');return;}
 var clientOpts=clientOptionsScopedFinal?clientOptionsScopedFinal():db.clients.map(function(c){return c.id+'|'+c.name;});
 var rowCount=1;
 modalOpen('Add Multiple Client Credentials',
 '<div class="formgrid3">'+
 sel('Client','multiCredClientF',clientOpts)+
 sel('Client Access','multiCredClientAccessF',['Hide','View'])+
 '</div>'+
 bulkPermissionPanelFinal([])+
 '<div id="multiCredentialRowsFinal">'+multiCredentialRowHTMLFinal(0)+'</div>'+
 '<button class="btn secondary" id="addMoreCredentialFinal" type="button">+ Add More Platform</button> '+
 '<button class="btn" id="saveMultiCredentialFinal" type="button">Save All Credentials</button>',
 function(){
   bindBulkPermissionPanelFinal([]);
   function bindRemove(){
     document.querySelectorAll('.removeMultiCredFinal').forEach(function(b){
       b.onclick=function(){
         var row=document.querySelector('.multi-cred-row[data-row="'+b.dataset.row+'"]');
         if(document.querySelectorAll('.multi-cred-row').length<=1){alert('At least one platform required');return;}
         if(row)row.remove();
       };
     });
   }
   bindRemove();
   $('addMoreCredentialFinal').onclick=function(){
     var wrap=$('multiCredentialRowsFinal');
     wrap.insertAdjacentHTML('beforeend',multiCredentialRowHTMLFinal(rowCount));
     rowCount++;
     bindRemove();
   };
   $('saveMultiCredentialFinal').onclick=function(){
     var clientId=(v('multiCredClientF').split('|')[0]||'');
     if(!clientId || clientId==='none'){alert('Select client');return;}
     var perms=getBulkPermissionsFinal();
     var saved=0;
     document.querySelectorAll('.multi-cred-row').forEach(function(row){
       var i=row.dataset.row;
       var platform=v('mcPlatform_'+i), username=v('mcUser_'+i), pass=v('mcPass_'+i);
       if(!platform || (!username && !pass))return;
       db.clientCredentials.unshift({
         id:uid('CRED'),client:clientId,platform:platform,username:username,password:pass,url:v('mcUrl_'+i),
         recoveryEmail:v('mcRecoveryEmail_'+i),recoveryMobile:v('mcRecoveryMobile_'+i),twofa:v('mc2fa_'+i),
         clientAccess:v('multiCredClientAccessF'),expiry:v('mcExpiry_'+i),notes:v('mcNotes_'+i),
         permissions:perms.slice(),createdAt:fmt(),updatedAt:fmt(),updatedBy:user().name
       });
       saved++;
     });
     if(!saved){alert('Please fill at least one platform username/password');return;}
     if(typeof pushRoleNotificationFinal==='function'){
       var branch=(db.clients.find(function(x){return x.id===clientId;})||{}).branch;
       pushRoleNotificationFinal('Credentials',saved+' credentials added for '+clientName(clientId),{target:'managerBranch',branch:branch});
       perms.forEach(function(p){pushRoleNotificationFinal('Credentials','Credential access granted for '+clientName(clientId),{target:'emp',emp:p.emp});});
     }
     save();log(saved+' client credentials added for '+clientName(clientId));modalClose();renderCredentialVaultFinal();
   };
 });
}

/* Override client profile edit to use one bulk permission for all platforms */
function editClientCredentialProfileFinal(clientId){
 if(!(role==='super'||role==='manager')){alert('Only Super Admin/Manager can edit client credentials');return;}
 var clientCreds=(db.clientCredentials||[]).filter(function(c){return c.client===clientId && credentialAllowedFinal(c,'view');});
 var commonPerms=(clientCreds[0]&&clientCreds[0].permissions)?clientCreds[0].permissions:[];
 modalOpen('Edit Client Credential Profile',
 '<h3>'+clientName(clientId)+'</h3>'+
 bulkPermissionPanelFinal(commonPerms)+
 '<div id="clientPlatformEditListFinal">'+clientCreds.map(function(c,i){return clientPlatformEditRowFinal(i,c);}).join('')+'</div>'+
 '<button class="btn secondary" id="addClientPlatformFinal" type="button">+ Add More Platform</button> <button class="btn" id="saveClientPlatformsFinal" type="button">Save Client Platforms</button>',
 function(){
   bindBulkPermissionPanelFinal(commonPerms);
   var rowCount=clientCreds.length;
   function bindDel(){document.querySelectorAll('.deleteClientPlatformRowFinal').forEach(function(b){b.onclick=function(){var row=b.closest('.client-edit-platform-box');if(row){row.dataset.deleted='1';row.style.display='none';}};});}
   bindDel();
   $('addClientPlatformFinal').onclick=function(){$('clientPlatformEditListFinal').insertAdjacentHTML('beforeend',clientPlatformEditRowFinal(rowCount,null));rowCount++;bindDel();};
   $('saveClientPlatformsFinal').onclick=function(){
     var bulkPerms=getBulkPermissionsFinal();
     document.querySelectorAll('.client-edit-platform-box').forEach(function(row){
       var i=row.dataset.i,id=row.dataset.id;
       if(row.dataset.deleted==='1'){
         if(id){var idx=db.clientCredentials.findIndex(function(x){return x.id===id;});if(idx>-1)db.clientCredentials.splice(idx,1);}
         return;
       }
       var platform=v('cepPlatform_'+i), username=v('cepUser_'+i), pass=v('cepPass_'+i);
       if(!platform || (!username && !pass))return;
       var c=id?db.clientCredentials.find(function(x){return x.id===id;}):null;
       if(!c){c={id:uid('CRED'),client:clientId,createdAt:fmt()};db.clientCredentials.unshift(c);}
       c.client=clientId;c.platform=platform;c.username=username;c.password=pass;c.url=v('cepUrl_'+i);c.recoveryEmail=v('cepRecovery_'+i);
       c.twofa=v('cep2fa_'+i);c.expiry=v('cepExpiry_'+i);c.notes=v('cepNotes_'+i);c.clientAccess=v('cepClientAccess_'+i);
       c.permissions=bulkPerms.slice();c.updatedAt=fmt();c.updatedBy=user().name;
     });
     save();log('Client credential profile updated with bulk permissions: '+clientName(clientId));modalClose();renderCredentialVaultFinal();
   };
 });
}



function clientPlatformEditRowFinal(i,c){
 c=c||{};
 return '<div class="client-edit-platform-box" data-i="'+i+'" data-id="'+(c.id||'')+'"><div class="multi-cred-head"><b>Platform '+(i+1)+'</b><button class="btn red deleteClientPlatformRowFinal" type="button">Remove</button></div>'+
 '<div class="formgrid3">'+
 sel('Platform','cepPlatform_'+i,credentialPlatformsFinal())+
 inp('Username / Email','cepUser_'+i,'text',c.username||'')+
 inp('Password','cepPass_'+i,'text',c.password||'')+
 inp('Login URL','cepUrl_'+i,'text',c.url||'')+
 inp('Recovery Email','cepRecovery_'+i,'text',c.recoveryEmail||'')+
 sel('2FA','cep2fa_'+i,['Enabled','Disabled','Unknown'])+
 inp('Expiry','cepExpiry_'+i,'date',c.expiry||'')+
 sel('Client Access','cepClientAccess_'+i,['Hide','View'])+
 '</div>'+area('Notes','cepNotes_'+i)+'</div>';
}



/* SMART WORK CALENDAR MONTH/YEAR NAVIGATION FIX */
var calendarViewFinal={year:(new Date()).getFullYear(),month:(new Date()).getMonth()+1};
function pad2Final(n){return String(n).padStart(2,'0');}
function calendarMonthLabelFinal(){
 var d=new Date(calendarViewFinal.year,calendarViewFinal.month-1,1);
 return d.toLocaleString('en-IN',{month:'long',year:'numeric'});
}
function daysInCalendarMonthFinal(y,m){return new Date(y,m,0).getDate();}
function setCalendarMonthFinal(y,m){
 y=Number(y);m=Number(m);
 if(m<1){m=12;y--;} if(m>12){m=1;y++;}
 calendarViewFinal.year=y;calendarViewFinal.month=m;
 renderWorkCalendarFinal2();
}
function monthControlFinal(){
 return '<div class="calendar-month-control"><div class="calendar-month-grid">'+
 '<div><label>Calendar Month</label><input id="calendarMonthPickerFinal" type="month" value="'+calendarViewFinal.year+'-'+pad2Final(calendarViewFinal.month)+'"></div>'+
 '<div><label>Client Filter</label><select id="calendarClientFilterFinal"><option value="all">All Clients</option>'+scopedClientsFinal().map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>';}).join('')+'</select></div>'+
 '<div><label>Employee Filter</label><select id="calendarEmpFilterFinal"><option value="all">All Employees</option>'+scopedEmployeesFinal().map(function(e){return '<option value="'+e.id+'">'+e.name+'</option>';}).join('')+'</select></div>'+
 '<div class="calendar-month-title">'+calendarMonthLabelFinal()+'</div>'+
 '<div class="month-nav-btns"><button class="btn secondary" id="prevCalendarMonthFinal" type="button">← Previous</button><button class="btn secondary" id="todayCalendarMonthFinal" type="button">Current</button><button class="btn secondary" id="nextCalendarMonthFinal" type="button">Next →</button></div>'+
 '</div></div>';
}
function workVisibleRowsFinal(){
 var rows=db.workCalendar||[];
 if(role==='employee'||role==='sales')rows=rows.filter(function(w){return w.emp===emp().id;});
 if(role==='client')rows=rows.filter(function(w){return w.client===client().id;});
 if(role==='manager')rows=rows.filter(function(w){var e=db.employees.find(function(x){return x.id===w.emp;});return e&&e.branch===emp().branch;});
 var cf=document.getElementById('calendarClientFilterFinal')?v('calendarClientFilterFinal'):'all';
 var ef=document.getElementById('calendarEmpFilterFinal')?v('calendarEmpFilterFinal'):'all';
 if(cf&&cf!=='all')rows=rows.filter(function(w){return w.client===cf;});
 if(ef&&ef!=='all')rows=rows.filter(function(w){return w.emp===ef;});
 return rows;
}
function renderWorkCalendarFinal2(){
 if(typeof ensureSmartCalendarFinal==='function')ensureSmartCalendarFinal();
 var rows=workVisibleRowsFinal();
 var canManage=(role==='super'||role==='manager');
 var y=calendarViewFinal.year,m=calendarViewFinal.month,days=daysInCalendarMonthFinal(y,m);
 var ym=y+'-'+pad2Final(m);
 var monthRows=rows.filter(function(w){return String(w.date||'').slice(0,7)===ym;});
 var futureRows=rows.filter(function(w){return new Date(w.date)>new Date(y,m,0);}).length;
 var cal='';
 for(var d=1; d<=days; d++){
   var date=y+'-'+pad2Final(m)+'-'+pad2Final(d);
   var dayRows=monthRows.filter(function(w){return w.date===date;});
   cal+='<div class="day-card-final"><div class="day-num-final">'+d+'</div>'+dayRows.slice(0,8).map(function(w){return '<span class="work-pill-final '+w.status+'" data-wid="'+w.id+'"><b>'+w.service+'</b><br>'+clientName(w.client)+'<br><small>'+empName(w.emp)+' • '+w.status+'</small></span>';}).join('')+'</div>';
 }
 set('sec_workcalendar','<div class="calendar-hero-final"><h2>Smart Work Calendar & Auto Task Assignment</h2><p>Ab month/year select karke current, next month ya future dates ka work schedule aur report dekh sakte hain.</p></div>'+
 monthControlFinal()+
 '<div class="calendar-actions-final">'+(canManage?'<button class="btn" id="addCalendarWorkFinal2" type="button">+ Add Work</button><button class="btn secondary" id="autoGenerateChartFinal2" type="button">Auto Generate Monthly Chart</button>':'')+'<button class="btn secondary" id="calendarRefreshFinal2" type="button">Refresh</button></div>'+
 '<div class="calendar-kpis-final"><div class="calendar-kpi-final">Selected Month Work<b>'+monthRows.length+'</b></div><div class="calendar-kpi-final">Pending<b>'+monthRows.filter(function(w){return w.status==='Pending';}).length+'</b></div><div class="calendar-kpi-final">Completed<b>'+monthRows.filter(function(w){return w.status==='Completed';}).length+'</b></div><div class="calendar-kpi-final">Future Scheduled<b>'+futureRows+'</b></div></div>'+
 '<div class="card"><div class="toolbar"><h3>Monthly Work Chart - '+calendarMonthLabelFinal()+'</h3><span class="future-work-badge">'+ym+'</span></div><div class="month-grid-final">'+cal+'</div></div><br>'+
 '<div class="card"><h3>Work List - '+calendarMonthLabelFinal()+'</h3>'+table(monthRows,['Date','Client','Employee','Service','Status','Action'],function(w){var actions='<button class="btn secondary wcDetailF2" data-id="'+w.id+'" type="button">View</button> ';if(role==='employee'||role==='sales'||role==='manager'||role==='super'){actions+='<button class="btn green wcStartF2" data-id="'+w.id+'" type="button">Start</button> <button class="btn wcSubmitF2" data-id="'+w.id+'" type="button">Submit</button> ';}if(canManage){actions+='<button class="btn secondary wcDoneF2" data-id="'+w.id+'" type="button">Complete</button>';}return '<tr><td>'+w.date+'</td><td>'+clientName(w.client)+'</td><td>'+empName(w.emp)+'</td><td><b>'+w.service+'</b><br><span class="small">'+w.title+'</span></td><td>'+badge(w.status)+'</td><td>'+actions+'</td></tr>';})+'</div>');
 $('calendarMonthPickerFinal').onchange=function(){var parts=v('calendarMonthPickerFinal').split('-');setCalendarMonthFinal(parts[0],parts[1]);};
 $('prevCalendarMonthFinal').onclick=function(){setCalendarMonthFinal(calendarViewFinal.year,calendarViewFinal.month-1);};
 $('nextCalendarMonthFinal').onclick=function(){setCalendarMonthFinal(calendarViewFinal.year,calendarViewFinal.month+1);};
 $('todayCalendarMonthFinal').onclick=function(){var n=new Date();setCalendarMonthFinal(n.getFullYear(),n.getMonth()+1);};
 if($('calendarClientFilterFinal'))$('calendarClientFilterFinal').onchange=renderWorkCalendarFinal2;
 if($('calendarEmpFilterFinal'))$('calendarEmpFilterFinal').onchange=renderWorkCalendarFinal2;
 if($('addCalendarWorkFinal2'))$('addCalendarWorkFinal2').onclick=addWorkCalendarFinal2;
 if($('autoGenerateChartFinal2'))$('autoGenerateChartFinal2').onclick=autoGenerateCalendarFinal2;
 if($('calendarRefreshFinal2'))$('calendarRefreshFinal2').onclick=renderWorkCalendarFinal2;
 document.querySelectorAll('.work-pill-final,.wcDetailF2').forEach(function(b){b.onclick=function(){wcDetailFinal2(b.dataset.wid||b.dataset.id);};});
 document.querySelectorAll('.wcStartF2').forEach(function(b){b.onclick=function(){wcSetStatusFinal2(b.dataset.id,'Working');};});
 document.querySelectorAll('.wcDoneF2').forEach(function(b){b.onclick=function(){wcSetStatusFinal2(b.dataset.id,'Completed');};});
 document.querySelectorAll('.wcSubmitF2').forEach(function(b){b.onclick=function(){calendarSubmitFinal2(b.dataset.id);};});
}
function addWorkCalendarFinal2(){
 if(typeof hideCalendarActionButtonsFinal==='function')hideCalendarActionButtonsFinal();
 modalOpen('Add Work Calendar Task',
 '<div class="formgrid3">'+
 sel('Client','wcClientF2',clientOptionsScopedFinal())+
 sel('Employee','wcEmpF2',empOptionsScopedFinal())+
 sel('Service','wcServiceF2',wcServicesFinal2())+
 inp('Work Date','wcDateF2','date',calendarViewFinal.year+'-'+pad2Final(calendarViewFinal.month)+'-01')+
 inp('Topic / Work Title','wcTitleF2','text','Social Media Post')+
 sel('Priority','wcPriorityF2',['Normal','High','Urgent'])+
 '</div>'+area('Work Details / Instructions','wcDetailsF2')+
 '<br><button class="btn" id="saveWorkCalendarFinal2" type="button">Save & Auto Assign Task</button>',
 function(){
   $('saveWorkCalendarFinal2').onclick=function(){
     var w={id:uid('WC'),client:(v('wcClientF2').split('|')[0]||''),emp:(v('wcEmpF2').split('|')[0]||''),service:v('wcServiceF2'),date:v('wcDateF2')||today(),title:v('wcTitleF2')||v('wcServiceF2'),priority:v('wcPriorityF2'),details:v('wcDetailsF2'),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
     db.workCalendar.push(w);
     db.tasks.push({id:uid('TSK'),title:w.service+' - '+w.title,client:w.client,assignedTo:w.emp,deadline:w.date,priority:w.priority,status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     if(typeof pushRoleNotificationFinal==='function')pushRoleNotificationFinal('Task','New Smart Work Calendar task assigned: '+w.title,{target:'emp',emp:w.emp,client:w.client});
     var d=new Date(w.date);calendarViewFinal.year=d.getFullYear();calendarViewFinal.month=d.getMonth()+1;
     save();log('Smart Work Calendar task assigned: '+w.title);modalClose();if(typeof restoreCalendarActionButtonsFinal==='function')restoreCalendarActionButtonsFinal();renderWorkCalendarFinal2();
   };
 });
}
function autoGenerateCalendarFinal2(){
 if(typeof hideCalendarActionButtonsFinal==='function')hideCalendarActionButtonsFinal();
 modalOpen('Auto Generate Monthly Client Work Chart',
 '<div class="formgrid3">'+
 sel('Client','agClientF2',clientOptionsScopedFinal())+
 sel('Default Employee','agEmpF2',empOptionsScopedFinal())+
 inp('Start Date','agStartF2','date',calendarViewFinal.year+'-'+pad2Final(calendarViewFinal.month)+'-01')+
 '</div><div class="service-chip-list-final">'+wcServicesFinal2().map(function(s,i){return '<label class="service-chip-final"><input type="checkbox" class="agSvcF2" value="'+s+'" '+(i<10?'checked':'')+'> '+s+'</label>';}).join('')+'</div><br><button class="btn" id="generateChartFinal2" type="button">Generate Calendar & Assign Tasks</button>',
 function(){
   $('generateChartFinal2').onclick=function(){
     var clientId=(v('agClientF2').split('|')[0]||''), empId=(v('agEmpF2').split('|')[0]||''), start=new Date(v('agStartF2')||today());
     var services=[].slice.call(document.querySelectorAll('.agSvcF2:checked')).map(function(x){return x.value;});
     if(!services.length){alert('Select at least one service');return;}
     services.forEach(function(s,i){
       var d=new Date(start); d.setDate(start.getDate()+i*2);
       var date=d.toISOString().slice(0,10);
       var w={id:uid('WC'),client:clientId,emp:empId,service:s,date:date,title:s,priority:'Normal',details:'Auto generated monthly work for '+clientName(clientId),status:'Pending',createdBy:user().name,createdAt:fmt(),submission:'',feedback:'',result:''};
       db.workCalendar.push(w);
       db.tasks.push({id:uid('TSK'),title:s+' - '+clientName(clientId),client:clientId,assignedTo:empId,deadline:date,priority:'Normal',status:'Pending',desc:w.details,createdAt:fmt(),fromCalendar:w.id});
     });
     calendarViewFinal.year=start.getFullYear();calendarViewFinal.month=start.getMonth()+1;
     save();log('Smart Work Calendar monthly chart generated');modalClose();if(typeof restoreCalendarActionButtonsFinal==='function')restoreCalendarActionButtonsFinal();renderWorkCalendarFinal2();
   };
 });
}
if(typeof renders!=='undefined')renders.workcalendar=renderWorkCalendarFinal2;



/* SUNDAY PAID OFF FINAL RULE */
function isSundayDateFinal(dateStr){
 var d=new Date(String(dateStr||today())+'T00:00:00');
 return d.getDay()===0;
}
function sundayPaidOffNoteFinal(){
 return '<div class="payroll-rule-note"><span class="sunday-paid-badge">Sunday Paid Off</span><br><span class="small">Sunday company paid weekly off rahega. Sunday ko leave, absence ya attendance missing hone par salary deduction apply nahi hogi.</span></div>';
}
function filterSundayDeductionsFinal(deductions){
 if(!Array.isArray(deductions))return deductions;
 return deductions.filter(function(d){
   if(isSundayDateFinal(d.date))return false;
   if(String(d.reason||'').toLowerCase().indexOf('sunday')>-1)return false;
   return true;
 });
}



/* CLIENT MENU CLEANUP + REPORT DOWNLOAD */
function cleanClientMenuFinal(){
 if(menus && menus.client){
   menus.client=menus.client.filter(function(x){
     return ['notifications','rules','reminders'].indexOf(x)===-1;
   });
 }
}
function downloadReportHTMLFinal(){
 return '<div class="report-download-panel"><h3>Report Download</h3><p class="small">Current report ko print ya HTML file ke रूप में download karein.</p><div class="report-download-actions"><button class="btn" id="downloadReportHtmlFinal" type="button">Download Report</button><button class="btn secondary" id="printReportFinal" type="button">Print / Save PDF</button></div></div>';
}
function bindReportDownloadFinal(){
 if($('downloadReportHtmlFinal'))$('downloadReportHtmlFinal').onclick=function(){
   var sec=$('sec_reports');
   var content=sec?sec.innerHTML:'';
   var html='<!doctype html><html><head><meta charset="utf-8"><title>Flourish Report</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#111}table{border-collapse:collapse;width:100%;margin:12px 0}td,th{border:1px solid #ddd;padding:8px;text-align:left}.btn,.report-download-actions{display:none}.card{border:1px solid #ddd;border-radius:12px;padding:14px;margin:12px 0}h1,h2,h3{color:#281668}</style></head><body><h2>Flourish Digital Pvt Ltd - Report</h2>'+content+'</body></html>';
   var blob=new Blob([html],{type:'text/html'});
   var a=document.createElement('a');
   a.href=URL.createObjectURL(blob);
   a.download='flourish-report-'+new Date().toISOString().slice(0,10)+'.html';
   a.click();
   URL.revokeObjectURL(a.href);
 };
 if($('printReportFinal'))$('printReportFinal').onclick=function(){window.print();};
}


setInterval(function(){try{if(document.getElementById('downloadReportHtmlFinal'))bindReportDownloadFinal();}catch(e){}},1200);


/* PACKAGE SEPARATE EDIT FINAL */
function editPackageSeparateFinal(id){
 if(role!=='super'){alert('Only Super Admin can edit package');return;}
 var p=db.packages.find(function(x){return x.id===id;});
 if(!p){alert('Package not found');return;}
 modalOpen('Edit Package - '+p.name,
 '<div class="formgrid3">'+
 inp('Package Name','sepPkgName','text',p.name||'')+
 inp('Package Amount','sepPkgPrice','number',p.price||0)+
 inp('Social Media Posts','sepPkgPosts','number',p.posts||0)+
 inp('Reels / Videos','sepPkgVideos','number',p.videos||0)+
 inp('Campaign Days','sepPkgCampaign','number',p.campaign||0)+
 inp('GMB Updates','sepPkgGmb','number',p.gmb||0)+
 inp('SEO Keywords','sepPkgSeo','number',p.seo||0)+
 inp('WhatsApp Marketing','sepPkgWhatsapp','text',p.whatsapp||'')+
 inp('Local Listing','sepPkgListing','text',p.listing||'')+
 inp('Review Card','sepPkgReview','text',p.reviewCard||'')+
 inp('NFC Card','sepPkgNfc','text',p.nfcCard||'')+
 inp('Website Work','sepPkgWebsite','text',p.website||'')+
 '</div>'+area('Services / Package Points (one per line)','sepPkgPoints')+area('Package Notes','sepPkgNotes')+
 '<br><button class="btn" id="saveSepPkgFinal" type="button">Save Package</button>',
 function(){
   $('sepPkgPoints').value=Array.isArray(p.points)?p.points.join('\\n'):(p.points||'');
   $('sepPkgNotes').value=p.notes||'';
   $('saveSepPkgFinal').onclick=function(){
     p.name=v('sepPkgName')||p.name;
     p.price=+v('sepPkgPrice')||0;
     p.posts=+v('sepPkgPosts')||0;
     p.videos=+v('sepPkgVideos')||0;
     p.campaign=+v('sepPkgCampaign')||0;
     p.gmb=+v('sepPkgGmb')||0;
     p.seo=+v('sepPkgSeo')||0;
     p.whatsapp=v('sepPkgWhatsapp');
     p.listing=v('sepPkgListing');
     p.reviewCard=v('sepPkgReview');
     p.nfcCard=v('sepPkgNfc');
     p.website=v('sepPkgWebsite');
     p.points=v('sepPkgPoints').split('\\n').map(function(x){return x.trim();}).filter(Boolean);
     p.notes=v('sepPkgNotes');
     p.updatedBy=user().name;
     p.updatedAt=fmt();
     save();log('Package separately edited: '+p.name);modalClose();renderPackages();
   };
 });
}
function deletePackageSeparateFinal(id){
 if(role!=='super'){alert('Only Super Admin can delete package');return;}
 var used=db.clients.some(function(c){return c.package===id;});
 if(used){alert('Ye package kisi client me assigned hai. Delete karne se pehle client ka package change karein.');return;}
 if(!confirm('Delete this package?'))return;
 var i=db.packages.findIndex(function(x){return x.id===id;});
 if(i>-1){
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:'packages',item:db.packages[i],deletedBy:user().name,deletedAt:fmt()});
   db.packages.splice(i,1);save();log('Package deleted: '+id);renderPackages();
 }
}
function pkgSeparateButtonsFinal(id){
 if(role!=='super')return '';
 return '<div class="pkg-separate-manage"><button class="btn secondary sepPkgEditFinal" data-id="'+id+'" type="button">Edit Package</button><button class="btn red sepPkgDeleteFinal" data-id="'+id+'" type="button">Delete</button></div>';
}
function bindPackageSeparateEditFinal(){
 if(role!=='super')return;
 document.querySelectorAll('.sepPkgEditFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){editPackageSeparateFinal(b.dataset.id);};});
 document.querySelectorAll('.sepPkgDeleteFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){deletePackageSeparateFinal(b.dataset.id);};});
}
function patchPackageSeparateEditFinal(){
 if(role!=='super')return;
 var sec=document.getElementById('sec_packages'); if(!sec)return;
 var head=sec.querySelector('table tr:first-child');
 if(head&&!head.dataset.sepPkgHead){head.dataset.sepPkgHead='1';var th=document.createElement('th');th.textContent='Separate Edit';head.appendChild(th);}
 sec.querySelectorAll('table tr').forEach(function(tr,i){
   if(i===0||tr.dataset.sepPkgRow)return;
   var txt=tr.innerText||'';
   var p=db.packages.find(function(x){return txt.indexOf(x.id)>-1 || (x.name&&txt.indexOf(x.name)>-1);});
   if(p){tr.dataset.sepPkgRow='1';var td=document.createElement('td');td.innerHTML=pkgSeparateButtonsFinal(p.id);tr.appendChild(td);}
 });
 (db.packages||[]).forEach(function(p){
   if(sec.querySelector('[data-sep-pkg-card="'+p.id+'"]'))return;
   var cards=Array.from(sec.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card')).filter(function(el){
     return (el.innerText||'').indexOf(p.name)>-1 && !el.querySelector('[data-sep-pkg-card]');
   });
   if(cards.length){
     var box=document.createElement('div');
     box.className='package-edit-highlight';
     box.dataset.sepPkgCard=p.id;
     box.innerHTML='<b>Manage this package separately</b>'+pkgSeparateButtonsFinal(p.id);
     cards[0].appendChild(box);
   }
 });
 bindPackageSeparateEditFinal();
}
document.addEventListener('click',function(){setTimeout(patchPackageSeparateEditFinal,120);});
setInterval(function(){try{patchPackageSeparateEditFinal();}catch(e){}},1000);



/* PACKAGE CARD ACTIONS FINAL */
function packageServicesTextFinal(p){
 var out=[];
 if(Array.isArray(p.points)) out=out.concat(p.points);
 else if(p.points) out=out.concat(String(p.points).split('\n'));
 ['Website SEO','Social Media Posts','Reels / Videos','GMB Updates','Creative Design','Facebook','Instagram','YouTube','WhatsApp Marketing','Local Listing','Review Card','NFC Card','Website Work'].forEach(function(k){
   var key=k.toLowerCase().replace(/[^a-z0-9]/g,'');
   var val=p[key]||p[k]||'';
   if(val && out.join(' ').indexOf(k)===-1) out.push(k+': '+val);
 });
 return out.filter(Boolean);
}
function viewPackageFinal(id){
 var p=db.packages.find(function(x){return x.id===id;});
 if(!p)return;
 var services=packageServicesTextFinal(p);
 modalOpen('Package Details',
 '<div class="card" style="box-shadow:none"><h2>'+p.name+'</h2><p><b>Package ID:</b> '+p.id+'</p><h2>₹'+Number(p.price||0).toLocaleString('en-IN')+'</h2><p><b>Posts:</b> '+(p.posts||'-')+' &nbsp; <b>Videos:</b> '+(p.videos||'-')+' &nbsp; <b>Campaign Days:</b> '+(p.campaign||'-')+'</p><h3>Services</h3><ul>'+services.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ul><p><b>Notes:</b><br>'+(p.notes||'-')+'</p><p class="small">Last Updated: '+(p.updatedAt||p.createdAt||'-')+'</p></div>');
}
function duplicatePackageFinal(id){
 if(role!=='super')return;
 var p=db.packages.find(function(x){return x.id===id;});
 if(!p)return;
 var n=JSON.parse(JSON.stringify(p));
 n.id=uid('PKG');
 n.name=p.name+' Copy';
 n.createdAt=fmt();
 n.updatedAt=fmt();
 n.updatedBy=user().name;
 db.packages.unshift(n);
 save();
 log('Package duplicated: '+p.name);
 renderPackages();
}
function packageCardButtonsFinal(id){
 if(role!=='super')return '<div class="package-card-actions-final"><button class="btn secondary pkgViewCardFinal" data-id="'+id+'" type="button">View</button></div>';
 return '<div class="package-card-actions-final"><button class="btn secondary pkgViewCardFinal" data-id="'+id+'" type="button">View</button><button class="btn pkgEditCardFinal" data-id="'+id+'" type="button">Edit</button><button class="btn red pkgDeleteCardFinal" data-id="'+id+'" type="button">Delete</button><button class="btn secondary pkgDuplicateCardFinal" data-id="'+id+'" type="button">Duplicate</button></div>';
}
function bindPackageCardActionsFinal(){
 document.querySelectorAll('.pkgViewCardFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){viewPackageFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgEditCardFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof editPackageSeparateFinal==='function')editPackageSeparateFinal(b.dataset.id);else if(typeof editPackageBuilderFinal==='function')editPackageBuilderFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgDeleteCardFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof deletePackageSeparateFinal==='function')deletePackageSeparateFinal(b.dataset.id);else if(typeof deletePackageBuilderFinal==='function')deletePackageBuilderFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgDuplicateCardFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){duplicatePackageFinal(b.dataset.id);};});
}
function patchPackageCardsFinal(){
 var sec=document.getElementById('sec_packages'); if(!sec)return;
 (db.packages||[]).forEach(function(p){
   if(sec.querySelector('[data-package-actions-final="'+p.id+'"]'))return;
   var candidates=Array.from(sec.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card')).filter(function(el){
     var txt=el.innerText||'';
     return txt.indexOf(p.name)>-1 && txt.indexOf('Package ID: '+p.id)>-1;
   });
   if(!candidates.length){
     candidates=Array.from(sec.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card')).filter(function(el){
       var txt=el.innerText||'';
       return txt.indexOf(p.name)>-1 && !el.closest('[data-package-actions-final]');
     });
   }
   if(candidates.length){
     var box=document.createElement('div');
     box.dataset.packageActionsFinal=p.id;
     box.innerHTML=packageCardButtonsFinal(p.id)+'<div class="package-card-footer-final">Package-wise manage: '+p.id+'</div>';
     candidates[0].appendChild(box);
   }
 });
 bindPackageCardActionsFinal();
 // Remove old global package manage panels to avoid first-package-only confusion
 Array.from(sec.querySelectorAll('.package-manage-card,.package-edit-highlight')).forEach(function(el){
   var parentText=(el.parentElement&&el.parentElement.innerText)||'';
   if(parentText.indexOf('Active Packages')>-1 || parentText.indexOf('Manage this package separately')>-1){ el.remove(); }
 });
}
document.addEventListener('click',function(){setTimeout(patchPackageCardsFinal,120);});
setInterval(function(){try{patchPackageCardsFinal();}catch(e){}},1000);



/* PACKAGE CARD FOOTER ACTIONS PROFESSIONAL FIX */
function packageCardFooterButtonsFinal(id){
 if(role!=='super')return '<div class="package-card-footer-actions-final"><button class="btn secondary pkgViewFooterFinal" data-id="'+id+'" type="button">👁 View</button></div>';
 return '<div class="package-card-footer-actions-final"><button class="btn secondary pkgViewFooterFinal" data-id="'+id+'" type="button">👁 View</button><button class="btn pkgEditFooterFinal" data-id="'+id+'" type="button">✏ Edit</button><button class="btn secondary pkgDuplicateFooterFinal" data-id="'+id+'" type="button">📄 Duplicate</button><button class="btn red pkgDeleteFooterFinal" data-id="'+id+'" type="button">🗑 Delete</button><div class="package-card-footer-meta-final">Package-wise manage: '+id+'</div></div>';
}
function bindPackageFooterActionsFinal(){
 document.querySelectorAll('.pkgViewFooterFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof viewPackageFinal==='function')viewPackageFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgEditFooterFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof editPackageSeparateFinal==='function')editPackageSeparateFinal(b.dataset.id);else if(typeof editPackageBuilderFinal==='function')editPackageBuilderFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgDuplicateFooterFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof duplicatePackageFinal==='function')duplicatePackageFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgDeleteFooterFinal').forEach(function(b){if(b.dataset.bound==='1')return;b.dataset.bound='1';b.onclick=function(){if(typeof deletePackageSeparateFinal==='function')deletePackageSeparateFinal(b.dataset.id);else if(typeof deletePackageBuilderFinal==='function')deletePackageBuilderFinal(b.dataset.id);};});
}
function findBestPackageCardFinal(sec,p){
 var candidates=Array.from(sec.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card,div'));
 candidates=candidates.filter(function(el){
   var txt=el.innerText||'';
   if(txt.indexOf(p.name)===-1)return false;
   if(txt.indexOf('Package ID: '+p.id)===-1 && txt.indexOf(p.id)===-1)return false;
   if(txt.indexOf('Active Packages')>-1 && el.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card').length>1)return false;
   return true;
 });
 if(!candidates.length)return null;
 candidates.sort(function(a,b){
   var ar=a.getBoundingClientRect?a.getBoundingClientRect().width*a.getBoundingClientRect().height:999999;
   var br=b.getBoundingClientRect?b.getBoundingClientRect().width*b.getBoundingClientRect().height:999999;
   return ar-br;
 });
 return candidates[0];
}
function patchPackageFooterActionsFinal(){
 var sec=document.getElementById('sec_packages'); if(!sec)return;
 // remove old generated rows that were displayed below cards
 Array.from(sec.querySelectorAll('[data-package-actions-final],.package-manage-card,.package-edit-highlight')).forEach(function(el){el.remove();});
 // remove footer holders whose package no longer exists
 Array.from(sec.querySelectorAll('.package-card-action-holder-final')).forEach(function(el){
   var id=el.dataset.pkgFooterFor;
   if(!(db.packages||[]).some(function(p){return p.id===id;}))el.remove();
 });
 (db.packages||[]).forEach(function(p){
   if(sec.querySelector('.package-card-action-holder-final[data-pkg-footer-for="'+p.id+'"]'))return;
   var card=findBestPackageCardFinal(sec,p);
   if(card){
     var holder=document.createElement('div');
     holder.className='package-card-action-holder-final';
     holder.dataset.pkgFooterFor=p.id;
     holder.innerHTML=packageCardFooterButtonsFinal(p.id);
     card.appendChild(holder);
   }
 });
 bindPackageFooterActionsFinal();
}
document.addEventListener('click',function(){setTimeout(patchPackageFooterActionsFinal,120);});
setInterval(function(){try{patchPackageFooterActionsFinal();}catch(e){}},900);



/* EMPLOYEE DOCUMENTS GROUPED VIEW FINAL */
var docFilterStateFinal={branch:'all',employee:'all',status:'all',docType:'all',search:''};
function docScopedEmployeesFinal(){
 if(role==='super')return db.employees||[];
 if(role==='manager')return (db.employees||[]).filter(function(e){return e.branch===emp().branch;});
 if(role==='employee'||role==='sales')return [emp()];
 return [];
}
function docScopedBranchesFinal(){
 if(role==='super')return db.branches||[];
 if(role==='manager')return db.branches.filter(function(b){return b.id===emp().branch;});
 var e=(role==='employee'||role==='sales')?emp():null;
 return e?db.branches.filter(function(b){return b.id===e.branch;}):[];
}
function groupedDocsByEmployeeFinal(rows){
 var map={};
 rows.forEach(function(d){if(!map[d.emp])map[d.emp]=[];map[d.emp].push(d);});
 return Object.keys(map).map(function(empId){return {emp:empId,docs:map[empId]};});
}
function filteredDocsFinal(){
 var rows=(db.employeeDocs||[]).slice();
 var allowed=docScopedEmployeesFinal().map(function(e){return e.id;});
 rows=rows.filter(function(d){return allowed.indexOf(d.emp)>-1;});
 var bf=docFilterStateFinal.branch, ef=docFilterStateFinal.employee, sf=docFilterStateFinal.status, tf=docFilterStateFinal.docType, search=String(docFilterStateFinal.search||'').toLowerCase();
 if(bf!=='all')rows=rows.filter(function(d){var e=db.employees.find(function(x){return x.id===d.emp;});return e&&e.branch===bf;});
 if(ef!=='all')rows=rows.filter(function(d){return d.emp===ef;});
 if(sf!=='all')rows=rows.filter(function(d){return d.status===sf;});
 if(tf!=='all')rows=rows.filter(function(d){return d.docType===tf;});
 if(search)rows=rows.filter(function(d){return (empName(d.emp)+' '+d.docType+' '+(d.docNo||'')+' '+(d.note||'')+' '+(d.managerResponse||'')).toLowerCase().indexOf(search)>-1;});
 return rows;
}
function docsFilterPanelFinal(){
 var branches=docScopedBranchesFinal();
 var employees=docScopedEmployeesFinal();
 return '<div class="docs-filter-panel-final"><h3>Document Filter</h3><div class="docs-filter-grid-final">'+
 '<div><label>Branch</label><select id="docBranchFilterFinal"><option value="all">All Branches</option>'+branches.map(function(b){return '<option value="'+b.id+'">'+b.name+'</option>';}).join('')+'</select></div>'+
 '<div><label>Employee</label><select id="docEmployeeFilterFinal"><option value="all">All Employees</option>'+employees.map(function(e){return '<option value="'+e.id+'">'+e.name+'</option>';}).join('')+'</select></div>'+
 '<div><label>Status</label><select id="docStatusFilterFinal"><option value="all">All Status</option><option>Pending</option><option>Approved</option><option>Resubmit</option></select></div>'+
 '<div><label>Document Type</label><select id="docTypeFilterFinal"><option value="all">All Documents</option>'+requiredDocsFinal().map(function(d){return '<option>'+d+'</option>';}).join('')+'</select></div>'+
 '<div><label>Search</label><input id="docSearchFilterFinal" type="text" placeholder="Employee, doc no, note..."></div>'+
 '<button class="btn" id="applyDocFilterFinal" type="button">Apply Filter</button><button class="btn secondary" id="resetDocFilterFinal" type="button">Reset</button>'+
 '</div><p class="small">Employee name/card par click karne par us employee ke sabhi submitted documents ek saath show honge.</p></div>';
}
function bindDocsFilterFinal(){
 if($('docBranchFilterFinal'))$('docBranchFilterFinal').value=docFilterStateFinal.branch;
 if($('docEmployeeFilterFinal'))$('docEmployeeFilterFinal').value=docFilterStateFinal.employee;
 if($('docStatusFilterFinal'))$('docStatusFilterFinal').value=docFilterStateFinal.status;
 if($('docTypeFilterFinal'))$('docTypeFilterFinal').value=docFilterStateFinal.docType;
 if($('docSearchFilterFinal'))$('docSearchFilterFinal').value=docFilterStateFinal.search;
 if($('applyDocFilterFinal'))$('applyDocFilterFinal').onclick=function(){
   docFilterStateFinal.branch=v('docBranchFilterFinal');
   docFilterStateFinal.employee=v('docEmployeeFilterFinal');
   docFilterStateFinal.status=v('docStatusFilterFinal');
   docFilterStateFinal.docType=v('docTypeFilterFinal');
   docFilterStateFinal.search=v('docSearchFilterFinal');
   renderDocumentsFinal();
 };
 if($('resetDocFilterFinal'))$('resetDocFilterFinal').onclick=function(){docFilterStateFinal={branch:'all',employee:'all',status:'all',docType:'all',search:''};renderDocumentsFinal();};
}
function employeeDocCompletionFromRowsFinal(empId,rows){
 var approved=rows.filter(function(d){return d.emp===empId&&d.status==='Approved';}).map(function(d){return d.docType;});
 var req=requiredDocsFinal();
 var done=req.filter(function(r){return approved.indexOf(r)>-1;}).length;
 return {done:done,total:req.length,pct:Math.round(done/req.length*100)};
}
function renderEmployeeDocGroupCardFinal(group,canReview){
 var e=db.employees.find(function(x){return x.id===group.emp;})||{name:empName(group.emp),branch:''};
 var docs=group.docs;
 var approved=docs.filter(function(d){return d.status==='Approved';}).length;
 var pending=docs.filter(function(d){return d.status==='Pending';}).length;
 var resubmit=docs.filter(function(d){return d.status==='Resubmit';}).length;
 var comp=employeeDocCompletionFromRowsFinal(group.emp,db.employeeDocs||[]);
 return '<div class="emp-doc-profile-card-final" data-emp-doc-card="'+group.emp+'"><div class="emp-doc-head-final toggleEmpDocsFinal" data-emp="'+group.emp+'"><div><h3><span class="emp-doc-toggle-final">+</span> '+e.name+'</h3><span class="small">'+(e.designation||'')+' • '+branchName(e.branch)+' • '+group.docs.length+' submitted document(s)</span><div class="emp-doc-kpis-final"><span>Approved: '+approved+'</span><span>Pending: '+pending+'</span><span>Resubmit: '+resubmit+'</span><span>Completion: '+comp.pct+'%</span></div></div><button class="btn secondary" type="button">View Documents</button></div>'+
 '<div class="emp-doc-list-final"><h3>Submitted Documents - '+e.name+'</h3>'+docs.map(function(d){var file=d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">Download/View</a><br><span class="small">'+(d.fileName||'-')+'</span>':'-';var actions='<button class="btn secondary viewDocF" data-id="'+d.id+'">View</button> ';if(canReview){actions+='<button class="btn green approveDocF" data-id="'+d.id+'">Approve</button> <button class="btn red resubmitDocF" data-id="'+d.id+'">Resubmit</button> ';}if((role==='employee'||role==='sales')&&(d.status==='Resubmit'||d.status==='Pending'))actions+='<button class="btn orange editDocF" data-id="'+d.id+'">Resubmit File</button>';return '<div class="doc-mini-row-final"><div class="toolbar"><div><b>'+d.docType+'</b><br><span class="small">No: '+(d.docNo||'-')+' • Issue: '+(d.issueDate||'-')+' • Expiry: '+(d.expiryDate||'-')+'</span></div><span class="doc-status '+d.status+'">'+d.status+'</span></div><p><b>File:</b> '+file+'</p><p><b>Response/Note:</b> '+(d.managerResponse||d.note||'-')+'</p><div class="calendar-actions-final">'+actions+'</div></div>';}).join('')+'</div></div>';
}
function renderDocumentsFinal(){
 ensureDocumentsFinal();
 var rows=filteredDocsFinal();
 var groups=groupedDocsByEmployeeFinal(rows);
 var pending=rows.filter(function(d){return d.status==='Pending';}).length;
 var approved=rows.filter(function(d){return d.status==='Approved';}).length;
 var resubmit=rows.filter(function(d){return d.status==='Resubmit';}).length;
 var canReview=(role==='super'||role==='manager');
 set('sec_documents','<div class="docs-hero"><h2>Employee Document Submission</h2><p>Employee-wise grouped document profile. Name par click karein aur us employee ke sabhi documents ek saath dekhein.</p></div>'+
 '<div class="calendar-actions-final"><button class="btn" id="addDocF" type="button">+ Submit Document</button><button class="btn secondary" id="refreshDocsF" type="button">Refresh</button></div>'+
 docsFilterPanelFinal()+
 '<div class="docs-grid"><div class="docs-kpi">Employees<b>'+groups.length+'</b></div><div class="docs-kpi">Pending<b>'+pending+'</b></div><div class="docs-kpi">Approved<b>'+approved+'</b></div><div class="docs-kpi">Resubmit<b>'+resubmit+'</b></div></div>'+
 '<div class="card"><h3>Employee Document Profiles</h3>'+(groups.length?groups.map(function(g){return renderEmployeeDocGroupCardFinal(g,canReview);}).join(''):'<p class="small">No documents found with selected filter.</p>')+'</div>');
 bindDocsFilterFinal();
 $('addDocF').onclick=function(){docUploadFormFinal();};
 $('refreshDocsF').onclick=renderDocumentsFinal;
 document.querySelectorAll('.toggleEmpDocsFinal').forEach(function(b){b.onclick=function(ev){if(ev.target.tagName==='BUTTON')return;var card=document.querySelector('[data-emp-doc-card="'+b.dataset.emp+'"]');if(card){card.classList.toggle('open');var ic=card.querySelector('.emp-doc-toggle-final');if(ic)ic.textContent=card.classList.contains('open')?'−':'+';}};});
 document.querySelectorAll('.approveDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Approved');};});
 document.querySelectorAll('.resubmitDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Resubmit');};});
 document.querySelectorAll('.editDocF').forEach(function(b){b.onclick=function(){docUploadFormFinal(b.dataset.id);};});
 document.querySelectorAll('.viewDocF').forEach(function(b){b.onclick=function(){var d=db.employeeDocs.find(function(x){return x.id===b.dataset.id;});modalOpen('Document Detail','<div class="doc-card"><h3>'+d.docType+'</h3><p><b>Employee:</b> '+empName(d.emp)+'</p><p><b>Status:</b> '+d.status+'</p><p><b>Response:</b> '+(d.managerResponse||'-')+'</p><p><b>File:</b> '+(d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">Download/View</a>':'-')+'</p></div>');};});
}



/* STRICT ROLE ACCESS ALL MODULES FINAL */
function strictCurrentEmpFinal(){
 var u=user();
 return u&&u.emp?db.employees.find(function(e){return e.id===u.emp;}):null;
}
function strictCurrentClientFinal(){
 var u=user();
 return u&&u.client?db.clients.find(function(c){return c.id===u.client;}):null;
}
function strictRoleNoteFinal(){
 if(role==='super')return '<div class="role-access-note-final"><b>Super Admin Access:</b> Complete company, all branches, all employees, all clients, all reports.</div>';
 if(role==='manager')return '<div class="role-access-note-final"><b>Branch Manager Access:</b> Sirf apni branch ke employees, clients, tasks, attendance, documents aur reports.</div>';
 if(role==='employee'||role==='sales')return '<div class="role-access-note-final"><b>Employee Access:</b> Sirf apna assigned work, attendance, leave, documents, reminders aur reports.</div>';
 if(role==='client')return '<div class="role-access-note-final"><b>Client Access:</b> Sirf apne project/work reports, approvals aur invoices.</div>';
 return '';
}
function strictAllowedEmployeesFinal(){
 if(role==='super')return db.employees||[];
 var e=strictCurrentEmpFinal();
 if(role==='manager'&&e)return (db.employees||[]).filter(function(x){return x.branch===e.branch;});
 if((role==='employee'||role==='sales')&&e)return [e];
 return [];
}
function strictAllowedClientsFinal(){
 if(role==='super')return db.clients||[];
 var e=strictCurrentEmpFinal(), c=strictCurrentClientFinal();
 if(role==='client'&&c)return [c];
 if(role==='manager'&&e)return (db.clients||[]).filter(function(x){return x.branch===e.branch;});
 if((role==='employee'||role==='sales')&&e){
   var ids={};
   (db.tasks||[]).forEach(function(t){if(t.assignedTo===e.id)ids[t.client]=1;});
   (db.workCalendar||[]).forEach(function(w){if(w.emp===e.id)ids[w.client]=1;});
   (db.leads||[]).forEach(function(l){if(l.emp===e.id&&l.client)ids[l.client]=1;});
   return (db.clients||[]).filter(function(c){return ids[c.id];});
 }
 return [];
}
function strictAllowedBranchesFinal(){
 if(role==='super')return db.branches||[];
 var e=strictCurrentEmpFinal(), c=strictCurrentClientFinal();
 if(e)return (db.branches||[]).filter(function(b){return b.id===e.branch;});
 if(c)return (db.branches||[]).filter(function(b){return b.id===c.branch;});
 return [];
}
function strictIsAllowedEmpFinal(id){return strictAllowedEmployeesFinal().some(function(e){return e.id===id;});}
function strictIsAllowedClientFinal(id){return strictAllowedClientsFinal().some(function(c){return c.id===id;});}
function strictIsAllowedBranchFinal(id){return strictAllowedBranchesFinal().some(function(b){return b.id===id;});}

function scopedEmployeesFinal(){return strictAllowedEmployeesFinal();}
function scopedClientsFinal(){return strictAllowedClientsFinal();}
function scopedBranchesFinal(){return strictAllowedBranchesFinal();}
function empOptionsScopedFinal(){
 var arr=strictAllowedEmployeesFinal();
 return arr.length?arr.map(function(e){return e.id+'|'+e.name+' - '+branchName(e.branch);}):['none|No Employee'];
}
function clientOptionsScopedFinal(){
 var arr=strictAllowedClientsFinal();
 return arr.length?arr.map(function(c){return c.id+'|'+c.name;}):['none|No Client'];
}
function branchOptionsScopedFinal(){
 var arr=strictAllowedBranchesFinal();
 return arr.length?arr.map(function(b){return b.id+'|'+b.name;}):['none|No Branch'];
}
function cleanMenusStrictFinal(){
 if(menus.client){
   menus.client=menus.client.filter(function(x){
     return ['notifications','rules','reminders','employees','branches','payroll','attendance','leave','expenses','documents','users','settings'].indexOf(x)===-1;
   });
 }
 if(menus.employee){
   menus.employee=menus.employee.filter(function(x){
     return ['branches','clients','packages','sales','payroll','reports','rules','users'].indexOf(x)===-1;
   });
 }
 if(menus.sales){
   menus.sales=menus.sales.filter(function(x){
     return ['branches','employees','packages','payroll','rules','users'].indexOf(x)===-1;
   });
 }
 if(menus.manager){
   menus.manager=menus.manager.filter(function(x){
     return ['users'].indexOf(x)===-1;
   });
 }
}
function sanitizeFilterOptionsStrictFinal(){
 if(role==='super')return;
 // Remove broad company filters from non-super where not needed
 if(role==='employee'||role==='sales'||role==='client'){
   ['docBranchFilterFinal','docEmployeeFilterFinal','calendarClientFilterFinal','calendarEmpFilterFinal'].forEach(function(id){
     var el=document.getElementById(id);
     if(el){
       var wrap=el.closest('div');
       if(wrap)wrap.style.display='none';
     }
   });
 }
 if(role==='manager'){
   ['docBranchFilterFinal'].forEach(function(id){
     var el=document.getElementById(id);
     if(el){
       Array.from(el.options).forEach(function(o){
         if(o.value==='all')o.remove();
         else if(!strictIsAllowedBranchFinal(o.value))o.remove();
       });
     }
   });
 }
 // Generic select cleanup by id keyword
 Array.from(document.querySelectorAll('select')).forEach(function(sel){
   var id=(sel.id||'').toLowerCase();
   var allowed=[];
   if(id.indexOf('emp')>-1 || id.indexOf('employee')>-1)allowed=strictAllowedEmployeesFinal().map(function(e){return e.id;});
   else if(id.indexOf('client')>-1)allowed=strictAllowedClientsFinal().map(function(c){return c.id;});
   else if(id.indexOf('branch')>-1)allowed=strictAllowedBranchesFinal().map(function(b){return b.id;});
   else return;
   if(!allowed.length)return;
   Array.from(sel.options).forEach(function(o){
     var val=String(o.value||'').split('|')[0];
     if(val==='all' && (role==='employee'||role==='sales'||role==='client'))o.remove();
     else if(val!=='all' && val!=='none' && allowed.indexOf(val)===-1)o.remove();
   });
 });
}
function applyRoleBodyClassFinal(){
 document.body.classList.remove('role-super','role-manager','role-employee','role-sales','role-client');
 document.body.classList.add('role-'+role);
}

/* Override document grouped view so filters are shown only to Super/Manager */
function renderDocumentsFinal(){
 ensureDocumentsFinal();
 var rows=filteredDocsFinal();
 var groups=groupedDocsByEmployeeFinal(rows);
 var pending=rows.filter(function(d){return d.status==='Pending';}).length;
 var approved=rows.filter(function(d){return d.status==='Approved';}).length;
 var resubmit=rows.filter(function(d){return d.status==='Resubmit';}).length;
 var canReview=(role==='super'||role==='manager');
 var filterHtml=(role==='super'||role==='manager')?docsFilterPanelFinal():'';
 set('sec_documents',strictRoleNoteFinal()+'<div class="docs-hero"><h2>Employee Document Submission</h2><p>Employee-wise grouped document profile. Name par click karein aur us employee ke sabhi documents ek saath dekhein.</p></div>'+
 '<div class="calendar-actions-final"><button class="btn" id="addDocF" type="button">+ Submit Document</button><button class="btn secondary" id="refreshDocsF" type="button">Refresh</button></div>'+
 filterHtml+
 '<div class="docs-grid"><div class="docs-kpi">Employees<b>'+groups.length+'</b></div><div class="docs-kpi">Pending<b>'+pending+'</b></div><div class="docs-kpi">Approved<b>'+approved+'</b></div><div class="docs-kpi">Resubmit<b>'+resubmit+'</b></div></div>'+
 '<div class="card"><h3>Employee Document Profiles</h3>'+(groups.length?groups.map(function(g){return renderEmployeeDocGroupCardFinal(g,canReview);}).join(''):'<p class="small">No documents found.</p>')+'</div>');
 if(role==='super'||role==='manager')bindDocsFilterFinal();
 $('addDocF').onclick=function(){docUploadFormFinal();};
 $('refreshDocsF').onclick=renderDocumentsFinal;
 document.querySelectorAll('.toggleEmpDocsFinal').forEach(function(b){b.onclick=function(ev){if(ev.target.tagName==='BUTTON')return;var card=document.querySelector('[data-emp-doc-card="'+b.dataset.emp+'"]');if(card){card.classList.toggle('open');var ic=card.querySelector('.emp-doc-toggle-final');if(ic)ic.textContent=card.classList.contains('open')?'−':'+';}};});
 document.querySelectorAll('.approveDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Approved');};});
 document.querySelectorAll('.resubmitDocF').forEach(function(b){b.onclick=function(){reviewDocumentFinal(b.dataset.id,'Resubmit');};});
 document.querySelectorAll('.editDocF').forEach(function(b){b.onclick=function(){docUploadFormFinal(b.dataset.id);};});
 document.querySelectorAll('.viewDocF').forEach(function(b){b.onclick=function(){var d=db.employeeDocs.find(function(x){return x.id===b.dataset.id;});modalOpen('Document Detail','<div class="doc-card"><h3>'+d.docType+'</h3><p><b>Employee:</b> '+empName(d.emp)+'</p><p><b>Status:</b> '+d.status+'</p><p><b>Response:</b> '+(d.managerResponse||'-')+'</p><p><b>File:</b> '+(d.file?'<a href="'+d.file+'" download="'+(d.fileName||d.docType)+'">Download/View</a>':'-')+'</p></div>');};});
 setTimeout(sanitizeFilterOptionsStrictFinal,100);
}

/* Final safety hooks */
document.addEventListener('click',function(){setTimeout(function(){try{sanitizeFilterOptionsStrictFinal();applyRoleBodyClassFinal();}catch(e){}},150);});
setInterval(function(){try{cleanMenusStrictFinal();sanitizeFilterOptionsStrictFinal();applyRoleBodyClassFinal();}catch(e){}},1000);



/* NOTIFICATION CLEAR ALL FINAL */
function clearAllOwnNotificationsFinal(){
 if(!confirm('Clear all your notifications?'))return;
 normalizeNotificationsFinal();
 var u=user().email;
 (db.notificationsEx||[]).forEach(function(n){
   if(notificationVisibleFinal(n)){
     if(!n.clearedBy)n.clearedBy=[];
     if(n.clearedBy.indexOf(u)===-1)n.clearedBy.push(u);
     if(!n.readBy)n.readBy=[];
     if(n.readBy.indexOf(u)===-1)n.readBy.push(u);
   }
 });
 save();
 log('Notifications cleared by '+user().name);
 renderNotifications();
}
function visibleNotificationsFinal(){
 normalizeNotificationsFinal();
 var u=user().email;
 return (db.notificationsEx||[]).filter(function(n){
   if(n.clearedBy && n.clearedBy.indexOf(u)>-1)return false;
   return notificationVisibleFinal(n);
 }).sort(function(a,b){return new Date(b.createdAt)-new Date(a.createdAt);});
}
function renderNotifications(){
 autoGenerateRoleNotificationsFinal();
 var rows=visibleNotificationsFinal();
 var unread=rows.filter(function(n){return !(n.readBy||[]).includes(user().email);}).length;
 var task=rows.filter(function(n){return n.type==='Task';}).length;
 var rem=rows.filter(function(n){return n.type==='Reminder';}).length;
 set('sec_notifications','<div class="notify-filter-card"><div class="toolbar"><h3>My Notification Center</h3><div><button class="btn secondary" id="clearOwnNoti">Mark All Read</button> <button class="btn red" id="clearAllOwnNotiFinal">Clear All</button></div></div><p class="small">Strict filter active: Sales ko sirf apni, Employee ko apni, Manager ko apni branch, Client ko apni aur Super Admin ko complete notifications.</p><div class="clear-notification-note">Clear All se sirf aapke dashboard ki notifications hide/clear hongi. Dusre users ke notifications par koi effect nahi padega.</div><div class="notify-kpis"><div class="notify-kpi">Total<b>'+rows.length+'</b></div><div class="notify-kpi">Unread<b>'+unread+'</b></div><div class="notify-kpi">Task<b>'+task+'</b></div><div class="notify-kpi">Reminder<b>'+rem+'</b></div></div></div>'+
 '<div class="card"><h3>Related Notifications</h3>'+ (rows.length?rows.map(function(n){var read=(n.readBy||[]).includes(user().email);return '<div class="notify-row"><span class="notify-type '+n.type+'">'+n.type+'</span> '+(!read?'<b style="color:var(--p2)">NEW</b>':'')+'<h3>'+n.message+'</h3><div class="notify-meta">Scope: '+(n.target||'-')+' • Branch: '+(n.branch?branchName(n.branch):'-')+' • Employee: '+(n.emp?empName(n.emp):'-')+' • Client: '+(n.client?clientName(n.client):'-')+'<br>'+n.createdAt+'</div><br><button class="btn secondary markReadNoti" data-id="'+n.id+'">Mark Read</button></div>';}).join(''):'<p class="small">No related notifications for your dashboard.</p>')+'</div>');
 if($('clearOwnNoti'))$('clearOwnNoti').onclick=clearOwnNotificationsFinal;
 if($('clearAllOwnNotiFinal'))$('clearAllOwnNotiFinal').onclick=clearAllOwnNotificationsFinal;
 document.querySelectorAll('.markReadNoti').forEach(function(b){b.onclick=function(){markNotificationReadFinal(b.dataset.id);};});
 if($('notiCount'))$('notiCount').textContent=unread;
}



/* PROFESSIONAL CLIENT DASHBOARD FINAL */
function renderClientProDashboardFinal(){
 var c=(typeof client==='function')?client():((typeof strictCurrentClientFinal==='function')?strictCurrentClientFinal():null);
 if(!c){set('sec_dashboard','<div class="card"><h3>Client profile not found</h3></div>');return;}
 var tasks=(db.tasks||[]).filter(function(t){return t.client===c.id;});
 var works=(db.workCalendar||[]).filter(function(w){return w.client===c.id;});
 var invoices=(db.invoices||[]).filter(function(i){return i.client===c.id;});
 var creds=(db.clientCredentials||[]).filter(function(cr){return cr.client===c.id && (cr.clientAccess==='View'||role==='super');});
 var completed=works.filter(function(w){return w.status==='Completed';}).length + tasks.filter(function(t){return t.status==='Completed';}).length;
 var pending=works.filter(function(w){return w.status!=='Completed';}).length + tasks.filter(function(t){return t.status!=='Completed';}).length;
 var progress=Math.min(100,Math.round(completed/(completed+pending||1)*100));
 var due=invoices.reduce(function(s,i){return s+(Number(i.amount||0)-Number(i.paid||0));},0);
 var bars=['Week 1','Week 2','Week 3','Week 4','Next'].map(function(l,i){var count=works.filter(function(w){var d=new Date(w.date).getDate()||1;return d>i*6 && d<=(i+1)*6;}).length;return {label:l,count:Math.max(1,count)};});
 var barsHtml=bars.map(function(b){return `<div class="client-chart-bar-final" style="height:${45+b.count*28}px"><span>${b.label}</span></div>`;}).join('');
 var timeline=works.slice(0,8).map(function(w){return `<div class="client-work-item-final"><div><b>${w.title}</b><br><span class="small">${w.service} • ${w.date}</span></div><span class="client-status-pill-final ${w.status}">${w.status}</span></div>`;}).join('') || '<p class="small">No work scheduled yet.</p>';
 var html=`<div class="client-pro-hero-final"><h1>${c.name} Client Dashboard</h1><p>Professional work progress, approvals, invoices, reports and platform access summary in one clean client view.</p><button class="btn secondary" onclick="openSection('reports')">Download Reports</button></div>
 <div class="client-pro-kpis-final">
  <div class="client-pro-kpi-final"><div class="icon">✅</div><span class="small">Work Progress</span><b>${progress}%</b></div>
  <div class="client-pro-kpi-final"><div class="icon">📅</div><span class="small">Scheduled Work</span><b>${works.length}</b></div>
  <div class="client-pro-kpi-final"><div class="icon">🧾</div><span class="small">Invoice Due</span><b>₹${Number(due).toLocaleString('en-IN')}</b></div>
  <div class="client-pro-kpi-final"><div class="icon">🔐</div><span class="small">Platform Access</span><b>${creds.length}</b></div>
 </div>
 <div class="client-pro-layout-final"><div class="client-pro-card-final"><h3>Multi-colour Monthly Work Chart</h3><div class="client-chart-bars-final">${barsHtml}</div></div><div class="client-pro-card-final"><h3>Project Completion</h3><div class="client-donut-final"><div><b>${progress}%</b><span class="small">Completed</span></div></div></div></div><br>
 <div class="client-pro-layout-final"><div class="client-pro-card-final"><h3>Recent Work Timeline</h3><div class="client-work-timeline-final">${timeline}</div></div><div class="client-pro-card-final"><h3>Quick Client Actions</h3><button class="btn" onclick="openSection('workcalendar')">View Work Calendar</button> <button class="btn secondary" onclick="openSection('invoices')">View Invoices</button> <button class="btn secondary" onclick="openSection('credentials')">Platform Access</button><br><br><p class="small">Client dashboard sirf apne project/work report aur approved access show karega.</p></div></div>`;
 set('sec_dashboard',html);
}



/* SALES + EMPLOYEE 3D DASHBOARD FINAL */
function currentStaffFinal(){
 var u=user();
 return u&&u.emp ? db.employees.find(function(e){return e.id===u.emp;}) : null;
}
function renderStaffProDashboardFinal(){
 var e=currentStaffFinal();
 if(!e){set('sec_dashboard','<div class="card"><h3>Employee profile not found</h3></div>');return;}
 var isSales=role==='sales';
 var myTasks=(db.tasks||[]).filter(function(t){return t.assignedTo===e.id;});
 var myWorks=(db.workCalendar||[]).filter(function(w){return w.emp===e.id;});
 var myLeads=(db.leads||[]).filter(function(l){return l.emp===e.id;});
 var att=(db.attendance||[]).filter(function(a){return a.emp===e.id;});
 var done=myTasks.filter(function(t){return t.status==='Completed';}).length + myWorks.filter(function(w){return w.status==='Completed';}).length;
 var pending=myTasks.filter(function(t){return t.status!=='Completed';}).length + myWorks.filter(function(w){return w.status!=='Completed';}).length;
 var perf=Math.min(100,Math.round(done/(done+pending||1)*100));
 var converted=myLeads.filter(function(l){return l.status==='Converted';}).length;
 var bars=['Mon','Tue','Wed','Thu','Fri','Sat'].map(function(d,i){
   var cnt=myWorks.filter(function(w){var day=new Date(w.date).getDay();return day===((i+1)%7);}).length + myTasks.filter(function(t){var day=new Date(t.deadline||t.date).getDay();return day===((i+1)%7);}).length;
   return {label:d,count:Math.max(1,cnt)};
 });
 var barHtml=bars.map(function(b){return `<div class="staff-bar-final" style="height:${45+b.count*30}px"><span>${b.label}</span></div>`;}).join('');
 var list=(isSales?myLeads.slice(0,8).map(function(l){return `<div class="staff-item-final"><div><b>${l.name||'Lead'}</b><br><span class="small">${l.phone||''} • ${l.feedback||'No feedback'}</span></div><span class="staff-status-final ${l.status}">${l.status||'New'}</span></div>`;}).join(''):myWorks.slice(0,8).map(function(w){return `<div class="staff-item-final"><div><b>${w.title}</b><br><span class="small">${w.service} • ${clientName(w.client)} • ${w.date}</span></div><span class="staff-status-final ${w.status}">${w.status}</span></div>`;}).join('')) || '<p class="small">No assigned records yet.</p>';
 var heroClass=isSales?'staff-pro-hero-final sales':'staff-pro-hero-final';
 var title=isSales?'Sales Performance Dashboard':'Employee Work Dashboard';
 var sub=isSales?'Lead funnel, follow-ups, meetings, targets and conversion performance.':'Assigned tasks, work calendar, attendance, documents and productivity performance.';
 var html=`<div class="${heroClass}"><h1>${title}</h1><p>${sub}</p><button class="btn secondary" onclick="openSection('tasks')">Open Work</button></div>
 <div class="staff-pro-kpis-final">
  <div class="staff-pro-kpi-final"><div class="icon">✅</div><span class="small">Performance</span><b>${perf}%</b></div>
  <div class="staff-pro-kpi-final"><div class="icon">📌</div><span class="small">Pending Work</span><b>${pending}</b></div>
  <div class="staff-pro-kpi-final"><div class="icon">${isSales?'🎯':'📅'}</div><span class="small">${isSales?'Converted Leads':'Scheduled Work'}</span><b>${isSales?converted:myWorks.length}</b></div>
  <div class="staff-pro-kpi-final"><div class="icon">⏱</div><span class="small">Attendance Logs</span><b>${att.length}</b></div>
 </div>
 <div class="staff-pro-layout-final">
  <div class="staff-pro-card-final"><h3>${isSales?'Weekly Lead/Follow-up Graph':'Weekly Work Graph'}</h3><div class="staff-bar-chart-final">${barHtml}</div></div>
  <div class="staff-pro-card-final"><h3>${isSales?'Target Completion':'Task Completion'}</h3><div class="staff-ring-final" style="--pct:${perf}%"><div><b>${perf}%</b><span class="small">Completed</span></div></div></div>
 </div><br>
 <div class="staff-pro-layout-final">
  <div class="staff-pro-card-final"><h3>${isSales?'Recent Leads':'Recent Assigned Work'}</h3><div class="staff-list-final">${list}</div></div>
  <div class="staff-pro-card-final"><h3>Quick Actions</h3><button class="btn" onclick="openSection('workcalendar')">Work Calendar</button> <button class="btn secondary" onclick="openSection('attendance')">Attendance</button> <button class="btn secondary" onclick="openSection('${isSales?'sales':'documents'}')">${isSales?'Sales CRM':'Documents'}</button><br><br><p class="small">Dashboard sirf aapke assigned work aur personal records show karta hai.</p></div>
 </div>`;
 set('sec_dashboard',html);
}



/* SUPER ADMIN + BRANCH MANAGER 3D DASHBOARD FINAL */
function adminScopeDataFinal(){
 var managerEmp=(role==='manager' && typeof emp==='function')?emp():null;
 var branchId=managerEmp?managerEmp.branch:null;
 var employees=(role==='super')?(db.employees||[]):(db.employees||[]).filter(function(e){return e.branch===branchId;});
 var clients=(role==='super')?(db.clients||[]):(db.clients||[]).filter(function(c){return c.branch===branchId;});
 var tasks=(role==='super')?(db.tasks||[]):(db.tasks||[]).filter(function(t){var e=(db.employees||[]).find(function(x){return x.id===t.assignedTo;});return e&&e.branch===branchId;});
 var works=(role==='super')?(db.workCalendar||[]):(db.workCalendar||[]).filter(function(w){var e=(db.employees||[]).find(function(x){return x.id===w.emp;});return e&&e.branch===branchId;});
 var leads=(role==='super')?(db.leads||[]):(db.leads||[]).filter(function(l){var e=(db.employees||[]).find(function(x){return x.id===l.emp;});return e&&e.branch===branchId;});
 var invoices=(role==='super')?(db.invoices||[]):(db.invoices||[]).filter(function(i){var c=(db.clients||[]).find(function(x){return x.id===i.client;});return c&&c.branch===branchId;});
 var expenses=(role==='super')?(db.expenses||[]):(db.expenses||[]).filter(function(ex){return ex.branch===branchId || (ex.emp && employees.some(function(e){return e.id===ex.emp;}));});
 return {employees:employees,clients:clients,tasks:tasks,works:works,leads:leads,invoices:invoices,expenses:expenses,branchId:branchId};
}
function renderAdminManager3DDashboardFinal(){
 var s=adminScopeDataFinal();
 var isManager=role==='manager';
 var revenue=s.invoices.reduce(function(a,i){return a+Number(i.amount||0);},0);
 var paid=s.invoices.reduce(function(a,i){return a+Number(i.paid||0);},0);
 var expense=s.expenses.reduce(function(a,e){return a+Number(e.amount||0);},0);
 var profit=paid-expense;
 var pending=s.tasks.filter(function(t){return t.status!=='Completed';}).length+s.works.filter(function(w){return w.status!=='Completed';}).length;
 var completed=s.tasks.filter(function(t){return t.status==='Completed';}).length+s.works.filter(function(w){return w.status==='Completed';}).length;
 var perf=Math.min(100,Math.round(completed/(completed+pending||1)*100));
 var branchGroups=(role==='super'?(db.branches||[]):(db.branches||[]).filter(function(b){return b.id===s.branchId;})).map(function(b){
   var bc=s.clients.filter(function(c){return c.branch===b.id;}).length;
   var be=s.employees.filter(function(e){return e.branch===b.id;}).length;
   var bi=s.invoices.filter(function(i){var c=(db.clients||[]).find(function(x){return x.id===i.client;});return c&&c.branch===b.id;}).reduce(function(a,i){return a+Number(i.paid||0);},0);
   return {name:b.name||b.city||b.id,clients:bc,employees:be,revenue:bi};
 });
 var bars=branchGroups.length?branchGroups: [{name:'Clients',revenue:s.clients.length*10},{name:'Employees',revenue:s.employees.length*10},{name:'Tasks',revenue:s.tasks.length*10},{name:'Leads',revenue:s.leads.length*10}];
 var max=Math.max.apply(null,bars.map(function(b){return Number(b.revenue||1);}));
 var barHtml=bars.slice(0,8).map(function(b){return `<div class="admin3d-bar-final" style="height:${45+(Number(b.revenue||1)/max)*155}px"><span>${String(b.name).slice(0,12)}</span></div>`;}).join('');
 var topList=s.employees.slice(0,8).map(function(e){
   var done=s.tasks.filter(function(t){return t.assignedTo===e.id&&t.status==='Completed';}).length+s.works.filter(function(w){return w.emp===e.id&&w.status==='Completed';}).length;
   var total=s.tasks.filter(function(t){return t.assignedTo===e.id;}).length+s.works.filter(function(w){return w.emp===e.id;}).length;
   var pct=Math.round(done/(total||1)*100);
   return `<div class="admin3d-item-final"><div><b>${e.name}</b><br><span class="small">${e.designation||''} • ${branchName(e.branch)}</span></div><span class="admin3d-pill-final ${pct>70?'good':pct>35?'warn':'bad'}">${pct}%</span></div>`;
 }).join('') || '<p class="small">No employee data found.</p>';
 var heroClass=isManager?'admin3d-hero-final manager':'admin3d-hero-final';
 var title=isManager?'Branch Manager Executive Dashboard':'Super Admin Command Dashboard';
 var sub=isManager?'Own branch employees, clients, work, attendance, leads and revenue control.':'Complete company control across branches, clients, employees, payroll, CRM and analytics.';
 var html=`<div class="${heroClass}"><h1>${title}</h1><p>${sub}</p><button class="btn secondary" onclick="openSection('reports')">View Reports</button> <button class="btn secondary" onclick="openSection('payroll')">Payroll Analytics</button></div>
 <div class="admin3d-kpis-final">
  <div class="admin3d-kpi-final"><div class="icon">🏢</div><span class="small">${isManager?'Branch Clients':'Total Clients'}</span><b>${s.clients.length}</b></div>
  <div class="admin3d-kpi-final"><div class="icon">👥</div><span class="small">Employees</span><b>${s.employees.length}</b></div>
  <div class="admin3d-kpi-final"><div class="icon">💰</div><span class="small">Revenue</span><b>₹${Number(paid||revenue).toLocaleString('en-IN')}</b></div>
  <div class="admin3d-kpi-final"><div class="icon">📌</div><span class="small">Pending Work</span><b>${pending}</b></div>
  <div class="admin3d-kpi-final"><div class="icon">📈</div><span class="small">Profit</span><b>₹${Number(profit).toLocaleString('en-IN')}</b></div>
 </div>
 <div class="admin3d-layout-final">
  <div class="admin3d-card-final"><h3>${isManager?'Branch Performance Graph':'Branch Revenue Graph'}</h3><div class="admin3d-bars-final">${barHtml}</div></div>
  <div class="admin3d-card-final"><h3>Company Work Completion</h3><div class="admin3d-donut-final" style="--pct:${perf}%"><div><b>${perf}%</b><span class="small">Completed</span></div></div></div>
 </div><br>
 <div class="admin3d-layout-final">
  <div class="admin3d-card-final"><h3>Employee Performance Ranking</h3><div class="admin3d-list-final">${topList}</div></div>
  <div class="admin3d-card-final"><h3>Quick Control Center</h3><button class="btn" onclick="openSection('employees')">Employees</button> <button class="btn secondary" onclick="openSection('clients')">Clients</button> <button class="btn secondary" onclick="openSection('workcalendar')">Work Calendar</button> <button class="btn secondary" onclick="openSection('sales')">Sales CRM</button><br><br><p class="small">${isManager?'Manager dashboard sirf apni branch ka data show karta hai.':'Super Admin dashboard complete company data show karta hai.'}</p></div>
 </div>`;
 set('sec_dashboard',html);
}



/* CLIENT ONLY REPORTS FINAL */
function renderClientOnlyReportsFinal(){
 var c=(typeof client==='function')?client():((typeof strictCurrentClientFinal==='function')?strictCurrentClientFinal():null);
 if(!c){set('sec_reports','<div class="card"><h3>Client report not available</h3></div>');return;}
 var tasks=(db.tasks||[]).filter(function(t){return t.client===c.id;});
 var works=(db.workCalendar||[]).filter(function(w){return w.client===c.id;});
 var invoices=(db.invoices||[]).filter(function(i){return i.client===c.id;});
 var approvals=works.filter(function(w){return w.approval||w.feedback||w.submission;});
 var completed=works.filter(function(w){return w.status==='Completed';}).length+tasks.filter(function(t){return t.status==='Completed';}).length;
 var pending=works.filter(function(w){return w.status!=='Completed';}).length+tasks.filter(function(t){return t.status!=='Completed';}).length;
 var progress=Math.round(completed/(completed+pending||1)*100);
 var paid=invoices.reduce(function(s,i){return s+Number(i.paid||0);},0);
 var total=invoices.reduce(function(s,i){return s+Number(i.amount||0);},0);
 var services={};
 works.forEach(function(w){services[w.service]=(services[w.service]||0)+1;});
 tasks.forEach(function(t){services['Task']=(services['Task']||0)+1;});
 var serviceRows=Object.keys(services).map(function(k){return {name:k,count:services[k]};});
 var max=Math.max.apply(null,(serviceRows.length?serviceRows:[{count:1}]).map(function(x){return x.count;}));
 var bars=(serviceRows.length?serviceRows:[{name:'No Work',count:1}]).slice(0,8).map(function(s){return '<div class="client-report-bar-final" style="height:'+(42+(s.count/max)*145)+'px"><span>'+String(s.name).slice(0,10)+'</span></div>';}).join('');
 var workList=works.concat(tasks.map(function(t){return {title:t.title,service:'Task',date:t.deadline,status:t.status,submission:t.desc};})).slice(0,20);
 var reportHtml='<div class="client-report-hero-final"><h2>'+c.name+' - Work Report</h2><p>Sirf is client ki project/work report, approvals, invoices aur service progress show ho rahi hai. Company internal, employee, branch, payroll ya other client details hidden hain.</p><button class="btn secondary" id="clientReportDownloadFinal" type="button">Download Report</button> <button class="btn secondary" id="clientReportPrintFinal" type="button">Print / Save PDF</button></div>'+
 '<div class="client-report-grid-final"><div class="client-report-kpi-final">Project Progress<b>'+progress+'%</b></div><div class="client-report-kpi-final">Completed Work<b>'+completed+'</b></div><div class="client-report-kpi-final">Pending Work<b>'+pending+'</b></div><div class="client-report-kpi-final">Invoice Due<b>₹'+Number(total-paid).toLocaleString('en-IN')+'</b></div></div>'+
 '<div class="client-report-layout-final"><div class="client-report-card-final"><h3>Service-wise Work Chart</h3><div class="client-report-bar-wrap-final">'+bars+'</div></div><div class="client-report-card-final"><h3>Payment Summary</h3><p><b>Total Invoice:</b> ₹'+Number(total).toLocaleString('en-IN')+'</p><p><b>Paid:</b> ₹'+Number(paid).toLocaleString('en-IN')+'</p><p><b>Due:</b> ₹'+Number(total-paid).toLocaleString('en-IN')+'</p></div></div><br>'+
 '<div class="client-report-card-final"><h3>Monthly Work Report</h3>'+(workList.length?workList.map(function(w){return '<div class="client-report-row-final"><b>'+w.title+'</b><br><span class="small">'+(w.service||'Work')+' • '+(w.date||'-')+' • '+(w.status||'Pending')+'</span><p>'+(w.submission||w.details||'')+'</p></div>';}).join(''):'<p class="small">No work report found.</p>')+'</div><br>'+
 '<div class="client-report-card-final"><h3>Approval / Feedback History</h3>'+(approvals.length?approvals.map(function(w){return '<div class="client-report-row-final"><b>'+w.title+'</b><br><span class="small">'+w.date+' • '+w.status+'</span><p><b>Submission:</b> '+(w.submission||'-')+'</p><p><b>Feedback:</b> '+(w.feedback||'-')+'</p></div>';}).join(''):'<p class="small">No approval history found.</p>')+'</div>';
 set('sec_reports',reportHtml);
 if($('clientReportPrintFinal'))$('clientReportPrintFinal').onclick=function(){window.print();};
 if($('clientReportDownloadFinal'))$('clientReportDownloadFinal').onclick=function(){
   var html='<!doctype html><html><head><meta charset="utf-8"><title>'+c.name+' Work Report</title><style>body{font-family:Arial;padding:24px;color:#111}.client-report-hero-final,.client-report-card-final,.client-report-kpi-final{border:1px solid #ddd;border-radius:14px;padding:14px;margin:12px 0}button{display:none}</style></head><body>'+document.getElementById('sec_reports').innerHTML+'</body></html>';
   var blob=new Blob([html],{type:'text/html'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(c.name||'client')+'-work-report.html';a.click();URL.revokeObjectURL(a.href);
 };
}



/* EMPLOYEE + SALES MY PAYROLL FINAL */
function ensureMyPayrollFinal(){
 labels.mypayroll='My Payroll';
 icons.mypayroll='💰';
 ['employee','sales'].forEach(function(r){
   if(menus[r] && menus[r].indexOf('mypayroll')===-1){
     var pos=menus[r].indexOf('attendance');
     if(pos<0)pos=menus[r].indexOf('settings');
     if(pos<0)pos=menus[r].length;
     menus[r].splice(pos+1,0,'mypayroll');
   }
 });
 if(!document.getElementById('sec_mypayroll')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_mypayroll';main.appendChild(div);
 }
 renders.mypayroll=renderMyPayrollFinal;
}
function myPayrollEmpFinal(){
 var u=user();
 return u&&u.emp?db.employees.find(function(e){return e.id===u.emp;}):null;
}
function monthDaysFinal(){var d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate();}
function calcMyPayrollFinal(){
 var e=myPayrollEmpFinal();
 if(!e)return null;
 var salary=Number(e.salary||0);
 var perDay=salary/monthDaysFinal();
 var month=(new Date()).toISOString().slice(0,7);
 var attendance=(db.attendance||[]).filter(function(a){return a.emp===e.id && String(a.date||a.time||'').slice(0,7)===month;});
 var leaves=(db.leaves||[]).filter(function(l){return l.emp===e.id && String(l.date||l.from||'').slice(0,7)===month;});
 var tasks=(db.tasks||[]).filter(function(t){return t.assignedTo===e.id;});
 var works=(db.workCalendar||[]).filter(function(w){return w.emp===e.id;});
 var leads=(db.leads||[]).filter(function(l){return l.emp===e.id;});
 var incentives=0, bonus=0, overtime=0, reimburse=0;
 incentives += leads.filter(function(l){return l.status==='Converted';}).length * Number(e.incentive||250);
 incentives += works.filter(function(w){return w.status==='Completed';}).length * 50;
 bonus = (tasks.filter(function(t){return t.status==='Completed';}).length + works.filter(function(w){return w.status==='Completed';}).length) >= 10 ? 1000 : 0;
 overtime = (db.overtime||[]).filter(function(o){return o.emp===e.id && String(o.date||'').slice(0,7)===month && o.status==='Approved';}).reduce(function(s,o){return s+Number(o.amount||0);},0);
 reimburse = (db.expenses||[]).filter(function(x){return x.emp===e.id && x.status==='Paid';}).reduce(function(s,x){return s+Number(x.amount||0);},0);
 var deductions=[];
 attendance.forEach(function(a){
   if(typeof isSundayDateFinal==='function' && isSundayDateFinal(a.date))return;
   if(a.late || String(a.status||'').toLowerCase().indexOf('late')>-1)deductions.push({date:a.date||today(),reason:'Late login deduction',amount:Math.round(perDay*0.25)});
 });
 leaves.forEach(function(l){
   var dt=l.date||l.from||today();
   if(typeof isSundayDateFinal==='function' && isSundayDateFinal(dt))return;
   var type=String(l.type||l.leaveType||'Full Day');
   var approved=l.status==='Approved';
   if(approved){
     deductions.push({date:dt,reason:type.indexOf('Half')>-1?'Half-day approved leave':'Approved leave deduction',amount:Math.round(type.indexOf('Half')>-1?perDay/2:perDay)});
   }else if(l.status==='Rejected' || l.status==='Pending'){
     deductions.push({date:dt,reason:'Unapproved / rejected leave deduction + additional leave',amount:Math.round(perDay*2)});
   }
 });
 tasks.forEach(function(t){
   if(t.status!=='Completed' && t.deadline && new Date(t.deadline)<new Date()){
     if(typeof isSundayDateFinal==='function' && isSundayDateFinal(t.deadline))return;
     deductions.push({date:t.deadline,reason:'Incomplete task deduction - '+t.title,amount:Math.round(perDay*0.20)});
   }
 });
 var advance=(db.advances||[]).filter(function(a){return a.emp===e.id && String(a.date||'').slice(0,7)===month;}).reduce(function(s,a){return s+Number(a.amount||0);},0);
 if(advance>0)deductions.push({date:today(),reason:'Advance salary recovery',amount:advance});
 if(typeof filterSundayDeductionsFinal==='function')deductions=filterSundayDeductionsFinal(deductions);
 var totalDed=deductions.reduce(function(s,d){return s+Number(d.amount||0);},0);
 var earnings=salary+incentives+bonus+overtime+reimburse;
 var net=earnings-totalDed;
 return {emp:e,month:month,basic:salary,perDay:perDay,incentives:incentives,bonus:bonus,overtime:overtime,reimburse:reimburse,earnings:earnings,deductions:deductions,totalDed:totalDed,net:net,status:'Pending / Under Review',attendance:attendance,tasks:tasks,works:works,leads:leads};
}
function renderMyPayrollFinal(){
 ensureMyPayrollFinal();
 var p=calcMyPayrollFinal();
 if(!p){set('sec_mypayroll','<div class="card"><h3>Payroll profile not found</h3></div>');return;}
 set('sec_mypayroll','<div class="my-payroll-hero-final"><h2>My Payroll</h2><p>Yahan employee/sales user sirf apna payroll, earnings, deductions, incentives, bonus aur salary slip dekh sakta hai.</p></div>'+
 '<div class="my-payroll-grid-final"><div class="my-payroll-kpi-final">Basic Salary<b>₹'+Number(p.basic).toLocaleString('en-IN')+'</b></div><div class="my-payroll-kpi-final">Total Earnings<b class="payroll-positive-final">₹'+Number(p.earnings).toLocaleString('en-IN')+'</b></div><div class="my-payroll-kpi-final">Total Deduction<b class="payroll-negative-final">₹'+Number(p.totalDed).toLocaleString('en-IN')+'</b></div><div class="my-payroll-kpi-final">Net Payable<b>₹'+Number(p.net).toLocaleString('en-IN')+'</b></div></div>'+
 '<div class="my-payroll-layout-final"><div class="my-payroll-card-final"><h3>Earnings Breakdown</h3><div class="payroll-row-final"><span>Basic Salary</span><b>₹'+Number(p.basic).toLocaleString('en-IN')+'</b></div><div class="payroll-row-final"><span>Incentives</span><b class="payroll-positive-final">₹'+Number(p.incentives).toLocaleString('en-IN')+'</b></div><div class="payroll-row-final"><span>Performance Bonus</span><b class="payroll-positive-final">₹'+Number(p.bonus).toLocaleString('en-IN')+'</b></div><div class="payroll-row-final"><span>Overtime</span><b class="payroll-positive-final">₹'+Number(p.overtime).toLocaleString('en-IN')+'</b></div><div class="payroll-row-final"><span>Reimbursement</span><b class="payroll-positive-final">₹'+Number(p.reimburse).toLocaleString('en-IN')+'</b></div></div>'+
 '<div class="my-payroll-card-final"><h3>Deductions Breakdown</h3>'+(p.deductions.length?p.deductions.map(function(d){return '<div class="payroll-row-final"><span>'+d.reason+'<br><small>'+d.date+'</small></span><b class="payroll-negative-final">₹'+Number(d.amount).toLocaleString('en-IN')+'</b></div>';}).join(''):'<p class="small">No deductions this month.</p>')+'</div></div><br>');
}
ensureMyPayrollFinal();



/* PROFESSIONAL PAYROLL DASHBOARD FINAL */
function renderMyPayrollFinal(){
 ensureMyPayrollFinal();
 var p=calcMyPayrollFinal();
 if(!p){set('sec_mypayroll','<div class="card"><h3>Payroll profile not found</h3></div>');return;}
 var max=Math.max(p.basic,p.incentives,p.bonus,p.overtime,p.totalDed,p.net,1);
 var bars=[
   ['Basic',p.basic],['Incentive',p.incentives],['Bonus',p.bonus],['Overtime',p.overtime],['Deduct',p.totalDed],['Net',p.net]
 ];
 var barsHtml=bars.map(function(b){return '<div class="payroll-pro-bar-final" style="height:'+(42+(Number(b[1]||0)/max)*155)+'px"><span>'+b[0]+'</span></div>';}).join('');
 var score=Math.max(0,Math.min(100,Math.round((p.net/(p.earnings||1))*100)));
 set('sec_mypayroll','<div class="payroll-pro-hero-final"><h2>Professional Payroll Dashboard</h2><p>Salary rules, incentives, bonus, deductions, earnings graph aur salary slip ek hi professional dashboard me.</p></div>'+
 '<div class="payroll-pro-kpis-final"><div class="payroll-pro-kpi-final"><div class="icon">💵</div><span class="small">Basic Salary</span><b>₹'+Number(p.basic).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-kpi-final"><div class="icon">🎯</div><span class="small">Incentive + Bonus</span><b>₹'+Number(p.incentives+p.bonus).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-kpi-final"><div class="icon">📉</div><span class="small">Total Deduction</span><b>₹'+Number(p.totalDed).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-kpi-final"><div class="icon">💳</div><span class="small">Net Salary</span><b>₹'+Number(p.net).toLocaleString('en-IN')+'</b></div></div>'+
 '<div class="payroll-pro-layout-final"><div class="payroll-pro-card-final"><h3>Multi-colour Salary Breakdown Graph</h3><div class="payroll-pro-bars-final">'+barsHtml+'</div></div><div class="payroll-pro-card-final"><h3>Salary Efficiency</h3><div class="payroll-pro-ring-final" style="--pct:'+score+'%"><div><b>'+score+'%</b><span class="small">Net Ratio</span></div></div></div></div><br>'+
 '<div class="payroll-pro-layout-final"><div class="payroll-pro-card-final"><h3>Salary Rules & Regulations</h3><div class="payroll-rule-list-final"><div class="payroll-rule-item-final"><b>Attendance Rule</b>Office time 10:00 AM; 10:15 AM ke baad late deduction apply hoga.</div><div class="payroll-rule-item-final"><b>Sunday Paid Off</b>Sunday company paid weekly off hai. Sunday par salary deduction nahi hogi.</div><div class="payroll-rule-item-final"><b>Leave Rule</b>Approved leave par leave type ke according deduction; rejected/unapproved leave par additional deduction.</div><div class="payroll-rule-item-final"><b>Task Rule</b>Deadline miss ya incomplete task par work-based deduction apply ho sakta hai.</div><div class="payroll-rule-item-final"><b>WFH Rule</b>Approved work from home par deduction nahi hogi.</div></div></div>'+
 '<div class="payroll-pro-card-final"><h3>Incentive & Bonus Policy</h3><div class="payroll-pro-row-final"><span>Converted Lead / Client Incentive</span><b>₹'+Number(p.emp.incentive||250).toLocaleString('en-IN')+' each</b></div><div class="payroll-pro-row-final"><span>Completed Calendar Work</span><b>₹50 each</b></div><div class="payroll-pro-row-final"><span>Performance Bonus</span><b>₹1,000 on 10+ completed work</b></div><div class="payroll-pro-row-final"><span>Overtime</span><b>Approved extra work only</b></div><div class="payroll-pro-row-final"><span>Reimbursement</span><b>Paid approved expenses</b></div></div></div><br>'+
 '<div class="payroll-pro-layout-final"><div class="payroll-pro-card-final"><h3>Earnings Breakdown</h3><div class="payroll-pro-row-final"><span>Basic Salary</span><b>₹'+Number(p.basic).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-row-final"><span>Incentives</span><b class="payroll-positive-final">₹'+Number(p.incentives).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-row-final"><span>Performance Bonus</span><b class="payroll-positive-final">₹'+Number(p.bonus).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-row-final"><span>Overtime</span><b class="payroll-positive-final">₹'+Number(p.overtime).toLocaleString('en-IN')+'</b></div><div class="payroll-pro-row-final"><span>Reimbursement</span><b class="payroll-positive-final">₹'+Number(p.reimburse).toLocaleString('en-IN')+'</b></div></div>'+
 '<div class="payroll-pro-card-final"><h3>Deductions Breakdown</h3>'+(p.deductions.length?p.deductions.map(function(d){return '<div class="payroll-pro-row-final"><span>'+d.reason+'<br><small>'+d.date+'</small></span><b class="payroll-negative-final">₹'+Number(d.amount).toLocaleString('en-IN')+'</b></div>';}).join(''):'<p class="small">No deductions this month.</p>')+'</div></div><br>');
}



/* SALARY SLIP REMOVED FINAL */
function removeSalarySlipFinal(){
 ['mySalarySlipFinal','printMySalarySlipFinal','downloadMySalarySlipFinal'].forEach(function(id){
   var el=document.getElementById(id);
   if(el)el.remove();
 });
 document.querySelectorAll('.salary-slip-final').forEach(function(el){el.remove();});
}
document.addEventListener('click',function(){setTimeout(removeSalarySlipFinal,100);});
setInterval(function(){try{removeSalarySlipFinal();}catch(e){}},700);



/* PACKAGE AUTO VIEW EDIT DELETE FINAL */
function pkgAutoServicesFinal(p){
 var arr=[];
 if(Array.isArray(p.points))arr=arr.concat(p.points);
 else if(p.points)arr=arr.concat(String(p.points).split(/\n|\\n/));
 return arr.filter(Boolean);
}
function pkgAutoViewFinal(id){
 var p=(db.packages||[]).find(function(x){return x.id===id;});
 if(!p)return;
 var services=pkgAutoServicesFinal(p);
 modalOpen('Package Details',
 '<div class="card" style="box-shadow:none"><h2>'+p.name+'</h2><p><b>Package ID:</b> '+p.id+'</p><h2>₹'+Number(p.price||0).toLocaleString('en-IN')+'</h2><p><b>Posts:</b> '+(p.posts||'-')+' &nbsp; <b>Videos:</b> '+(p.videos||'-')+' &nbsp; <b>Campaign:</b> '+(p.campaign||'-')+'</p><h3>Services</h3><ul>'+services.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ul><p><b>Notes:</b><br>'+(p.notes||'-')+'</p></div>');
}
function pkgAutoEditFinal(id){
 var p=(db.packages||[]).find(function(x){return x.id===id;});
 if(!p || role!=='super'){alert('Only Super Admin can edit package');return;}
 modalOpen('Edit Package - '+p.name,
 '<div class="formgrid3">'+
 inp('Package Name','autoPkgName','text',p.name||'')+
 inp('Amount','autoPkgPrice','number',p.price||0)+
 inp('Posts','autoPkgPosts','number',p.posts||0)+
 inp('Videos / Reels','autoPkgVideos','number',p.videos||0)+
 inp('Campaign Days','autoPkgCampaign','number',p.campaign||0)+
 inp('GMB Updates','autoPkgGmb','number',p.gmb||0)+
 inp('SEO Keywords','autoPkgSeo','number',p.seo||0)+
 inp('WhatsApp Marketing','autoPkgWhatsapp','text',p.whatsapp||'')+
 '</div>'+area('Services / Package Points','autoPkgPoints')+area('Notes','autoPkgNotes')+
 '<br><button class="btn" id="saveAutoPkgFinal" type="button">Save Package</button>',
 function(){
   $('autoPkgPoints').value=Array.isArray(p.points)?p.points.join('\n'):(p.points||'');
   $('autoPkgNotes').value=p.notes||'';
   $('saveAutoPkgFinal').onclick=function(){
     p.name=v('autoPkgName')||p.name;
     p.price=+v('autoPkgPrice')||0;
     p.posts=+v('autoPkgPosts')||0;
     p.videos=+v('autoPkgVideos')||0;
     p.campaign=+v('autoPkgCampaign')||0;
     p.gmb=+v('autoPkgGmb')||0;
     p.seo=+v('autoPkgSeo')||0;
     p.whatsapp=v('autoPkgWhatsapp');
     p.points=v('autoPkgPoints').split(/\n/).map(function(x){return x.trim();}).filter(Boolean);
     p.notes=v('autoPkgNotes');
     p.updatedAt=fmt();p.updatedBy=user().name;
     save();log('Package edited: '+p.name);modalClose();renderPackages();setTimeout(pkgAutoPatchFinal,100);
   };
 });
}
function pkgAutoDeleteFinal(id){
 if(role!=='super'){alert('Only Super Admin can delete package');return;}
 var used=(db.clients||[]).some(function(c){return c.package===id;});
 if(used){alert('Ye package client me assigned hai. Pehle client package change karein.');return;}
 if(!confirm('Delete this package?'))return;
 var i=(db.packages||[]).findIndex(function(x){return x.id===id;});
 if(i>-1){
   if(!db.trash)db.trash=[];
   db.trash.unshift({id:uid('TRASH'),collection:'packages',item:db.packages[i],deletedBy:user().name,deletedAt:fmt()});
   db.packages.splice(i,1);save();log('Package deleted: '+id);renderPackages();setTimeout(pkgAutoPatchFinal,100);
 }
}
function pkgAutoDuplicateFinal(id){
 if(role!=='super')return;
 var p=(db.packages||[]).find(function(x){return x.id===id;});
 if(!p)return;
 var n=JSON.parse(JSON.stringify(p));
 n.id=uid('PKG');n.name=p.name+' Copy';n.createdAt=fmt();n.updatedAt=fmt();n.updatedBy=user().name;
 db.packages.unshift(n);save();log('Package duplicated: '+p.name);renderPackages();setTimeout(pkgAutoPatchFinal,100);
}
function pkgAutoButtonsFinal(id){
 var buttons='<button class="btn secondary pkgAutoViewFinal" data-id="'+id+'" type="button">👁 View</button>';
 if(role==='super')buttons+='<button class="btn pkgAutoEditFinal" data-id="'+id+'" type="button">✏ Edit</button><button class="btn red pkgAutoDeleteFinal" data-id="'+id+'" type="button">🗑 Delete</button><button class="btn secondary pkgAutoDuplicateFinal" data-id="'+id+'" type="button">📄 Duplicate</button>';
 return '<div class="pkg-auto-actions-final">'+buttons+'<div class="pkg-auto-footer-final">Manage Package: '+id+'</div></div>';
}
function pkgAutoBindFinal(){
 document.querySelectorAll('.pkgAutoViewFinal').forEach(function(b){if(b.dataset.bound)return;b.dataset.bound='1';b.onclick=function(){pkgAutoViewFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgAutoEditFinal').forEach(function(b){if(b.dataset.bound)return;b.dataset.bound='1';b.onclick=function(){pkgAutoEditFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgAutoDeleteFinal').forEach(function(b){if(b.dataset.bound)return;b.dataset.bound='1';b.onclick=function(){pkgAutoDeleteFinal(b.dataset.id);};});
 document.querySelectorAll('.pkgAutoDuplicateFinal').forEach(function(b){if(b.dataset.bound)return;b.dataset.bound='1';b.onclick=function(){pkgAutoDuplicateFinal(b.dataset.id);};});
}
function pkgAutoFindCardFinal(sec,p){
 var cards=Array.from(sec.querySelectorAll('.card,.package-card,.pkg-card,.pricing-card,.dash-card'));
 var exact=cards.filter(function(el){
   var txt=el.innerText||'';
   return txt.indexOf(p.name)>-1 && (txt.indexOf(p.id)>-1 || txt.indexOf('Package ID')>-1);
 });
 if(exact.length)return exact[0];
 var all=Array.from(sec.querySelectorAll('div')).filter(function(el){
   var txt=el.innerText||'';
   if(txt.indexOf(p.name)===-1)return false;
   if(el.querySelector('.pkg-auto-actions-final'))return false;
   if(txt.indexOf('Active Packages')>-1 && txt.indexOf('Create Professional Package')>-1)return false;
   return true;
 });
 all.sort(function(a,b){
   var ar=a.getBoundingClientRect?a.getBoundingClientRect().width*a.getBoundingClientRect().height:999999;
   var br=b.getBoundingClientRect?b.getBoundingClientRect().width*b.getBoundingClientRect().height:999999;
   return ar-br;
 });
 return all[0]||null;
}
function pkgAutoPatchFinal(){
 var sec=document.getElementById('sec_packages');
 if(!sec)return;
 // remove old/broken action areas not inside actual package card
 Array.from(sec.querySelectorAll('[data-package-actions-final],.package-manage-card,.package-edit-highlight,.package-card-action-holder-final')).forEach(function(el){el.remove();});
 (db.packages||[]).forEach(function(p){
   if(sec.querySelector('.pkg-auto-actions-final[data-pkg-id="'+p.id+'"]'))return;
   var card=pkgAutoFindCardFinal(sec,p);
   if(card && !card.querySelector('.pkg-auto-actions-final')){
     var holder=document.createElement('div');
     holder.className='pkg-auto-actions-final';
     holder.dataset.pkgId=p.id;
     holder.innerHTML=pkgAutoButtonsFinal(p.id).replace('<div class="pkg-auto-actions-final">','').replace('</div>','');
     card.appendChild(holder);
   }
 });
 pkgAutoBindFinal();
}
document.addEventListener('click',function(){setTimeout(pkgAutoPatchFinal,120);});
setInterval(function(){try{pkgAutoPatchFinal();}catch(e){}},800);



/* CREATE PROFESSIONAL PACKAGE BUTTON FIXED FINAL */
function professionalPackageFormFinal(){
 if(role!=='super'){alert('Only Super Admin can create package');return;}
 var services=['Website SEO','Social Media Posts','Reels / Videos','GMB Updates','Creative Design','Facebook','Instagram','YouTube','WhatsApp Marketing','Ads','Local Listing','Review Card','NFC Card','Website Work'];
 var serviceHtml=services.map(function(s,i){
   return '<div class="package-service-row-final"><b>'+s+'</b><div class="formgrid3" style="grid-template-columns:1fr 1fr 1fr">'+
   sel('Included','pkgSvcInc_'+i,['Yes','No'])+
   inp('Qty','pkgSvcQty_'+i,'text',i===1?'15':(i===2?'5':(i===3?'4':'')))+
   sel('Unit','pkgSvcUnit_'+i,['Monthly','Weekly','Days','Times','Sites','Custom','-'])+
   '</div></div>';
 }).join('');
 modalOpen('Create Professional Package',
 '<div class="formgrid3">'+
 inp('Package Name','newPkgName','text','Social Media Growth Package')+
 inp('Package Amount','newPkgPrice','number','5000')+
 inp('Campaign Duration','newPkgDuration','text','30 Days')+
 inp('Campaign Days','newPkgCampaign','number','7')+
 inp('Revision Limit','newPkgRevision','number','2')+
 sel('Package Status','newPkgStatus',['Active','Inactive'])+
 '</div><h3>Services / Package Points</h3><div class="package-builder-services-final">'+serviceHtml+'</div>'+area('Additional Notes','newPkgNotes')+
 '<br><button class="btn" id="saveProfessionalPackageFinal" type="button">Save Professional Package</button>',
 function(){
   $('saveProfessionalPackageFinal').onclick=function(){
     var name=v('newPkgName').trim();
     if(!name){alert('Package name required');return;}
     var points=[];
     services.forEach(function(s,i){
       var inc=v('pkgSvcInc_'+i), qty=v('pkgSvcQty_'+i), unit=v('pkgSvcUnit_'+i);
       if(inc==='Yes' || qty){
         points.push(s + '|' + (qty||inc) + (unit && unit!=='-' ? ' ' + unit : ''));
       }
     });
     var p={
       id:uid('PKG'),
       name:name,
       price:+v('newPkgPrice')||0,
       duration:v('newPkgDuration'),
       campaign:+v('newPkgCampaign')||0,
       revision:+v('newPkgRevision')||0,
       status:v('newPkgStatus'),
       posts:+(v('pkgSvcQty_1')||0),
       videos:+(v('pkgSvcQty_2')||0),
       gmb:+(v('pkgSvcQty_3')||0),
       points:points,
       notes:v('newPkgNotes'),
       createdAt:fmt(),
       updatedAt:fmt(),
       updatedBy:user().name
     };
     if(!db.packages)db.packages=[];
     db.packages.unshift(p);
     save();
     log('Professional package created: '+p.name);
     modalClose();
     renderPackages();
     setTimeout(function(){try{pkgAutoPatchFinal();}catch(e){}},200);
   };
 });
}
function bindCreateProfessionalPackageButtonFinal(){
 if(role!=='super')return;
 var sec=document.getElementById('sec_packages');
 if(!sec)return;
 var btns=Array.from(sec.querySelectorAll('button,.btn')).filter(function(b){
   var txt=(b.innerText||b.textContent||'').trim().toLowerCase();
   return txt.indexOf('create professional package')>-1 || txt.indexOf('create package')>-1;
 });
 btns.forEach(function(b){
   if(b.dataset.createPkgFixed==='1')return;
   b.dataset.createPkgFixed='1';
   b.onclick=function(ev){
     ev.preventDefault();
     ev.stopPropagation();
     professionalPackageFormFinal();
     return false;
   };
 });
}
document.addEventListener('click',function(ev){
 var el=ev.target.closest && ev.target.closest('button,.btn');
 if(!el)return;
 var txt=(el.innerText||el.textContent||'').trim().toLowerCase();
 if(txt.indexOf('create professional package')>-1 || txt.indexOf('create package')>-1){
   ev.preventDefault();ev.stopPropagation();professionalPackageFormFinal();return false;
 }
});
setInterval(function(){try{bindCreateProfessionalPackageButtonFinal();}catch(e){}},700);



/* PROFESSIONAL PROFILE SETTINGS 3D FINAL */
function ensureProfileSettings3DFinal(){
 labels.profile='Profile Settings';
 labels.settings='Settings';
 if(!document.getElementById('sec_profile')){
   var main=document.querySelector('.main')||document.querySelector('main')||document.body;
   var div=document.createElement('div');div.className='section';div.id='sec_profile';main.appendChild(div);
 }
 renders.profile=renderProfileSettings3DFinal;
}
function profileUserFinal(){
 var u=user();
 var e=(u&&u.emp)?db.employees.find(function(x){return x.id===u.emp;}):null;
 var c=(u&&u.client)?db.clients.find(function(x){return x.id===u.client;}):null;
 return {u:u,e:e,c:c};
}
function profileCompletionFinal(e,c,u){
 var vals=[];
 if(e){vals=[e.name,e.phone,e.email,e.address,e.bank,e.pan,e.aadhaar,e.designation,e.joining,e.emergency];}
 else if(c){vals=[c.name,c.phone,c.email,c.address,c.package,c.branch];}
 else {vals=[u.name,u.email,u.role];}
 var done=vals.filter(function(x){return !!x;}).length;
 return Math.round(done/(vals.length||1)*100);
}
function renderProfileSettings3DFinal(){
 ensureProfileSettings3DFinal();
 var data=profileUserFinal(), u=data.u||{}, e=data.e, c=data.c;
 var name=(e&&e.name)||(c&&c.name)||u.name||'User';
 var roleName=(u.role||role||'User').toUpperCase();
 var branch=(e&&branchName(e.branch))||(c&&branchName(c.branch))||'Company';
 var photo=u.photo||e&&e.photo||'';
 var completion=profileCompletionFinal(e,c,u);
 var salaryVisible=(role==='employee'||role==='sales'||role==='manager'||role==='super');
 var personalRows=[
   ['Full Name',name],['Login Email',u.email||'-'],['Role',roleName],['Branch',branch],['Mobile',(e&&e.phone)||(c&&c.phone)||'-'],['Address',(e&&e.address)||(c&&c.address)||'-']
 ];
 var professionalRows=e?[
   ['Employee ID',e.id],['Designation',e.designation||'-'],['Department / Team',e.team||'-'],['Joining Date',e.joining||'-'],['Status',e.status||'Active'],['Emergency Contact',e.emergency||'-']
 ]:[
   ['Client ID',c?c.id:'-'],['Package',c?packageName(c.package):'-'],['Client Status',c?(c.status||'Active'):'-'],['Branch',branch],['Account Type',roleName],['Last Login',fmt()]
 ];
 var bankRows=e?[
   ['Bank Details',e.bank||'-'],['IFSC',e.ifsc||'-'],['UPI ID',e.upi||'-'],['PAN',e.pan||'-'],['Aadhaar',e.aadhaar||'-'],['Salary',salaryVisible?'₹'+Number(e.salary||0).toLocaleString('en-IN'):'Hidden']
 ]:[['Billing Email',c?(c.email||'-'):'-'],['Phone',c?(c.phone||'-'):'-'],['Payment Status','Client billing section'],['Package',c?packageName(c.package):'-']];
 var docs=(db.employeeDocs||[]).filter(function(d){return e&&d.emp===e.id;});
 var approved=docs.filter(function(d){return d.status==='Approved';}).length;
 set('sec_profile','<div class="profile3d-hero-final"><div class="profile3d-head-final"><img class="profile3d-avatar-final" src="'+(photo||'https://ui-avatars.com/api/?name='+encodeURIComponent(name))+'"><div><h2>'+name+'</h2><p>'+roleName+' • '+branch+'</p><div class="profile3d-actions-final"><button class="btn secondary" id="profilePhotoBtnFinal" type="button">Upload Photo</button><button class="btn secondary" id="changePassBtnFinal" type="button">Change Password</button><button class="btn secondary" id="saveProfileBtnFinal" type="button">Quick Edit Profile</button></div></div></div></div>'+
 '<div class="profile3d-kpis-final"><div class="profile3d-kpi-final"><div class="icon">👤</div><span class="small">Profile Completion</span><b>'+completion+'%</b></div><div class="profile3d-kpi-final"><div class="icon">🛡️</div><span class="small">Account Security</span><b>Active</b></div><div class="profile3d-kpi-final"><div class="icon">📄</div><span class="small">Documents Approved</span><b>'+approved+'</b></div><div class="profile3d-kpi-final"><div class="icon">🎨</div><span class="small">Theme Mode</span><b>'+(document.body.classList.contains('dark')?'Dark':'Light')+'</b></div></div>'+
 '<div class="profile3d-card-final"><h3>Profile Completion</h3><div class="profile3d-progress-final"><span style="width:'+completion+'%"></span></div></div><br>'+
 '<div class="profile3d-layout-final"><div class="profile3d-card-final"><h3>Personal Information</h3>'+personalRows.map(function(r){return '<div class="profile3d-row-final"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join('')+'</div><div class="profile3d-card-final"><h3>Professional Details</h3>'+professionalRows.map(function(r){return '<div class="profile3d-row-final"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join('')+'</div></div><br>'+
 '<div class="profile3d-layout-final"><div class="profile3d-card-final"><h3>Bank & Payroll</h3>'+bankRows.map(function(r){return '<div class="profile3d-row-final"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join('')+'</div><div class="profile3d-card-final"><h3>Security Center</h3><div class="profile3d-row-final"><span>Password</span><b>Protected</b></div><div class="profile3d-row-final"><span>Two Factor</span><b>Optional</b></div><div class="profile3d-row-final"><span>Active Device</span><b>Current Browser</b></div><div class="profile3d-row-final"><span>Audit</span><b>Enabled</b></div><div class="profile3d-actions-final"><button class="btn" id="logoutAllFinal" type="button">Logout All Devices</button></div></div></div><br>'+
 '<div class="profile3d-layout-final"><div class="profile3d-card-final"><h3>Theme & Personalization</h3><p class="small">Dashboard color quickly change karein.</p><span class="theme-dot-final" style="background:#7c3aed" data-color="#7c3aed"></span><span class="theme-dot-final" style="background:#2563eb" data-color="#2563eb"></span><span class="theme-dot-final" style="background:#16a34a" data-color="#16a34a"></span><span class="theme-dot-final" style="background:#e11d48" data-color="#e11d48"></span><div class="profile3d-actions-final"><button class="btn secondary" id="toggleThemeFromProfileFinal" type="button">Light/Dark Mode</button></div></div><div class="profile3d-card-final"><h3>Notification Preferences</h3><div class="profile3d-row-final"><span>Task Alerts</span><b>On</b></div><div class="profile3d-row-final"><span>Payroll Alerts</span><b>On</b></div><div class="profile3d-row-final"><span>Reminder Alerts</span><b>On</b></div><div class="profile3d-row-final"><span>Client Updates</span><b>'+(role==='client'?'On':'Role Based')+'</b></div></div></div>');
 bindProfileSettings3DFinal();
}
function bindProfileSettings3DFinal(){
 if($('changePassBtnFinal'))$('changePassBtnFinal').onclick=function(){
   var u=user();
   modalOpen('Change Password','<div class="formgrid">'+inp('New Password','profNewPass','text','')+'</div><br><button class="btn" id="saveProfPass">Save Password</button>',function(){
     $('saveProfPass').onclick=function(){u.pass=v('profNewPass')||u.pass;save();alert('Password updated');modalClose();};
   });
 };
 if($('saveProfileBtnFinal'))$('saveProfileBtnFinal').onclick=function(){
   var data=profileUserFinal(), e=data.e, c=data.c, u=data.u;
   modalOpen('Quick Edit Profile','<div class="formgrid">'+inp('Name','profName','text',(e&&e.name)||(c&&c.name)||u.name||'')+inp('Email','profEmail','email',u.email||'')+inp('Mobile','profPhone','text',(e&&e.phone)||(c&&c.phone)||'')+inp('Address','profAddress','text',(e&&e.address)||(c&&c.address)||'')+'</div><br><button class="btn" id="saveProfQuick">Save Profile</button>',function(){
     $('saveProfQuick').onclick=function(){if(e){e.name=v('profName');e.phone=v('profPhone');e.address=v('profAddress');e.email=v('profEmail');}else if(c){c.name=v('profName');c.phone=v('profPhone');c.address=v('profAddress');c.email=v('profEmail');}u.name=v('profName');u.email=v('profEmail')||u.email;save();modalClose();renderProfileSettings3DFinal();};
   });
 };
 if($('profilePhotoBtnFinal'))$('profilePhotoBtnFinal').onclick=function(){
   modalOpen('Upload Profile Photo','<input type="file" id="profPhotoFile" accept="image/*"><br><br><button class="btn" id="saveProfPhoto">Save Photo</button>',function(){
     $('saveProfPhoto').onclick=function(){var f=$('profPhotoFile').files[0];if(!f){alert('Select image');return;}var r=new FileReader();r.onload=function(){user().photo=r.result;var e=profileUserFinal().e;if(e)e.photo=r.result;save();modalClose();renderProfileSettings3DFinal();};r.readAsDataURL(f);};
   });
 };
 if($('toggleThemeFromProfileFinal'))$('toggleThemeFromProfileFinal').onclick=function(){document.body.classList.toggle('dark');save();renderProfileSettings3DFinal();};
 document.querySelectorAll('.theme-dot-final').forEach(function(d){d.onclick=function(){document.documentElement.style.setProperty('--p',d.dataset.color);if(user())user().color=d.dataset.color;save();};});
 if($('logoutAllFinal'))$('logoutAllFinal').onclick=function(){alert('All device sessions cleared for demo mode.');};
}
ensureProfileSettings3DFinal();

})();
function hideLoginFooterFinal(){['mobileBottomNav','mobileFab','mobileFabMenu'].forEach(function(id){var x=document.getElementById(id);if(x&&document.getElementById('loginScreen').style.display!=='none')x.style.display='none';});}
document.addEventListener('DOMContentLoaded',function(){setTimeout(hideLoginFooterFinal,200);});
function forceOpenDashboardFinal(){
  document.body.classList.add('app-logged-in');
  var l=document.getElementById('loginScreen'), a=document.getElementById('appScreen');
  if(l){l.style.setProperty('display','none','important');l.style.setProperty('visibility','hidden','important');}
  if(a){a.style.setProperty('display','block','important');}
}


/* FULL STACK SERVER SYNC FINAL */
window.__serverSyncSaving=false;
async function flourishLoadFromServerFinal(){
 try{
  const r=await fetch('/api/db',{cache:'no-store'});
  const j=await r.json();
  if(j&&j.ok&&j.db){
    window.db=j.db;
    try{localStorage.setItem('flourish_db',JSON.stringify(window.db));}catch(e){}
    if(typeof renderApp==='function')renderApp();
  }
 }catch(e){console.warn('Server load fallback',e.message);}
}
async function flourishSaveToServerFinal(){
 if(window.__serverSyncSaving)return;
 try{
  window.__serverSyncSaving=true;
  await fetch('/api/db',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({db:window.db||{}})});
 }catch(e){console.warn('Server save failed',e.message);}
 finally{window.__serverSyncSaving=false;}
}
(function(){
 const oldSave=window.save;
 window.save=function(){
  if(typeof oldSave==='function'){try{oldSave.apply(this,arguments);}catch(e){console.warn(e);}}
  else{try{localStorage.setItem('flourish_db',JSON.stringify(window.db||{}));}catch(e){}}
  flourishSaveToServerFinal();
 };
 window.addEventListener('load',function(){setTimeout(flourishLoadFromServerFinal,400);});
})();
