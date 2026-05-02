import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

const li = { marginBottom: 10, lineHeight: 1.8 };

export default function PageScopeOfWork() {
  return (
    <>
      {/* Page 6 */}
      <div className="pdf-page">
        <PdfHeader />
        <div className="pdf-body" style={{ fontSize: 12.5 }}>
          <h2 style={{ fontSize: 17, fontWeight: 900, color: '#1B3A5C', marginBottom: 8 }}>Scope of Work</h2>

          <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>Feasibility Study:</h3>
          <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 12 }}>
            At SS SOLAR SOLUTIONS, a successful solar installation begins with meticulous planning. Our feasibility study is designed to lay a rock-solid foundation for your project through three critical steps:
          </p>
          <ol style={{ paddingLeft: 20, lineHeight: 1.9, marginBottom: 16 }}>
            <li style={li}><strong>Expert Site Survey & Solar Assessment</strong> — Our specialized team conducts a thorough, on-site evaluation of your property to determine its solar potential. We take precise measurements of your available roof or ground space and assess environmental factors to identify the optimal placement for photovoltaic (PV) modules.</li>
            <li style={li}><strong>Electrical Infrastructure Analysis</strong> — To guarantee a flawless and safe integration, we perform an in-depth examination of your facility's existing electrical layout. Our engineers assess your current infrastructure to identify any necessary upgrades or modifications.</li>
            <li style={li}><strong>Streamlined Regulatory Approvals</strong> — Navigating solar regulations and permits can be complex, so we handle the heavy lifting for you. SS SOLAR SOLUTIONS manages the entire application and approval process with all relevant local authorities and grid operators.</li>
          </ol>

          <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>Precision Engineering & Design</h3>
          <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 12 }}>
            Following a successful feasibility study, the engineering team at SS SOLAR SOLUTIONS transitions into the critical design phase. Our objective is to engineer a bespoke solar architecture that maximizes both energy production and your financial returns.
          </p>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
            <li style={li}><strong>Advanced System Optimization for Maximum ROI</strong> — Our experts meticulously configure your system to extract the maximum possible energy yield from your specific site. Through advanced energy modelling, precise panel orientation, and optimized component selection.</li>
            <li style={li}><strong>Custom Structural & Mounting Engineering</strong> — A resilient solar power plant requires a rock-solid foundation. Our design phase includes the complete structural engineering of the mounting systems and necessary civil works.</li>
          </ul>
        </div>
        <PdfFooter />
      </div>

      {/* Page 7 */}
      <div className="pdf-page">
        <PdfHeader />
        <div className="pdf-body" style={{ fontSize: 12.5 }}>
          <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>Flawless Execution & Installation</h3>
          <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 12 }}>
            With the engineering blueprints finalized, the expert field teams at SS SOLAR SOLUTIONS mobilize to bring your solar project to life. Our installation process is governed by strict quality control and safety standards.
          </p>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
            <li style={li}><strong>Seamless Registration & Subsidy Management</strong> — We manage all essential documentation required to officially register your solar power plant and actively help you secure any applicable solar subsidies.</li>
            <li style={li}><strong>Precision Mounting & Structural Assembly</strong> — Our on-site work commences with the construction of the custom-engineered mounting structures, guaranteeing unshakable stability at optimal tilt and orientation.</li>
            <li style={li}><strong>Advanced PV Module Integration & Cabling</strong> — Our certified technicians securely mount your high-efficiency PV modules and execute meticulous cabling protocols to connect solar arrays to inverters.</li>
            <li style={li}><strong>Comprehensive Electrical Protection Systems</strong> — SS SOLAR SOLUTIONS integrates top-tier safeguard mechanisms including Surge Protection Devices (SPDs), robust grounding systems, and specialized lightning arrestors.</li>
            <li style={li}><strong>Inverter Synchronization & Grid Connection</strong> — The final stage involves connecting the state-of-the-art inverters to your facility's electrical network with precise termination and synchronization at the main distribution panel.</li>
          </ul>
        </div>
        <PdfFooter />
      </div>
    </>
  );
}
