import React from "react";

// (basic green tick component)
function GreenTick(){
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="tick-icon">
            <path d="M20 6L9 17L4 12" stroke="#3bb54a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
}

export default GreenTick;