// Simple search interaction
document.querySelector(".search-box button").addEventListener("click", () => {
  let query = document.querySelector(".search-box input").value;
  if (query.trim() !== "") {
    alert("Mencari pekerjaan untuk: " + query);
  } else {
    alert("Silakan masukkan kata kunci pekerjaan.");
  }
});
