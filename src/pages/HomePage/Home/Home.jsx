import React from 'react';
import Banner from '../Banner/Banner';
import Brands from '../Brands/Brands';
import Reviews from '../Reviews/Reviews';
import WhyChooseUs from '../WhyChooseUs/WhyChooseUs';
import HowItWorks from '../HowItWorks/HowItWorks';
import FaqSection from '../FaqSection';
import ServiceHighlights from '../ServiceHighlights';
import AppDownload from '../AppDownload';
import Container from '../../../Components/Container/Container';

const reviewsPromise = fetch('/reviews.json').then(res => res.json());

const Home = () => {
    return (
        <div>
            <Container>
            <Banner/>
            <Brands/>
            <Reviews reviewsPromise={reviewsPromise}/>
            <WhyChooseUs />
            <HowItWorks />
            <FaqSection />
            <ServiceHighlights />
            <AppDownload />
            </Container>
        </div>
    );
};

export default Home;