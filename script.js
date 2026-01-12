function search() {
    const input = document.getElementById("searchInput").value;
    const errorMsg = document.getElementById("errorMsg");

    if (input.trim() === "") {
        errorMsg.textContent = "Please enter a valid search query.";
    } else {
        errorMsg.textContent = "Searching for: " + input;
    }
}

function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("errorMsg").textContent = "";
}

