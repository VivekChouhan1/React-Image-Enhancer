import React, { useState } from 'react';

const ImageUpload = (props) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const ShowImageHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            props.UploadImageHandler(file);
        }
    };

    const preventDefaults = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragEnter = (e) => {
        preventDefaults(e);
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        preventDefaults(e);
        setIsDragging(false);
    };
    
    const handleDragOver = (e) => {
        preventDefaults(e);
    };

    const handleDrop = (e) => {
        preventDefaults(e);
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) {
            props.UploadImageHandler(file);
        }
    };

    return (
        <div className="bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 shadow-xl rounded-3xl p-8 w-full max-w-2xl mx-auto transform transition-all duration-300 hover:scale-[1.01]">
            <label
                htmlFor="fileInput"
                className={`relative flex flex-col items-center justify-center w-full h-64 border-4 rounded-2xl transition-all duration-300 ease-in-out cursor-pointer
                    ${isDragging 
                        ? 'border-blue-500 bg-blue-50 text-blue-800 scale-105 shadow-inner' 
                        : isHovering 
                            ? 'border-indigo-400 bg-indigo-50 text-indigo-700 shadow-md' 
                            : 'border-gray-300 bg-white text-gray-500'
                    }
                `}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
            >
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    onChange={ShowImageHandler}
                />
                
                {/* The "pointer-events-none" class is the key fix here */}
                <div className="flex flex-col items-center pointer-events-none">
                    <svg 
                        className={`w-16 h-16 mb-4 transition-all duration-300 ease-in-out 
                            ${isDragging ? 'text-blue-600 animate-bounce' : isHovering ? 'text-indigo-500' : 'text-gray-400'}`
                        }
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>

                    <p className="text-xl font-semibold mb-1">
                        {isDragging ? "Drop your image here!" : "Upload your image"}
                    </p>
                    <p className="text-sm font-medium">
                        {isDragging ? "Release to upload" : "Drag & drop or click to browse"}
                    </p>
                </div>

                {isDragging && (
                    <div className="absolute inset-0 bg-blue-200 opacity-20 rounded-2xl animate-pulse"></div>
                )}
            </label>
        </div>
    );
};

export default ImageUpload;