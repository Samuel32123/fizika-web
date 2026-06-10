function showSection(id){

    let sections =
        document.querySelectorAll(".section");

    sections.forEach(section=>{
        section.classList.add("hidden");
    });

    document
        .getElementById(id)
        .classList.remove("hidden");
}