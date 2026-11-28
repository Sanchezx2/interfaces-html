const gamesToTryData = [
  {
    badge: "MUNDO ABIERTO · FANTASÍA",
    title: "The Elder Scrolls V: Skyrim",
    desc: "Perdernos por montañas nevadas, auroras boreales y misiones secundarias que salen solas mientras suena su banda sonora.",
    img: "assets/images/Skyrim.jpeg",
    player: {
      cover: "assets/images/iconoSkyrim.jpg",
      tracks: [
        {
          name: "Dragonborn (Dovakin)",
          album: "Skyrim OST · Jeremy Soule",
          src: "assets/audio/SkyrimTheSongoftheDragonborn.mp3"
        },
        {
          name: "Secunda",
          album: "Skyrim OST · Noche en Tamriel",
          src: "assets/audio/Secunda.mp3"
        }
      ]
    }
  },
  {
    badge: "MUNDO ABIERTO · FUTURISTA",
    title: "Cyberpunk 2077",
    desc: "Me encantaria recorrer Night City contigo, con su música de fondo y sus luces de neón. Una historia que nos atrapa.",
    img: "assets/images/Cyberpunk2077.jpg",
    player: {
      cover: "assets/images/iconoCyberpunk.jpg",
      tracks: [
        {
          name: "I Really Want to Stay At Your House",
          album: "Cyberpunk: Edgerunners",
          src: "assets/audio/CyberpunkEdgerunnerIReallyWanttoStayAtYourHouse.mp3"
        }
      ]
    }
  },
  {
    badge: "RST · FUTURISTA",
    title: "Starcraft II",
    desc: "Mejor RTS de la historia, me encantaría enseñrte a jugarlo :)",
    img: "assets/images/StarcraftII.png",
    player: {
      cover: "assets/images/iconoStarcraftII.jpg",
      tracks: [
        {
          name: "StarCraft - Terran Theme 1",
          album: "Blizzard Entertainment · StarCraft II",
          src: "assets/audio/StarCraft-TerranTheme1.mp3"
        }
      ]
    }
  },
  {
    badge: "SHOOTER · FUTURISTA",
    title: "Titanfall 2",
    desc: "Mejor RTS de la historia, me encantaría enseñrte a jugarlo :)",
    img: "assets/images/Titanfall2.jpg",
    player: {
      cover: "assets/images/iconoTitanfall2.webp",
      tracks: [
        {
          name: "Titanfall 2 - Soundtrack",
          album: "Electronic Arts · Titanfall 2",
          src: "assets/audio/Titanfall2Soundtrack.mp3"
        }
      ]
    }
  },
  {
    badge: "CIENCIA FICCIÓN · FUTURISTA",
    title: "STAR WARS: BATTLEFRONT II",
    desc: "Me encantó jugarlo conetigo y tengo ganas de jugar al 3º",
    img: "assets/images/STARWARSBattlefrontII.jpeg",
    player: {
      cover: "assets/images/iconoSTARWARSBattlefrontII.png",
      tracks: [
        {
          name: "STAR WARS: BATTLEFRONT II - Soundtrack",
          album: "Electronic Arts · STAR WARS: BATTLEFRONT II",
          src: "assets/audio/STARWARSREBELLIONANTHEM.mp3"
        }
      ]
    }
  },
  {
    badge: "CIENCIA FICCIÓN · POSTAPOCALÍPTICO",
    title: "Fallout 4",
    desc: "Otro juegazo de bethesda, me marcó también mucho de niño y creo que te gustaría.",
    img: "assets/images/Fallout4.jpg",
    player: {
      cover: "assets/images/iconoFallout4.jpg",
      tracks: [
        {
          name: "Fallout 4 - Soundtrack",
          album: "Bethesda Softworks · Fallout 4",
          src: "assets/audio/FalloutIDon'tWantToSetTheWorldOnFire.mp3"
        }
      ]
    }
  }
];

