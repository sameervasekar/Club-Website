document.addEventListener("DOMContentLoaded", () => {
    
    document.getElementById("committee-form").addEventListener("submit", function(event) {
        event.preventDefault();
        let club = document.getElementById("club").value;
        let position = document.getElementById("position").value;
        let name = document.getElementById("name").value;

        let list = document.getElementById("committee-list");
        let listItem = document.createElement("li");
        listItem.textContent = `${name} - ${position} (${club})`;
        list.appendChild(listItem);

        this.reset();
    });

    
    document.getElementById("success-form").addEventListener("submit", function(event) {
        event.preventDefault();
        let story = document.getElementById("story").value;

        let container = document.getElementById("stories-container");
        let storyDiv = document.createElement("div");
        storyDiv.className = "story-entry";
        storyDiv.textContent = story;

        container.appendChild(storyDiv);
        this.reset();
    });

    
    document.getElementById("email-btn").addEventListener("click", function() {
        alert("Success stories have been emailed to all VIT students!");
    });
});
