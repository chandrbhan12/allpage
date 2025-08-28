import React, { useState } from 'react';
import './Bves.css';

const BVES: React.FC = () => {
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');

  return (
    <div className="container">
      <div className="header">
        <h1>BVES (बहुजन विद्यार्थी एकता संघ)</h1>
      </div>

      <div className="language-toggle">
        <button className="language-btn" onClick={() => setLanguage('english')}>English</button>
        <button className="language-btn" onClick={() => setLanguage('hindi')}>हिंदी</button>
      </div>

      {/* English Version */}
      {language === 'english' && (
        <div id="english" className="language-section">
          <div className="section">
            <p>
              Bahujan Vidyarthi Ekta Sangh (BVES) is a student-driven organization dedicated to unity,
              equality, and empowerment of students across different colleges and institutions. Our mission
              is to build a platform where every student can raise their voice, share their ideas, and work
              collectively for academic, social, and cultural growth.
            </p>
          </div>

          <div className="section">
            <h2>Vision</h2>
            <ul>
              <li>To create a strong and united student community.</li>
              <li>To promote values of justice, equality, and discipline.</li>
              <li>To support students in academics, opportunities, and personal development.</li>
            </ul>
          </div>

          <div className="section">
            <h2>Objectives</h2>
            <ul>
              <li>Unite students from different colleges under one platform.</li>
              <li>Encourage leadership, responsibility, and teamwork.</li>
              <li>Ensure that every student gets equal opportunities without any discrimination.</li>
              <li>Promote awareness about social issues, scholarships, and student rights.</li>
            </ul>
          </div>

          <div className="section">
            <h2>Activities</h2>
            <ul>
              <li>Organizing seminars, workshops, and awareness programs.</li>
              <li>Providing guidance and support for scholarships and academic growth.</li>
              <li>Building connections between student leaders of different colleges.</li>
              <li>Promoting cultural and educational activities.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Hindi Version */}
      {language === 'hindi' && (
        <div id="hindi" className="language-section">
          <div className="section">
            <p>
              बहुजन विद्यार्थी एकता संघ (BVES) एक छात्र संगठन है जो विद्यार्थियों की एकता, समानता और सशक्तिकरण के लिए कार्य करता है।
              इसका उद्देश्य एक ऐसा मंच तैयार करना है जहाँ हर छात्र अपनी बात रख सके, अपने विचार साझा कर सके और सामूहिक रूप से
              शैक्षिक, सामाजिक और सांस्कृतिक विकास के लिए काम कर सके।
            </p>
          </div>

          <div className="section">
            <h2>दृष्टि (Vision)</h2>
            <ul>
              <li>एक मजबूत और एकजुट छात्र समुदाय का निर्माण।</li>
              <li>न्याय, समानता और अनुशासन के मूल्यों को बढ़ावा देना।</li>
              <li>छात्रों को शिक्षा, अवसरों और व्यक्तित्व विकास में सहयोग देना।</li>
            </ul>
          </div>

          <div className="section">
            <h2>उद्देश्य (Objectives)</h2>
            <ul>
              <li>अलग-अलग कॉलेजों के विद्यार्थियों को एक मंच पर लाना।</li>
              <li>नेतृत्व क्षमता, जिम्मेदारी और टीम वर्क को बढ़ावा देना।</li>
              <li>हर छात्र को बिना किसी भेदभाव के समान अवसर दिलाना।</li>
              <li>सामाजिक मुद्दों, छात्रवृत्तियों और छात्र अधिकारों के प्रति जागरूकता फैलाना।</li>
            </ul>
          </div>

          <div className="section">
            <h2>गतिविधियाँ (Activities)</h2>
            <ul>
              <li>सेमिनार, कार्यशालाएँ और जागरूकता कार्यक्रम आयोजित करना।</li>
              <li>छात्रवृत्तियों और शैक्षिक प्रगति के लिए मार्गदर्शन और सहयोग प्रदान करना।</li>
              <li>अलग-अलग कॉलेजों के छात्र नेताओं को जोड़ना।</li>
              <li>सांस्कृतिक और शैक्षिक गतिविधियों को प्रोत्साहित करना।</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default BVES;
