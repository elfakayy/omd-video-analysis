# OMD Video Analysis

## Overview

OMD Video Analysis is a React-based frontend application
designed for manual work element analysis of production videos.

The application allows users to load local videos, identify
individual work elements, record their start and end timestamps,
classify movements by hand, and export analysis results as CSV.

## Features

- Local video selection and playback
- MP4, MOV, WEBM and M4V file selection
- Play and pause controls
- Forward and backward seeking
- Adjustable playback speed: 0.5x, 1x and 2x
- Manual start and end timestamp marking
- Automatic duration calculation
- Right-hand and left-hand classification
- Work element creation, editing and deletion
- Input and timestamp validation
- CSV export
- Responsive user interface

Video playback depends on browser and codec compatibility.

## Technology Stack

- React 18.3.1
- JavaScript
- Vite 6.4.6
- CSS
- HTML5 Video API
- PropTypes
- ESLint
- Node.js built-in test runner

## Project Structure

    omd-video-analysis/
    |-- src/
    |   |-- components/
    |   |   |-- Header.jsx
    |   |   |-- VideoPlayer.jsx
    |   |   |-- WorkElementForm.jsx
    |   |   |-- WorkElementTable.jsx
    |   |-- hooks/
    |   |   |-- useVideo.js
    |   |   |-- useWorkElements.js
    |   |-- utils/
    |   |   |-- formatTime.js
    |   |   |-- validateWorkElement.js
    |   |   |-- exportCSV.js
    |   |-- App.jsx
    |   |-- App.css
    |   |-- index.css
    |   |-- main.jsx
    |-- tests/
    |   |-- formatTime.test.js
    |   |-- validateWorkElement.test.js
    |   |-- exportCSV.test.js
    |-- package.json
    |-- package-lock.json
    |-- README.md

## Installation

Use a supported Node.js version compatible with the project
dependencies. Node.js 22 LTS is recommended.

    npm ci

## Running the Application

    npm run dev

Open the local URL displayed in the terminal.

## User Workflow

1. Select a local video.
2. Play or seek to the desired movement.
3. Mark the start timestamp.
4. Mark the end timestamp.
5. Select the corresponding hand.
6. Enter the motion name.
7. Add the work element to the list.
8. Edit or delete records if necessary.
9. Export the analysis as a CSV file.

## CSV Output Example

    Hand,Motion,Start,End,Duration (s)
    Right Hand,Pick part,00:12.400,00:13.800,1.400
    Left Hand,Hold part,00:13.000,00:15.200,2.200

## Testing

Run the automated unit tests:

    npm test

Run static code analysis:

    npm run lint

Check dependency vulnerabilities:

    npm audit

Create a production build:

    npm run build

## Latest Local Verification

| Check | Result |
| --- | --- |
| Time formatting tests | 8/8 passed |
| Work element validation tests | 12/12 passed |
| CSV generation tests | 12/12 passed |
| Total unit tests | 32/32 passed |
| ESLint | No reported errors or warnings |
| npm audit | No reported vulnerabilities |
| Production build | Successful |

The results above were obtained on the local development
environment on December 1, 2026.

## Architecture

The application separates presentation components, state
management hooks and utility functions.

- Components handle the user interface.
- Custom hooks manage video playback and work element state.
- Utility functions handle formatting, validation and CSV generation.

## Current Scope and Limitations

- Frontend-only implementation.
- No backend, database or AI integration.
- Video files are processed locally in the browser.
- Records are stored in memory and are lost on page refresh.
- CSV export is available for retaining analysis results.
- Timestamp display uses millisecond precision but does not
  guarantee frame-accurate measurement.
- Automated tests cover utility functions, not complete
  browser interactions.
- Initial development used Node.js 18.20.8, which is no
  longer security-supported. A supported runtime should
  be used for further development and deployment.

