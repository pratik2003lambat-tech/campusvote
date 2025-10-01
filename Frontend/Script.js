// Handle Voter Registration
document.getElementById("voterForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const voterData = {
    name: document.getElementById("name").value,
    studentId: document.getElementById("studentId").value,
    booth: document.getElementById("booth").value
  };

  const res = await fetch("http://localhost:5500/api/voters", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(voterData)
  });

  const data = await res.json();
  alert(data.message);
});

// Handle Voting
document.getElementById("voteForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const voteData = {
    candidate: document.getElementById("candidate").value,
    studentId: document.getElementById("studentId").value
  };

  const res = await fetch("http://localhost:5500/api/vote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(voteData)
  });

  const data = await res.json();
  alert(data.message);
});
