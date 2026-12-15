import React from 'react';

const TopBanner = () => {
  const content = (
    <div className="marquee-group">
      <span>SEM UNIFORME. SEM PERSONAGEM.  </span>
      <span>PEÇAS PRA RODAR. NÃO PRA POSAR.  </span>
      <span>NA RUA, NO CORPO.  </span>
      <span>SEM UNIFORME. SEM PERSONAGEM.  </span>
      <span>PEÇAS PRA RODAR. NÃO PRA POSAR.  </span>
      <span>NA RUA, NO CORPO.  </span>
      <span>SEM UNIFORME. SEM PERSONAGEM.  </span>
      <span>PEÇAS PRA RODAR. NÃO PRA POSAR.  </span>
      <span>NA RUA, NO CORPO.  </span>
    </div>
  );

  return (
    <div className="top-banner">
      <div className="marquee-content">
        {content}
        {content}
      </div>
    </div>
  );
};

export default TopBanner;
