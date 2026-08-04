// Draws the AZ logo in as one continuous "snake":
//   A: the left leg draws upward: once it's halfway drawn, the crossbar
//      joins in; once the left leg fully lands, the right leg draws downward.
//   Z: fully sequential - top bar, then the diagonal, then the bottom bar,
//      each one only starting once the previous has completely finished.
// See index.html for how each portion (a straight segment of a letter) is
// built from 3 parallel solid-color stripes, and for the corner miter math.

const SPEED = 0.35; // px per ms of drawing - bigger number = faster snake

// Measures a portion's 3 stripes and puts them in their "fully hidden" state,
// ready to be animated. Also works out how long that portion should take to
// draw, based on its longest stripe, so longer segments take proportionally
// longer overall.
//
// Important: at a mitered corner the outer stripe's spike makes it longer
// than the inner stripe (see index.html) - the 3 stripes in a portion are
// NOT always equal length. Each stripe must be measured on its own; reusing
// one stripe's length for the others is what caused the previous "stutter"
// bug, where a shorter stripe sat still for part of the animation then
// jumped to catch up.
function armPortion(portion) {
  const stripes = [...portion.querySelectorAll(".draw-line")].map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    return { path, length };
  });
  const longest = Math.max(...stripes.map((stripe) => stripe.length));
  return { stripes, duration: longest / SPEED };
}

// Animates one portion's stripes from hidden to fully drawn. Returns a
// promise that resolves once all 3 stripes have finished, so callers can
// "await" a portion before starting the next one.
function drawPortion({ stripes, duration }) {
  return new Promise((resolve) => {
    let remaining = stripes.length;
    stripes.forEach(({ path }) => {
      path.style.transitionDuration = `${duration}ms`;
      path.addEventListener(
        "transitionend",
        () => {
          remaining -= 1;
          if (remaining === 0) resolve();
        },
        { once: true }
      );
    });
    // Wait a frame so the browser paints the "fully hidden" state first -
    // otherwise the browser can collapse straight to the end state with no
    // visible transition at all.
    requestAnimationFrame(() => {
      stripes.forEach(({ path }) => {
        path.style.strokeDashoffset = 0;
      });
    });
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  const svg = document.getElementById("azLogo");
  const tagline = document.querySelector(".tagline");
  const nav = document.getElementById("navbar");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const parts = {};
  svg.querySelectorAll(".portion").forEach((portion) => {
    parts[portion.dataset.part] = armPortion(portion);
  });

  if (reduceMotion) {
    Object.values(parts).forEach(({ stripes }) => {
      stripes.forEach(({ path }) => {
        path.style.strokeDashoffset = 0;
      });
    });
  } else {
    const leftLegDone = drawPortion(parts["a-left"]);
    // Don't await this one - it's meant to run *alongside* the tail end of
    // the left leg, not block on it.
    wait(parts["a-left"].duration / 2).then(() => drawPortion(parts["a-crossbar"]));
    await leftLegDone;
    await drawPortion(parts["a-right"]);

    await drawPortion(parts["z-top"]);
    await drawPortion(parts["z-diagonal"]);
    await drawPortion(parts["z-bottom"]);
  }

  svg.classList.add("is-complete");
  tagline.classList.add("is-visible");
  nav.classList.add("is-visible");
}

document.addEventListener("DOMContentLoaded", run);
