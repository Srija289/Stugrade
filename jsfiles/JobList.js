const jobs = [
{title : "Frontend Developer", company:"Google", location:"Hyderabad"} ,
{title : "Backend Developer", company:"Amazon", location:"Bangalore"} ,
{title : "Full Stack Engineer", company:"Infosys", location:"Chennai"} ,
{title :"UI/UX Designer", company:"TCS", location:"Pune"} ,
{title:"Web Developer",company:"IBM",location:"Texas"},
{title:"Hacker",company:"Microsoft",location:"Newyork"},
{title:"Java Developer",company:"Oracle",location:"Chicago"},
{title:"Python Developer",company:"Apple",location:"Los Angeles"},
{title:"Game Developer",company:"Samsung",location:"South Korea"},

];

const container=document.getElementById("jobContainer");
const input=document.getElementById("searchbox");

//const resultDiv = document.getElementById("searchbox");
//console.log(searchbox);
function displayJobs(list){
    container.innerHTML="";
    list.forEach(job=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML=`
    <h3>${job.company}</h3>
    <p>${job.company}</p>
    <span>${job.location}</span> 
    `;
    container.appendChild(div);
});
}
