import React, { useEffect, useState, useRef } from 'react'
import "./PD.css"
import Navbar from "../Navbar/Navbar";
import party from "party-js";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const API_KEY = "sVMPUhbR6jYwAUUqFiy1pqwPDigIhGrplMq9JzhC"; 

const Apod = () => {
  const [data, setData] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [useHd, setUseHd] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [isBirthdayMode, setIsBirthdayMode] = useState(false);
  const birthdayBtnRef = useRef(null);

  const fetchApod = async (selectedDate) => {
    setLoading(true);
    setError(null);
    try {
      let url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

      if (selectedDate) {
        const year = selectedDate.getFullYear();
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const day = String(selectedDate.getDate()).padStart(2, '0');
        url += `&date=${year}-${month}-${day}`;
      }

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Failed to fetch image from NASA");
      }
      const result = await res.json();
      
      if (result.error) {
        throw new Error(result.error.message || "NASA API Error");
      }

      setData(result);
    } catch (err) {
      console.error("Error fetching APOD:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApod(startDate);
  }, []);

  const handleDateChange = (date) => {
    setStartDate(date);
    fetchApod(date);
    if (isBirthdayMode) {
      const pickerElement = document.querySelector(".react-datepicker-wrapper");
      if (pickerElement) {
        party.confetti(pickerElement, {
          count: party.variation.range(40, 60),
          size: party.variation.range(0.8, 1.2),
        });
      }
    }
  };

  const toggleBirthdayMode = () => {
    const nextMode = !isBirthdayMode;
    setIsBirthdayMode(nextMode);
    if (nextMode && birthdayBtnRef.current) {
      party.confetti(birthdayBtnRef.current, {
        count: party.variation.range(50, 80),
        spread: party.variation.range(60, 90),
      });
    }
  };

  return (
    <div className={`apod-container ${isBirthdayMode ? 'birthday-mode' : ''}`}>
      <Navbar />

      <div className="apod-header" style={{ marginTop: '20px' }}>
        <h2>{isBirthdayMode ? "🎂 Cosmic Birthday" : "PHOTO OF DAY"}</h2>
        <div className="controls">
          <div className={`custom-datepicker-wrapper ${isBirthdayMode ? 'dob-black-wrap' : ''}`}>
            <DatePicker 
              selected={startDate} 
              onChange={handleDateChange} 
              maxDate={new Date()}
              dateFormat="yyyy-MM-dd"
              className="custom-calendar-input"
              placeholderText={isBirthdayMode ? "Enter your DOB" : "Select Date"}
              showYearDropdown
              scrollableYearDropdown
              yearDropdownItemNumber={100}
            />
          </div>
          
          <button 
            ref={birthdayBtnRef}
            className={`birthday-toggle ${isBirthdayMode ? 'active' : ''}`}
            onClick={toggleBirthdayMode}
          >
            {isBirthdayMode ? "Exit Party" : "Birthday Mode"}
          </button>
          
          {data && data.media_type === "image" && (
            <button 
              className={`quality-toggle ${useHd ? 'active' : ''}`}
              onClick={() => setUseHd(!useHd)}
            >
              {useHd ? "HD" : "SD"}
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="loader-container">
          <div className="nebula-loader"></div>
          <p>Exploring the cosmos...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <p className="error-status">NO IMAGE FOUND</p>
          <p className="error-text">{error}</p>
          <div className="error-buttons">
            <button onClick={() => fetchApod(startDate)} className="retry-btn">RETRY,PLEASE CHOOSE A DIFFERENT DATE</button>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <div className="apod-card">
          <div className="card-header">
            <h3>{data.title}</h3>
            <span className="media-tag">{data.media_type.toUpperCase()}</span>
          </div>

          <div className="media-container">
            {data.media_type === "image" ? (
              <img 
                key={useHd ? 'hd' : 'sd'}
                src={useHd ? (data.hdurl || data.url) : data.url} 
                alt={data.title} 
                loading="lazy"
              />
            ) : (
              <iframe
                key={useHd ? 'hd' : 'sd'}
                src={data.url}
                title="video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            )}
          </div>

          <div className="apod-info-header">
            <p className="apod-date">{data.date}</p>
            <button 
              className="toggle-btn" 
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? "Hide Story" : "Read Story"}
            </button>
          </div>

          {showDetails && (
            <div className="apod-details-expanded">
              <p className="apod-desc">{data.explanation}</p>

              {data.copyright && (
                <p className="copyright">
                  <span className="label">Credit:</span> {data.copyright}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Apod;