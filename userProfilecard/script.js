
const form = document.getElementById("profileForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;
    const image_url = document.getElementById("image_url").value;

    const message = document.getElementById("message");
    const card = document.getElementById("profileCard");

    message.textContent = "Generating profile...";
    card.hidden = true;

    try {

        // Send POST request to Python backend
        const response = await fetch("/generate-profile", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        // Display returned profile details
        document.getElementById("profileName").textContent =
            result.profile.name;

        document.getElementById("profileBio").textContent =
            result.profile.bio;

        const profileImage =
            document.getElementById("profileImage");

        profileImage.src = result.profile.image_url;

        profileImage.onerror = function() {
            message.textContent = "Profile created, but image could not load.";
        };

        card.hidden = false;

        message.textContent = result.message;

    } catch (error) {

        message.textContent = error.message;

    }

});
