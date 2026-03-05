import React from 'react';

interface ImageDisplayProps {
  src: string | undefined;
  alt: string | undefined;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ src, alt }) => {
  return <img src={src} alt={alt} className="img-fluid d-block mx-auto" />;
};

export default ImageDisplay;
