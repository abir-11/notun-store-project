/** @type {import('next').NextConfig} */
const nextConfig = {
 images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // ভবিষ্যতে যদি অন্য কোনো ওয়েবসাইটের ইমেজ লিংক ব্যবহার করেন, 
      // তাহলে কমা দিয়ে সেটার ডোমেইনও এখানে বসিয়ে দিতে হবে।
    ],
  },
};

export default nextConfig;
