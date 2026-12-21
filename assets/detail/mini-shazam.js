window.DETAIL = {
  overview: [
    "Mini Shazam names a track from a few seconds of audio, even when the clip is noisy or cut from the middle. I wrote the fingerprinting and matching code in Python with NumPy and SciPy, without any machine learning library.",
    "It searches an index of 999 tracks from the public GTZAN dataset, about 12.8 million fingerprints in a 46.7 MB file, and shows why it chose an answer: the spectrogram, the peaks it used and the histogram of matching time offsets."
  ],
  problem: [
    "A short recording is very different from the full track as raw audio: it starts at an unknown point, it is much shorter and it often has noise on top. Comparing waveforms directly does not work.",
    "The aim is to find a description of the sound that survives those changes and can be searched quickly, and to say \"not sure\" when the evidence is weak. It is useful to anyone who wants to see how audio recognition works from first principles."
  ],
  features: [
    { t: "Three ways to give it audio", d: "Upload a file, record from the microphone or try one of four sample clips." },
    { t: "A verdict you can check", d: "The best track, its score, how far ahead it is of the second, and where in the track the clip starts." },
    { t: "Says when it is not sure", d: "A match needs at least 10 aligned hashes and 1.5 times the score of the next track." },
    { t: "Shows the evidence", d: "Top three candidates, the query spectrogram with its peaks, and the offset histogram where a real match forms a spike." },
    { t: "Compact index", d: "Each fingerprint takes 8 bytes: a 32-bit hash, a 16-bit track number and a 16-bit time." },
    { t: "Accuracy evaluation", d: "A script tests clip lengths of 3, 5 and 10 seconds against four noise levels with fixed random seeds." }
  ],
  how: [
    { t: "Spectrogram", d: "The clip is converted to 22,050 Hz mono and split into overlapping 2048-sample windows, giving a picture of frequency against time." },
    { t: "Peaks", d: "Only points that are the loudest in their 20 by 20 neighbourhood, and above -40 dB, are kept. Loud peaks tend to survive noise." },
    { t: "Hashes", d: "Each peak is paired with the next 10 peaks. The two frequencies and the time gap are packed into one integer of at most 30 bits." },
    { t: "Lookup", d: "All database hashes sit in one sorted array, so binary search finds every track that contains each hash of the clip." },
    { t: "Offset voting", d: "For the right track, many hashes agree on the same difference between track time and clip time. Wrong tracks give scattered differences." },
    { t: "Decision", d: "The tallest agreement per track is its score. The best is accepted only if it clears both thresholds." }
  ],
  build: [
    { t: "A small core library", d: "Fingerprinting, matching and the index need only NumPy and SciPy, so they are quick to test and can be reused by any interface." },
    { t: "Arrays instead of a dictionary", d: "A Python dictionary of millions of entries would be too large for a small free server, so I store three flat sorted arrays and search them with searchsorted." },
    { t: "Vectorised matching", d: "Lookup and voting are done with NumPy operations instead of Python loops over tracks." },
    { t: "Offline indexing", d: "The index is built once on a laptop. The app never needs the raw audio." },
    { t: "Two front ends", d: "The first interface is a Streamlit app. For the web version I kept the Python engine unchanged, put it behind a small serverless function and wrote a new page in plain HTML, CSS and JavaScript." }
  ],
  stack: [
    { t: "Python", d: "The engine, the offline scripts and the web function." },
    { t: "NumPy", d: "Array storage, binary search and vote counting." },
    { t: "SciPy", d: "The short-time Fourier transform and the local maximum filter." },
    { t: "librosa", d: "Audio decoding in the scripts and the Streamlit app." },
    { t: "Streamlit, Matplotlib, pandas", d: "The original interface, its plots and tables." },
    { t: "JavaScript (Web Audio, MediaRecorder, Canvas)", d: "Decoding, recording and charts in the web version." },
    { t: "Vercel Python functions", d: "The web version is set up to run the engine there." },
    { t: "pytest, Docker", d: "Tests on synthetic songs, and a container setup for the Streamlit app." }
  ],
  testing: [
    "The repository has 5 pytest tests that use generated songs, so they need no dataset. They check that fingerprints are repeatable and fit in 30 bits, that clips are matched at the right position with and without noise, and that the index saves and loads correctly. All 5 pass.",
    "In the saved evaluation (200 random queries per setting), accuracy with no added noise was 94.5% for 3 second clips, 93.5% for 5 seconds and 95.5% for 10 seconds. At 0 dB noise, where the noise is as strong as the music, it was 59%, 74% and 89.5%. The test clips come from the indexed recordings with white noise added.",
    "For the web version, the four sample clips gave the same verdict, candidates, scores and positions as the original Python code. I also tested file uploads in several formats, recording with a stand-in audio stream, error cases and a phone-sized screen."
  ],
  limits: [
    "It only knows the 999 GTZAN excerpts, and they have dataset IDs instead of song titles or artists.",
    "Pitch or tempo changes break the match, so covers and live versions are not found.",
    "27 pairs of tracks in the index are so alike that the matcher cannot confidently separate them.",
    "Accuracy was measured with added white noise, not with real recordings through a speaker and microphone.",
    "The match thresholds are fixed values chosen by hand."
  ],
  next: [
    "Remove duplicate recordings from the index and run the evaluation again.",
    "Test with real phone recordings and tune the thresholds from the results.",
    "Index a larger, openly licensed music collection with real titles.",
    "Tolerate small shifts in peak position so that more hashes survive noise.",
    "Make the fingerprints resistant to pitch and tempo changes."
  ],
  demo: "https://mini-shazam.vercel.app/",
  srs: "/assets/srs/mini-shazam-srs.pdf",
  webNote: "The web demo runs the same matching engine, but your browser does the audio decoding and resampling instead of librosa, so scores for uploaded or recorded audio can differ slightly. Files longer than 30 seconds are analysed one 10 second window at a time."
};
