/* Moon Tracker & Astronomy Calendar
 * A web app to track the current moon phase, upcoming lunar events, and stargazing conditions.
 * Author: Emma Smith
 */

// ─── Imports & Data ─────────────────────────────────────────────────────────
import SunCalc from 'https://esm.sh/suncalc';

// Meteor showers and lunar eclipses are hardcoded for simplicity, but could be fetched from an API for more accuracy

//Meteor shower data sourced from the International Meteor Organization: https://www.imo.net/resources/calendar/ and cross-referenced with timeanddate.com for peak dates
const METEOR_SHOWERS = [
    { name: 'Quadrantids', month: 0, day: 3, peak: 'Jan 3' },
    { name: 'Lyrids', month: 3, day: 22, peak: 'Apr 22' },
    { name: 'Eta Aquariids', month: 4, day: 6, peak: 'May 6' },
    { name: 'Perseids', month: 7, day: 12, peak: 'Aug 12' },
    { name: 'Orionids', month: 9, day: 21, peak: 'Oct 21' },
    { name: 'Leonids', month: 10, day: 17, peak: 'Nov 17' },
    { name: 'Geminids', month: 11, day: 14, peak: 'Dec 14' },
];

// Lunar eclipse data sourced from NASA's eclipse website: https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html
const LUNAR_ECLIPSES = [
    { year: 2025, month: 2, day: 14, type: 'Total' },
    { year: 2025, month: 8, day: 7, type: 'Total' },
    { year: 2026, month: 2, day: 3, type: 'Total' },
    { year: 2026, month: 7, day: 28, type: 'Partial' },
    { year: 2027, month: 1, day: 20, type: 'Penumbral' },
    { year: 2027, month: 7, day: 17, type: 'Penumbral' },
    { year: 2028, month: 0, day: 12, type: 'Partial' },
    { year: 2028, month: 6, day: 6, type: 'Partial' },
    { year: 2028, month: 11, day: 31, type: 'Total' },
    { year: 2029, month: 5, day: 26, type: 'Total' },
    { year: 2029, month: 11, day: 20, type: 'Total' },
    { year: 2030, month: 5, day: 15, type: 'Partial' },
    { year: 2030, month: 11, day: 9, type: 'Penumbral' },
];


