import QRGenerator from "@/components/QRGenerator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <header className="pt-16 pb-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Beautiful{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              QR Code Generator
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create stunning, customizable QR codes for your business, events, or
            personal use. Free, fast, and no sign-up required.
          </p>
        </div>
      </header>

      {/* Main Generator */}
      <main className="px-4 pb-16">
        <QRGenerator />
      </main>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our QR Generator?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🎨"
              title="Fully Customizable"
              description="Choose your own colors to match your brand or style perfectly."
            />
            <FeatureCard
              icon="⚡"
              title="Instant Generation"
              description="See your QR code update in real-time as you type and customize."
            />
            <FeatureCard
              icon="📥"
              title="Multiple Formats"
              description="Download your QR code as PNG for web or SVG for print quality."
            />
            <FeatureCard
              icon="🔒"
              title="Privacy First"
              description="Your data never leaves your browser. We don't store anything."
            />
            <FeatureCard
              icon="💯"
              title="100% Free"
              description="No watermarks, no limits, no hidden fees. Just free QR codes."
            />
            <FeatureCard
              icon="✨"
              title="Premium Features"
              description="Add your logo to QR codes with our premium upgrade (coming soon)."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-500 text-sm">
        <p>
          Made with ❤️ • Free forever • No tracking
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
