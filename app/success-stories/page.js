"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SuccessStories() {
  const [stories, setStories] = useState([]);
  const [items, setItems] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [itemId, setItemId] = useState("");
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const response = await fetch("/api/feedback");
    const data = await response.json();
    setStories(Array.isArray(data.stories) ? data.stories : []);
    setFeedback(Array.isArray(data.feedback) ? data.feedback : []);
    setItems(Array.isArray(data.items) ? data.items : []);
  };

  useEffect(() => { load(); }, []);

  const submit = async (event) => {
    event.preventEvent?.();
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, name, rating, comment })
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error || "Could not submit feedback.");
      return;
    }
    setComment("");
    setName("");
    setRating(5);
    setMessage("Thank you for sharing your feedback.");
    await load();
  };

  return (
    <section className="success-page">
      <div className="section-heading">
        <span className="eyebrow">Community</span>
        <h2>Success Stories</h2>
        <p>Items returned through verified ownership and supervised handover.</p>
      </div>

      {stories.length === 0 ? (
        <div className="empty-state">
          <h3>No success stories yet</h3>
          <p>Complete a verified claim and handover to start your campus success story.</p>
          <Link href="/"><button type="button">Browse Items</button></Link>
        </div>
      ) : (
        <div className="success-grid">
          {stories.map((story) => (
            <article className="success-story" key={story._id}>
              {story.photo ? <img src={story.photo} alt={story.title} /> : <div className="success-placeholder">Item</div>}
              <div><span className="success-check">Verified return</span><h3>{story.title}</h3><p>{story.category} · {story.location}</p></div>
            </article>
          ))}
        </div>
      )}

      <div className="feedback-layout">
        <form className="card feedback-form" onSubmit={submit}>
          <span className="eyebrow">Share your experience</span>
          <h3>Leave Feedback</h3>
          <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Optional" /></label>
          <label>Returned item
            <select value={itemId} onChange={(event) => setItemId(event.target.value)}>
              <option value="">Select an item</option>
              {items.map((item) => <option key={item._id} value={item._id}>{item.title}{item.category ? ` - ${item.category}` : ""}{item.location ? ` - ${item.location}` : ""}</option>)}
            </select>
          </label>
          <div className="rating-field">
            <span>Rating</span>
            <div className="star-rating" aria-label={`${hoverRating || rating} star rating`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button type="button" key={star} className={star <= (hoverRating || rating) ? "star active" : "star"} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(star)} aria-label={`${star} stars`}>
                  ★
                </button>
              ))}
            </div>
          </div>
          <label>Comment<textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Tell the community about your experience..." maxLength={500} /></label>
          {message && <p className={message.startsWith("Thank") ? "success-message" : "err"}>{message}</p>}
          <button type="submit" className="submit-button">Submit Feedback</button>
        </form>

        <div className="feedback-list">
          <h3>Community Feedback</h3>
          {feedback.length === 0 ? <p className="mut">No comments yet. Be the first to share feedback.</p> : feedback.map((entry) => (
            <article className="feedback-card" key={entry._id}>
              <div className="feedback-card-header"><b>{entry.name || "Anonymous"}</b><span>{"★".repeat(entry.rating)}{"☆".repeat(5 - entry.rating)}</span></div>
              <p>{entry.comment}</p>
              {entry.item && <small>{entry.item.title}</small>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
