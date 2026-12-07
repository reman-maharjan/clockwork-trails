import React from "react";

const TextContent = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 sm:px-2 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-primary-900 mb-8">
                About Clockwork Nepal
            </h1>
            <div className="space-y-6 text-lg text-primary-800 leading-relaxed">
                <p>
                    Clockwork Nepal is a dynamic IT services and solutions provider based in Kathmandu, Nepal. 
                    We specialize in delivering high-quality, cost-effective technology solutions to businesses 
                    worldwide, helping them streamline operations, enhance productivity, and achieve their 
                    digital transformation goals.
                </p>

                <div className="bg-primary-50 border-l-4 border-primary-500 pl-4 py-2">
                    <p className="italic">
                        &quot;We believe that technology should be a seamless extension of your business vision. 
                        Our mission is to provide reliable, scalable, and innovative IT solutions that empower 
                        our clients to thrive in the digital age.&quot;
                    </p>
                </div>

                <p>
                    With a team of experienced professionals and a commitment to excellence, Clockwork Nepal 
                    has built a reputation for reliability, technical expertise, and exceptional customer 
                    service. Whether you need custom software development, mobile app development, web 
                    solutions, cloud services, or IT consulting, we have the skills and experience to 
                    deliver results that matter.
                </p>

                <p>
                    At Clockwork Nepal, we work closely with our clients to understand their unique 
                    challenges and goals. Our agile approach ensures that we deliver solutions that are 
                    tailored to their specific needs, delivered on time, and within budget. We are passionate 
                    about technology and committed to helping our clients succeed in an increasingly digital world.
                </p>
            </div>
        </div>
    );
};

export default TextContent;