const blogs = [

{
title:"Healthy Lifestyle Tips",
desc:"Simple habits that improve your daily health.",
full:"Maintaining a healthy lifestyle doesn't require drastic changes. Start by drinking enough water daily, eating balanced meals, and getting at least 7–8 hours of sleep. Regular exercise like walking or light workouts can significantly improve your physical and mental health. Avoid excessive junk food and try to include fruits and vegetables in your diet.",
img:"https://images.unsplash.com/photo-1556228720-195a672e8a03"
},

{
title:"Importance of Regular Checkups",
desc:"Why you should visit your doctor regularly.",
full:"Regular medical checkups help detect health problems early before they become serious. Visiting your doctor allows monitoring of blood pressure, sugar levels, and overall body condition. Early diagnosis saves time, money, and can prevent complications in the future.",
img:"https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80"
},

{
title:"Mental Health Awareness",
desc:"How to take care of your mental well-being.",
full:"Mental health is just as important as physical health. Taking breaks, reducing stress, and talking to someone you trust can improve your mental state. Avoid overworking yourself and try to maintain a healthy work-life balance. Meditation and relaxation techniques can also help.",
img:"https://images.unsplash.com/photo-1506126613408-eca07ce68773"
},

{
title:"Nutrition Guide",
desc:"Balanced diet tips for a healthy life.",
full:"A balanced diet includes proteins, carbohydrates, healthy fats, vitamins, and minerals. Avoid skipping meals and try to eat at regular times. Reduce sugar intake and focus on whole foods instead of processed ones. Drinking water and avoiding sugary drinks is essential for maintaining good health.",
img:"https://images.unsplash.com/photo-1498837167922-ddd27525d352"
}

];

const container =
document.getElementById("blogContainer");

function displayBlogs(){

container.innerHTML = "";

blogs.forEach((blog,index)=>{

container.innerHTML += `

<div class="blog-card">

<img src="${blog.img}" alt="blog">

<div class="blog-content">

<h3>${blog.title}</h3>

<p>${blog.desc}</p>

<button class="read-btn" data-index="${index}">
Read More
</button>

</div>

</div>

`;

});

}

displayBlogs();

/* Read More */

document.addEventListener("click",(e)=>{

if(e.target.classList.contains("read-btn")){

const index = e.target.dataset.index;

alert(blogs[index].full);

}

});