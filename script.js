let playlists = JSON.parse(localStorage.getItem("playlists")) || [];

function save() {
  localStorage.setItem("playlists", JSON.stringify(playlists));
}

function createPlaylist() {
  let name = document.getElementById("playlistName").value;
  playlists.push({ name: name, songs: [] });
  save();
  display();
}

function addSong() {
  let song = document.getElementById("songName").value;
  let url = document.getElementById("songUrl").value;

  if (playlists.length > 0) {
    playlists[0].songs.push({ name: song, url: url });
    save();
    display();
  }
}

function playSong(url) {
  let player = document.getElementById("audioPlayer");
  player.src = url;
  player.play();
}

function display() {
  let list = document.getElementById("playlistList");
  list.innerHTML = "";

  playlists.forEach(p => {
    let li = document.createElement("li");
    li.innerHTML = `<b>${p.name}</b><br>`;

    p.songs.forEach(s => {
      li.innerHTML += `<span onclick="playSong('${s.url}')">${s.name}</span><br>`;
    });

    list.appendChild(li);
  });
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

display();