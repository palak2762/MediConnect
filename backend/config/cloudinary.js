import { v2 as cloudinary } from "cloudinary";

const connectCloudinary = () => {
    cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY,
    debug: true
});

//     console.log("Cloudinary Name:", process.env.CLOUDINARY_NAME);
//     console.log("API Key Loaded:", !!process.env.CLOUDINARY_API_KEY);
//     console.log("Secret Loaded:", !!process.env.CLOUDINARY_SECRET_KEY);

//     cloudinary.api.ping()
//         .then(result => console.log("Cloudinary connected:", result))
//         .catch(error => console.log("Cloudinary error:", error));

//         cloudinary.uploader.upload(
//     "https://res.cloudinary.com/demo/image/upload/sample.jpg",
//     { resource_type: "image" }
// )
// .then(result => console.log("TEST UPLOAD SUCCESS:", result.secure_url))
// .catch(error => console.log("TEST UPLOAD FAILED:", error));
};

export default connectCloudinary;