// src/components/Table.tsx
import type { User } from "../types/user";
import "./Table.css";

interface TableProps {
  users: User[];
  sortConfig?: {
    key: keyof User;
    direction: "asc" | "desc";
  } | null;
  onSort?: (key: keyof User) => void;
}

const Table = ({ users, sortConfig, onSort }: TableProps) => {
  const getSortIcon = (key: keyof User) => {
    if (!sortConfig || sortConfig.key !== key) {
      return "⇅";
    }
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  const handleSort = (key: keyof User) => {
    if (onSort) {
      onSort(key);
    }
  };

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th onClick={() => handleSort("id")} className="sortable">
              ID {getSortIcon("id")}
            </th>
            <th onClick={() => handleSort("name")} className="sortable">
              Name {getSortIcon("name")}
            </th>
            <th onClick={() => handleSort("email")} className="sortable">
              Email {getSortIcon("email")}
            </th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={4} className="empty-state">
                <div className="empty-content">
                  <span className="empty-icon">📭</span>
                  <p>No users found</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td className="user-name">{user.name}</td>
                <td className="user-email">{user.email}</td>
                <td>
                  <span
                    className={`status-badge ${
                      user.active ? "active" : "inactive"
                    }`}
                  >
                    {user.active ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;