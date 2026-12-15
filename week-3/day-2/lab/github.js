const url = "https://api.github.com/users/amigtech";
const commitsUrl = "https://api.github.com/search/commits?q=author:amigtech&per_page=100";

async function getGitHubUser() {
  try {
    const response = await fetch(url);
    const commitsResponse = await fetch(commitsUrl);

    if (!response.ok || !commitsResponse.ok) {
      throw new Error("Could not retrieve GitHub data");
    }

    const user = await response.json();
    const commits = await commitsResponse.json();

    console.log("Username:", user.login);
    console.log("Public repositories:", user.public_repos);
    console.log("Matching commits:", commits.total_count);

  } catch (error) {
    console.log("GitHub request failed:", error.message);
  }
}

getGitHubUser();