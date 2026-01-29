import { isAdmin, isEditor } from "../utils/auth";

{isEditor() && <button>Edit</button>}
{isAdmin() && <button>Delete</button>}

export const getRole = () => localStorage.getItem("role");

export const isAdmin = () => getRole() === "admin";

export const isEditor = () =>
  getRole() === "admin" || getRole() === "editor";
