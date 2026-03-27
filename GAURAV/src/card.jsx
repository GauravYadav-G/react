import React from 'react';

export default function Card({ title, subtitle, description, imageUrl, step }) {
    return (
        <article className="card">
            <section className="card-content">
                <div className="indicator-wrapper">
                    {/* Loop over 3 digits to create the dots, determining which is "active" */}
                    {[1, 2,].map((num) => (
                        <div
                            key={num}
                            className={`indicator ${step === num ? 'active' : ''}`}
                        ></div>
                    ))}
                </div>

                <h1 className="card-title">{title}</h1>
                <h2 className="card-subtitle">{subtitle}</h2>
                <p className="card-description">{description}</p>

                <button className="card-button">
                    <span className="dots">••</span>
                    <span className="arrow-1">›</span>
                    <span className="arrow-2">›</span>

                </button>
            </section>

            {/* 
        This div grows to take up the remaining space using 'flex-grow: 1'
        The image inside it is object-fitted to cover the space perfectly.
      */}
            <div className="card-image-wrapper">
                <img src={imageUrl} alt={title} className="card-image" />
            </div>
        </article>
    );
}