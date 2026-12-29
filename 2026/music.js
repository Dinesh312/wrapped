// ============================================================================
// WRAPPED 2026 — Original Built-In Web Audio Soundtrack Synthesizer
// Two warm, original lo-fi / music-box tracks that loop seamlessly offline
// (zero external URLs, never 403s). Also supports an optional local MP3 file.
// ============================================================================

(function () {
    const NOTE_FREQ = {
        C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
        C4: 261.63, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99,
        G4: 392.0, A4: 440.0, B4: 493.88,
        C5: 523.25, Cs5: 554.37, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99,
        G5: 783.99, A5: 880.0, B5: 987.77,
        C6: 1046.5, D6: 1174.66,
    };

    const TRACKS = [
        {
            id: "sunlit-stroll",
            name: "Sunlit Stroll",
            bpm: 84,
            stepsPerBar: 8,
            // Warm Ghibli-inspired Fmaj7 -> Em7 -> Dm9 -> Cmaj7 progression
            chords: [
                { bass: "F3", notes: ["A3", "C4", "E4", "G4"] },
                { bass: "E3", notes: ["G3", "B3", "D4", "G4"] },
                { bass: "D3", notes: ["F3", "A3", "C4", "E4"] },
                { bass: "C3", notes: ["G3", "B3", "D4", "E4"] },
                { bass: "F3", notes: ["A3", "C4", "E4", "A4"] },
                { bass: "G3", notes: ["B3", "D4", "F4", "A4"] },
                { bass: "E3", notes: ["G3", "B3", "D4", "G4"] },
                { bass: "A3", notes: ["C4", "E4", "G4", "B4"] },
            ],
            // 8 bars x 8 eighth-note steps = 64 steps
            melody: [
                "A5", null, "G5", "E5", "C5", null, "D5", "E5",
                "G5", null, "E5", "D5", "B4", null, "D5", null,
                "F5", null, "E5", "C5", "A4", null, "C5", "D5",
                "E5", null, "G5", null, "E5", null, null, null,
                "C6", null, "A5", "G5", "E5", null, "G5", "A5",
                "B5", null, "A5", "G5", "F5", null, "D5", null,
                "E5", null, "G5", "A5", "G5", null, "E5", "D5",
                "C5", null, "E5", "G5", "A5", null, null, null,
            ],
            sparkle: [
                null, null, null, "C6", null, null, null, null,
                null, null, null, "B5", null, null, null, null,
                null, null, null, "A5", null, null, null, null,
                null, null, null, "G5", null, null, "C6", null,
                null, null, null, "C6", null, null, null, null,
                null, null, null, "D6", null, null, null, null,
                null, null, null, "B5", null, null, null, null,
                null, null, null, "E5", null, null, "G5", null,
            ],
        },
        {
            id: "starlight-waltz",
            name: "Starlight Waltz",
            bpm: 96,
            stepsPerBar: 6,
            // Dreamy 3/4 waltz in D major (Dmaj7 -> Bm7 -> Gmaj7 -> A7sus4)
            chords: [
                { bass: "D3", notes: ["Fs4", "A4", "Cs5"] },
                { bass: "B3", notes: ["D4", "Fs4", "A4"] },
                { bass: "G3", notes: ["B3", "D4", "Fs4"] },
                { bass: "A3", notes: ["D4", "E4", "G4"] },
                { bass: "D3", notes: ["Fs4", "A4", "D5"] },
                { bass: "G3", notes: ["B3", "D4", "Fs4"] },
                { bass: "E3", notes: ["G3", "B3", "D4"] },
                { bass: "A3", notes: ["Cs4", "E4", "G4"] },
            ],
            // 8 bars x 6 eighth-note steps = 48 steps
            melody: [
                "Fs5", null, "A5", "D6", null, "A5",
                "Fs5", null, "D5", "B4", null, "D5",
                "G5", null, "Fs5", "D5", null, "B4",
                "E5", null, "D5", "Cs5", null, null,
                "A5", null, "Fs5", "D5", null, "Fs5",
                "B5", null, "A5", "G5", null, "Fs5",
                "G5", null, "E5", "D5", null, "B4",
                "Cs5", null, "E5", "A5", null, null,
            ],
            sparkle: [
                null, null, null, null, "A5", null,
                null, null, null, null, "Fs5", null,
                null, null, null, null, "B5", null,
                null, null, null, null, "E5", null,
                null, null, null, null, "D6", null,
                null, null, null, null, "B5", null,
                null, null, null, null, "G5", null,
                null, null, null, null, "A5", null,
            ],
        },
    ];

    class WrappedSoundtrack {
        constructor(customAudioUrl) {
            this.customAudioUrl = customAudioUrl || "";
            this.audioEl = null;
            this.ctx = null;
            this.masterGain = null;
            this.delayNode = null;
            this.isPlaying = false;
            this.trackIndex = 0;
            this.stepIndex = 0;
            this.nextNoteTime = 0;
            this.timerId = null;
        }

        getCurrentTrack() {
            if (this.customAudioUrl) {
                return { id: "custom", name: "Our Song" };
            }
            return TRACKS[this.trackIndex];
        }

        ensureAudioContext() {
            if (this.ctx) return;
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();

            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

            // Warm low-pass filter so everything sounds cozy and analog
            const masterFilter = this.ctx.createBiquadFilter();
            masterFilter.type = "lowpass";
            masterFilter.frequency.setValueAtTime(3400, this.ctx.currentTime);

            // Gentle stereo-feel echo delay for dreamy music-box shimmer
            this.delayNode = this.ctx.createDelay(1.0);
            this.delayNode.delayTime.setValueAtTime(0.36, this.ctx.currentTime);

            const delayFeedback = this.ctx.createGain();
            delayFeedback.gain.setValueAtTime(0.28, this.ctx.currentTime);

            const delayWet = this.ctx.createGain();
            delayWet.gain.setValueAtTime(0.24, this.ctx.currentTime);

            this.delayNode.connect(delayFeedback);
            delayFeedback.connect(this.delayNode);
            this.delayNode.connect(delayWet);

            this.masterGain.connect(masterFilter);
            delayWet.connect(masterFilter);
            masterFilter.connect(this.ctx.destination);
        }

        playRhodesNote(freq, time, duration, velocity) {
            const osc = this.ctx.createOscillator();
            const overtone = this.ctx.createOscillator();
            const env = this.ctx.createGain();
            const overtoneGain = this.ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, time);

            overtone.type = "triangle";
            overtone.frequency.setValueAtTime(freq * 2, time);
            overtoneGain.gain.setValueAtTime(velocity * 0.14, time);
            overtoneGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.35);

            env.gain.setValueAtTime(0.0001, time);
            env.gain.linearRampToValueAtTime(velocity, time + 0.025);
            env.gain.exponentialRampToValueAtTime(velocity * 0.45, time + duration * 0.5);
            env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

            osc.connect(env);
            overtone.connect(overtoneGain);
            overtoneGain.connect(env);
            env.connect(this.masterGain);

            osc.start(time);
            overtone.start(time);
            osc.stop(time + duration + 0.05);
            overtone.stop(time + duration + 0.05);
        }

        playBellNote(freq, time, duration, velocity) {
            const osc = this.ctx.createOscillator();
            const harmonic = this.ctx.createOscillator();
            const env = this.ctx.createGain();
            const harmGain = this.ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, time);

            harmonic.type = "sine";
            harmonic.frequency.setValueAtTime(freq * 3, time);
            harmGain.gain.setValueAtTime(velocity * 0.12, time);
            harmGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);

            env.gain.setValueAtTime(0.0001, time);
            env.gain.linearRampToValueAtTime(velocity, time + 0.012);
            env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

            osc.connect(env);
            harmonic.connect(harmGain);
            harmGain.connect(env);
            env.connect(this.masterGain);
            env.connect(this.delayNode);

            osc.start(time);
            harmonic.start(time);
            osc.stop(time + duration + 0.05);
            harmonic.stop(time + duration + 0.05);
        }

        playPadChord(notes, time, duration) {
            notes.forEach((noteName) => {
                const freq = NOTE_FREQ[noteName];
                if (!freq) return;
                const osc = this.ctx.createOscillator();
                const env = this.ctx.createGain();

                osc.type = "triangle";
                osc.frequency.setValueAtTime(freq, time);

                env.gain.setValueAtTime(0.0001, time);
                env.gain.linearRampToValueAtTime(0.032, time + 0.35);
                env.gain.setValueAtTime(0.028, time + duration - 0.3);
                env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

                osc.connect(env);
                env.connect(this.masterGain);

                osc.start(time);
                osc.stop(time + duration + 0.05);
            });
        }

        scheduleStep(track, stepIdx, time) {
            const stepDur = 60 / track.bpm / 2; // eighth-note duration
            const barIndex = Math.floor(stepIdx / track.stepsPerBar);
            const stepInBar = stepIdx % track.stepsPerBar;
            const chord = track.chords[barIndex];

            if (stepInBar === 0 && chord) {
                const barDur = stepDur * track.stepsPerBar;
                // Warm bass anchor
                if (NOTE_FREQ[chord.bass]) {
                    this.playRhodesNote(NOTE_FREQ[chord.bass], time, barDur * 0.95, 0.14);
                }
                // Soft chord bloom
                chord.notes.forEach((n, idx) => {
                    if (NOTE_FREQ[n]) {
                        this.playRhodesNote(
                            NOTE_FREQ[n],
                            time + idx * 0.045,
                            barDur * 0.9,
                            0.075
                        );
                    }
                });
                this.playPadChord(chord.notes, time, barDur);
            }

            // Gentle waltz pulse on beat 2 & 3 for 6-step tracks
            if (track.stepsPerBar === 6 && (stepInBar === 2 || stepInBar === 4) && chord) {
                chord.notes.slice(0, 2).forEach((n) => {
                    if (NOTE_FREQ[n]) {
                        this.playRhodesNote(NOTE_FREQ[n], time, stepDur * 1.4, 0.04);
                    }
                });
            }

            // Melody celesta / music-box voice
            const melNote = track.melody[stepIdx];
            if (melNote && NOTE_FREQ[melNote]) {
                this.playBellNote(NOTE_FREQ[melNote], time, stepDur * 2.8, 0.11);
            }

            // Delicate sparkle counter-note
            const sparkNote = track.sparkle[stepIdx];
            if (sparkNote && NOTE_FREQ[sparkNote]) {
                this.playBellNote(NOTE_FREQ[sparkNote], time, stepDur * 2.2, 0.05);
            }
        }

        schedulerTick() {
            if (!this.isPlaying || !this.ctx) return;
            const track = TRACKS[this.trackIndex];
            const stepDur = 60 / track.bpm / 2;
            const totalSteps = track.chords.length * track.stepsPerBar;

            while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
                this.scheduleStep(track, this.stepIndex, this.nextNoteTime);
                this.nextNoteTime += stepDur;
                this.stepIndex = (this.stepIndex + 1) % totalSteps;
            }
        }

        async start() {
            if (this.customAudioUrl) {
                if (!this.audioEl) {
                    this.audioEl = new Audio(this.customAudioUrl);
                    this.audioEl.loop = true;
                    this.audioEl.volume = 0.65;
                }
                await this.audioEl.play();
                this.isPlaying = true;
                return;
            }

            this.ensureAudioContext();
            if (this.ctx.state === "suspended") {
                await this.ctx.resume();
            }

            this.isPlaying = true;
            this.nextNoteTime = this.ctx.currentTime + 0.06;

            const now = this.ctx.currentTime;
            this.masterGain.gain.cancelScheduledValues(now);
            this.masterGain.gain.setValueAtTime(
                Math.max(this.masterGain.gain.value, 0.0001),
                now
            );
            this.masterGain.gain.linearRampToValueAtTime(0.68, now + 0.6);

            if (this.timerId) clearInterval(this.timerId);
            this.timerId = setInterval(() => this.schedulerTick(), 50);
            this.schedulerTick();
        }

        stop() {
            this.isPlaying = false;
            if (this.customAudioUrl && this.audioEl) {
                this.audioEl.pause();
                return;
            }
            if (this.timerId) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
            if (this.ctx && this.masterGain) {
                const now = this.ctx.currentTime;
                this.masterGain.gain.cancelScheduledValues(now);
                this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
                this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
            }
        }

        async toggle() {
            if (this.isPlaying) {
                this.stop();
                return false;
            }
            await this.start();
            return true;
        }

        nextTrack() {
            if (this.customAudioUrl) return this.getCurrentTrack();
            this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
            this.stepIndex = 0;
            if (this.isPlaying && this.ctx) {
                this.nextNoteTime = this.ctx.currentTime + 0.08;
            }
            return this.getCurrentTrack();
        }
    }

    window.WrappedSoundtrack = WrappedSoundtrack;
})();
