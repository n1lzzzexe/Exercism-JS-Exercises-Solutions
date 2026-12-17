//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//



export function format(name, number) {
  const lastTwo = number % 100;
  const lastOne = number % 10;
  let suffix;
  if(lastOne === 1 && lastTwo !== 11) suffix = "st";
  else if(lastOne === 2 && lastTwo !== 12) suffix = "nd";
  else if(lastOne === 3 && lastTwo !== 13) suffix = "rd";
  else suffix = "th";
  return `${name}, you are the ${number}${suffix} customer we serve today. Thank you!`;
  
}
