import React from 'react';
import HeroSection from './HeroSection/page';
import CategorySlider from './CategorySlider/page';
import WeeklyHighlights from './WeeklyHighLights/page';
import BlogAndNews from './BlogAndNews/page';

const Home = () => {
    return (
        <div className=''>
           <HeroSection></HeroSection>
           <CategorySlider></CategorySlider>
           <WeeklyHighlights></WeeklyHighlights>
           <BlogAndNews></BlogAndNews>
        </div>
    );
};

export default Home;