const tabs=document.querySelectorAll("header nav li");
const sections=document.querySelectorAll(".tab-content");

tabs.forEach(tab=>{
    tab.addEventListener("click",()=>{

        tabs.forEach(item=>item.classList.remove("active"));
        sections.forEach(section=>section.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });
});

document.addEventListener("click",e=>{

    const card=e.target.closest(".project-card");

    if(card){

        openProject(card.dataset.id);

        return;

    }

    const back=e.target.closest(".back-btn");

    if(back){

        closeProject();

    }

});