const printedPhotosData = [
  {
    src: "assets/images/concierto-1.jpg",
    note: "Con mi niña en el palacio real",
    subnote: "Foto de móvil · Impresa",
    rot: "-2.5deg"
  },
  {
    src: "assets/images/concierto-2.jpg",
    note: "Nuestro primer concierto juntos",
    subnote: "Preconcierto",
    rot: "2deg"
  },
  {
    src: "assets/images/concierto-3.jpg",
    note: "Una noche inovidable",
    subnote: "Postconcierto :)",
    rot: "-3deg"
  },
  {
    src: "assets/images/Españita.jpg",
    note: "Vamoooo Españaaaaaa!!!!",
    subnote: "ohhhh Ferraaan",
    rot: "2deg"
  },
  {
    src: "assets/images/pizza.jpeg",
    note: "Me encanto hacer la pizza contigo.",
    subnote: "Te amo.",
    rot: "4deg"
  },
  {
    src: "assets/images/FotoJuntos.jpeg",
    note: "Tengo a la mujer más bonita del mundo.",
    subnote: "Te amo pequeña",
    rot: "-2deg"
  },
  {
    src: "assets/images/Cadiz.jpeg",
    note: "2ª pizza junstos, ¿tenemos un problema con la comida?",
    subnote: "Te amo gordita",
    rot: "-2deg"
  },
  {
    src: "assets/images/Feria.jpeg",
    note: "Para que veas lo que hemos cambiado juntos",
    subnote: "Te amo más cada día",
    rot: "-2deg"
  }
];

let activeGameAudio = null;
let activeGamePlayBtn = null;
let activeGameBarFill = null;
let wishlistVolume = 0.8;

export function setWishlistVolume(vol) {
  wishlistVolume = Math.min(1, Math.max(0, Number(vol)));
  if (activeGameAudio) {
    activeGameAudio.volume = wishlistVolume;
  }
}

function resetActiveGameUI() {
  if (activeGamePlayBtn) {
    activeGamePlayBtn.textContent = "▶";
    activeGamePlayBtn.classList.remove("is-playing");
  }
  if (activeGameBarFill) {
    activeGameBarFill.style.width = "0%";
  }
}

export function stopWishlistAudio() {
  if (activeGameAudio) {
    activeGameAudio.pause();
    activeGameAudio.currentTime = 0;
  }
  resetActiveGameUI();
  activeGamePlayBtn = null;
  activeGameBarFill = null;
}