const CONSTELLATIONS = [
    {
        name: 'Orion',
        stars: [
            [0.50, 0.00], // Betelgeuse
            [0.80, 0.05], // Bellatrix
            [0.40, 0.40], // Alnitak
            [0.60, 0.38], // Alnilam
            [0.80, 0.36], // Mintaka
            [0.30, 0.75], // Saiph
            [0.70, 0.80], // Rigel
            [0.60, 0.18], // Meissa
        ],
        lines: [[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[0,7],[1,7]],
    },
    {
        name: 'Ursa Major',
        stars: [
            [0.00, 0.60], // Dubhe
            [0.15, 0.75], // Merak
            [0.30, 0.80], // Phecda
            [0.45, 0.65], // Megrez
            [0.60, 0.45], // Alioth
            [0.75, 0.30], // Mizar
            [1.00, 0.00], // Alkaid
        ],
        lines: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],
    },
    {
        name: 'Ursa Minor',
        stars: [
            [1.00, 0.00], // Polaris
            [0.75, 0.20], // Yildun
            [0.55, 0.30], // Epsilon
            [0.35, 0.50], // Delta
            [0.20, 0.65], // Zeta
            [0.00, 0.55], // Beta
            [0.10, 0.40], // Gamma
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
    },
    {
        name: 'Cassiopeia',
        stars: [
            [0.00, 0.50],
            [0.25, 0.20],
            [0.50, 0.45],
            [0.75, 0.15],
            [1.00, 0.40],
        ],
        lines: [[0,1],[1,2],[2,3],[3,4]],
    },
    {
        name: 'Leo',
        stars: [
            [0.00, 0.40], // Regulus
            [0.15, 0.15],
            [0.30, 0.00],
            [0.45, 0.15],
            [0.55, 0.35],
            [0.45, 0.55],
            [0.80, 0.50], // Denebola
            [0.65, 0.65],
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,7],[7,6]],
    },
    {
        name: 'Scorpius',
        stars: [
            [0.40, 0.00], // Antares
            [0.25, 0.10],
            [0.15, 0.25],
            [0.55, 0.10],
            [0.65, 0.25],
            [0.70, 0.45],
            [0.65, 0.65],
            [0.55, 0.80],
            [0.40, 0.90],
            [0.25, 0.95],
        ],
        lines: [[0,1],[1,2],[0,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]],
    },
    {
        name: 'Taurus',
        stars: [
            [0.50, 0.50], // Aldebaran
            [0.30, 0.35],
            [0.15, 0.25],
            [0.10, 0.45],
            [0.25, 0.60],
            [0.80, 0.10], // Elnath
            [0.75, 0.80],
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,0],[0,5]],
    },
    {
        name: 'Gemini',
        stars: [
            [0.20, 0.00], // Castor
            [0.40, 0.00], // Pollux
            [0.00, 0.35],
            [0.20, 0.40],
            [0.40, 0.40],
            [0.10, 0.75],
            [0.30, 0.80],
            [0.50, 0.75],
            [0.60, 1.00],
        ],
        lines: [[0,3],[1,4],[3,4],[3,2],[4,7],[2,5],[5,6],[6,7],[7,8]],
    },
    {
        name: 'Virgo',
        stars: [
            [0.50, 0.00], // Spica
            [0.30, 0.25],
            [0.15, 0.45],
            [0.30, 0.60],
            [0.55, 0.55],
            [0.70, 0.35],
            [0.85, 0.15],
            [0.65, 0.75],
        ],
        lines: [[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[4,7],[5,0]],
    },
    {
        name: 'Aquarius',
        stars: [
            [0.40, 0.00],
            [0.20, 0.20],
            [0.50, 0.30],
            [0.65, 0.15],
            [0.30, 0.50],
            [0.15, 0.65],
            [0.40, 0.70],
            [0.60, 0.60],
            [0.55, 0.90],
        ],
        lines: [[0,1],[0,2],[2,3],[1,4],[4,5],[4,6],[6,7],[6,8]],
    },
    {
        name: 'Pegasus',
        stars: [
            [0.00, 0.00], // Markab
            [1.00, 0.00], // Scheat
            [1.00, 1.00], // Algenib
            [0.00, 1.00], // Alpheratz
            [0.50, 0.00], // Enif
        ],
        lines: [[0,1],[1,2],[2,3],[3,0],[0,4]],
    },
    {
        name: 'Cygnus',
        stars: [
            [0.50, 0.00], // Deneb
            [0.50, 0.30],
            [0.50, 0.60], // Sadr
            [0.50, 0.85],
            [0.50, 1.00], // Albireo
            [0.00, 0.60],
            [1.00, 0.60],
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[5,2],[2,6]],
    },
    {
        name: 'Lyra',
        stars: [
            [0.50, 0.00], // Vega
            [0.20, 0.45],
            [0.35, 0.65],
            [0.65, 0.65],
            [0.80, 0.45],
        ],
        lines: [[0,1],[0,4],[1,2],[2,3],[3,4],[1,4],[0,2],[0,3]],
    },
    {
        name: 'Aquila',
        stars: [
            [0.50, 0.30], // Altair
            [0.35, 0.20],
            [0.65, 0.15],
            [0.50, 0.55],
            [0.30, 0.70],
            [0.70, 0.65],
            [0.50, 0.90],
        ],
        lines: [[1,0],[0,2],[0,3],[3,4],[3,5],[3,6]],
    },
    {
        name: 'Perseus',
        stars: [
            [0.50, 0.00], // Mirfak
            [0.30, 0.20],
            [0.15, 0.40],
            [0.25, 0.60],
            [0.70, 0.20],
            [0.85, 0.40],
            [0.75, 0.60],
            [0.50, 0.40], // Algol
            [0.50, 0.70],
            [0.50, 0.95],
        ],
        lines: [[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[0,7],[7,8],[8,9]],
    },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

/*
 * Helper functions to calculate:
 * - Moon phase name based on phase value
 * - Time formatting for moonrise and moonset
 * - Days until next full and new moons
 * - Stargazing quality based on moon illumination
 * - Whether the moon is a supermoon based on distance
 * - Significant lunar events for a given date and phase
 */

// Gets the name of the moon phase based on the phase value (0 to 1)
function getPhaseName(phase) {
    if (phase < 0.03) return 'New Moon';
    if (phase < 0.22) return 'Waxing Crescent';
    if (phase < 0.28) return 'First Quarter';
    if (phase < 0.47) return 'Waxing Gibbous';
    if (phase < 0.53) return 'Full Moon';
    if (phase < 0.72) return 'Waning Gibbous';
    if (phase < 0.78) return 'Last Quarter';
    if (phase < 0.97) return 'Waning Crescent';
    return 'New Moon';
}

// Formats a Date object into a localized time string, or returns 'N/A' if no date is provided
function formatTime(date) {
    if (!date) return 'N/A';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Gets the number of days until the next full and new moons based on the current phase
function getDaysUntil(phase) {
    const lunarCycle = 29.53059;
    const daysUntilFull = phase < 0.5 // If waxing, full moon is ahead; if waning, full moon is behind
        ? (0.5 - phase) * lunarCycle 
        : (1.5 - phase) * lunarCycle; 
    const daysUntilNew = (1 - phase) * lunarCycle;
    return {
        full: Math.round(daysUntilFull),
        new: Math.round(daysUntilNew)
    };
}

// Determines stargazing quality based on moon illumination fraction
function getStargazingQuality(fraction) {
    if (fraction < 0.25) return { label: 'Excellent for Stargazing!', color: '#7F77DD' };
    if (fraction < 0.5)  return { label: 'Good for Stargazing!', color: '#1D9E75' };
    if (fraction < 0.75) return { label: 'Poor for Stargazing — Bright Moon', color: '#EF9F27' };
    return { label: 'Bad for Stargazing — Moon Too Bright', color: '#C0392B' };
}

// Determines if the moon is a supermoon based on its distance from Earth (using SunCalc's moon position)
function isSuperMoon(date) {
    const moon = SunCalc.getMoonPosition(date, 51.5, -0.1); // Using London as reference for distance, but could be improved by using user's actual location
    return moon.distance < 360000;
}

// Gets any significant lunar events for a given date and moon phase
function getEventsForDay(date, phase) {
    const events = [];
    const month = date.getMonth();
    const day   = date.getDate();
    const year  = date.getFullYear();

    if (phase < 0.03 || phase > 0.97)       events.push({ type: 'newMoon',      label: 'New Moon',      icon: 'ti-moon',          color: '#888780' }); // New Moon
    if (Math.abs(phase - 0.25) < 0.03)      events.push({ type: 'firstQuarter', label: 'First Quarter', icon: 'ti-circle-half-2', color: '#888780' }); // First Quarter
    if (Math.abs(phase - 0.5)  < 0.03)      events.push({ type: 'fullMoon',     label: 'Full Moon',     icon: 'ti-moon-filled',   color: '#f1efe8' }); // Full Moon
    if (Math.abs(phase - 0.75) < 0.03)      events.push({ type: 'lastQuarter',  label: 'Last Quarter',  icon: 'ti-circle-half',   color: '#888780' }); // Last Quarter

    // For each meteor shower, check if the date matches the peak date (month and day) and add it to events if so
    METEOR_SHOWERS.forEach(shower => {
        if (shower.month === month && shower.day === day) {
            events.push({ type: 'meteor', label: shower.name + ' Meteor Shower', icon: 'ti-meteor', color: '#7F77DD' });
        }
    });

    // For each lunar eclipse, check if the date matches and add it to events if so
    LUNAR_ECLIPSES.forEach(eclipse => {
        if (eclipse.year === year && eclipse.month === month && eclipse.day === day) {
            events.push({ type: 'eclipse', label: `${eclipse.type} Lunar Eclipse`, icon: 'ti-eclipse', color: '#C0392B' });
        }
    });

    // If it's a supermoon and also near a new, full, or quarter phase, add a special event for that
    if (isSuperMoon(date) && (phase < 0.03 || phase > 0.97 || Math.abs(phase - 0.5) < 0.03)) {
        events.push({ type: 'supermoon', label: 'Supermoon', icon: 'ti-star', color: '#EF9F27' });
    }

    return events;
}

// ─── Moon canvas renderer ────────────────────────────────────────────────────

/*
 * The moon canvas renderer creates a visual representation of the moon phase by drawing circles and shadows on a canvas element.
 * It uses the phase and illumination fraction to determine how much of the moon is lit and where the shadow should be.
 * The resulting canvas can be used both for the main moon display and for the small icons in the calendar. 
 */

// Renders a moon icon on a canvas based on the given phase and illumination fraction
function renderMoonIcon(phase, fraction, size) {
    const canvas = document.createElement('canvas');
    canvas.width  = size;
    canvas.height = size;
    const ctx    = canvas.getContext('2d');
    const cx     = size / 2;
    const cy     = size / 2;
    const radius = size / 2 - 1;

    // Base dark circle
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#1a1a2e';
    ctx.fill();

    if (phase < 0.03 || phase > 0.97) {
        // New Moon: already dark, nothing more to draw
    } else if (Math.abs(phase - 0.5) < 0.03) {
        // Full Moon
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#f1efe8';
        ctx.fill();
    } else {
        // For crescent and gibbous phases, we draw the lit portion and then overlay the shadow
        const isWaxing = phase < 0.5; // Waxing if phase is less than 0.5, waning if greater
        const offset = Math.round(fraction * radius); // The offset determines how much of the moon is lit vs shadowed

        // Lit side
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#f1efe8';
        ctx.fill();

        // Shadow overlay — shifts left for waxing, right for waning
        ctx.beginPath();
        ctx.arc(
            isWaxing ? cx - offset : cx + offset,
            cy,
            radius,
            0,
            Math.PI * 2
        );
        ctx.fillStyle = '#1a1a2e';
        ctx.fill();
    }

    return canvas;
}

// ─── Starfield + Constellation renderer ─────────────────────────────────────
 
// Renders a starfield background with occasional constellation highlights on a canvas element
function renderStars() {
    const canvas  = document.getElementById('stars');
    const ctx     = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
 
    // Background twinkling stars
    const stars = Array.from({ length: 150 }, () => ({
        x:       Math.random() * canvas.width,
        y:       Math.random() * canvas.height,
        radius:  Math.random() * 1.2 + 0.3,
        opacity: Math.random(),
        speed:   Math.random() * 0.005 + 0.002,
        phase:   Math.random() * 2 * Math.PI,
    }));
 
    // ── Constellation state ──────────────────────────────────────────────────
 
    // When a constellation is active, we track its star opacities and line opacity separately to create a smooth fade-in and fade-out effect
    let activeCon        = null; // The currently active constellation (null if none)
    let conStarOpacities = []; // Current opacity of each star in the constellation, used for the twinkling effect
    let conStarTargets   = []; // Target opacity for each star (0 or 1) that we lerp towards for smooth transitions
    let conLineOpacity   = 0; // Current opacity of the connecting lines between stars
    let conLineTarget    = 0; // Target opacity for the lines (0 or 1) that we lerp towards for smooth transitions
    let conX             = 0; // X position of the constellation center as a fraction of canvas width (0 to 1)
    let conY             = 0; // Y position of the constellation center as a fraction of canvas height (0 to 1)
    let conScale         = 0; // Scale factor for the constellation size, randomized for each constellation
 
    // Picks a random constellation to display, initializes its state, and sets up timers for the animation sequence (fade in stars, then lines, hold, fade out)
    function pickConstellation() {
        activeCon = CONSTELLATIONS[Math.floor(Math.random() * CONSTELLATIONS.length)]; // Randomly select a constellation from the list
        const n   = activeCon.stars.length;
 
        // Randomize position and scale for this constellation to add variety
        conScale = Math.min(canvas.width, canvas.height) * (0.18 + Math.random() * 0.12);
        conX     = 0.1 + Math.random() * 0.75;
        conY     = 0.1 + Math.random() * 0.75;
 
        // Initialize star opacities and targets to 0 for fade-in effect
        conStarOpacities = new Array(n).fill(0);
        conStarTargets   = new Array(n).fill(0);
        conLineOpacity   = 0;
        conLineTarget    = 0;
 
        // Twinkle each star in with a staggered delay
        activeCon.stars.forEach((_, i) => {
            setTimeout(() => { // After a delay based on the star index, set the target opacity to 1 to start fading it in
                conStarTargets[i] = 1; // This will cause the main animation loop to lerp the opacity of this star towards 1, creating a smooth fade-in effect
            }, i * 300 + Math.random() * 200);
        });
 
        // After all stars are in, fade the connecting lines
        const allStarsDelay = n * 300 + 600;
        setTimeout(() => { conLineTarget = 1; }, allStarsDelay);
 
        // Hold, then fade out
        const holdDuration = 5000;
        setTimeout(() => {
            // Lines fade first
            conLineTarget = 0;
            setTimeout(() => {
                // Stars twinkle out in reverse, staggered
                [...activeCon.stars.keys()].reverse().forEach((i, idx) => {
                    setTimeout(() => { conStarTargets[i] = 0; }, idx * 250);
                });
                // Schedule the next constellation after everything is gone
                const clearDelay = n * 250 + 800;
                setTimeout(() => {
                    activeCon = null;
                    setTimeout(pickConstellation, 25000 + Math.random() * 20000);
                }, clearDelay);
            }, 600);
        }, allStarsDelay + holdDuration);
    }
 
    // Draws the active constellation by connecting its stars with lines and applying a soft glow effect to each star
    function drawConstellation() {
        if (!activeCon) return;
 
        // Calculate the actual pixel positions of the constellation stars based on the constellation's center position (conX, conY) and scale (conScale)
        const ox = conX * canvas.width;
        const oy = conY * canvas.height;
 
        // Map the constellation's star coordinates (which are normalized between 0 and 1) to actual canvas coordinates, applying the scale and offset
        const pts = activeCon.stars.map(([sx, sy]) => ({
            x: ox + (sx - 0.5) * conScale,
            y: oy + (sy - 0.5) * conScale,
        }));
 
        // Connecting lines
        if (conLineOpacity > 0.01) {
            ctx.save();
            ctx.strokeStyle = `rgba(241, 239, 232, ${conLineOpacity * 0.35})`;
            ctx.lineWidth   = 0.6;
            activeCon.lines.forEach(([a, b]) => {
                ctx.beginPath();
                ctx.moveTo(pts[a].x, pts[a].y);
                ctx.lineTo(pts[b].x, pts[b].y);
                ctx.stroke();
            });
            ctx.restore();
        }
 
        // Individual stars with shimmer + soft glow
        pts.forEach((pt, i) => {
            const op = conStarOpacities[i];
            if (op < 0.01) return;
 
            const shimmer = 0.85 + 0.15 * Math.sin(Date.now() * 0.003 + i * 1.3);
 
            // Glow
            const grd = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 5);
            grd.addColorStop(0, `rgba(241, 239, 232, ${op * 0.35})`);
            grd.addColorStop(1, 'rgba(241, 239, 232, 0)');
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();
 
            // Star dot
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 239, 232, ${op * shimmer})`;
            ctx.fill();
        });
    }
 
    // ── Main animation loop ──────────────────────────────────────────────────
 
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
 
        // Background stars
        stars.forEach(star => {
            star.phase  += star.speed;
            star.opacity = (Math.sin(star.phase) + 1) / 2;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 239, 232, ${star.opacity})`;
            ctx.fill();
        });
 
        // Constellation:  lerp each star toward its target opacity
        if (activeCon) {
            conStarOpacities = conStarOpacities.map((op, i) =>
                op + (conStarTargets[i] - op) * 0.04
            );
            conLineOpacity += (conLineTarget - conLineOpacity) * 0.03;
            drawConstellation();
        }
 
        requestAnimationFrame(draw);
    }
 
    draw();
 
    // First constellation appears 10-20s after load
    setTimeout(pickConstellation, 10000 + Math.random() * 10000);
 
    window.addEventListener('resize', () => {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ─── Main moon display ───────────────────────────────────────────────────────

/*
 * The main moon display renders a large moon icon that visually represents the current moon phase and illumination.
 * It uses the renderMoon function to set the background and shadow of the moon element based on the phase and fraction.
 * The render function retrieves all necessary moon information (phase, illumination, rise/set times, upcoming events) and updates both the main display and the calendar accordingly.
 * It also updates stargazing quality text and color based on current moon illumination to provide users with quick insight into optimal stargazing conditions.
 */

// Renders the main moon display based on the current phase and illumination, and updates all related information
function renderMoon(phase, fraction) {
    const moon     = document.getElementById('moon');
    const isWaxing = phase < 0.5;
    const offset = Math.round(fraction * 80);

    if (phase < 0.03 || phase > 0.97) {
        // New Moon: dark with no shadow
        moon.style.background  = '#1a1a2e';
        moon.style.boxShadow   = 'none';
    } else if (Math.abs(phase - 0.5) < 0.03) {
        // Full Moon: fully lit with a subtle glow
        moon.style.background  = '#f1efe8';
        moon.style.boxShadow   = 'none';
    } else if (isWaxing) {
        // Waxing phases: shadow on the left, lit on the right
        moon.style.background  = '#1a1a2e';
        moon.style.boxShadow   = `inset -${offset}px 0 0 0 #f1efe8, inset -${offset + 4}px 0 8px 0 rgba(241,239,232,0.3)`;
    } else {
        // Waning phases: shadow on the right, lit on the left
        moon.style.background  = '#1a1a2e';
        moon.style.boxShadow   = `inset ${offset}px 0 0 0 #f1efe8, inset ${offset + 4}px 0 8px 0 rgba(241,239,232,0.3)`;
    }
}

// Renders all moon information and updates the display based on the user's latitude and longitude
function render(latitude, longitude) {
    const moon       = SunCalc.getMoonIllumination(new Date());
    const times      = SunCalc.getMoonTimes(new Date(), latitude, longitude);
    const days       = getDaysUntil(moon.phase);
    const stargazing = getStargazingQuality(moon.fraction);

    // Render the moon icon on the main display 
    renderMoon(moon.phase, moon.fraction);

    // Update all the text content with the current moon information and stargazing conditions
    document.getElementById('phase').textContent        = getPhaseName(moon.phase);
    document.getElementById('illumination').textContent = `Illumination: ${(moon.fraction * 100).toFixed(1)}%`;
    document.getElementById('rise').textContent         = `Moonrise: ${formatTime(times.rise)}`;
    document.getElementById('set').textContent          = `Moonset: ${formatTime(times.set)}`;
    document.getElementById('nextFull').textContent     = `Next Full Moon: ${days.full} days`;
    document.getElementById('nextNew').textContent      = `Next New Moon: ${days.new} days`;

    // Update stargazing quality text and color based on current moon illumination
    const sg   = document.getElementById('stargazing');
    sg.textContent = stargazing.label;
    sg.style.color = stargazing.color;
}

// ─── Calendar ────────────────────────────────────────────────────────────────

/*
 * The calendar component displays a monthly view with each day showing the moon phase icon and any significant lunar events (like meteor showers or eclipses).
 * It allows users to navigate between months and click on individual days to see detailed information about the moon phase and events for that day.
 * The calendar is dynamically generated based on the current month and year, and updates as the user navigates through different months.
 */

// The calendar displays the current month with moon phases and any significant lunar events
let currentMonth = new Date().getMonth();
let currentYear  = new Date().getFullYear();

// Renders the calendar for the current month and year, showing moon phases and events for each day
function renderCalendar() {
    const title = document.getElementById('calendarTitle');
    const grid  = document.getElementById('calendarGrid');
    grid.innerHTML = '';

    // Month names for display in the calendar header
    const monthNames = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December'];
    title.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    // Calculate the first day of the month and the number of days in the month to properly layout the calendar grid
    const firstDay    = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today       = new Date();

    // Add headers for the days of the week at the top of the calendar grid
    ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach(day => {
        const header = document.createElement('div');
        header.textContent = day;
        header.style.cssText = 'text-align:center;font-size:0.65rem;color:#888780;letter-spacing:0.08em;padding-bottom:6px;';
        grid.appendChild(header);
    });

    // Empty leading cells
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement('div');
        empty.classList.add('calendarDay', 'empty');
        grid.appendChild(empty);
    }

    // Day cells
    for (let day = 1; day <= daysInMonth; day++) {

        // Highlight today
        const isToday = day === today.getDate()
            && currentMonth === today.getMonth()
            && currentYear  === today.getFullYear();
        
        const date =
            isToday
                ? new Date()
                : new Date(currentYear, currentMonth, day, 12);
        const moon   = SunCalc.getMoonIllumination(date);
        const events = getEventsForDay(date, moon.phase);

        // Create a cell for each day
        const cell = document.createElement('div');
        cell.classList.add('calendarDay');
        if (isToday) cell.classList.add('today');
    
        // Day number
        const dayNumber = document.createElement('span');
        dayNumber.classList.add('dayNumber');
        dayNumber.textContent = day;

        // Moon icon for the day
        const moonCanvas = renderMoonIcon(moon.phase, moon.fraction, 24);
        moonCanvas.classList.add('moonIcon');

        // Events for the day (meteor showers, eclipses, etc.)
        const eventRow = document.createElement('div');
        eventRow.classList.add('dayEvents');
        events.forEach(event => {
            const icon = document.createElement('i');
            icon.className = `ti ${event.icon}`;
            icon.style.cssText = `color:${event.color};font-size:0.7rem;`;
            eventRow.appendChild(icon);
        });

        // Assemble the cell with the day number, moon icon, and event icons, and add a click listener to open the day panel with detailed info
        cell.appendChild(dayNumber);
        cell.appendChild(moonCanvas);
        cell.appendChild(eventRow);

        cell.addEventListener('click', () => openDayPanel(date, moon, events));

        grid.appendChild(cell);
    }
}

// ─── Day panel ───────────────────────────────────────────────────────────────

/* 
 * The day panel is an overlay that appears when a user clicks on a specific day in the calendar.
 * It shows detailed information about the moon phase for that day, including:
 * - The date in a human-readable format
 * - A larger moon icon representing the phase
 * - The name of the moon phase
 * - The percentage of illumination
 * - Any significant events (like meteor showers or eclipses) with icons and labels
 * The panel can be closed by clicking a close button or the overlay background, allowing users to easily return to the calendar view.
 */

// Opens the day panel with detailed information about the moon phase and events for the selected date
function openDayPanel(date, moon, events) {
    const panel   = document.getElementById('dayPanel');
    const content = document.getElementById('dayPanelContent');
    content.innerHTML = '';

    // Date label at the top of the panel
    const dateLabel = document.createElement('p');
    dateLabel.classList.add('panelStat');
    dateLabel.textContent = date.toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });

    // Larger moon icon for the day panel
    const moonCanvas = renderMoonIcon(moon.phase, moon.fraction, 80);
    moonCanvas.classList.add('panelMoon');

    // Name of the moon phase
    const phaseName = document.createElement('p');
    phaseName.classList.add('panelPhase');
    phaseName.textContent = getPhaseName(moon.phase);

    // Percentage of illumination
    const illumination = document.createElement('p');
    illumination.classList.add('panelStat');
    illumination.textContent = `${(moon.fraction * 100).toFixed(1)}% illuminated`;

    // Assemble the panel content with the date, moon icon, phase name, illumination, and any events for that day
    content.appendChild(dateLabel);
    content.appendChild(moonCanvas);
    content.appendChild(phaseName);
    content.appendChild(illumination);

    // Add any significant events for the day (meteor showers, eclipses, etc.) with icons and labels
    if (events.length > 0) {
        events.forEach(ev => {
            const eventEl = document.createElement('div');
            eventEl.classList.add('panelEvent');
            const icon = document.createElement('i');
            icon.className = `ti ${ev.icon}`;
            icon.style.cssText = `color:${ev.color};margin-right:6px;`;
            const label = document.createElement('span');
            label.textContent = ev.label;
            eventEl.appendChild(icon);
            eventEl.appendChild(label);
            content.appendChild(eventEl);
        });
    }

    // Overlay to darken the background and allow closing the panel by clicking outside of it
    const overlay = document.createElement('div');
    overlay.classList.add('panelOverlay');
    overlay.addEventListener('click', closeDayPanel);
    document.body.appendChild(overlay);

    panel.classList.remove('hidden');
}

// Closes the day panel and removes the overlay
function closeDayPanel() {
    document.getElementById('dayPanel').classList.add('hidden');
    const overlay = document.querySelector('.panelOverlay');
    if (overlay) overlay.remove();
}

// ─── Event listeners ─────────────────────────────────────────────────────────

/*
 * Event listeners for:
 * - Closing the day panel when the close button or overlay is clicked
 * - Navigating to the previous month in the calendar
 * - Navigating to the next month in the calendar
 * These listeners ensure that the user can interact with the calendar and day panel smoothly, allowing for easy navigation and access to detailed information about each day's moon phase and events.
 * The month navigation buttons update the current month and year variables, and then re-render the calendar to reflect the new month.
 */

// Add event listeners for closing the day panel and navigating between months in the calendar
document.getElementById('closeDayPanel').addEventListener('click', closeDayPanel);

// Event listeners for navigating to the previous month in the calendar
document.getElementById('prevMonth').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
});

