export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-12">
        Contact <span className="text-brand-gold">Us</span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold text-black mb-6">Get in Touch</h2>
          <div className="space-y-6 text-gray-600">
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Location</h3>
              <p>83 Terry Fox Drive, Unit 2</p>
              <p>Kingston, Ontario K7M 8N4</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Contact Info</h3>
              <p>
                <a href="mailto:service@digigraphics.ca" className="hover:text-brand-gold transition-colors">
                  service@digigraphics.ca
                </a>
              </p>
              <p>
                <a href="tel:613-548-4546" className="hover:text-brand-gold transition-colors">
                  613-548-4546
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold text-black mb-6">Hours of Operation</h2>
          <div className="space-y-4 text-gray-600">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="font-medium text-gray-800">Monday - Thursday</span>
              <span>8:00am to 5:00pm</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="font-medium text-gray-800">Friday</span>
              <span>8:00am to 1:00pm</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="font-medium text-gray-800">Saturday & Sunday</span>
              <span className="text-gray-400">Closed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
