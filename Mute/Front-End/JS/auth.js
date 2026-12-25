const authDialog = document.querySelector("#auth-dialog");
let isSignedIn = false;

function playEpisode(episode, episodes, index) {
  if (!isSignedIn) {
    authDialog.showModal();
    return;
  }

  loadEpisode(episode, episodes, index);
}
