export function translate2d(dx, dy) {
  return (x, y) => [x + dx, y + dy];
}

export function scale2d(sx, sy) {
  return (x, y) => [x * sx, y * sy];
}

export function composeTransform(f, g) {
  return (x, y) => g(...f(x, y));
}

export function memoizeTransform(f) {
  let lastArgs = null;
  let lastResult = null;
  return (x, y) => {
    if (lastArgs !== null && x === lastArgs[0] && y === lastArgs[1]) {
      return lastResult;
    }
    lastArgs = [x, y];
    lastResult = f(x, y);
    return lastResult;
  };
}   