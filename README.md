# NASA Mission Explorer

NASA Mission Explorer is a space exploration web application that uses NASA's Astronomy Picture of the Day (APOD) API to display images and videos from across the universe. It allows users to explore space by selecting any date and even discover how the universe looked on their birthday.

---

## Architecture Diagram

```mermaid
flowchart TD
    A([User]) -->|Visits App| B[index.html]

    B --> C[style.css\nDark Mode Only]
    B --> D[script.js]

    D -->|Fetch Request| E[NASA APOD API\nhttps://api.nasa.gov/]
    E -->|JSON Response| D

    D --> F{Media Type?}
    F -->|Image| G[Render Image\nSD / HD Toggle]
    F -->|Video| H[Render Video\nEmbed]

    G --> I[Dynamic Content Area]
    H --> I

    D --> K[LocalStorage]
    K -->|Save / Load| L[Favorites Panel]

    I --> M([User Interaction])
    M -->|Date Picker| D
    M -->|Add to Favorites| K

    style A fill:#1a1a2e,color:#e0e0e0
    style M fill:#1a1a2e,color:#e0e0e0
    style E fill:#0d3b6e,color:#e0e0e0
    style K fill:#2d2d44,color:#e0e0e0
    style C fill:#2d2d44,color:#e0e0e0
```

---

## Features

- **Date Picker** – View astronomy content for any selected date
- **Daily Space Feed** – Explore NASA's APOD collection
- **HD Image Toggle** – Switch between standard and high-resolution images
- **Favorites** – Save favorite items using LocalStorage
- **Dark Mode** – Clean space-themed dark interface

---

## API Used

NASA APOD API
https://api.nasa.gov/

---

## Tech Stack

- HTML
- CSS
- JavaScript
- Fetch API

---

## Project Structure

```
nasa-mission-explorer/
│── index.html
│── style.css
│── script.js
│── assets/
│── README.md
```

---

## Setup and Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/nasa-mission-explorer.git
```

2. Navigate to the project directory

```bash
cd nasa-mission-explorer
```

3. Open `index.html` in your browser

---

## How It Works

- The application fetches data from NASA's APOD API using the Fetch API
- Users can select a date to load the corresponding image or video
- Content is dynamically rendered on the page
- JavaScript methods like `map`, `filter`, and `sort` are used to manage and display data efficiently

---

## Future Enhancements

- Infinite scrolling for browsing multiple dates
- Progressive Web App (PWA) support
- Improved animations and transitions
- Enhanced loading indicators and UI polish

---

## Contributing

Contributions are welcome. You can fork the repository and submit a pull request with improvements or new features.

---

## License

This project is intended for educational purposes.
