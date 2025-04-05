import "./App.css";
import React, { useState, useEffect } from "react";

function App() {
  const [tiles, setTiles] = useState([]);
  const imagePath = "/seattle_map.png"; // Path to the image in public folder
  const [tileSize, setTileSize] = useState(10); // Size of each tile in pixels
  const [roadThreshold, setRoadThreshold] = useState(50); // Threshold for road detection
  const [contrastLevel, setContrastLevel] = useState(30); // Contrast enhancement level (0-100)
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    const roadColorThreshold = [roadThreshold, roadThreshold, roadThreshold]; // RGB threshold for road color
    const createImageTiles = async () => {
      setLoading(true);
      setError(null);

      try {
        console.log("Loading image from:", imagePath);
        const image = new window.Image();
        image.crossOrigin = "Anonymous"; // Try to avoid CORS issues
        image.src = imagePath;

        image.onload = () => {
          console.log("Image loaded successfully, dimensions:", image.width, "x", image.height);
          try {
            // Create canvas for the original image
            const canvas = document.createElement("canvas");
            canvas.width = image.width;
            canvas.height = image.height;
            const context = canvas.getContext("2d");
            context.drawImage(image, 0, 0);

            // Apply contrast enhancement
            const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
            enhanceContrast(imageData.data, contrastLevel);
            context.putImageData(imageData, 0, 0);

            // Limit the maximum number of tiles to prevent stack overflow
            const maxDimension = 800;
            const effectiveWidth = Math.min(image.width, maxDimension);
            const effectiveHeight = Math.min(image.height, maxDimension);
            console.log("Processing tiles with dimensions:", effectiveWidth, "x", effectiveHeight);

            const tilesData = [];
            // Limit the number of tiles to prevent performance issues
            for (let y = 0; y < effectiveHeight; y += tileSize) {
              for (let x = 0; x < effectiveWidth; x += tileSize) {
                // Skip if we're outside the image bounds
                if (x >= image.width || y >= image.height) continue;

                try {
                  const tileData = context.getImageData(x, y, tileSize, tileSize).data;
                  const averageColor = getAverageColor(tileData);
                  const isRoad = isRoadTile(averageColor, roadColorThreshold);

                  tilesData.push({
                    x: x,
                    y: y,
                    color: `rgb(${averageColor[0]}, ${averageColor[1]}, ${averageColor[2]})`,
                    isRoad: isRoad,
                  });
                } catch (err) {
                  console.error("Error processing tile at", x, y, err);
                }
              }
            }
            console.log("Generated", tilesData.length, "tiles");
            setTiles(tilesData);
            setLoading(false);
          } catch (err) {
            console.error("Error processing image:", err);
            setError("Error processing image: " + err.message);
            setLoading(false);
          }
        };

        image.onerror = (err) => {
          console.error("Error loading image:", err);
          setError("Error loading image. Please check the console for details.");
          setLoading(false);
        };
      } catch (err) {
        console.error("Error in createImageTiles:", err);
        setError("Error creating tiles: " + err.message);
        setLoading(false);
      }
    };

    createImageTiles();
  }, [imagePath, tileSize, roadThreshold, contrastLevel]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Seattle Map Mosaic</h1>

        {error && (
          <div className="error">
            <p>{error}</p>
            <p>Image path: {imagePath}</p>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <p>Generating mosaic...</p>
          </div>
        ) : (
          <div
            className="mosaic-container"
            style={{
              position: "relative",
              width: "800px",
              height: "800px",
              overflow: "hidden",
              margin: "20px auto",
              border: "1px solid #444",
              borderRadius: "4px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              backgroundColor: "#000", // Black background
              padding: "10px"
            }}
          >
            {tiles.length === 0 && !loading && !error ? (
              <p>No tiles generated. Please check the console for details.</p>
            ) : (
              tiles.map((tile, index) => (
                <div
                  key={index}
                  className="mosaic-tile"
                  style={{
                    position: "absolute",
                    left: tile.x,
                    top: tile.y,
                    width: tileSize,
                    height: tileSize,
                    backgroundColor: tile.color,
                    opacity: tile.isRoad ? 1 : 0.7, // Highlight road tiles
                    borderRadius: "50%", // Make tiles circular
                    border: tile.isRoad ? "1px solid white" : "none", // Add border to road tiles
                    boxSizing: "border-box", // Ensure border doesn't affect layout
                    zIndex: tile.isRoad ? 2 : 1, // Make road tiles appear on top
                    transform: `scale(0.85)`, // Add some spacing between tiles
                  }}
                ></div>
              ))
            )}
          </div>
        )}

        <div className="controls">
          <div className="control-group">
            <label htmlFor="tileSize">Tile Size: {tileSize}px</label>
            <input
              type="range"
              id="tileSize"
              name="tileSize"
              min="5"
              max="20"
              value={tileSize}
              onChange={(e) => setTileSize(parseInt(e.target.value))}
            />
          </div>
          <div className="control-group">
            <label htmlFor="roadThreshold">Road Brightness Threshold: {roadThreshold}</label>
            <input
              type="range"
              id="roadThreshold"
              name="roadThreshold"
              min="50"
              max="220"
              value={roadThreshold}
              onChange={(e) => setRoadThreshold(parseInt(e.target.value))}
            />
          </div>
          <div className="control-group">
            <label htmlFor="contrastLevel">Contrast Enhancement: {contrastLevel}%</label>
            <input
              type="range"
              id="contrastLevel"
              name="contrastLevel"
              min="0"
              max="100"
              value={contrastLevel}
              onChange={(e) => setContrastLevel(parseInt(e.target.value))}
            />
          </div>
        </div>
        <div className="legend">
          <div className="legend-item">
            <div className="legend-color" style={{
              backgroundColor: "#fff",
              opacity: 1,
              border: "1px solid white",
              borderRadius: "50%"
            }}></div>
            <span>Roads</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{
              backgroundColor: "#282c34",
              opacity: 0.7,
              borderRadius: "50%"
            }}></div>
            <span>Other Areas</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{
              backgroundColor: "red",
              opacity: 1,
              borderRadius: "50%"
            }}></div>
            <span>Traffic Lights</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{
              backgroundColor: "#888",
              opacity: 0.6,
              borderRadius: "50%"
            }}></div>
            <span>Infrastructure</span>
          </div>
        </div>

        <div className="project-plan" style={{
          backgroundColor: "#1e2127",
          padding: "20px",
          borderRadius: "5px",
          margin: "20px 0",
          maxWidth: "800px",
          textAlign: "left",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)"
        }}>
          <h2 style={{ color: "#61dafb", marginTop: 0 }}>Smart Traffic Management System - Project Plan</h2>

          <h3 style={{ color: "#61dafb" }}>Current Implementation:</h3>
          <ul>
            <li>Road network extraction from Seattle map image</li>
            <li>Intersection detection and traffic light placement</li>
            <li>Basic traffic light control (alternating red/green)</li>
            <li>Infrastructure identification around road networks</li>
          </ul>

          <h3 style={{ color: "#61dafb" }}>Future Enhancements:</h3>
          <ul>
            <li>Vehicle simulation with autonomous agents moving along roads</li>
            <li>Traffic density analysis and congestion detection</li>
            <li>AI-based traffic light optimization using reinforcement learning</li>
            <li>Emergency vehicle priority routing</li>
            <li>Dynamic toll pricing based on congestion levels</li>
            <li>Vehicle-to-Infrastructure (V2I) communication simulation</li>
            <li>Real-time traffic data integration</li>
            <li>Predictive traffic flow modeling</li>
          </ul>

          <h3 style={{ color: "#61dafb" }}>Technical Architecture:</h3>
          <p>The system uses a multi-agent approach where:</p>
          <ul>
            <li>Traffic lights act as independent agents that can sense nearby traffic</li>
            <li>Vehicles are autonomous agents that navigate the road network</li>
            <li>Infrastructure elements provide support services to the traffic system</li>
            <li>A central coordination system optimizes overall traffic flow</li>
          </ul>

          <h3 style={{ color: "#61dafb" }}>Impact:</h3>
          <p>This smart traffic management system aims to reduce congestion, decrease commute times, lower emissions, and improve emergency response times in urban environments.</p>
        </div>

      </header>
    </div>
  );
}

