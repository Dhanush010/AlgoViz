import { sleep, swap } from '../utils/arrayUtils';

export const bubbleSort = async (
  array,
  setArray,
  setVisualizationState,
  setCurrentStep,
  animationSpeed
) => {
  const n = array.length;
  let step = 0;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Highlight elements being compared
      setVisualizationState({
        comparing: [j, j + 1],
        swapping: [],
        sorted: Array.from({ length: n - i - 1 }, (_, k) => n - 1 - k),
        pivot: [],
        target: null,
        searchRange: [],
        found: [],
        notFound: false
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      if (array[j] > array[j + 1]) {
        // Highlight elements being swapped
        setVisualizationState({
          comparing: [],
          swapping: [j, j + 1],
          sorted: Array.from({ length: n - i - 1 }, (_, k) => n - 1 - k),
          pivot: [],
          target: null,
          searchRange: [],
          found: [],
          notFound: false
        });
        setCurrentStep(step++);
        await sleep(animationSpeed);
        
        // Perform swap
        swap(array, j, j + 1);
        setArray([...array]);
        
        // Show swap result
        setVisualizationState({
          comparing: [],
          swapping: [],
          sorted: Array.from({ length: n - i - 1 }, (_, k) => n - 1 - k),
          pivot: [],
          target: null,
          searchRange: [],
          found: [],
          notFound: false
        });
        setCurrentStep(step++);
        await sleep(animationSpeed);
      }
    }
  }
  
  // Mark all elements as sorted
  setVisualizationState({
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    pivot: [],
    target: null,
    searchRange: [],
    found: [],
    notFound: false
  });
  setCurrentStep(step);
};
