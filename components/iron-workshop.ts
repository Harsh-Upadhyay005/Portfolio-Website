// The drone and the two articulated arms use one timeline in SVG coordinates.
const degrees = 180 / Math.PI;
const upper = Math.hypot(7, 32);
const lower = Math.hypot(18, 38);

function reach(x: number, y: number, lean: number, bend: number, shift: number) {
  // Rotate the shoulder around the waist, then solve the elbow outwards.
  const a = lean / degrees;
  const sx = 80 + shift - 34 * Math.cos(a) + 70 * bend * Math.sin(a);
  const sy = 130 - 34 * Math.sin(a) - 70 * bend * Math.cos(a);
  const distance = Math.min(upper + lower, Math.hypot(x - sx, y - sy));
  const axis = Math.atan2(y - sy, x - sx);
  const shoulder = axis + Math.acos(Math.min(1, (upper ** 2 + distance ** 2 - lower ** 2) / (2 * upper * distance)));
  const wrist = axis - Math.acos(Math.min(1, (lower ** 2 + distance ** 2 - upper ** 2) / (2 * lower * distance)));
  const rotation = (shoulder - Math.atan2(32, -7)) * degrees;
  return {
    arm: `translate(${sx - 49}px, ${sy - 60}px) rotate(${rotation}deg)`,
    forearm: `rotate(${(wrist - Math.atan2(38, -18)) * degrees - rotation}deg)`,
  };
}

function pose(t: number) {
  const step = (from: number, to: number) => {
    const v = Math.max(0, Math.min(1, (t - from) / (to - from)));
    return v * v * (3 - 2 * v);
  };
  const left = step(8, 26) - step(90, 99);
  const right = step(30, 48) - step(81, 90);
  const lock = step(48, 57) - step(64, 72);
  const test = step(66, 74) - step(76, 82);
  const lean = -7 * (step(0, 8) - step(12, 27)) + 7 * (step(20, 30) - step(34, 49)) - 3 * lock;
  // Shift the hips toward the working hand before the reach.
  const shift = 4 * (step(17, 27) - step(34, 49) - step(0, 6) + step(12, 23)) - 2 * lock;
  const bend = .98 - .09 * Math.abs(lean / 7) - .1 * lock;
  const hands = [left, right].map((progress, index) => {
    const lift = Math.sin(progress * Math.PI);
    const offsetX = 20 * progress - 4 * Math.sin(2 * Math.PI * progress) * lift;
    const offsetY = -9 * progress - 13 * lift;
    const press = lock * Math.sin(t * 1.25) * 2;
    return {
      blur: .62 * lift + .38 * test,
      rotor: `translate(${offsetX}px, ${offsetY}px)`,
      ...reach(26 + offsetX + 24 * lock - 17 * test,
        127 + offsetY + (index ? press : -press) - 8 * lock - 16 * test,
        index ? -lean : lean, bend, index ? -shift : shift),
    };
  });
  return {
    hands,
    shift,
    torso: `translateX(${shift}px) rotate(${lean}deg) scaleY(${bend})`,
    head: `translateY(${2 + 3 * lock}px) rotate(${lean * 1.5}deg) scaleY(.93)`,
    light: step(57, 63) - step(77, 81),
    spark: t >= 56 && t <= 64 && t % 3 === 0 ? 1 : 0,
    spin: `rotate(${(step(62, 81) * 8) * 360}deg)`,
  };
}

const frames = Array.from({ length: 101 }, (_, i) => pose(i));

export function animateWorkshop(root: SVGSVGElement) {
  const animations: Animation[] = [];
  function animate(selector: string, keys: (frame: ReturnType<typeof pose>, index: number) => Keyframe) {
    root.querySelectorAll(selector).forEach((part, index) => {
      animations.push(part.animate(frames.map(frame => keys(frame, index)), {
        duration: 8200, iterations: Infinity,
      }));
    });
  }
  // Counter-rotate the legs to keep both boots planted as the hips move.
  animate(".im-thigh", (frame, i) => {
    const shift = i ? -frame.shift : frame.shift;
    return { transform: `translateX(${shift}px) rotate(${2 + shift * degrees / 100}deg)` };
  });
  animate(".im-torso", frame => ({ transform: frame.torso }));
  animate(".im-helmet", frame => ({ transform: frame.head }));
  animate(".im-arm", (frame, i) => ({ transform: frame.hands[i].arm }));
  animate(".im-forearm", (frame, i) => ({
    transform: frame.hands[i].forearm, filter: `blur(${frame.hands[i].blur}px)`,
  }));
  animate(".im-rotor", (frame, i) => ({ transform: frame.hands[i].rotor }));
  animate(".im-blades", frame => ({ transform: frame.spin }));
  animate(".im-charge", frame => ({ opacity: frame.light }));
  animate(".im-weld", frame => ({ opacity: frame.spark }));
  return () => animations.forEach(animation => animation.cancel());
}
