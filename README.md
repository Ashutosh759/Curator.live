# CuratorLive

An interactive museum guide application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Interactive Map**: Explore museum zones with a draggable, zoomable map.
- **Live Chat**: Real-time communication between visitors and docents using Socket.IO.
- **Exhibit Details**: Dynamic pages for each exhibit.
- **Announcements**: Real-time broadcasting of museum updates.
- **Highlights Feed**: A gallery of current exhibits.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS
- **Backend**: Node.js, Express, MongoDB Atlas
- **Real-time**: Socket.IO

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas connection string

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Ashutosh759/Curator.live.git
   ```

2. Install Backend dependencies:
   ```bash
   cd Backend
   npm install
   ```

3. Install Frontend dependencies:
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the App

1. Start the Backend server (port 5000):
   ```bash
   cd Backend
   node server.js
   ```

2. Start the Frontend (port 8000/5173):
   ```bash
   cd Frontend
   npm run dev
   ```
