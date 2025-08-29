export const PASTE_EXAMPLES = {
  CREATE_REQUEST: {
    title: "JavaScript Hello World",
    content: 'console.log("Hello, World!");',
    language: "javascript",
    expiresAt: "2024-12-31T23:59:59Z",
    isPublic: true,
    password: null,
  },

  CREATE_RESPONSE: {
    id: "cm123abc456def789",
    title: "JavaScript Hello World",
    content: 'console.log("Hello, World!");',
    language: "javascript",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    expiresAt: "2024-12-31T23:59:59Z",
    viewCount: 0,
    isPublic: true,
    authorIp: "192.168.1.1",
  },

  UPDATE_REQUEST: {
    title: "Updated JavaScript Hello World",
    content: 'console.log("Hello, Updated World!");',
    language: "javascript",
  },

  PAGINATED_RESPONSE: {
    data: [
      {
        id: "cm123abc456def789",
        title: "JavaScript Hello World",
        content: 'console.log("Hello, World!");',
        language: "javascript",
        createdAt: "2024-01-15T10:30:00Z",
        viewCount: 42,
        isPublic: true,
      },
      {
        id: "cm456def789ghi012",
        title: "Python Script",
        content: 'print("Hello from Python!")',
        language: "python",
        createdAt: "2024-01-14T15:20:00Z",
        viewCount: 18,
        isPublic: true,
      },
    ],
    total: 150,
    page: 1,
    totalPages: 8,
  },

  PASSWORD_PROTECTED: {
    title: "Secret Code",
    content: "This is secret content",
    language: "text",
    isPublic: false,
    password: "mysecretpassword",
  },
} as const;
