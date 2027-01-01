export const isAdmin = id => (process.env.HTR_ADMINS || "").split(",").filter(Boolean).includes(id);
