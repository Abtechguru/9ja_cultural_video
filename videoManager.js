class VideoManager {
  constructor() {
    this.videos = document.querySelectorAll('main .cultural-video video');
    this.currentPlaying = null;
    this.init();
  }

  init() {
    this.videos.forEach(video => {
      video.addEventListener('play', () => this.onVideoPlay(video));
      video.addEventListener('pause', () => this.onVideoPause(video));
    });

    // Wire up external controls to each corresponding video
    const playButtons = document.querySelectorAll('.play-btn');
    const pauseButtons = document.querySelectorAll('.pause-btn');

    playButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const video = btn.closest('.cultural-video').querySelector('video');
        if (video) this.playVideo(video);
      });
    });

    pauseButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const video = btn.closest('.cultural-video').querySelector('video');
        if (video) this.pauseVideo(video);
      });
    });
  }

  onVideoPlay(playingVideo) {
    if (this.currentPlaying && this.currentPlaying !== playingVideo) {
      this.currentPlaying.pause();
    }
    this.currentPlaying = playingVideo;
  }

  onVideoPause(pausedVideo) {
    if (this.currentPlaying === pausedVideo) {
      this.currentPlaying = null;
    }
  }

  playVideo(videoElement) {
    if (this.currentPlaying && this.currentPlaying !== videoElement) {
      this.currentPlaying.pause();
    }
    videoElement.play();
  }

  pauseVideo(videoElement) {
    videoElement.pause();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.videoManager = new VideoManager();
});