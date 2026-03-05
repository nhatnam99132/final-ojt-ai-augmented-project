import React from 'react';
import ImageDisplay from './components/ImageDisplay'
import homeImage from '../../assets/images/home-image.jpg';
import LoginForm from '../../components/forms/LoginForm';

const HomePage: React.FC = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <ImageDisplay src={homeImage} alt = 'Home Image'/>
      <LoginForm />
    </div>
  );
};

export default HomePage;
