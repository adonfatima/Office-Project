import React, { useState } from "react";

interface EditRoleDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (role: string) => void;
  isLoading: boolean;
  currentRole: string;
}

const EditRoleDialog: React.FC<EditRoleDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  currentRole,
}) => {
  const [role, setRole] = useState(currentRole);

  const roles = [
    { value: "SUPER_ADMIN", label: "Super Admin" },
    { value: "ADMIN", label: "Admin" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Edit Admin Role</h3>
          <p className="text-sm text-gray-500 mb-4">Select a new role for this admin user</p>

          <div className="space-y-3">
            {roles.map((r) => (
              <label
                key={r.value}
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={role === r.value}
                  onChange={(e) => setRole(e.target.value)}
                  className="h-4 w-4 text-blue-600"
                />
                <span className="text-sm font-medium text-gray-900">{r.label}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              onClick={() => onSubmit(role)}
              disabled={isLoading || role === currentRole}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Updating..." : "Update Role"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditRoleDialog;