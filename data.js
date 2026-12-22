// Invented student. ".example" addresses can never belong to a real person.
const STUDENT = {
  name: "Jordan Ellis",
  initials: "JE",
  schoolEmail: "jellis@lakemont.example",
  personalEmail: "jordan.ellis@mail.example",
};
const TAKEN_EMAIL = "taken@mail.example"; // type this to see the "already in use" error

const NAV = [
  ["Home", '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'],
  ["Jobs", '<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V5h6v3M3.5 13h17"/>'],
  ["Events", '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4"/>'],
  ["Employers", '<path d="M5 21V4h9v17M14 10h5v11M3 21h18M8 8h3M8 12h3M8 16h3"/>'],
  ["Inbox", '<path d="M4 5h16v11H9l-5 4z"/>'],
];

const SETTINGS = [
  ["Personal info", "Update things like name and demographic details", '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9.5 5V3h5v2M9 17c.6-2 5.4-2 6 0"/><circle cx="12" cy="11" r="2"/>'],
  ["Account access", "Manage your emails and password", '<path d="M3 12h11m-4-4 4 4-4 4M13 4h7v16h-7"/>'],
  ["Privacy", "Change your visibility on Handshake", '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>'],
  ["Work authorization", "Let employers know where you can legally work", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17z"/>'],
  ["Calendar export", "Add events, interviews, and meetings to your personal calendar", '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4M12 13v5M9.5 15.5h5"/>'],
];
