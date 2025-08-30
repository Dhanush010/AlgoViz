import { sleep } from '../utils/arrayUtils';

export const mergeSort = async (
  array,
  setArray,
  setVisualizationState,
  setCurrentStep,
  animationSpeed
) => {
  let step = 0;
  
  const merge = async (left, right, startIndex) => {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
      // Highlight elements being compared
      setVisualizationState({
        comparing: [startIndex + i, startIndex + left.length + j],
        swapping: [],
        sorted: [],
        pivot: [],
        target: null,
        searchRange: [],
        found: [],
        notFound: false
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      if (left[i] <= right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }
    
    // Add remaining elements
    while (i < left.length) {
      result.push(left[i]);
      i++;
    }
    while (j < right.length) {
      result.push(right[j]);
      j++;
    }
    
    return result;
  };
  
  const sort = async (arr, startIndex = 0) => {
    if (arr.length <= 1) {
      return arr;
    }
    
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);
    
    // Recursively sort left and right halves
    const sortedLeft = await sort(left, startIndex);
    const sortedRight = await sort(right, startIndex + mid);
    
    // Merge sorted halves
    const merged = await merge(sortedLeft, sortedRight, startIndex);
    
    // Update the main array with merged result
    const newArray = [...array];
    for (let i = 0; i < merged.length; i++) {
      newArray[startIndex + i] = merged[i];
    }
    setArray([...newArray]);
    
          // Mark merged section as sorted
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: merged.length }, (_, i) => startIndex + i),
        pivot: [],
        target: null,
        searchRange: [],
        found: [],
        notFound: false
      });
    setCurrentStep(step++);
    await sleep(animationSpeed);
    
    return merged;
  };
  
  await sort([...array]);
};
