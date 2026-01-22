import React from 'react';

interface GreetingProps {
    name: string;
}

const Greeting: React.FC<GreetingProps> = ({ name }) => {
    return (
        <div className="card greeting">
            <h2>Hello, <span className="highlight">{name}</span>!</h2>
            <p className="description">
                This functional component is now powered by TypeScript and modern CSS.
            </p>
        </div>
    );
};

export default Greeting;
