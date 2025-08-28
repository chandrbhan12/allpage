import React from 'react';
import './founder.scss';

const FoundersAndLeaders: React.FC = () => {
  return (
    <div className="container">
      <h1>Founders & Leaders</h1>
      <div className="subtitle">BVES | संस्थापक एवं नेतृत्व</div>

      {/* Founders Section */}
      <div className="section">
        <div className="section-title">1. Founders (संस्थापक सदस्य)</div>
        <div className="founders-list">
          <div className="person-card">
            <img src="founder1.jpg" alt="Founder Name 1" className="person-photo" />
            <div className="person-name">[Founder Name 1]</div>
            <div className="person-role">Founder & Visionary</div>
            <div className="person-bio">
              BVES की स्थापना विद्यार्थियों को एक मंच पर लाकर सामाजिक न्याय और समान शिक्षा अवसर उपलब्ध कराने के लिए की।
            </div>
            <div className="person-quote">
              “BVES की स्थापना विद्यार्थियों को एक मंच पर लाकर सामाजिक न्याय और समान शिक्षा अवसर उपलब्ध कराने के लिए की।”
            </div>
          </div>

          <div className="person-card">
            <img src="founder2.jpg" alt="Founder Name 2" className="person-photo" />
            <div className="person-name">[Founder Name 2]</div>
            <div className="person-role">Co-Founder</div>
            <div className="person-bio">
              संगठन का उद्देश्य शिक्षा और संघर्ष को जोड़कर विद्यार्थियों की शक्ति को समाज निर्माण में लगाना है।
            </div>
            <div className="person-quote">
              “संगठन का उद्देश्य शिक्षा और संघर्ष को जोड़कर विद्यार्थियों की शक्ति को समाज निर्माण में लगाना है।”
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="section">
        <div className="section-title">2. Leadership Team (नेतृत्व टीम)</div>
        <div className="leaders-list">
          {[
            { img: 'yuva.png', name: '[President Name]', role: 'President (अध्यक्ष)', bio: 'संगठन का मार्गदर्शन और सभी निर्णयों का नेतृत्व करते हैं।' },
            { img: 'vp.jpg', name: '[Vice President Name]', role: 'Vice President (उपाध्यक्ष)', bio: 'अध्यक्ष की सहायता करते हैं और विभिन्न गतिविधियों की निगरानी रखते हैं।' },
            { img: 'gs.jpg', name: '[General Secretary Name]', role: 'General Secretary (महासचिव)', bio: 'संगठन के संचालन, बैठकों और योजनाओं को व्यवस्थित करते हैं।' },
            { img: 'secretary.jpg', name: '[Secretary Name]', role: 'Secretary (सचिव)', bio: 'दस्तावेज़ीकरण, रिपोर्ट और संचार कार्य संभालते हैं।' },
            { img: 'treasurer.jpg', name: '[Treasurer Name]', role: 'Treasurer (कोषाध्यक्ष)', bio: 'वित्तीय पारदर्शिता और संगठन के सभी आर्थिक मामलों का प्रबंधन करते हैं।' },
            { img: 'orgsec.jpg', name: '[Organizing Secretary Name]', role: 'Organizing Secretary (संगठन मंत्री)', bio: 'रैलियों, कार्यक्रमों और छात्र-गतिविधियों का संचालन करते हैं।' },
            { img: 'mediahead.jpg', name: '[Media & Communication Head Name]', role: 'Media & Communication Head', bio: 'सोशल मीडिया, प्रचार और बाहरी संवाद को संभालते हैं।' }
          ].map((leader, index) => (
            <div key={index} className="person-card">
              <img src={leader.img} alt={leader.name} className="person-photo" />
              <div className="person-name">{leader.name}</div>
              <div className="person-role">{leader.role}</div>
              <div className="person-bio">{leader.bio}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Advisors Section */}
      <div className="section">
        <div className="section-title">3. Advisors & Inspirations (मार्गदर्शक एवं प्रेरणा स्रोत)</div>
        <div className="advisors-list">
          <div className="person-card">
            <div className="advisor-icon">📘</div>
            <div className="person-name">डॉ. भीमराव आंबेडकर</div>
            <div className="advisor-quote">“शिक्षा ही स्वतंत्रता का सबसे बड़ा हथियार है।”</div>
            <div className="person-bio">BVES का सबसे बड़ा प्रेरणा स्रोत।</div>
          </div>
          <div className="person-card">
            <div className="advisor-icon">🌱</div>
            <div className="person-name">कांशीराम जी</div>
            <div className="advisor-quote">“बहुजन हिताय, बहुजन सुखाय”</div>
            <div className="person-bio">बहुजन आंदोलन के महान नेता।</div>
          </div>
          <div className="person-card">
            <div className="advisor-icon">🌟</div>
            <div className="person-name">मायावती जी</div>
            <div className="person-bio">सशक्त नेतृत्व और सामाजिक परिवर्तन की प्रतीक।</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoundersAndLeaders;