function renderGamesToTry() {
  const container = document.getElementById("wishlistGamesList");
  if (!container) return;

  container.innerHTML = gamesToTryData
    .map((game, gIdx) => {
      const reverseClass = gIdx % 2 === 1 ? "is-reversed" : "";
      const tracks = game.player?.tracks || [];
      const firstTrack = tracks[0] || { name: "Sin pista", album: "" };

      return `
        <div class="wishlist-game-row ${reverseClass}" data-game-index="${gIdx}">
          <div class="wishlist-game-media">
            <img
              src="${game.img}"
              alt="${game.title}"
              class="wishlist-game-img"
              onerror="this.style.display='none'"
            >
            <div class="wishlist-game-heading">
              <span class="eyebrow">${game.badge}</span>
              <h3>${game.title}</h3>
              <p class="body-text">${game.desc}</p>
            </div>
          </div>

          <div class="wishlist-game-player-col">
            <div class="nf-mp3-box game-inline-player">
              <div class="nf-mp3-top">
                <img
                  src="${game.player?.cover || game.img}"
                  alt="${firstTrack.name}"
                  class="nf-mp3-cover"
                  onerror="this.src='${game.img}'; this.onerror=null;"
                >
                <div class="nf-mp3-meta">
                  <div class="nf-mp3-track" data-role="track-title">${firstTrack.name}</div>
                  <div class="nf-mp3-album" data-role="track-album">${firstTrack.album}</div>
                </div>
                <button type="button" class="nf-mp3-play" data-role="play-btn" aria-label="Reproducir o pausar">▶</button>
              </div>
              <div class="nf-mp3-bar">
                <div class="nf-mp3-bar-fill" data-role="bar-fill" style="width: 0%"></div>
              </div>
              ${
                tracks.length > 1
                  ? `<div class="nf-mp3-tracks">
                      ${tracks
                        .map(
                          (t, tIdx) => `
                          <button
                            type="button"
                            class="nf-track-pill ${tIdx === 0 ? "active" : ""}"
                            data-track-index="${tIdx}"
                          >${t.name}</button>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".wishlist-game-row").forEach((row) => {
    const gIdx = parseInt(row.dataset.gameIndex, 10);
    const game = gamesToTryData[gIdx];
    const tracks = game.player?.tracks || [];
    if (!tracks.length) return;

    let currentTrackIdx = 0;
    const playBtn = row.querySelector('[data-role="play-btn"]');
    const barFill = row.querySelector('[data-role="bar-fill"]');
    const trackTitle = row.querySelector('[data-role="track-title"]');
    const trackAlbum = row.querySelector('[data-role="track-album"]');
    const pills = row.querySelectorAll(".nf-track-pill");

    const loadTrack = (idx, autoPlay) => {
      currentTrackIdx = idx;
      const track = tracks[currentTrackIdx];
      if (trackTitle) trackTitle.textContent = track.name;
      if (trackAlbum) trackAlbum.textContent = track.album;

      pills.forEach((p, i) => p.classList.toggle("active", i === currentTrackIdx));

      if (activeGameAudio && activeGameAudio._ownerRow === row) {
        activeGameAudio.pause();
      } else {
        stopWishlistAudio();
      }

      const audio = new Audio(track.src);
      audio.volume = wishlistVolume;
      audio._ownerRow = row;
      activeGameAudio = audio;
      activeGamePlayBtn = playBtn;
      activeGameBarFill = barFill;

      audio.ontimeupdate = () => {
        if (!audio.duration || !barFill) return;
        const pct = Math.min(100, Math.max(0, (audio.currentTime / audio.duration) * 100));
        barFill.style.width = `${pct}%`;
      };

      audio.onended = () => {
        if (currentTrackIdx + 1 < tracks.length) {
          loadTrack(currentTrackIdx + 1, true);
        } else {
          resetActiveGameUI();
        }
      };

      if (autoPlay) {
        audio.play().then(() => {
          playBtn.textContent = "❚❚";
          playBtn.classList.add("is-playing");
        }).catch(() => {
          playBtn.textContent = "▶";
          playBtn.classList.remove("is-playing");
        });
      } else {
        playBtn.textContent = "▶";
        playBtn.classList.remove("is-playing");
        if (barFill) barFill.style.width = "0%";
      }
    };

    loadTrack(0, false);

    playBtn.addEventListener("click", () => {
      if (!activeGameAudio || activeGameAudio._ownerRow !== row) {
        loadTrack(currentTrackIdx, true);
        return;
      }
      if (activeGameAudio.paused) {
        activeGameAudio.volume = wishlistVolume;
        activeGameAudio.play().then(() => {
          playBtn.textContent = "❚❚";
          playBtn.classList.add("is-playing");
        }).catch(() => {});
      } else {
        activeGameAudio.pause();
        playBtn.textContent = "▶";
        playBtn.classList.remove("is-playing");
      }
    });

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const idx = parseInt(pill.dataset.trackIndex, 10);
        loadTrack(idx, true);
      });
    });
  });
}

function renderPrintedPhotos() {
  const grid = document.getElementById("printedPhotosGrid");
  if (!grid) return;

  grid.innerHTML = printedPhotosData
    .map(
      (p) => `
      <figure class="polaroid-item" style="--rot: ${p.rot}">
        <img src="${p.src}" alt="${p.note}" loading="lazy">
        <figcaption class="polaroid-note">${p.note}</figcaption>
        <div class="polaroid-subnote">${p.subnote}</div>
      </figure>`
    )
    .join("");
}

export function initExtras() {
  renderGamesToTry();
  renderPrintedPhotos();
}