// Event listeners for navigating to the next month in the calendar
document.getElementById('nextMonth').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
});

// ─── Init ────────────────────────────────────────────────────────────────────

/*
 * On page load, we render the starfield background and the calendar.
 * We also attempt to get the user's geolocation to provide accurate moonrise and moonset times, but if that fails (due to permission denial or lack of support), we default to using London coordinates (51.5, -0.1) for the moon information.
 * This ensures that the app is functional even if geolocation is not available, while still providing a personalized experience for users who allow location access.
 * The render function is called with the appropriate latitude and longitude to display the current moon phase and related information on the main display.
 * Also renders the calendar with the current month and year, showing moon phases and events for each day, allowing users to explore lunar information for the entire month right from the start.
 */

// Initialize the app by rendering the starfield, calendar, and moon information based on geolocation (or default to London if geolocation fails)
renderStars();
renderCalendar();

// Attempt to get the user's geolocation for accurate moonrise and moonset times, but default to London if geolocation is not available or permission is denied
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        pos => render(pos.coords.latitude, pos.coords.longitude),
        ()   => render(51.5, -0.1)
    );
} else {
    render(51.5, -0.1); // Default to London coordinates if geolocation is not supported
}

// ─── Scroll Smooth Behavior  ───────────────────────────────────────────

// Smoothly scrolls the page to a target element over a specified duration using an ease-in-out function for a natural scrolling effect
function smoothScrollTo(target, duration = 1200) {
    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + start;
    const startTime = performance.now();

    // Ease-in-out function for smooth scrolling
    function ease(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // ease-in-out
    }

    // Animation loop to update the scroll position based on the elapsed time and easing function
    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, start + (end - start) * ease(progress));
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// Add a wheel event listener to enable smooth scrolling between the hero section and the calendar section when the user scrolls with the mouse wheel
let isScrolling = false;

// Listen for wheel events and smoothly scroll to the calendar section when scrolling down, or back to the hero section when scrolling up, while preventing multiple scrolls at once with a debounce mechanism
window.addEventListener('wheel', (e) => {
    e.preventDefault(); // stop the page from scrolling naturally
    if (isScrolling) return;
    isScrolling = true;
    const target = e.deltaY > 0
        ? document.getElementById('calendarSection')
        : document.getElementById('heroSection');
    smoothScrollTo(target, 1400);
    setTimeout(() => isScrolling = false, 1500);
}, { passive: false }); 