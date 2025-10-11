const username = "TsegaT22";
const gallery = document.getElementById("git-gallery");
const search = document.getElementById("search");
let allRepos = []; //store repositories global for search

async function fetchRepository(){
    try{
        const response = await fetch(`https://api.github.com/users/${username}/repos`);
        const repositories = await response.json();

        allRepos = repositories; // store repositories globally for search
        displayRepositories(repositories);
    } catch (error){
        console.error("Error fetching repositories:", error);
    }
}
async function displayRepositories(repositories) {
    gallery.innerHTML = ""; //clears old cards

    for(const repo of repositories){
        try{
            //Fetches language data
            const langRes = await fetch(repo.languages_url);
            const languages = await langRes.json();
            const languageList = Object.keys(languages).join(", ") || "None";

            //Creates repository card
            const card = document.createElement("div");
            card.classList.add("git-card");

             card.innerHTML = `
            <a href="${repo.html_url}" target="_blank" class="repo-link">
            <img src="https://github.githubassets.com/images/modules/logos_page/Github-Mark.png" width="18">
            ${repo.name}
            </a>
            <p>${repo.description || "No description"}</p>
            <p><strong>Created:</strong> ${new Date(repo.created_at).toLocaleDateString()}</p>
            <p><strong>Updated:</strong> ${new Date(repo.updated_at).toLocaleDateString()}</p>
            <p><strong>Watchers:</strong> ${repo.watchers_count}</p>
            <p><strong>Languages:</strong> ${languageList}</p>
            <p><strong>Commits:</strong> Loading...</p>
            `;

            //Fetches and displays amount of commits.
            try {
                const commitRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}/commits`);
                const commits = await commitRes.json();
                const commitCount = Array.isArray(commits) ? commits.length : 0;
                card.innerHTML = card.innerHTML.replace("Loading...", commitCount);
            } catch {
                card.innerHTML = card.innerHTML.replace("Loading...", "N/A");
            }

            gallery.appendChild(card);
        } catch (err) {
            console.error("Error displaying repository:", repo.anme, err);
        }

    }

}
search.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = allRepos.filter(repo =>
        repo.name.toLowerCase().includes(query)
    );
    displayRepositories(filtered);
});

fetchRepository();