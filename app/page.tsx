import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-6 md:px-12 fixed w-full z-10">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-blue-700">my law firm</div>
          <ul className="hidden md:flex space-x-8">
            <li><a href="#hero" className="text-gray-700 hover:text-blue-700 font-medium transition duration-300">Home</a></li>
            <li><a href="#about" className="text-gray-700 hover:text-blue-700 font-medium transition duration-300">About Us</a></li>
            <li><a href="#services" className="text-gray-700 hover:text-blue-700 font-medium transition duration-300">Services</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium transition duration-300">Contact</a></li>
          </ul>
          <button className="md:hidden text-gray-700 hover:text-blue-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </nav>
      </header>

      <main className="pt-20"> {/* Adjust padding to account for fixed header */}
        {/* Hero Section */}
        <section id="hero" className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] bg-cover bg-center" style={{ backgroundImage: "url('/law-firm-hero.jpg')" }}>
          <div className="absolute inset-0 bg-gray-900 bg-opacity-70 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 animate-fadeInUp">
              my law firm
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-8 animate-fadeInUp delay-200">
              Your Trusted Legal Partner for Navigating Complex Challenges.
            </p>
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 animate-fadeInUp delay-400"
            >
              Schedule a Consultation
            </a>
          </div>
          {/* Optional: Add a placeholder image if using Next/Image */}
          {/* <Image src="/law-firm-hero.jpg" alt="Law firm building" layout="fill" objectFit="cover" quality={90} className="z-0" /> */}
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:flex lg:items-center lg:space-x-12">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <Image
                src="/law-firm-about.jpg"
                alt="Lawyers discussing"
                width={700}
                height={500}
                objectFit="cover"
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 border-b-4 border-blue-600 pb-2 inline-block">
                About my law firm
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At my law firm, we are dedicated to providing exceptional legal representation with a client-centric approach. With years of combined experience across various legal disciplines, our team of skilled attorneys is committed to achieving the best possible outcomes for our clients.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We believe in clear communication, transparent processes, and unwavering dedication. Our mission is to protect your interests, uphold justice, and guide you through complex legal challenges with expertise and integrity. Your peace of mind is our priority.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24 bg-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-12 border-b-4 border-blue-600 pb-2 inline-block mx-auto block w-fit">
              Our Legal Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Service Card 1 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Litigation & Dispute Resolution</h3>
                <p className="text-gray-700 leading-relaxed">
                  Expert representation in court and alternative dispute resolution methods to protect your rights and achieve favorable outcomes. We handle civil disputes, commercial litigation, and more.
                </p>
              </div>

              {/* Service Card 2 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Corporate & Business Law</h3>
                <p className="text-gray-700 leading-relaxed">
                  Comprehensive legal advice for businesses, from formation and contract drafting to mergers, acquisitions, and regulatory compliance, ensuring your business thrives legally.
                </p>
              </div>

              {/* Service Card 3 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Real Estate Law</h3>
                <p className="text-gray-700 leading-relaxed">
                  Guidance through all aspects of real estate transactions, including property disputes, purchases, sales, leasing, and development, for both individuals and corporations.
                </p>
              </div>

              {/* Service Card 4 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Family Law</h3>
                <p className="text-gray-700 leading-relaxed">
                  Sensitive and effective representation in family matters such as divorce, child custody, spousal support, and prenuptial agreements, focusing on compassionate solutions.
                </p>
              </div>

              {/* Service Card 5 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Estate Planning & Probate</h3>
                <p className="text-gray-700 leading-relaxed">
                  Assistance with wills, trusts, probate, and estate administration to ensure your legacy is protected and your loved ones are provided for according to your wishes.
                </p>
              </div>

              {/* Service Card 6 */}
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h3>
                <p className="text-gray-700 leading-relaxed">
                  Protecting your creations and innovations through copyright, trademark, and patent law, offering counsel on registration, enforcement, and licensing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-12 border-b-4 border-blue-600 pb-2 inline-block mx-auto block w-fit">
              Contact Us
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-gray-50 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 text-sm font-medium mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="bg-blue-700 text-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-6">Our Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <p className="text-lg">123 Legal Avenue, Suite 100, Lawton, LA 54321</p>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    <p className="text-lg">+1 (555) 123-4567</p>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13h9V5a2 2 0 00-2-2H3a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                    <p className="text-lg">info@mylawfirm.com</p>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <div>
                      <p className="text-lg font-semibold">Business Hours:</p>
                      <p className="text-md">Monday - Friday: 9:00 AM - 5:00 PM</p>
                      <p className="text-md">Saturday - Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center md:flex md:justify-between md:items-center">
          <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} my law firm. All rights reserved.</p>
          <ul className="flex justify-center space-x-6">
            <li><a href="#about" className="hover:text-blue-500 transition duration-300">About</a></li>
            <li><a href="#services" className="hover:text-blue-500 transition duration-300">Services</a></li>
            <li><a href="#contact" className="hover:text-blue-500 transition duration-300">Contact</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}