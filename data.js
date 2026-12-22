// Invented student. ".example" addresses can never belong to a real person.
const STUDENT = {
  name: "Jordan Ellis",
  initials: "JE",
  schoolEmail: "jellis@lakemont.example",
  personalEmail: "jordan.ellis@mail.example",
};
const TAKEN_EMAIL = "taken@mail.example"; // type this to see the "already in use" error

// Side menu, in Handshake's order and groups. "phone" items also show in the phone tab bar.
const NAV = [
  [
    { label: "Home", phone: true, icon: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>' },
    { label: "Jobs", phone: true, icon: '<path d="M4 20V9h6v11M10 20V4h5v16M15 11h5v9M3 20h18"/>' },
    { label: "Career center", icon: '<path d="m2.5 9.5 9.5-5 9.5 5-9.5 5zM6 11.5V17c3.5 2.5 8.5 2.5 12 0v-5.5"/>' },
    { label: "Jobs toolkit", tag: "Beta", icon: '<path d="m12 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/>' },
  ],
  [
    { label: "Inbox", phone: true, icon: '<path d="M4 9.5 12 4l8 5.5V20H4zM4 10l8 5.5 8-5.5"/>' },
    { label: "Events", phone: true, icon: '<rect x="4" y="4.5" width="16" height="15.5" rx="2"/><path d="M4 9h16"/>' },
    { label: "People", icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-7 13-7 13 0M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5c2 .8 3.5 2.5 3.5 5.5"/>' },
    { label: "Employers", icon: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9.5 5V3h5v2M9 17c.6-2 5.4-2 6 0"/><circle cx="12" cy="11" r="2"/>' },
    { label: "Feed", phone: true, icon: '<rect x="5" y="7" width="14" height="10" rx="1.5"/><path d="M5 3.5h14M5 20.5h14"/>' },
  ],
  [
    { label: "AI Skills Studio", icon: '<path d="M8 3 6 21M18 3l-2 18M7.5 8h10M7 13h10M6.5 18h10"/>' },
    { label: "Showcase", icon: '<path d="M14 15 9 10c2-5 6-7 11-6 1 5-1 9-6 11zM9 10H5l-2 4 4 .5M14 15v4l-4 2-.5-4"/><circle cx="15" cy="9" r="1.5"/>' },
  ],
];

const SETTINGS = [
  ["Personal info", "Update things like name and demographic details", '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9.5 5V3h5v2M9 17c.6-2 5.4-2 6 0"/><circle cx="12" cy="11" r="2"/>'],
  ["Account access", "Manage your emails and password", '<path d="M3 12h11m-4-4 4 4-4 4M13 4h7v16h-7"/>'],
  ["Privacy", "Change your visibility on Handshake", '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>'],
  ["Work authorization", "Let employers know where you can legally work", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17z"/>'],
  ["Calendar export", "Add events, interviews, and meetings to your personal calendar", '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4M12 13v5M9.5 15.5h5"/>'],
];
