import { theme } from "../styles/theme";

export const SPORTS = [
  ["🏏", "Cricket"], ["⚽", "Football"], ["🏀", "Basketball"], ["🏸", "Badminton"],
  ["🎾", "Tennis"],  ["🏐", "Volleyball"], ["🏑", "Hockey"],  ["🏓", "Table Tennis"],
];

export const sportEmoji = {
  All: "🌐", Cricket: "🏏", Football: "⚽", Basketball: "🏀", Badminton: "🏸",
  Tennis: "🎾", Volleyball: "🏐", Hockey: "🏑", "Table Tennis": "🏓",
};

export const sportColor = {
  Cricket: theme.accent, Football: "#FF6B6B", Basketball: "#FFB800",
  Badminton: "#A29BFE", Tennis: "#55EFC4", Volleyball: "#FD79A8",
  Hockey: "#74B9FF", "Table Tennis": "#E17055", default: "#74B9FF",
};

export const CHECK_STEPS = ["Registered", "Confirmed", "On The Way", "Arrived", "Checked In"];

export const SKILL_LEVELS = ["All levels", "Beginner", "Intermediate", "Advanced"];
export const MATCH_TYPES  = ["Friendly", "League", "Practice", "Tournament"];
export const GEAR_OPTIONS = ["Ball", "Cones", "Net", "Bibs"];
// "Friends" is gone: there is no social graph, so it could only ever have been
// a second word for "Public". Both of these are enforced by database policy.
export const PRIVACY_OPTIONS = ["Public", "Invite Only"];
export const RECURRENCE_OPTIONS = ["Once", "Weekly", "Biweekly", "Monthly"];

export const AVATAR_COLORS = [
  "#00F5A0", "#FF6B6B", "#4ECDC4", "#FFB800", "#A29BFE",
  "#FD79A8", "#55EFC4", "#74B9FF", "#E17055", "#FDCB6E",
];

/**
 * Score-update buttons per sport. `kind` is the stored commentary kind, which
 * the database limits to normal | four | six | wicket and which only drives the
 * badge colour, so other sports borrow "six" for a score and "wicket" for a
 * setback. `period` is the hint for the over/minute box.
 */
const CRICKET_EVENTS = {
  period: "8.4", periodLabel: "Over",
  events: [
    { key: "ball", label: "Ball", kind: "normal", headline: null },
    { key: "four", label: "Four", kind: "four", headline: "FOUR!" },
    { key: "six", label: "Six", kind: "six", headline: "SIX!" },
    { key: "wicket", label: "Wicket", kind: "wicket", headline: "WICKET!" },
  ],
};

const SCORE_EVENTS = {
  Cricket: CRICKET_EVENTS,
  Football: {
    period: "23'", periodLabel: "Minute",
    events: [
      { key: "update", label: "Update", kind: "normal", headline: null },
      { key: "goal", label: "Goal", kind: "six", headline: "GOAL!" },
      { key: "card", label: "Card", kind: "wicket", headline: "CARD" },
    ],
  },
  Basketball: {
    period: "Q2", periodLabel: "Quarter",
    events: [
      { key: "update", label: "Update", kind: "normal", headline: null },
      { key: "score", label: "Basket", kind: "six", headline: "SCORE" },
      { key: "foul", label: "Foul", kind: "wicket", headline: "FOUL" },
    ],
  },
};

const DEFAULT_EVENTS = {
  period: "Set 1", periodLabel: "Set or game",
  events: [
    { key: "update", label: "Update", kind: "normal", headline: null },
    { key: "point", label: "Point", kind: "six", headline: "POINT" },
  ],
};

export const scoreEventsFor = (sport) => SCORE_EVENTS[sport] || DEFAULT_EVENTS;
