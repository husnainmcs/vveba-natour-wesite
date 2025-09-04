// components/SafetyInformation.js
import { useState } from 'react';
import { FaShieldAlt, FaHeartbeat, FaBalanceScale, FaExclamationTriangle, FaPhoneAlt, FaAmbulance, FaFireExtinguisher, FaUserShield } from 'react-icons/fa';

const SafetyInformation = ({ destination }) => {
    const [activeTab, setActiveTab] = useState('overview');

    const safetyInfo = {
        overview: {
            content: `${destination} is generally a safe destination for travelers. However, it's important to stay vigilant in crowded areas and tourist spots where petty theft can occur. Always keep your belongings secure and be aware of your surroundings. Register with your embassy upon arrival and keep emergency contact numbers handy.`,
            icon: <FaShieldAlt />
        },
        health: {
            content: `No mandatory vaccinations are required for ${destination}, but it's recommended to be up-to-date on routine vaccines. Travelers should consider vaccinations for Hepatitis A and Typhoid. Drink only bottled or purified water and be cautious with street food. Pack a basic medical kit including anti-diarrheal medication, pain relievers, and any personal prescriptions.`,
            icon: <FaHeartbeat />
        },
        localLaws: {
            content: `Respect local customs and dress modestly when visiting religious sites in ${destination}. Public displays of affection may be frowned upon in certain areas. The legal drinking age is 18, and public intoxication is prohibited. Drug laws are strict with severe penalties. Always carry a copy of your passport and visa documents with you.`,
            icon: <FaBalanceScale />
        },
        emergency: {
            content: `In case of emergency in ${destination}, know how to contact local authorities and your country's embassy. Keep important documents in a safe place and have digital copies accessible.`,
            icon: <FaExclamationTriangle />
        }
    };

    return (
        <div className="safety-info">
            <div className="safety-info__container">
                <div className="u-center-text">
                    <h2 className="heading-secondary">Safety Information for {destination}</h2>
                </div>
                <p className="safety-info__subtitle">Important travel advisories and precautions</p>

                <div className="safety-info__tabs">
                    {Object.entries(safetyInfo).map(([tab, info]) => (
                        <button
                            key={tab}
                            className={`safety-info__tab ${activeTab === tab ? 'safety-info__tab--active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            <span className="safety-info__tab-icon">{info.icon}</span>
                            <span className="safety-info__tab-text">
                                {tab.charAt(0).toUpperCase() + tab.slice(1).replace(/([A-Z])/g, ' $1')}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="safety-info__content">
                    <div className="safety-info__content-inner">
                        <p>{safetyInfo[activeTab].content}</p>

                        {activeTab === 'emergency' && (
                            <div className="safety-info__emergency">
                                <h4 className="safety-info__emergency-title">Emergency Contacts</h4>
                                <div className="safety-info__emergency-contacts">
                                    <div className="safety-info__contact-item">
                                        <div className="safety-info__contact-icon">
                                            <FaPhoneAlt />
                                        </div>
                                        <div className="safety-info__contact-details">
                                            <strong>Police</strong>
                                            <span>911</span>
                                        </div>
                                    </div>
                                    <div className="safety-info__contact-item">
                                        <div className="safety-info__contact-icon">
                                            <FaAmbulance />
                                        </div>
                                        <div className="safety-info__contact-details">
                                            <strong>Ambulance</strong>
                                            <span>911</span>
                                        </div>
                                    </div>
                                    <div className="safety-info__contact-item">
                                        <div className="safety-info__contact-icon">
                                            <FaFireExtinguisher />
                                        </div>
                                        <div className="safety-info__contact-details">
                                            <strong>Fire Department</strong>
                                            <span>911</span>
                                        </div>
                                    </div>
                                    <div className="safety-info__contact-item">
                                        <div className="safety-info__contact-icon">
                                            <FaUserShield />
                                        </div>
                                        <div className="safety-info__contact-details">
                                            <strong>Tourist Police</strong>
                                            <span>+1-800-TOURIST</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'health' && (
                            <div className="safety-info__tips">
                                <h4 className="safety-info__tips-title">Health Tips</h4>
                                <ul className="safety-info__tips-list">
                                    <li>Drink plenty of bottled water to stay hydrated</li>
                                    <li>Use insect repellent to prevent mosquito-borne illnesses</li>
                                    <li>Pack sunscreen with high SPF protection</li>
                                    <li>Know the location of the nearest hospital or clinic</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === 'localLaws' && (
                            <div className="safety-info__tips">
                                <h4 className="safety-info__tips-title">Cultural Notes</h4>
                                <ul className="safety-info__tips-list">
                                    <li>Bargaining is expected in local markets</li>
                                    <li>Remove shoes before entering homes or temples</li>
                                    <li>Ask permission before taking photos of locals</li>
                                    <li>Learn a few basic phrases in the local language</li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SafetyInformation;