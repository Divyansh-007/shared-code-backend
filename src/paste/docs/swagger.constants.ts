export const PASTE_TAGS = {
  PASTES: "Pastes",
} as const;

export const PASTE_ENDPOINTS = {
  CREATE: "Create a new paste",
  GET_ALL: "Get all pastes with pagination",
  GET_MY_PASTES: "Get pastes created by current IP",
  GET_BY_ID: "Get a specific paste by ID",
  UPDATE: "Update an existing paste",
  DELETE: "Delete a paste",
  CLEANUP: "Clean up expired pastes",
} as const;

export const PASTE_DESCRIPTIONS = {
  CREATE:
    "Creates a new paste with the provided content and metadata. The paste will be associated with the requester's IP address.",
  GET_ALL:
    "Retrieves a paginated list of pastes. By default, only public and non-expired pastes are returned.",
  GET_MY_PASTES:
    "Retrieves all pastes created from the same IP address as the requester, with pagination.",
  GET_BY_ID:
    "Fetches a specific paste by its ID. If the paste is password-protected, the password must be provided. Increments view count.",
  UPDATE:
    "Updates an existing paste. Only the provided fields will be updated.",
  DELETE: "Permanently deletes a paste. This action cannot be undone.",
  CLEANUP:
    "Removes all expired pastes from the database. Returns the number of deleted pastes.",
} as const;