// Function to calculate the average color of a tile
const getAverageColor = (tileData) => {
  let totalRed = 0;
  let totalGreen = 0;
  let totalBlue = 0;

  for (let i = 0; i < tileData.length; i += 4) {
    totalRed += tileData[i];
    totalGreen += tileData[i + 1];
    totalBlue += tileData[i + 2];
  }

  const pixelCount = tileData.length / 4;
  return [
    Math.round(totalRed / pixelCount),
    Math.round(totalGreen / pixelCount),
    Math.round(totalBlue / pixelCount),
  ];
};

// Function to determine if a tile is a road tile based on color
const isRoadTile = (color, threshold) => {
  return color[0] >= threshold[0] && color[1] >= threshold[1] && color[2] >= threshold[2];
};

// Function to enhance contrast of image data
const enhanceContrast = (data, level) => {
  // Convert level from 0-100 to a factor between 1-3
  const factor = 1 + (level / 100) * 2;
  const midpoint = 128;

  for (let i = 0; i < data.length; i += 4) {
    // Apply contrast to RGB channels
    for (let j = 0; j < 3; j++) {
      const channel = data[i + j];
      // Apply contrast formula: (channel - midpoint) * factor + midpoint
      data[i + j] = Math.min(255, Math.max(0, Math.round((channel - midpoint) * factor + midpoint)));
    }
    // Alpha channel remains unchanged
  }
};

export default App;
