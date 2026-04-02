import React, { useState, useEffect } from 'react';

function About() {
  const [about, setAbout] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/about") // backend URL
      .then(res => res.json())
      .then(data => setAbout(data))
      .catch(err => console.error("Failed to fetch", err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>About</h1>
      <p>Name: {about.name || "Loading..."}</p>
      <p>ID: {about.studentId || "Loading..."}</p>
      <p>Class: {about.class || "Loading..."}</p>
    </div>
  );
}

export default About;