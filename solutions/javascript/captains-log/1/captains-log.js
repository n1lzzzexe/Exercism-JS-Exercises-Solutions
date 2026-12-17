// @ts-check

/**
 * Generates a random starship registry number.
 *
 * @returns {string} the generated registry number.
 */
export function randomShipRegistryNumber(){
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  const value = randomInt(1000, 9999);
  return `NCC-${value}`;
}

/**
 * Generates a random stardate.
 *
 * @returns {number} a stardate between 41000 (inclusive) and 42000 (exclusive).
 */
export function randomStardate(min, max) {
    return Math.random() * (42000.0 - 41000.0) + 41000.0;
}


/**
 * Generates a random planet class.
 *
 * @returns {string} a one-letter planet class.
 */
export function randomPlanetClass() {
  const classes = ['D', 'H', 'J', 'K', 'L', 'M', 'N', 'R', 'T', 'Y'];
  function randomVal() {
    return Math.floor(Math.random() * ( (classes.length - 1) - 0  + 1));
  }
  const returnIndx = randomVal();
  return classes[returnIndx];
}
