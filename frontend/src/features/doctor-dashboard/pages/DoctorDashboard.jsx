import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  Construction,
  Settings,
  UserRound,
  Users,
  Bell,
  X,
  CheckCircle2,
  Clock3,
  XCircle,
  RefreshCw,
} from "lucide-react";

import {
  getDoctorProfile,
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../../doctors/services/doctorApi";

export default function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [updatingAppointmentId, setUpdatingAppointmentId] =
    useState(null);

  const [showConstruction, setShowConstruction] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const doctorId = user?.id;

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!doctorId) {
        setError("Doctor information not found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [profileResponse, appointmentsResponse] =
          await Promise.all([
            getDoctorProfile(doctorId),
            getDoctorAppointments(doctorId),
          ]);

        setDoctor(profileResponse.doctor);
        setAppointments(appointmentsResponse.data || []);
      } catch (error) {
        console.error("Doctor dashboard error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load doctor dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [doctorId]);

  const doctorName = doctor?.name || user?.name || "Doctor";

  const upcomingAppointments = useMemo(() => {
    return appointments.filter(
      (appointment) => appointment.status === "upcoming"
    );
  }, [appointments]);

  const completedAppointments = useMemo(() => {
    return appointments.filter(
      (appointment) => appointment.status === "completed"
    );
  }, [appointments]);

  const cancelledAppointments = useMemo(() => {
    return appointments.filter(
      (appointment) => appointment.status === "cancelled"
    );
  }, [appointments]);

  const uniquePatients = useMemo(() => {
    const patientsMap = new Map();

    appointments.forEach((appointment) => {
      const patient = appointment.patientId;

      if (patient?._id) {
        patientsMap.set(patient._id, patient);
      }
    });

    return Array.from(patientsMap.values());
  }, [appointments]);

  const handleStatusUpdate = async (
    appointmentId,
    status
  ) => {
    try {
      setUpdatingAppointmentId(appointmentId);

      const response = await updateAppointmentStatus(
        appointmentId,
        status
      );

      const updatedAppointment = response.data;

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment._id === appointmentId
            ? updatedAppointment
            : appointment
        )
      );
    } catch (error) {
      console.error("Status update error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update appointment status."
      );
    } finally {
      setUpdatingAppointmentId(null);
    }
  };

  const handleFeatureClick = (featureName) => {
    if (
      featureName === "Appointments" ||
      featureName === "My Patients"
    ) {
      const sectionId =
        featureName === "Appointments"
          ? "appointments-section"
          : "patients-section";

      document
        .getElementById(sectionId)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

      return;
    }

    setSelectedFeature(featureName);
    setShowConstruction(true);
  };

  const refreshDashboard = async () => {
    if (!doctorId) return;

    try {
      setLoading(true);
      setError("");

      const [profileResponse, appointmentsResponse] =
        await Promise.all([
          getDoctorProfile(doctorId),
          getDoctorAppointments(doctorId),
        ]);

      setDoctor(profileResponse.doctor);
      setAppointments(appointmentsResponse.data || []);
    } catch (error) {
      console.error("Refresh error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to refresh dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-3 text-gray-600">
              <RefreshCw
                size={22}
                className="animate-spin"
              />
              <span>Loading doctor dashboard...</span>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, Dr. {doctorName}
            </h1>

            <p className="mt-2 text-gray-600">
              Manage your appointments, patients and other
              activities from your dashboard.
            </p>
          </div>

          <button
            type="button"
            onClick={refreshDashboard}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Doctor Information */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-blue-600">
              {doctor?.profileImage ? (
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={30} />
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Dr. {doctor?.name}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {doctor?.specialization || "Specialization not available"}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {doctor?.email}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Total Appointments
              </p>

              <CalendarDays
                size={22}
                className="text-blue-600"
              />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {appointments.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Upcoming
              </p>

              <Clock3
                size={22}
                className="text-yellow-600"
              />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {upcomingAppointments.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Completed
              </p>

              <CheckCircle2
                size={22}
                className="text-green-600"
              />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {completedAppointments.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                My Patients
              </p>

              <Users
                size={22}
                className="text-purple-600"
              />
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {uniquePatients.length}
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "My Profile",
              description:
                "View and manage your doctor profile",
              icon: UserRound,
            },
            {
              title: "Appointments",
              description:
                "Manage your upcoming appointments",
              icon: CalendarDays,
            },
            {
              title: "My Patients",
              description:
                "View patients who have appointments with you",
              icon: Users,
            },
            {
              title: "Prescriptions",
              description:
                "Create and manage prescriptions",
              icon: ClipboardList,
            },
            {
              title: "Notifications",
              description:
                "View your latest notifications",
              icon: Bell,
            },
            {
              title: "Settings",
              description:
                "Manage your account settings",
              icon: Settings,
            },
          ].map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.title}
                type="button"
                onClick={() =>
                  handleFeatureClick(feature.title)
                }
                className="group rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} />
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>

                <p className="mt-4 text-sm font-medium text-blue-600">
                  {feature.title === "Appointments" ||
                  feature.title === "My Patients"
                    ? "View →"
                    : "Open →"}
                </p>
              </button>
            );
          })}
        </div>

        {/* Appointments */}
        <section
          id="appointments-section"
          className="mb-10 scroll-mt-24"
        >
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-gray-900">
              Appointments
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your patient appointments.
            </p>
          </div>

          {appointments.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
              <CalendarDays
                size={40}
                className="mx-auto text-gray-400"
              />

              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                No appointments yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Your appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px]">
                  <thead className="border-b bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Patient
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Email
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Date
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Time
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Status
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {appointments.map((appointment) => (
                      <tr key={appointment._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {appointment.patientId?.name ||
                            "Unknown Patient"}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-500">
                          {appointment.patientId?.email ||
                            "-"}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {appointment.appointmentDate}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {appointment.appointmentTime}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                              appointment.status ===
                              "completed"
                                ? "bg-green-100 text-green-700"
                                : appointment.status ===
                                  "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {appointment.status}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          {appointment.status ===
                            "upcoming" && (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                disabled={
                                  updatingAppointmentId ===
                                  appointment._id
                                }
                                onClick={() =>
                                  handleStatusUpdate(
                                    appointment._id,
                                    "completed"
                                  )
                                }
                                className="rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                Complete
                              </button>

                              <button
                                type="button"
                                disabled={
                                  updatingAppointmentId ===
                                  appointment._id
                                }
                                onClick={() =>
                                  handleStatusUpdate(
                                    appointment._id,
                                    "cancelled"
                                  )
                                }
                                className="rounded-lg bg-red-500 px-3 py-2 text-xs font-medium text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Patients */}
        <section
          id="patients-section"
          className="scroll-mt-24"
        >
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-gray-900">
              My Patients
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Patients who have appointments with you.
            </p>
          </div>

          {uniquePatients.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
              <Users
                size={40}
                className="mx-auto text-gray-400"
              />

              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                No patients yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Patient information will appear here after
                appointments are booked.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {uniquePatients.map((patient) => (
                <div
                  key={patient._id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <UserRound size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {patient.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {patient.email}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </section>

      {/* Temporary Construction Modal */}
      {showConstruction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
            <button
              type="button"
              onClick={() => setShowConstruction(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-50 text-yellow-600">
              <Construction size={32} />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              Under Construction
            </h3>

            <p className="mt-3 text-gray-600">
              <span className="font-medium text-gray-900">
                {selectedFeature}
              </span>{" "}
              feature is currently under development.
            </p>

            <button
              type="button"
              onClick={() => setShowConstruction(false)}
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </main>
  );
}