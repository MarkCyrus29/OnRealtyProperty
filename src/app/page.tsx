import {
  Shield,
  Clock,
  CreditCard,
  Bell,
  CheckCircle2,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      icon: CreditCard,
      title: "Easy Payments",
      description:
        "Process rent payments securely with multiple payment options including credit cards and bank transfers.",
    },
    {
      icon: Clock,
      title: "Automatic Billing",
      description:
        "Set up recurring payments and never worry about missing rent deadlines again.",
    },
    {
      icon: Bell,
      title: "Payment Reminders",
      description:
        "Receive timely notifications before payment due dates to stay on top of your obligations.",
    },
    {
      icon: Shield,
      title: "Secure & Protected",
      description:
        "Bank-level encryption ensures your financial information is always safe and protected.",
    },
    {
      icon: CheckCircle2,
      title: "Instant Confirmation",
      description:
        "Get immediate payment confirmations and digital receipts for your records.",
    },
  ];

  const benefits = [
    "No hidden fees or surprise charges",
    "Instant payment processing",
    "Digital receipts and payment history",
    "Multiple payment methods accepted",
    "Secure data encryption",
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600/10 to-teal-600/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Section */}
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full">
                Property Payment Solutions
              </div>
              <h1 className="text-slate-900! mb-6">
                Modern Property Payment Management
              </h1>
              <p className="text-slate-600 mb-8">
                Simplify your rental payments with OnRealtyProperty. Our secure
                platform makes it easy to pay rent, manage automatic payments,
                and keep track of your payment history all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#features"
                  className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Learn More
                </a>
                <a
                  href="#footer"
                  className="px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-500 rounded-2xl transform rotate-3" />
              <div className="relative rounded-2xl shadow-2xl overflow-hidden w-full h-[400px]">
                <Image
                  src="https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjE5NzI3ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern apartment building"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div
        id="features"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">Why Choose OnRealtyProperty?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We provide a comprehensive payment solution designed specifically
            for modern property management and tenants.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md border border-slate-100 hover:border-emerald-600 transition-all "
            >
              <div className="inline-flex p-3 bg-emerald-100 rounded-lg mb-4">
                <feature.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-linear-to-br from-emerald-600 to-teal-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="text-white! mb-6">
                Everything You Need for Seamless Payments
              </h2>
              <p className="text-emerald-100 mb-8">
                Our platform is built with both property managers and tenants in
                mind, providing a hassle-free payment experience that saves time
                and reduces stress.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0 mt-0.5" />
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Content */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-2xl transform -rotate-3" />
              <div className="relative rounded-2xl shadow-2xl overflow-hidden w-full h-[400px]">
                <Image
                  src="https://images.unsplash.com/photo-1654175868733-6e60cc6f9ff4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcm9wZXJ0eSUyMHJlYWwlMjBlc3RhdGV8ZW58MXx8fHwxNzYyMDg0MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Luxury property"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-linear-to-br from-slate-900 to-slate-800 rounded-2xl p-12 text-center">
          <h2 className="text-white! mb-4">Ready to Get Started?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied tenants and property managers who trust
            OnRealtyProperty for their payment needs.
          </p>
          <Link
            href={"/online-payment"}
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Start Making Payments
          </Link>
        </div>
      </div>
    </div>
  );
}
