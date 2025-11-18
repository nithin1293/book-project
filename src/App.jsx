// frontend/src/App.jsx
import { useState } from 'react';
import './App.css';

function App() {
  // Form data
  const [bookType, setBookType] = useState('friendship');
  const [ageGroup, setAgeGroup] = useState('9-12');
  const [contentType, setContentType] = useState('motivational');
  const [numCharacters, setNumCharacters] = useState('3');
  const [characterNames, setCharacterNames] = useState('');
  const [description, setDescription] = useState('');
  const [numPages, setNumPages] = useState('4');
  const [artStyle, setArtStyle] = useState('comic book');

  // Multi-step form state
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  // Book generation state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bookPages, setBookPages] = useState([]);

  // Navigation functions
  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setBookPages([]);

    const formData = {
      book_type: bookType,
      age_group: ageGroup,
      content_type: contentType,
      num_characters: numCharacters,
      character_names: characterNames,
      description: description,
      num_pages: parseInt(numPages),
      art_style: artStyle,
    };

    try {
      const response = await fetch('http://localhost:3001/api/create-book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Server error. Please try again.');
      }

      const data = await response.json();
      setBookPages(data.book);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-container">
            <h2>What type of book would you like to create?</h2>
            <select 
              className="step-select"
              value={bookType} 
              onChange={(e) => setBookType(e.target.value)}
            >
              <option value="funny">Funny</option>
              <option value="school life">School Life</option>
              <option value="jungle book">Jungle Book</option>
              <option value="friendship">Friendship</option>
              <option value="super hero">Super Hero</option>
              <option value="adventure">Adventure</option>
              <option value="fantasy">Fantasy</option>
              <option value="animal story">Animal Story</option>
            </select>
          </div>
        );

      case 2:
        return (
          <div className="step-container">
            <h2>What is the age group?</h2>
            <select 
              className="step-select"
              value={ageGroup} 
              onChange={(e) => setAgeGroup(e.target.value)}
            >
              <option value="4-5">4-5 years</option>
              <option value="6-8">6-8 years</option>
              <option value="9-12">9-12 years</option>
              <option value="13-18">13-18 years</option>
              <option value="19-25">19-25 years</option>
              <option value="25+">25+ years</option>
            </select>
          </div>
        );

      case 3:
        return (
          <div className="step-container">
            <h2>What tone should the story have?</h2>
            <select 
              className="step-select"
              value={contentType} 
              onChange={(e) => setContentType(e.target.value)}
            >
              <option value="soft">Soft</option>
              <option value="funny">Funny</option>
              <option value="horror">Horror (Age-appropriate)</option>
              <option value="love">Love</option>
              <option value="sweet">Sweet</option>
              <option value="motivational">Motivational</option>
            </select>
          </div>
        );

      case 4:
        return (
          <div className="step-container">
            <h2>What art style do you prefer?</h2>
            <select 
              className="step-select"
              value={artStyle} 
              onChange={(e) => setArtStyle(e.target.value)}
            >
              <option value="digital art">Digital Art</option>
              <option value="comic book">Comic Book</option>
              <option value="watercolor">Watercolor</option>
              <option value="pixel art">Pixel Art</option>
              <option value="3D render">3D Render</option>
              <option value="cartoon">Cartoon</option>
              <option value="anime">Anime</option>
            </select>
          </div>
        );

      case 5:
        return (
          <div className="step-container">
            <h2>How many characters in the story?</h2>
            <select 
              className="step-select"
              value={numCharacters} 
              onChange={(e) => setNumCharacters(e.target.value)}
            >
              <option value="1">1 Character</option>
              <option value="2">2 Characters</option>
              <option value="3">3 Characters</option>
              <option value="4">4 Characters</option>
              <option value="5">5 Characters</option>
            </select>
          </div>
        );

      case 6:
        return (
          <div className="step-container">
            <h2>How many pages should the book have?</h2>
            <select 
              className="step-select"
              value={numPages} 
              onChange={(e) => setNumPages(e.target.value)}
            >
              <option value="3">3 Pages</option>
              <option value="4">4 Pages</option>
              <option value="5">5 Pages</option>
              <option value="6">6 Pages</option>
              <option value="8">8 Pages</option>
              <option value="10">10 Pages</option>
            </select>
          </div>
        );

      case 7:
        return (
          <div className="step-container">
            <h2>What are the character names/details?</h2>
            <input
              type="text"
              className="step-input"
              value={characterNames}
              onChange={(e) => setCharacterNames(e.target.value)}
              placeholder="e.g., 'Nithin (brave coder), Nani (smart designer)'"
            />
            <p className="hint">Optional: Add character names and brief descriptions</p>
          </div>
        );

      case 8:
        return (
          <div className="step-container">
            <h2>Describe your story in a few lines</h2>
            <textarea
              className="step-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 'Both did hardwork and succeed in their life...'"
              rows="5"
            />
            <p className="hint">Give a brief description of your story idea</p>
          </div>
        );

      default:
        return null;
    }
  };

  // If book is generated, show the book
  if (bookPages.length > 0) {
    return (
      <div className="App">
        <div className="book-container">
          <h1>Your Book!</h1>
          <button 
            className="new-book-btn"
            onClick={() => {
              setBookPages([]);
              setCurrentStep(1);
            }}
          >
            Create Another Book
          </button>
          {bookPages.map((page, index) => (
            <div className="book-page" key={index}>
              <h3>Page {page.page}</h3>
              <img src={page.image} alt={`Page ${index + 1} illustration`} />
              <p>{page.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>AI Book Creator</h1>
      
      {/* Progress bar */}
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
      <p className="progress-text">Step {currentStep} of {totalSteps}</p>

      {/* Current step */}
      <div className="wizard-container">
        {renderStep()}

        {/* Navigation buttons */}
        <div className="button-container">
          {currentStep > 1 && (
            <button className="btn btn-secondary" onClick={prevStep}>
              ← Previous
            </button>
          )}
          
          {currentStep < totalSteps ? (
            <button className="btn btn-primary" onClick={nextStep}>
              Next →
            </button>
          ) : (
            <button 
              className="btn btn-create" 
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Creating your book...' : '✨ Create Book'}
            </button>
          )}
        </div>
      </div>

      {/* Loading and error states */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Generating your magical book... This may take 1-2 minutes</p>
        </div>
      )}
      {error && <div className="error">Error: {error}</div>}
    </div>
  );
}

export default App;
