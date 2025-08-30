import React from 'react';
import './ArrayVisualizer.css';

const ArrayVisualizer = ({ array, visualizationState, currentStep }) => {
  const { comparing, swapping, sorted, pivot, target, searchRange, found, notFound } = visualizationState;
  
  const getBarColor = (index) => {
    if (found && found.includes(index)) {
      return 'var(--success-color)';
    }
    if (pivot && pivot.includes(index)) {
      return '#8b5cf6'; // Purple for pivot
    }
    if (searchRange && searchRange.includes(index)) {
      return '#06b6d4'; // Cyan for search range
    }
    if (swapping.includes(index)) {
      return 'var(--danger-color)';
    }
    if (comparing.includes(index)) {
      return 'var(--warning-color)';
    }
    if (sorted.includes(index)) {
      return 'var(--success-color)';
    }
    return 'var(--primary-color)';
  };

  const getBarHeight = (value) => {
    const maxValue = Math.max(...array);
    return `${(value / maxValue) * 100}%`;
  };

  return (
    <div className="card">
      <h2 className="section-title">Array Visualization</h2>
      <div className="visualization-info">
        <span>Step: {currentStep}</span>
        <span>Array Size: {array.length}</span>
        {target && (
          <span>Target: {target}</span>
        )}
        {notFound && (
          <span className="not-found">Target not found</span>
        )}
      </div>
      
      <div className="array-container">
        <div className="array-bars">
          {array.map((value, index) => (
            <div
              key={index}
              className="array-bar"
              style={{
                height: getBarHeight(value),
                backgroundColor: getBarColor(index),
                width: `${100 / array.length}%`
              }}
            >
              <span className="bar-value">{value}</span>
            </div>
          ))}
        </div>
        
        <div className="array-indices">
          {array.map((_, index) => (
            <span key={index} className="array-index">
              {index}
            </span>
          ))}
        </div>
      </div>
      
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color comparing"></div>
          <span>Comparing</span>
        </div>
        <div className="legend-item">
          <div className="legend-color swapping"></div>
          <span>Swapping</span>
        </div>
        <div className="legend-item">
          <div className="legend-color sorted"></div>
          <span>Sorted</span>
        </div>
        <div className="legend-item">
          <div className="legend-color pivot"></div>
          <span>Pivot</span>
        </div>
        <div className="legend-item">
          <div className="legend-color search-range"></div>
          <span>Search Range</span>
        </div>
        <div className="legend-item">
          <div className="legend-color found"></div>
          <span>Found</span>
        </div>
        <div className="legend-item">
          <div className="legend-color default"></div>
          <span>Default</span>
        </div>
      </div>
    </div>
  );
};

export default ArrayVisualizer;
