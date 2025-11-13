document.addEventListener("DOMContentLoaded", function () {
  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");
  const statsContainer = document.querySelector(".stats-container");
  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");
  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");
  const cardstatsContainer = document.querySelector(".stats-card");
  function validateUsername(username) {
    if (username.trim() === "") {
      alert("Username should not be empty");
      return false;
    }

    const regex = /^[A-Za-z0-9_-]{3,15}$/;
    const isMatching = regex.test(username);

    if (!isMatching) {
      alert("Invalid Username");
    }

    return isMatching;
  }

  async function fetchUserDetails(username) {

    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;

    try {
      searchButton.textContent = "Searching...";
      searchButton.disabled = true;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      console.log("Logging Data:", data);

      if (!data.totalSolved) {
        statsContainer.innerHTML = `<p>No data found for user "${username}".</p>`;
        return;
      }

      statsContainer.innerHTML = `
        <div class="stats-card">
          <p><strong>Total Questions Solved:</strong> ${data.totalSolved}</p>
          <p><strong>Easy:</strong> ${data.easySolved}/${data.totalEasy}</p>
          <p><strong>Medium:</strong> ${data.mediumSolved}/${data.totalMedium}</p>
          <p><strong>Hard:</strong> ${data.hardSolved}/${data.totalHard}</p>
        </div>
      `;

      easyLabel.textContent = `${data.easySolved}/${data.totalEasy}`;
      mediumLabel.textContent = `${data.mediumSolved}/${data.totalMedium}`;
      hardLabel.textContent = `${data.hardSolved}/${data.totalHard}`;
    } catch (error) {
      console.error("Error fetching user data:", error);
      statsContainer.innerHTML = `<p>Error fetching data. Please try again later.</p>`;
    } finally {
      searchButton.textContent = "Search";
      searchButton.disabled = false;
    }
  }
  searchButton.addEventListener("click", function () {
    const username = usernameInput.value.trim();
    console.log("Logging username:", username);

    if (validateUsername(username)) {
      fetchUserDetails(username);
    }
  });
});