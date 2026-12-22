
import React from 'react';

function PageLayout({ title, description, children }) {
    return (
        <main className="page-container">
            <div className="page-heading">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>

            <div className="page-content">
                {children}
            </div>
        </main>
    );
}

export default PageLayout;
