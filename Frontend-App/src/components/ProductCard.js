import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, frontOnly = false }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const cardRef = React.useRef(null);
  const visibilityTimer = React.useRef(null);
  const wasVisible = React.useRef(false);

  const isHome = window.location.pathname === '/';
  const isNewShirt = [7, 8, 9].includes(Number(product.id));
  const frontCropStyle = frontOnly ? {
    width: isNewShirt ? '180%' : '200%',
    height: 'auto',
    maxWidth: 'none',
    maxHeight: 'none',
    left: 0,
    top: isNewShirt ? 0 : '-8%',
    transform: 'none',
    objectFit: 'contain',
  } : null;
  const hasAlternateImage = Boolean(product.hoverImage || product.cardImage);
  const productSlug = product.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  React.useEffect(() => {
    const supportsTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (!isHome || !hasAlternateImage || !supportsTouch || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const card = cardRef.current;
    if (!card) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      const isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.65;

      if (isVisible && !wasVisible.current) {
        wasVisible.current = true;
        visibilityTimer.current = window.setTimeout(() => setIsHovered(true), 1000);
      } else if (!isVisible && wasVisible.current) {
        wasVisible.current = false;
        window.clearTimeout(visibilityTimer.current);
        setIsHovered(false);
      }
    }, { threshold: [0, 0.65] });

    observer.observe(card);

    return () => {
      observer.disconnect();
      window.clearTimeout(visibilityTimer.current);
      wasVisible.current = false;
    };
  }, [hasAlternateImage, isHome, product.cardImage, product.hoverImage]);

  return (
    <div className="product-card" ref={cardRef}>
      <Link to={`/${productSlug}`} className="product-card-link">
        <div 
          className={`product-image-container${isHovered && isHome ? ' hovered' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <span className="hover-tag">COMPRAR MAIS, PAGAR MENOS</span>
          <img
            src={product.image}
            alt={product.name}
            className={`product-image product-image-default${frontOnly ? ' product-image-front-only' : ''}${isHovered && isHome && (product.hoverImage || product.cardImage) ? ' hide' : ''}`}
            style={frontOnly ? frontCropStyle : product.imageScale ? { transform: `translate(-50%, -50%) scale(${product.imageScale})` } : {}}
          />
          {(product.hoverImage || product.cardImage) && isHome && (
            <img
              src={product.hoverImage || product.cardImage}
              alt={`${product.name} hover`}
              className={`product-image product-image-hover${isHovered && isHome ? ' show' : ''}${isNewShirt ? ' model-photo-hover' : ''}`}
              style={isNewShirt ? { transform: 'translate(-50%, -50%) scale(1)' } : product.imageScale ? { transform: `translate(-50%, -50%) scale(${product.imageScale})` } : {}}
            />
          )}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name.toUpperCase()}</h3>
          <div className="product-price-container">
            <span className="product-price">R${product.price}</span>
            {product.oldPrice && product.oldPrice !== '' && (
              <span className="product-old-price">R${product.oldPrice}</span>
            )}
          </div>
          <button className="btn-comprar">COMPRAR</button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
