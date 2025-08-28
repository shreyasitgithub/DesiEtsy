import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      marginTop: '40px',
      padding: '20px',
      textAlign: 'center',
      background: '#251d1dff',
      color: '#555',
      borderTop: '1px solid #ddd',
      fontSize: '15px'
    }}>
      &copy; {new Date().getFullYear()} DesiEtsy | All rights reserved
    </footer>
  );
};

export default Footer;
