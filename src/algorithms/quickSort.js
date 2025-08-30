import { sleep, swap } from '../utils/arrayUtils';

export const quickSort = async (
  array,
  setArray,
  setVisualizationState,
  setCurrentStep,
  animationSpeed
) => {
  let step = 0;
  
  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;
    
    // Highlight pivot element
    setVisualizationState({
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: [high]
    });
    setCurrentStep(step++);
    await sleep(animationSpeed);
    
    for (let j = low; j < high; j++) {
      // Highlight elements being compared
      setVisualizationState({
        comparing: [j, high],
        swapping: [],
        sorted: [],
        pivot: [high]
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          // Highlight elements being swapped
          setVisualizationState({
            comparing: [],
            swapping: [i, j],
            sorted: [],
            pivot: [high]
          });
          setCurrentStep(step++);
          await sleep(animationSpeed);
          
          // Perform swap
          swap(arr, i, j);
          setArray([...arr]);
          
          // Show swap result
          setVisualizationState({
            comparing: [],
            swapping: [],
            sorted: [],
            pivot: [high]
          });
          setCurrentStep(step++);
          await sleep(animationSpeed);
        }
      }
    }
    
    // Place pivot in correct position
    if (i + 1 !== high) {
      setVisualizationState({
        comparing: [],
        swapping: [i + 1, high],
        sorted: [],
        pivot: [high]
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
      
      swap(arr, i + 1, high);
      setArray([...arr]);
      
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: [i + 1],
        pivot: []
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
    } else {
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: [high],
        pivot: []
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
    }
    
    return i + 1;
  };
  
  const sort = async (arr, low, high) => {
    if (low < high) {
      const pivotIndex = await partition(arr, low, high);
      
      // Recursively sort left partition
      await sort(arr, low, pivotIndex - 1);
      
      // Recursively sort right partition
      await sort(arr, pivotIndex + 1, high);
    }
    
    // Mark single element as sorted
    if (low === high) {
      setVisualizationState({
        comparing: [],
        swapping: [],
        sorted: [low],
        pivot: []
      });
      setCurrentStep(step++);
      await sleep(animationSpeed);
    }
  };
  
  await sort([...array], 0, array.length - 1);
  
  // Mark all elements as sorted
  setVisualizationState({
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    pivot: []
  });
  setCurrentStep(step);
};
