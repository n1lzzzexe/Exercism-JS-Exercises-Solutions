/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */

export function cookingStatus(remainingTime) {
  if(remainingTime === 0) return 'Lasagna is done.';
  if(!remainingTime) return 'You forgot to set the timer.';
  return 'Not done, please wait.';
}

export function preparationTime(layers, avgTime) {
  if(!avgTime) return layers.length * 2;
  return layers.length*avgTime;
}



 export function quantities(layers) {
  const noodleLayers = layers.filter(layer => layer === 'noodles').length;
  const sauceLayers = layers.filter(layer => layer === 'sauce').length;
  
  return {
    noodles: noodleLayers * 50,
    sauce: sauceLayers * 0.2
  };
}
 


export function addSecretIngredient(friendList, myList){
  myList.push(friendList[friendList.length - 1]);
}
export function scaleRecipe(recipe, portions) {
  const scaled = {};

  for (const key in recipe) {
    scaled[key] = (recipe[key] / 2) * portions;
  }

  return scaled;
}
