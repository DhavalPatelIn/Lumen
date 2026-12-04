'use client';
import { useEffect, useState } from 'react';
import { getHomepageSections } from '../services/homepageService';

function HomeSections() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const data = await getHomepageSections();
        setSections(data);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  if (loading) return <p>Loading sections...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!sections.length) {
    return <p>No homepage sections available.</p>;
  }

  return (
    <div className="homepage-sections">

      {sections.map((section) => (
        <section
          key={section.id}
          className="homepage-section"
        >

          <h2>{section.title}</h2>

          <div>
            {section.content}
          </div>

          {section.image_url && (
            <img
              src={section.image_url}
              alt={section.title || 'Homepage section'}
            />
          )}

          {section.button_text && section.button_url && (
            <a href={section.button_url}>
              {section.button_text}
            </a>
          )}

        </section>
      ))}

    </div>
  );
}

export default HomeSections;
