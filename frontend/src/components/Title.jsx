// import React from "react"
// function Title({ text1, text2 }) {
//     return (
//         <h2 className=" gabriela-regular text-3xl sm:text-4xl tracking-tight mb-4 text-gray-900 leading-tight ">
            
//             {/* Primary Text (High Impact, Neutral) */}
//             <span 
//                 className="block uppercase"
//             >
//                 {text1}
//             </span>
            
//             {/* Secondary Text (Subtle, Lighter Weight) */}
//             <span 
//                 className="block text-gray-500 mt-1 font-light"
//             >
//                 {text2}
//             </span>
//         </h2>
//     );
// }

// export default Title;
import React from "react";

function Title({ text1, text2 }) {
    return (
        <div className="mb-6">
            
            {/* Main Title */}
            <h2
                className="
                    text-2xl sm:text-3xl 
                    font-semibold 
                    text-gray-800 
                    tracking-tight
                    font-[Inter]
                "
            >
                {text1}
            </h2>

            {/* Subtitle */}
            {text2 && (
                <p
                    className="
                        text-gray-500 
                        text-sm sm:text-base 
                        mt-1 
                        font-normal
                        font-[Inter]
                    "
                >
                    {text2}
                </p>
            )}
        </div>
    );
}

export default Title;
