
import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthContext";

const services = [
  {
    number: "01",
    title: "Find Specialists",
    description:
      "Connect with experienced doctors across multiple medical specialties.",
  },
  {
    number: "02",
    title: "Easy Appointments",
    description:
      "Schedule your medical appointments through a simple booking process.",
  },
  {
    number: "03",
    title: "Patient Care",
    description:
      "Access your appointments and manage your healthcare journey in one place.",
  },
  {
    number: "04",
    title: "Trusted Doctors",
    description:
      "Explore doctor profiles, qualifications and professional experience.",
  },
];

const specialties = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Dermatology",
  "Pediatrics",
  "General Medicine",
];

export default function HomePage() {
  const { user } = useAuth();

  const isPatient = user?.role === "patient";
  const isDoctor = user?.role === "doctor";
  const isLoggedIn = Boolean(user);

  const dashboardPath = isDoctor
    ? "/doctor-dashboard"
    : "/patient-dashboard";

  return (
    <main className="overflow-hidden bg-white text-gray-900">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

          <div>
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Your Health, Our Priority
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Quality Healthcare,
              <span className="block text-blue-600">
                Made Simple.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Take control of your health with MedCare. Discover
              experienced doctors, explore medical specialties and
              schedule your appointments with ease.
            </p>

            {/* ROLE BASED HERO BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">

              {isPatient && (
                <>
                  <Link
                    to="/doctors"
                    className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                  >
                    Find Doctors →
                  </Link>

                  <Link
                    to="/patient-dashboard"
                    className="rounded-xl border border-gray-300 bg-white px-7 py-4 text-sm font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
                  >
                    My Dashboard
                  </Link>
                </>
              )}

              {isDoctor && (
                <Link
                  to="/doctor-dashboard"
                  className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  Doctor Dashboard →
                </Link>
              )}

              {!isLoggedIn && (
                <>
                  <Link
                    to="/doctors"
                    className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                  >
                    Book an Appointment →
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-xl border border-gray-300 bg-white px-7 py-4 text-sm font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
                  >
                    Create Account
                  </Link>
                </>
              )}

            </div>

            <div className="mt-10 flex flex-wrap gap-8 border-t border-gray-200 pt-7">
              <div>
                <p className="text-2xl font-bold text-gray-900">24/7</p>
                <p className="mt-1 text-sm text-gray-500">
                  Online Access
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-gray-900">Easy</p>
                <p className="mt-1 text-sm text-gray-500">
                  Appointment Booking
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-gray-900">Care</p>
                <p className="mt-1 text-sm text-gray-500">
                  Patient Focused
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-3 shadow-2xl shadow-blue-900/10">
              <img
                src="https://projektowanie-wnetrz.com/grafika/blog/158_strefa_wejsciowa_recepcja_przychodni.jpg"
                alt="Modern hospital clinic reception"
                className="h-[420px] w-full rounded-[1.5rem] object-cover"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/50 bg-white/95 p-5 shadow-lg backdrop-blur">
                <p className="text-sm font-bold text-blue-600">
                  Welcome to MedCare
                </p>

                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  Your Health, Our Priority.
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  Discover doctors and manage your appointments easily.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Healthcare Designed Around You
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Everything you need to manage your healthcare
              journey, conveniently available through MedCare.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <span className="text-sm font-bold tracking-widest text-blue-600">
                  {service.number}
                </span>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SPECIALTIES SECTION */}
      <section className="bg-gray-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Medical Specialties
              </span>

              <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                Find Care for Every Need
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-gray-600">
                Explore different medical specialties and find
                the right healthcare professional for your needs.
              </p>
            </div>

            <Link
              to={isDoctor ? "/doctor-dashboard" : "/doctors"}
              className="font-semibold text-blue-600 transition hover:text-blue-800"
            >
              {isDoctor ? "My Dashboard →" : "Explore Doctors →"}
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {specialties.map((specialty, index) => (
              <div
                key={specialty}
                className="rounded-xl border border-gray-200 bg-white p-5 text-center transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-4 text-sm font-semibold text-gray-800">
                  {specialty}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY MEDCARE */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Why Choose MedCare
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Making Healthcare More Accessible
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              We believe accessing healthcare should be simple.
              MedCare brings essential appointment and doctor
              discovery services together in one convenient platform.
            </p>

            <div className="mt-9 space-y-6">
              {[
                "Simple and convenient appointment booking",
                "Detailed doctor profiles and information",
                "Easy access to patient appointment records",
                "A user-friendly healthcare experience",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    ✓
                  </span>

                  <p className="text-sm leading-6 text-gray-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-600 p-8 text-white shadow-xl shadow-blue-900/10 sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
              MedCare Healthcare Platform
            </p>

            <h3 className="mt-7 text-3xl font-bold leading-snug sm:text-4xl">
              Your Health Deserves Attention.
            </h3>

            <p className="mt-6 leading-8 text-blue-50">
              Find the right doctor, manage your appointments
              and take a more active role in your healthcare.
            </p>

            <Link
              to={
                isPatient
                  ? "/doctors"
                  : isDoctor
                    ? "/doctor-dashboard"
                    : "/register"
              }
              className="mt-9 inline-flex rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              {isPatient
                ? "Find Doctors →"
                : isDoctor
                  ? "Go to Dashboard →"
                  : "Get Started →"}
            </Link>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {isPatient
              ? "Ready to Find Your Doctor?"
              : isDoctor
                ? "Manage Your Healthcare Services"
                : "Take the First Step Towards Better Health"}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
            {isPatient
              ? "Explore doctors and schedule your next appointment with MedCare."
              : isDoctor
                ? "Access your doctor dashboard and manage your appointments."
                : "Create your MedCare account and make managing your healthcare appointments easier."}
          </p>

          <Link
            to={
              isPatient
                ? "/doctors"
                : isDoctor
                  ? "/doctor-dashboard"
                  : "/register"
            }
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            {isPatient
              ? "Find Doctors →"
              : isDoctor
                ? "Go to Dashboard →"
                : "Create Your Account →"}
          </Link>

        </div>
      </section>

    </main>
  );
}
