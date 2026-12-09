const defaults=[
{id:1,title:"Design a Business Logo",category:"Graphic Design",budget:30000,location:"Remote",description:"Create a clean and professional logo for a small business.",status:"Available"},
{id:2,title:"Build a Landing Page",category:"Web Development",budget:80000,location:"Remote",description:"Build a simple responsive landing page for a new business.",status:"Available"},
{id:3,title:"Edit a Short Video",category:"Video Editing",budget:25000,location:"Remote",description:"Edit a short social media video with captions and transitions.",status:"Available"},
{id:4,title:"Write Website Content",category:"Writing",budget:20000,location:"Remote",description:"Write simple and engaging website content.",status:"Available"}];
let user=JSON.parse(localStorage.getItem("tcUser"))||null;
let tasks=JSON.parse(localStorage.getItem("tcTasks"))||defaults;
let mine=JSON.parse(localStorage.getItem("tcMine"))||[];

function save(){localStorage.setItem("tcUser",JSON.stringify(user));localStorage.setItem("tcTasks",JSON.stringify(tasks));localStorage.setItem("tcMine",JSON.stringify(mine))}
function showAuth(p){loginPage.classList.toggle("hidden",p!="login");signupPage.classList.toggle("hidden",p!="signup")}
function start(){loginPage.classList.add("hidden");signupPage.classList.add("hidden");app.classList.remove("hidden");updateUser();displayTasks();displayMine();profile();stats()}
function updateUser(){let n=user.name.split(" ")[0];welcome.textContent="Hello, "+n;avatar.textContent=n[0].toUpperCase()}
function showPage(p){document.querySelectorAll(".page").forEach(x=>x.classList.add("hidden"));document.getElementById(p).classList.remove("hidden");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page==p));title.textContent={dashboard:"Dashboard",tasks:"Find Tasks",post:"Post a Task",myTasks:"My Tasks",profile:"My Profile"}[p];if(p=="tasks")displayTasks();if(p=="myTasks")displayMine();if(p=="profile")profile()}
function card(t,action=true){return `<article class="task"><span class="tag">${t.category}</span><h4>${t.title}</h4><p>${t.description}</p><div class="meta"><b>₦${Number(t.budget).toLocaleString()}</b><span>${t.location}</span></div>${action&&t.status=="Available"?`<button onclick="perform(${t.id})">Perform Task</button>`:""}</article>`}
function displayTasks(list=tasks){let a=list.filter(t=>t.status=="Available");taskGrid.innerHTML=a.length?a.map(t=>card(t)).join(""):'<div class="empty">No available tasks found.</div>';recent.innerHTML=tasks.slice(-3).reverse().map(t=>card(t,false)).join("");stats()}
function filter(){let q=search.value.toLowerCase(),c=category.value;displayTasks(tasks.filter(t=>t.status=="Available"&&t.title.toLowerCase().includes(q)&&(c=="All"||t.category==c)))}
function perform(id){let t=tasks.find(x=>x.id==id);if(!t)return;t.status="In Progress";mine.push(id);save();displayTasks();displayMine();toast("Task added to My Tasks")}
function displayMine(){let a=tasks.filter(t=>mine.includes(t.id));myList.innerHTML=a.length?a.map(t=>`<article class="task"><span class="tag">${t.category}</span><h4>${t.title}</h4><p>${t.description}</p><div class="meta"><b>₦${Number(t.budget).toLocaleString()}</b><span>${t.status}</span></div>${t.status=="In Progress"?`<button onclick="complete(${t.id})">Mark as Completed</button>`:"<b>Completed</b>"}</article>`).join(""):'<div class="empty">You have not selected a task yet.</div>'}
function complete(id){let t=tasks.find(x=>x.id==id);t.status="Completed";save();displayTasks();displayMine();toast("Task marked as completed")}
function stats(){total.textContent=tasks.length;available.textContent=tasks.filter(t=>t.status=="Available").length;mineCount=mine.length;document.getElementById("mine").textContent=mineCount;done.textContent=tasks.filter(t=>t.status=="Completed").length}
function profile(){if(!user)return;profileName.textContent=user.name;profileEmail.textContent=user.email;profilePhone.textContent=user.phone;profileSkills.textContent=user.skills||"Tasker / General Services";profileAvatar.textContent=user.name[0].toUpperCase();joined.textContent=user.joined;nameInput.value=user.name;phoneInput.value=user.phone;skillsInput.value=user.skills||""}
function toast(m){toastBox=document.getElementById("toast");toastBox.textContent=m;toastBox.classList.add("show");setTimeout(()=>toastBox.classList.remove("show"),2200)}

signupForm.addEventListener("submit",e=>{e.preventDefault();user={name:signupName.value.trim(),email:signupEmail.value.trim(),phone:signupPhone.value.trim(),password:signupPassword.value,skills:"",joined:new Date().toLocaleDateString()};mine=[];save();e.target.reset();start()});
loginForm.addEventListener("submit",e=>{e.preventDefault();if(user&&loginEmail.value.trim()==user.email&&loginPassword.value==user.password){loginMessage.textContent="";e.target.reset();start()}else loginMessage.textContent="Incorrect email or password."});
taskForm.addEventListener("submit",e=>{e.preventDefault();tasks.push({id:Date.now(),title:taskTitle.value.trim(),category:taskCategory.value,budget:budget.value,location:location.value.trim(),description:description.value.trim(),status:"Available"});save();e.target.reset();showPage("tasks");displayTasks();toast("Task posted successfully")});
profileForm.addEventListener("submit",e=>{e.preventDefault();user.name=nameInput.value.trim();user.phone=phoneInput.value.trim();user.skills=skillsInput.value.trim();save();updateUser();profile();toast("Profile updated")});
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>showPage(b.dataset.page));
search.oninput=filter;category.onchange=filter;
logout.onclick=()=>{app.classList.add("hidden");showAuth("login")};
if(user)start();else showAuth("login");