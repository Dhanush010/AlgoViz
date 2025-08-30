# Algorithm Visualizer

An interactive web application that demonstrates how popular algorithms work through step-by-step visualizations.

## Features

- **Real-time Visualization**: Watch algorithms execute step-by-step with animated bars
- **Multiple Algorithms**: Supports Bubble Sort, Merge Sort, Quick Sort, and Binary Search with full visualization
- **Interactive Controls**: Adjust array size, animation speed, and control playback
- **Pseudocode Display**: See the algorithm logic with current execution highlighting
- **Responsive Design**: Works on desktop and mobile devices
- **Professional UI**: Clean, modern interface with smooth animations

## Technologies Used

- React 18 with Hooks
- CSS3 with CSS Variables
- Modern JavaScript (ES6+)
- Responsive Grid Layout

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd AlgoVisualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Select Algorithm**: Choose from the dropdown menu (all algorithms are fully implemented)
2. **Adjust Settings**: Modify array size (5-50) and animation speed (50-500ms)
3. **Generate Array**: Create a new random array for visualization
4. **Start Visualization**: Click Start to begin the algorithm execution
5. **Follow Along**: Watch the pseudocode highlight as the algorithm progresses
6. **Control Playback**: Pause, resume, or reset the visualization at any time

## Algorithm Implementations

### Bubble Sort (Complete)
- Full step-by-step visualization
- Color-coded elements (comparing, swapping, sorted)
- Real-time pseudocode highlighting

### Merge Sort (Complete)
- Divide-and-conquer sorting algorithm
- Visualizes recursive splitting and merging
- Shows sorted sections during merge process

### Quick Sort (Complete)
- Partition-based sorting algorithm
- Highlights pivot selection and partitioning
- Shows recursive sorting of partitions

### Binary Search (Complete)
- Efficient search in sorted arrays
- Automatically sorts array first
- Visualizes search range narrowing
- Highlights target value and search process

## Project Structure

```
src/
├── components/          # React components
│   ├── Controls.js     # Algorithm controls and settings
│   ├── ArrayVisualizer.js # Array visualization component
│   └── Pseudocode.js   # Algorithm pseudocode display
├── algorithms/          # Algorithm implementations
│   ├── bubbleSort.js   # Bubble sort with visualization
│   ├── mergeSort.js    # Merge sort with visualization
│   ├── quickSort.js    # Quick sort with visualization
│   └── binarySearch.js # Binary search with visualization
├── utils/              # Utility functions
│   └── arrayUtils.js   # Array generation and manipulation
├── App.js              # Main application component
└── index.js            # Application entry point
```

## Extending the Application

### Adding New Algorithms

1. Create a new file in `src/algorithms/`
2. Implement the algorithm with visualization callbacks
3. Add the algorithm to the Controls component dropdown
4. Update the Pseudocode component with new pseudocode
5. Add the algorithm case to the main App.js switch statement

### Algorithm Template

```javascript
export const algorithmName = async (
  array,
  setArray,
  setVisualizationState,
  setCurrentStep,
  animationSpeed
) => {
  // Algorithm implementation with visualization calls
  // Use setVisualizationState to update colors
  // Use setCurrentStep to update pseudocode highlighting
  // Use setArray to update the array state
  // Use sleep(animationSpeed) for delays
};
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- React team for the excellent framework
- Algorithm visualization community for inspiration
- Modern CSS features for smooth animations
