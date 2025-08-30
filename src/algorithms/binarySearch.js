import { sleep } from '../utils/arrayUtils';

export const binarySearch = async (
  array,
  setArray,
  setVisualizationState,
  setCurrentStep,
  animationSpeed
) => {
  let step = 0;
  
  // First, we need to sort the array for binary search to work
  const sortedArray = [...array].sort((a, b) => a - b);
  setArray(sortedArray);
  
  // Reset visualization state for sorted array
  setVisualizationState({
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
    pivot: [],
    target: null
  });
  setCurrentStep(step++);
  await sleep(animationSpeed);
  
  // Generate a random target value that exists in the array
  const target = sortedArray[Math.floor(Math.random() * sortedArray.length)];
  
  let left = 0;
  let right = sortedArray.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    // Highlight current search range and middle element
    setVisualizationState({
      comparing: [mid],
      swapping: [],
      sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
      pivot: [],
      target: target,
      searchRange: Array.from({ length: right - left + 1 }, (_, i) => left + i)
    });
    setCurrentStep(step++);
    await sleep(animationSpeed);
    
    if (sortedArray[mid] === target) {
      // Target found
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
        pivot: [],
        target: target,
        found: [mid]
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      // Highlight the found target
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
        pivot: [],
        target: target,
        found: [mid]
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      return mid;
    } else if (sortedArray[mid] < target) {
      // Target is in right half
      left = mid + 1;
      
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
        pivot: [],
        target: target,
        searchRange: Array.from({ length: right - left + 1 }, (_, i) => left + i)
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
    } else {
      // Target is in left half
      right = mid - 1;
      
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
        pivot: [],
        target: target,
        searchRange: Array.from({ length: right - left + 1 }, (_, i) => left + i)
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
    }
  }
  
  // Target not found
  setVisualizationState({
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: sortedArray.length }, (_, i) => i),
    pivot: [],
    target: target,
    notFound: true
  });
  setCurrentStep(step++);
  await sleep(animationSpeed);
  
  return -1;
};
