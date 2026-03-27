import React from "react";

// =========================================================
// INTERVIEW TIP: Component Capitalization
// In React, custom components MUST start with a Capital letter!
// If you name it `support`, React thinks you are trying to make a 
// standard HTML element like `<div>` instead of a custom component.
// We must name it `Support` so React renders it as `<Support />`.
// =========================================================
export default function Support() {
    return (
        // Components should also return elements wrapped in JSX!
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>Contact for Help</h1>
            <p>Please email support@myapp.com or call 1-800-MY-APP.</p>
        </div>
    );
}