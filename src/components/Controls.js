import React from 'react';
import './Controls.css';

const Controls = ({
  arraySize,
  setArraySize,
  animationSpeed,
  setAnimationSpeed,
  selectedAlgorithm,
  setSelectedAlgorithm,
  isRunning,
  onGenerateArray,
  onStart,
  onPause,
  onReset
}) => {
  return (
    <div className="card">
      <h2 className="section-title">Controls</h2>
      
      <div className="controls-grid">
        <div className="control-group">
          <label htmlFor="algorithm">Algorithm</label>
          <select
            id="algorithm"
            value={selectedAlgorithm}
            onChange={(e) => setSelectedAlgorithm(e.target.value)}
            disabled={isRunning}
          >
            <option value="bubble-sort">Bubble Sort</option>
            <option value="merge-sort">Merge Sort</option>
            <option value="quick-sort">Quick Sort</option>
            <option value="binary-search">Binary Search</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="arraySize">Array Size</label>
          <input
            id="arraySize"
            type="range"
            min="5"
            max="50"
            value={arraySize}
            onChange={(e) => setArraySize(parseInt(e.target.value))}
            disabled={isRunning}
          />
          <span className="range-value">{arraySize}</span>
        </div>

        <div className="control-group">
          <label htmlFor="animationSpeed">Animation Speed</label>
          <input
            id="animationSpeed"
            type="range"
            min="50"
            max="500"
            step="50"
            value={animationSpeed}
            onChange={(e) => setAnimationSpeed(parseInt(e.target.value))}
            disabled={isRunning}
          />
          <span className="range-value">{animationSpeed}ms</span>
        </div>
      </div>

      <div className="control-buttons">
        <button
          className="btn btn-primary"
          onClick={onGenerateArray}
          disabled={isRunning}
        >
          Generate New Array
        </button>
        
        <button
          className="btn btn-primary"
          onClick={isRunning ? onPause : onStart}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        
        <button
          className="btn btn-secondary"
          onClick={onReset}
          disabled={isRunning}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Controls;
