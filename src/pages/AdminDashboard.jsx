
import {
  ShieldCheck,
  AlertTriangle,
  Truck,
  ClipboardList,
  Activity,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    title: "Incident Management",
    description: "View, monitor and manage emergency incidents.",
    icon: AlertTriangle,
    page: "incidents",
  },
  {
    title: "Resource Management",
    description: "Manage rescue vehicles, equipment and resources.",
    icon: Truck,
    page: "resources",
  },
  {
    title: "Response Management",
    description: "Monitor rescue assignments and response status.",
    icon: ClipboardList,
    page: "responses",
  },
];

export default function AdminDashboard({ user, onNavigate }) {
  return (
    <div className="admin-page">
      <section className="admin-welcome">
        <div>
          <span className="admin-label">
            <ShieldCheck size={16} /> ADMIN CONTROL CENTER
          </span>
          <h1>Welcome, {user?.username || "Administrator"}</h1>
          <p>
            Manage emergency incidents, rescue resources and response
            operations from one place.
          </p>
        </div>
        <Activity size={55} />
      </section>

      <div className="admin-section-title">
        <h2>Management Modules</h2>
        <p>Select a module to continue</p>
      </div>

      <div className="admin-feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <button
              className="admin-feature-card"
              key={feature.page}
              onClick={() => onNavigate(feature.page)}
            >
              <span className="admin-feature-icon">
                <Icon size={27} />
              </span>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <span className="admin-feature-link">
                Open Module <ArrowRight size={17} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
