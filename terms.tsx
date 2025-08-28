import React from 'react';
import './terms.css';

const TermsAndConditions: React.FC = () => {
  const terms = [
    {
      title: '1. Acceptance of Terms | शर्तों की स्वीकृति',
      content: `By joining BVES (Bahujan Vidyarthi Ekta Sangh), every member agrees to follow the rules, regulations, and values of the organization.
      BVES (बहुजन विद्यार्थी एकता संघ) से जुड़ने पर हर सदस्य संगठन के नियमों, विनियमों और मूल्यों का पालन करने के लिए सहमत होगा।`
    },
    {
      title: '2. Fair Participation | निष्पक्ष सहभागिता',
      content: `All members must participate with equality and without discrimination based on caste, religion, gender, or language.
      सभी सदस्य समानता के साथ भाग लेंगे और जाति, धर्म, लिंग या भाषा के आधार पर किसी प्रकार का भेदभाव नहीं करेंगे।`
    },
    {
      title: '3. Code of Conduct | आचार संहिता',
      content: `Members must maintain discipline and respect during meetings, events, and online activities.
      सदस्य बैठकों, कार्यक्रमों और ऑनलाइन गतिविधियों के दौरान अनुशासन और सम्मान बनाए रखेंगे।`
    },
    {
      title: '4. Use of Platform | मंच का उपयोग',
      content: `The BVES name, logo, and platform cannot be used for personal, political, or financial gain without permission.
      BVES का नाम, लोगो और मंच व्यक्तिगत, राजनीतिक या आर्थिक लाभ के लिए बिना अनुमति के उपयोग नहीं किया जाएगा।`
    },
    {
      title: '5. Privacy Policy | गोपनीयता नीति',
      content: `Members’ personal information (like name, college, contact) will be kept confidential.
      डेटा का उपयोग केवल संगठनात्मक कार्यों और सूचनाओं के लिए होगा।
      किसी भी सदस्य की जानकारी उसकी अनुमति के बिना साझा नहीं की जाएगी।`
    },
    {
      title: '6. Financial Policy | वित्तीय नीति',
      content: `All donations or contributions will be voluntary.
      Transparent records of all financial transactions will be maintained.
      किसी भी प्रकार का जबरन शुल्क या चंदा नहीं लिया जाएगा।`
    },
    {
      title: '7. Termination of Membership | सदस्यता समाप्ति',
      content: `If any member violates the rules or harms the dignity of BVES, their membership may be suspended or terminated.
      यदि कोई सदस्य नियमों का उल्लंघन करता है या BVES की मर्यादा को हानि पहुँचाता है, तो उसकी सदस्यता निलंबित या समाप्त की जा सकती है।`
    },
    {
      title: '8. Amendments | संशोधन',
      content: `BVES reserves the right to modify, add, or update these Terms & Conditions at any time.
      BVES को इन नियमों और शर्तों में समय-समय पर संशोधन, परिवर्तन या अपडेट करने का अधिकार है।`
    }
  ];

  return (
    <div className="container">
      <h1>Terms & Conditions</h1>
      <div className="subtitle">नियम और शर्तें</div>

      {terms.map((term, index) => (
        <div key={index} className="term">
          <div className="term-title">{term.title}</div>
          <div className="term-content">
            {term.content.split('\n').map((line, i) => (
              <p key={i}>{line.trim()}</p>
            ))}
          </div>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default TermsAndConditions;
