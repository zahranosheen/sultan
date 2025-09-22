export default function SinglePage() {
  return (
    <div className="text-center">
      {/* Home Section */}
      <section className="py-20 bg-gray-100" id="home">
        <h1 className="text-4xl font-bold mb-4">Welcome to Shoe Style</h1>
        <p className="text-lg mb-6">
          Step into comfort and fashion with our premium shoe collection.
        </p>
        <img
          src="shoes.jpg"
          alt="Shoes"
          className="mx-auto rounded-lg shadow-lg w-80"
        />
      </section>

      {/* About Section */}
      <section className="py-20" id="about">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="max-w-2xl mx-auto text-lg">
          At <span className="font-semibold">Shoe Style</span>, we provide
          high-quality, stylish, and comfortable shoes for every occasion. From
          running shoes to formal wear, our collection is made to keep you
          fashionable and confident every step of the way.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-100" id="contact">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <form className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 border rounded"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-2 border rounded"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
