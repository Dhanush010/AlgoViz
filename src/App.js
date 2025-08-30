import React, { useState, useCallback } from 'react';
import './App.css';
import Controls from './components/Controls';
import ArrayVisualizer from './components/ArrayVisualizer';
import Pseudocode from './components/Pseudocode';
import { generateRandomArray } from './utils/arrayUtils';
import { bubbleSort } from './algorithms/bubbleSort';
import { mergeSort } from './algorithms/mergeSort';
import { quickSort } from './algorithms/quickSort';
import { binarySearch } from './algorithms/binarySearch';

function App() {
  const [array, setArray] = useState(() => generateRandomArray(20));
  const [arraySize, setArraySize] = useState(20);
  const [animationSpeed, setAnimationSpeed] = useState(100);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble-sort');
  const [visualizationState, setVisualizationState] = useState({
    comparing: [],
    swapping: [],
    sorted: [],
    pivot: [],
    target: null,
    searchRange: [],
    found: [],
    notFound: false
  });

  const generateNewArray = useCallback(() => {
    const newArray = generateRandomArray(arraySize);
    setArray(newArray);
    setCurrentStep(0);
    setVisualizationState({
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: [],
      target: null,
      searchRange: [],
      found: [],
      notFound: false
    });
  }, [arraySize]);

  const startVisualization = useCallback(async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setCurrentStep(0);
    setVisualizationState({
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: [],
      target: null,
      searchRange: [],
      found: [],
      notFound: false
    });

    try {
      if (selectedAlgorithm === 'bubble-sort') {
        await bubbleSort(
          [...array],
          setArray,
          setVisualizationState,
          setCurrentStep,
          animationSpeed
        );
      } else if (selectedAlgorithm === 'merge-sort') {
        await mergeSort(
          [...array],
          setArray,
          setVisualizationState,
          setCurrentStep,
          animationSpeed
        );
      } else if (selectedAlgorithm === 'quick-sort') {
        await quickSort(
          [...array],
          setArray,
          setVisualizationState,
          setCurrentStep,
          animationSpeed
        );
      } else if (selectedAlgorithm === 'binary-search') {
        await binarySearch(
          [...array],
          setArray,
          setVisualizationState,
          setCurrentStep,
          animationSpeed
        );
      }
    } catch (error) {
      console.error('Visualization error:', error);
    } finally {
      setIsRunning(false);
    }
  }, [array, selectedAlgorithm, animationSpeed, isRunning]);

  const pauseVisualization = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resetVisualization = useCallback(() => {
    setIsRunning(false);
    setCurrentStep(0);
    setVisualizationState({
      comparing: [],
      swapping: [],
      sorted: [],
      pivot: [],
      target: null,
      searchRange: [],
      found: [],
      notFound: false
    });
    generateNewArray();
  }, [generateNewArray]);

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1 className="section-title">Algorithm Visualizer</h1>
          <p>Interactive visualization of sorting and searching algorithms</p>
        </header>

        <Controls
          arraySize={arraySize}
          setArraySize={setArraySize}
          animationSpeed={animationSpeed}
          setAnimationSpeed={setAnimationSpeed}
          selectedAlgorithm={selectedAlgorithm}
          setSelectedAlgorithm={setSelectedAlgorithm}
          isRunning={isRunning}
          onGenerateArray={generateNewArray}
          onStart={startVisualization}
          onPause={pauseVisualization}
          onReset={resetVisualization}
        />

        <div className="visualization-container">
          <div className="main-content">
            <ArrayVisualizer
              array={array}
              visualizationState={visualizationState}
              currentStep={currentStep}
            />
          </div>
          
          <div className="sidebar">
            <Pseudocode
              algorithm={selectedAlgorithm}
              currentStep={currentStep}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
