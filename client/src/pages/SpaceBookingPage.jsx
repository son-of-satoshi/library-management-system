import { useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
const TOKEN_KEY = "token";

const STUDY_SPACES = [
  { id: "room-a", name: "Quiet Study Room A" },
  { id: "room-b", name: "Group Collaboration Pod B" },
  { id: "lab-1", name: "Research & Coding Lab 1" },
];

export default function SpaceBookingPage() {
  const [spaceId, setSpaceId] = useState(STUDY_SPACES[0].id);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setStatusMessage("");

    if (startTime && endTime && endTime <= startTime) {
      setError("End time must be after start time.");
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem(TOKEN_KEY);

    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          spaceId,
          date,
          startTime,
          endTime,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.message || "Could not create booking.");
        return;
      }

      setStatusMessage("Space booking request submitted.");
      setDate("");
      setStartTime("");
      setEndTime("");
    } catch {
      setError("Unable to reach the booking server.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Book a Study Space</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="space-select">Study Space</label>
          <select
            id="space-select"
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
          >
            {STUDY_SPACES.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-date">Date</label>
          <input
            id="booking-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="booking-start-time">Start Time</label>
          <input
            id="booking-start-time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="booking-end-time">End Time</label>
          <input
            id="booking-end-time"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}
        {statusMessage && <p role="status">{statusMessage}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Booking..." : "Submit Booking"}
        </button>
      </form>
    </main>
  );
}