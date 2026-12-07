import React from 'react';

function Greeting({name}){
        return (
            <div>
                <h1>Hello, {name}!</h1>
                <p>This is a greeting from a class component.</p>
            </div>
        );
};

export default Greeting;