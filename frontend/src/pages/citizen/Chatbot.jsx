import React from 'react';
import { useTranslation } from 'react-i18next';
import ChatbotWidget from '../../components/ChatbotWidget';

const ChatbotPage = () => {
  const { t } = useTranslation();
  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4 brand-text"><i className="bi bi-robot me-2"></i>{t('ai_assistant')}</h2>
      
      <div className="row">
        <div className="col-12 col-md-8 mx-auto text-center">
          <div className="card shadow-sm border-0 rounded-4 p-5 mb-4">
            <i className="bi bi-chat-heart text-brand" style={{ fontSize: '4rem', color: 'var(--brand-primary)' }}></i>
            <h3 className="mt-3">{t('chatbot_title')}</h3>
            <p className="text-muted">
              {t('chatbot_desc')}
            </p>
            <hr className="my-4 mx-auto w-50" />
            <div className="row text-start mt-4">
              <div className="col-md-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="bi bi-thermometer-half text-danger fs-4 me-3"></i>
                  <div>
                    <h6 className="mb-0 fw-bold">{t('symptoms')}</h6>
                    <small className="text-muted">{t('symptoms_desc')}</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="bi bi-capsule text-primary fs-4 me-3"></i>
                  <div>
                    <h6 className="mb-0 fw-bold">{t('medication')}</h6>
                    <small className="text-muted">{t('medication_desc')}</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="bi bi-shield-check text-success fs-4 me-3"></i>
                  <div>
                    <h6 className="mb-0 fw-bold">{t('prevention')}</h6>
                    <small className="text-muted">{t('prevention_desc')}</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="bi bi-hospital text-info fs-4 me-3"></i>
                  <div>
                    <h6 className="mb-0 fw-bold">{t('hospitals')}</h6>
                    <small className="text-muted">{t('hospitals_desc')}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* The widget itself is rendered here for this specific page, but it's typically injected via App.jsx globally */}
      <ChatbotWidget />
    </div>
  );
};

export default ChatbotPage;
