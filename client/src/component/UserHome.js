import React from "react";
import { Link } from "react-router-dom";

function UserHome(props) {
  return (
    <div>
      <div className="container-main">
        {/* Election Header */}
        <div className="container-item center-items success">
          <div style={{textAlign: 'center'}}>
            <i className="fas fa-vote-yea" style={{fontSize: '3rem', color: 'var(--success-text)', marginBottom: '1rem'}}></i>
            <h1 style={{color: 'var(--success-text)', marginBottom: '0.5rem'}}>{props.el.electionTitle}</h1>
            <p style={{color: 'var(--success-text)', fontSize: '1.2rem', marginBottom: '1.5rem'}}>{props.el.organizationTitle}</p>
            <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
              <Link to="/Registration" className="btn btn-primary" style={{textDecoration: 'none'}}>
                <i className="fas fa-user-plus"></i>
                Register to Vote
              </Link>
              <Link to="/Voting" className="btn btn-success" style={{textDecoration: 'none'}}>
                <i className="fas fa-vote-yea"></i>
                Cast Your Vote
              </Link>
            </div>
          </div>
        </div>

        {/* Election Information */}
        <div className="container-item info">
          <h3 style={{color: 'var(--info-text)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <i className="fas fa-info-circle"></i>
            Election Information
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem'}}>
            <div>
              <strong style={{color: 'var(--info-text)'}}>Election Administrator:</strong>
              <p style={{color: 'var(--info-text)', margin: '0.5rem 0'}}>{props.el.adminName}</p>
              <small style={{color: 'var(--text-muted)'}}>{props.el.adminTitle}</small>
            </div>
            <div>
              <strong style={{color: 'var(--info-text)'}}>Contact Information:</strong>
              <p style={{color: 'var(--info-text)', margin: '0.5rem 0'}}>{props.el.adminEmail}</p>
            </div>
          </div>
        </div>

        {/* Quick Rules */}
        <div className="container-item attention">
          <h3 style={{color: 'var(--attention-text)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <i className="fas fa-exclamation-triangle"></i>
            Important Voting Rules
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <i className="fas fa-user-check" style={{color: 'var(--attention-text)'}}></i>
              <span style={{color: 'var(--attention-text)'}}>Register first to vote</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <i className="fas fa-shield-alt" style={{color: 'var(--attention-text)'}}></i>
              <span style={{color: 'var(--attention-text)'}}>One vote per person</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <i className="fas fa-lock" style={{color: 'var(--attention-text)'}}></i>
              <span style={{color: 'var(--attention-text)'}}>Vote cannot be changed</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <i className="fas fa-clock" style={{color: 'var(--attention-text)'}}></i>
              <span style={{color: 'var(--attention-text)'}}>Vote before election ends</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHome;
