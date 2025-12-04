
const Footer = () => {
  return (
    <footer className="bg-[#2c3e50] text-white px-6 py-12">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:gap-12 gap-10">
        {/* Company Section */}
        <div className="flex-1 min-w-[250px]">
          <h2 className="text-2xl font-bold mb-2 marriweather">FamTasker</h2>
          <p className="text-gray-300 mb-4 work-sans">
            We provide the best task management solutions for individuals and teams.
          </p>
          {/* <div className="flex space-x-3">
            <img src="/logo1.png" alt="Logo 1" className="w-10 h-10"/>
            <img src="/logo2.png" alt="Logo 2" className="w-10 h-10"/>
            <img src="/logo3.png" alt="Logo 3" className="w-10 h-10"/>
          </div> */}
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[150px] work-sans">
          <h3 className="font-semibold mb-2 marriweather">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/features" className="hover:underline">Features</a></li>
            <li><a href="/pricing" className="hover:underline">Pricing</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Information Links */}
        <div className="flex-1 min-w-[150px] work-sans">
          <h3 className="font-semibold mb-2 marriweather">Information</h3>
          <ul className="space-y-2">
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/blog" className="hover:underline">Blog</a></li>
            <li><a href="/faq" className="hover:underline">FAQ</a></li>
            <li><a href="/support" className="hover:underline">Support</a></li>
          </ul>
        </div>

        {/* Download App */}
        {/* <div className="flex-1 min-w-[200px]">
          <h3 className="font-semibold mb-2 marriweather">Download App</h3>
          <div className="flex flex-col md:flex-row gap-3">
            <a href="https://play.google.com/store">
              <img src="/playstore.png" alt="Play Store" className="w-36"/>
            </a>
            <a href="https://www.apple.com/app-store/">
              <img src="/appstore.png" alt="App Store" className="w-36"/>
            </a>
          </div>
        </div> */}
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center">
        <hr className="border-gray-600 mb-4"/>
        <p className="text-gray-400">All rights reserved. 2025 FamTasker.</p>
      </div>

      <div className="mt-10 text-center">
        <hr className="border-gray-600 mb-4"/>
        <p className="text-gray-100">Developed with ❤ by <a className="underline" href="https://mail.google.com/mail/?view=cm&fs=1&to=nevoratechnologies@gmail.com&su=Website%2FApp+Project+Inquiry&body=Hi%2C+I%27m+interested+in+getting+a+website+or+app+developed.+Please+share+more+details.
"> Nevora Technologies </a>(Website and Mobile App Development Agency)</p>
      </div>
    </footer>
  );
};

export default Footer;
