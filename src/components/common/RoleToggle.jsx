import { useApp } from "../../context/AppContext";

const RoleToggle = () => {
  const { role, setRole } = useApp();

  return (
    <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
      <span className="hidden sm:inline">Role</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
      >
        <option value="viewer">Viewer (read-only)</option>
        <option value="admin">Admin (add / edit)</option>
      </select>
    </label>
  );
};

export default RoleToggle;
