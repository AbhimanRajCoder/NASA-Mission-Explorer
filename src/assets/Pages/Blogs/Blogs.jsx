import { useState } from 'react'
import nasa from '/images/nasaspace.png'
import Navbar from "../Navbar/Navbar";
import blackhole from '/images/image.png'
import wormhole from '/images/wormhole.png'
import nasarover from '/images/nasarover.png'
import './Blogs.css'

const Blogs = () => {
  const news = [
    {
      id: 1,
      title: "NASA Selects Blue Origin to Deliver VIPER Rover",
      description: "As part of the agency’s Artemis campaign, NASA has awarded Blue Origin of Kent, Washington, a CLPS task order with an option to deliver a rover to the Moon’s South Pole region.",
      image: nasa,
      link: "https://www.nasa.gov/news-release/nasa-selects-blue-origin-to-deliver-viper-rover-to-moons-south-pole/",
      category: "Moon",
      date: "2025-02-25"
    },
    {
      id: 2,
      title: "Black Hole Basics",
      description: "Black holes are among the most mysterious cosmic objects, much studied but not fully understood. These objects aren’t really holes. They’re huge concentrations of matter packed into very tiny spaces.",
      image: blackhole,
      link: "https://science.nasa.gov/universe/black-holes/",
      category: "Universe",
      date: "2025-03-01"
    },
    {
      id: 3,
      title: "What are wormholes?",
      description: "A wormhole is thought to be essentially a tunnel from one place in space to another. When you have a massive object in spacetime, it basically creates a curvature of the spacetime in the nearby region.",
      image: wormhole,
      link: "https://www.space.com/20881-wormholes.html",
      category: "Theory",
      date: "2025-01-15"
    },
    {
      id: 4,
      title: "NASA Readies Orion Spacecraft to Receive Wings",
      description: "Technicians have moved NASAs Artemis II Orion spacecraft out of its assembly stand in preparation for the upcoming installation of its four solar array wings.",
      image: nasarover,
      link: "https://www.nasa.gov/blogs/orion/2025/02/25/nasa-readies-orion-spacecraft-to-receive-wings/",
      category: "Spacecraft",
      date: "2025-02-10"
    }
  ];

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");
  const [sortType, setSortType] = useState("newest");
  const [likes, setLikes] = useState([]);

  const filtered = news.filter((item) => {
    const titleMatch = item.title.toLowerCase().includes(searchText.toLowerCase());
    const descMatch = item.description.toLowerCase().includes(searchText.toLowerCase());
    const searchMatch = titleMatch || descMatch;

    let categoryMatch = false;
    if (category === "All") {
      categoryMatch = true;
    } else if (item.category === category) {
      categoryMatch = true;
    }

    return searchMatch && categoryMatch;
  });

  const blogsarray = filtered.sort((a, b) => {
    if (sortType === "newest") {
      return new Date(b.date) - new Date(a.date);
    } 
    if (sortType === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }
    return a.title.localeCompare(b.title);
  });

  const handleLike = (id) => {
    if (likes.includes(id)) {
      const newLikes = likes.filter((likeId) => {
        return likeId !== id;
      });
      setLikes(newLikes);
    } else {
      const newLikes = [...likes, id];
      setLikes(newLikes);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="herosection">
        <div className="headingdiv">
          <h2 className="heading1">NASA Blogs</h2>
        </div>

        <div className="controls-panel">
          <input 
            type="text" 
            placeholder="Search here..." 
            className="search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <select 
            className="filter-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Moon">Moon</option>
            <option value="Universe">Universe</option>
            <option value="Theory">Theory</option>
            <option value="Spacecraft">Spacecraft</option>
          </select>

          <select 
            className="sort-select"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alpha">A to Z</option>
          </select>
        </div>

        <div className="blogscards-section">
          {blogsarray.length > 0 ? (
            blogsarray.map((blog) => {
              const isLiked = likes.includes(blog.id);
              
              return (
                <div className="cards" key={blog.id}>
                  <img className="blog-img" src={blog.image} alt="blog" />
                  <div className="blog-card-content">
                    <h2 className="blog-card-title">{blog.title}</h2>
                    <p className="blog-card-description">{blog.description}</p>
                    <div className="card-footer">
                      <a href={blog.link} className="blog-card-link" target="_blank"> Read More </a>
                      <button 
                        className={isLiked ? "like-btn liked" : "like-btn"}
                        onClick={() => handleLike(blog.id)}
                      >
                        {isLiked ? "❤️ Liked" : "🤍 Like"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="no-results">No blogs found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Blogs
