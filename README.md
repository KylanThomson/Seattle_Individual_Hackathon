# Smart Traffic Management System

A multi-agent system for smart traffic management in Seattle, developed for the SeattleData AI & Security Speed Hackathon.

![Seattle Map Mosaic](public/seattle_map.png)

## Project Overview

This project addresses urban traffic congestion by developing a multi-agent system where AI-powered traffic lights, smart vehicles, and infrastructure collaborate to manage real-time traffic, reducing congestion and improving emergency vehicle response times.

### Current Implementation

- Road network extraction from Seattle map image
- Intersection detection and traffic light placement
- Basic traffic light control (alternating red/green)
- Infrastructure identification around road networks

### Future Enhancements

- Vehicle simulation with autonomous agents moving along roads
- Traffic density analysis and congestion detection
- AI-based traffic light optimization using reinforcement learning
- Emergency vehicle priority routing
- Dynamic toll pricing based on congestion levels
- Vehicle-to-Infrastructure (V2I) communication simulation
- Real-time traffic data integration
- Predictive traffic flow modeling

## Installation

Requires Node.js 18 or newer (developed against Node 22).

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm ci
```

Use `npm install` instead if you intend to update the lockfile.

## Usage

To run the application locally:

```bash
npm start
```

This will start the development server and open the application in your default web browser at [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm test          # run the test suite
npm run build     # produce an optimized production build in build/
```

### Controls

- **Tile Size**: Adjust the size of the mosaic tiles
- **Road Brightness Threshold**: Adjust the threshold for road detection
- **Contrast Enhancement**: Adjust the contrast level of the image

## Technical Architecture

The system uses a multi-agent approach where:

- Traffic lights act as independent agents that can sense nearby traffic
- Vehicles are autonomous agents that navigate the road network
- Infrastructure elements provide support services to the traffic system
- A central coordination system optimizes overall traffic flow

## Impact

This smart traffic management system aims to reduce congestion, decrease commute times, lower emissions, and improve emergency response times in urban environments.

## Technologies Used

- React.js
- HTML5 Canvas for image processing
- JavaScript for agent logic

## Hackathon Context

This project was developed for the SeattleData AI & Security Speed Hackathon, which challenged participants to design and develop AI-powered multi-agent systems that can tackle real-world problems. The specific challenge was to create a multi-agent system for smart traffic management.

## License

MIT
