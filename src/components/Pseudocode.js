import React from 'react';
import './Pseudocode.css';

const Pseudocode = ({ algorithm, currentStep }) => {
  const getPseudocode = () => {
    switch (algorithm) {
      case 'bubble-sort':
        return [
          { line: 1, code: 'for i = 0 to n-1', description: 'Outer loop for passes' },
          { line: 2, code: '  for j = 0 to n-i-1', description: 'Inner loop for comparisons' },
          { line: 3, code: '    if array[j] > array[j+1]', description: 'Compare adjacent elements' },
          { line: 4, code: '      swap(array[j], array[j+1])', description: 'Swap if out of order' },
          { line: 5, code: '    end if', description: 'End comparison block' },
          { line: 6, code: '  end for', description: 'End inner loop' },
          { line: 7, code: 'end for', description: 'End outer loop' }
        ];
      case 'merge-sort':
        return [
          { line: 1, code: 'function mergeSort(array)', description: 'Main merge sort function' },
          { line: 2, code: '  if length(array) <= 1', description: 'Base case check' },
          { line: 3, code: '    return array', description: 'Return single element' },
          { line: 4, code: '  mid = length(array) / 2', description: 'Find middle point' },
          { line: 5, code: '  left = mergeSort(array[0:mid])', description: 'Sort left half' },
          { line: 6, code: '  right = mergeSort(array[mid:end])', description: 'Sort right half' },
          { line: 7, code: '  return merge(left, right)', description: 'Merge sorted halves' }
        ];
      case 'quick-sort':
        return [
          { line: 1, code: 'function quickSort(array, low, high)', description: 'Main quick sort function' },
          { line: 2, code: '  if low < high', description: 'Check if partition needed' },
          { line: 3, code: '    pivot = partition(array, low, high)', description: 'Get pivot position' },
          { line: 4, code: '    quickSort(array, low, pivot-1)', description: 'Sort left partition' },
          { line: 5, code: '    quickSort(array, pivot+1, high)', description: 'Sort right partition' },
          { line: 6, code: '  end if', description: 'End partition check' },
          { line: 7, code: 'function partition(array, low, high)', description: 'Partition function' },
          { line: 8, code: '  pivot = array[high]', description: 'Choose last element as pivot' },
          { line: 9, code: '  i = low - 1', description: 'Initialize partition index' },
          { line: 10, code: '  for j = low to high-1', description: 'Iterate through elements' },
          { line: 11, code: '    if array[j] < pivot', description: 'Compare with pivot' },
          { line: 12, code: '      i++', description: 'Increment partition index' },
          { line: 13, code: '      swap(array[i], array[j])', description: 'Swap elements' },
          { line: 14, code: '    end if', description: 'End comparison' },
          { line: 15, code: '  end for', description: 'End loop' },
          { line: 16, code: '  swap(array[i+1], array[high])', description: 'Place pivot correctly' },
          { line: 17, code: '  return i + 1', description: 'Return pivot position' }
        ];
      case 'binary-search':
        return [
          { line: 1, code: 'function binarySearch(array, target)', description: 'Main binary search function' },
          { line: 2, code: '  // Array must be sorted first', description: 'Prerequisite check' },
          { line: 3, code: '  left = 0', description: 'Initialize left pointer' },
          { line: 4, code: '  right = length(array) - 1', description: 'Initialize right pointer' },
          { line: 5, code: '  while left <= right', description: 'Search while pointers valid' },
          { line: 6, code: '    mid = (left + right) / 2', description: 'Calculate middle point' },
          { line: 7, code: '    if array[mid] == target', description: 'Check if target found' },
          { line: 8, code: '      return mid', description: 'Return target index' },
          { line: 9, code: '    else if array[mid] < target', description: 'Target in right half' },
          { line: 10, code: '      left = mid + 1', description: 'Move left pointer' },
          { line: 11, code: '    else', description: 'Target in left half' },
          { line: 12, code: '      right = mid - 1', description: 'Move right pointer' },
          { line: 13, code: '    end if', description: 'End comparison block' },
          { line: 14, code: '  end while', description: 'End search loop' },
          { line: 15, code: '  return -1', description: 'Target not found' }
        ];
      default:
        return [];
    }
  };

  const pseudocode = getPseudocode();

  return (
    <div className="pseudocode-container">
      <h3 className="section-title">Pseudocode</h3>
      <div className="algorithm-name">
        {algorithm.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
      </div>
      
      <div className="pseudocode">
        {pseudocode.map(({ line, code, description }) => (
          <div
            key={line}
            className={`pseudocode-line ${currentStep === line ? 'active' : ''}`}
          >
            <span className="line-number">{line}</span>
            <span className="code">{code}</span>
            <span className="description">{description}</span>
          </div>
        ))}
      </div>
      
      <div className="pseudocode-info">
        <p>Current step: {currentStep}</p>
        <p>Follow the highlighted line to see the current execution point.</p>
      </div>
    </div>
  );
};

export default Pseudocode;
