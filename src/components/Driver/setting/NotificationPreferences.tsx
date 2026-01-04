import React from "react";

interface NotificationPreferencesProps {
  notificationSettings: {
    email: boolean;
    sms: boolean;
    trip: boolean;
    payment: boolean;
  };
  isSaving: boolean;
  onToggle: (type: "email" | "sms" | "trip" | "payment") => void;
  onSave: () => void;
  onCancel: () => void;
}

const NotificationPreferences: React.FC<NotificationPreferencesProps> = ({
  notificationSettings,
  isSaving,
  onToggle,
  onSave,
  onCancel,
}) => {
  const notificationTypes = [
    {
      key: "email" as const,
      title: "Email Notifications",
      description: "Receive notifications via email",
    },
    {
      key: "sms" as const,
      title: "SMS Notifications",
      description: "Receive notifications via SMS",
    },
    {
      key: "trip" as const,
      title: "Trip Updates",
      description: "Get notified about trip assignments and updates",
    },
    {
      key: "payment" as const,
      title: "Payment Notifications",
      description: "Receive payment and earning updates",
    },
  ];

  return (
    <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
      <h2 className="text-lg font-semibold mb-6 text-gray-900">
        Notification Preferences
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {notificationTypes.map((notif) => (
          <div
            key={notif.key}
            className="flex items-center justify-between p-3 border border-gray-100"
          >
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{notif.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {notif.description}
              </p>
            </div>
            <button
              onClick={() => onToggle(notif.key)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${notificationSettings[notif.key] ? "bg-blue-600" : "bg-gray-300"
                }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notificationSettings[notif.key]
                    ? "translate-x-6"
                    : "translate-x-1"
                  }`}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          disabled={isSaving}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSave}
          className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </section>
  );
};

export default NotificationPreferences;
