import { Link } from 'react-router-dom';
import '../css/home.css';
import { useEffect, useState } from 'react';

export default function Hero() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                fetch('/api/reviews')  
                    .then(res => {
                        if (!res.ok) {
                            throw new Error("Network response was not ok");
                        }
                        return res.json();
                    })
                    .then(data => {

                        setReviews(data.slice(0, 5)); 
                    });
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
            }
        };

        fetchReviews();
    }, []);

    const getStars = (rating) => {
        switch (rating) {
            case 1: return <span class="rating">★☆☆☆☆</span>;
            case 2: return <span class="rating">★★☆☆☆</span>;
            case 3: return <span class="rating">★★★☆☆</span>;
            case 4: return <span class="rating">★★★★☆</span>;
            case 5: return <span class="rating">★★★★★</span>;
            default: return <span class="rating">☆☆☆☆☆</span>;
        }
    };

    return (
        <main>
            <section class="hero">
                <div class="main">
                    <h1>Find Your Dream Home</h1>
                    <p>We specialize in helping you find the perfect property.</p>
                    <Link to="/property" className="btn">Start Your Search</Link>
                </div>
            </section>


            <section class="services">
                <h2>Our Services</h2>
                <div class="items">
                    <div class="service-card">
                        <img src={require('../images/2.jpg')} alt="Buying a home" />
                        <h3>Buying</h3>
                        <p>Let us guide you through the home buying process.</p>
                    </div>
                    <div class="service-card">
                        <img src={require('../images/3.jpg')} alt="Selling a home" />
                        <h3>Selling</h3>
                        <p>Get the most value for your property with our expertise.</p>
                    </div>
                    <div class="service-card">
                        <img src={require('../images/4.jpg')} alt="Renting a property" />
                        <h3>Renting</h3>
                        <p>Find your ideal rental property quickly and easily.</p>
                    </div>
                </div>
            </section>

            <section class="testimonials">
                <h2>Testimonials</h2>
                {reviews.map((rev, i) => (
                    <div key={i}>
                        <div class="testimonial" key={i}>
                            <p>"{rev.review_text}"</p>
                            <span>{getStars(rev.rating)}</span>
                            <span className='flex justify-end'>- {rev.user.name}</span>
                        </div>
                    </div>
                ))}

            </section>
        </main>
    );
}

