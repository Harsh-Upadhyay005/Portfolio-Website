"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Check, Copy, Github, Hand, Layers, Linkedin, MapPin, Phone, Send } from "lucide-react";
import ContactLandscape from "./ContactLandscape";
import "./contact.css";

const email = "uharsh328@gmail.com";
const topics = [
  { label: "Project", icon: Layers, subject: "Project enquiry", hint: "What are you building, and where could I help?" },
  { label: "Role", icon: BriefcaseBusiness, subject: "Job opportunity", hint: "Tell me about the team, the role and how you work." },
  { label: "Call", icon: Phone, subject: "Call request", hint: "What would you like to discuss? Include your preferred time and time zone." },
  { label: "Hello", icon: Hand, subject: "Hello", hint: "What brought you here? I’d love to hear from you." },
];

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [minutes, setMinutes] = useState(20);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  const call = topic.label === "Call";

  useEffect(() => () => clearTimeout(timeout.current), []);

  function notify(text: string) {
    clearTimeout(timeout.current);
    setStatus(text);
    timeout.current = window.setTimeout(() => setStatus(""), 3500);
  }

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      notify(label + " copied");
    } catch {
      window.prompt("Copy " + label.toLowerCase(), value);
    }
  }

  return <section id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">Get in touch</h2>
    <div className="postcard">
      <div className="post-cover">
        <span className="post-available"><i/>Open to opportunities</span>
        <h3>Let’s <em>talk.</em></h3>
        <span className="post-location"><MapPin size={15}/> Ghaziabad, India</span>
        <ContactLandscape/>
        <div className="post-address">
          <a href={"mailto:" + email}>{email}</a>
          <button type="button" aria-label="Copy email address" title="Copy email address" onClick={() => copy(email, "Email")}>
            {status === "Email copied" ? <Check size={17}/> : <Copy size={17}/>}
          </button>
        </div>
        <div className="post-links">
          <a href="https://www.linkedin.com/in/harshupadhyay005"><Linkedin size={16}/>LinkedIn<ArrowUpRight size={14}/></a>
          <a href="https://github.com/Harsh-Upadhyay005"><Github size={16}/>GitHub<ArrowUpRight size={14}/></a>
        </div>
      </div>
      <form className="post-compose" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = String(data.get("name")).trim();
        const subject = topic.subject + " from " + name;
        const request = call ? `Could we schedule a ${minutes}-minute call?\n\n` : "";
        const body = request + message.trim() + "\n\n" + name + "\n" + data.get("email");
        if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "copy") {
          void copy(`To: ${email}\nSubject: ${subject}\n\n${body}`, "Draft");
          return;
        }
        notify("Send from your email app, or copy the draft.");
        window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }}>
        <fieldset>
          <legend>What’s on your mind?</legend>
          <div className="post-options">
            {topics.map(item => <button key={item.label} type="button" aria-pressed={topic === item}
              onClick={() => setTopic(item)}><item.icon size={16}/>{item.label}</button>)}
          </div>
        </fieldset>
        {call && <fieldset className="post-duration">
          <legend>Call length</legend>
          <div className="post-options">{[15,20,45].map(n => <button type="button" key={n}
            aria-pressed={minutes === n} onClick={() => setMinutes(n)}>{n} min</button>)}</div>
        </fieldset>}
        <div className="post-identity">
          <label>Your name<input required pattern=".*\S.*" name="name" autoComplete="name" maxLength={80} placeholder="Full name"/></label>
          <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label>
        </div>
        <label className="post-message">Message
          <span aria-hidden="true">{message.length} / 1200</span>
          <textarea id="message" rows={4} required maxLength={1200} value={message} placeholder={topic.hint}
            onChange={e => {
              e.target.setCustomValidity(e.target.value.trim() ? "" : "Please enter a message.");
              setMessage(e.target.value);
            }}/>
        </label>
        <div className="post-actions">
          <button className="post-send" type="submit">Open email draft <Send size={17}/></button>
          <button type="submit" value="copy"><Copy size={16}/>Copy draft</button>
        </div>
        <div className="post-feedback" role="status">{status || "Review and send in your email app."}</div>
      </form>
    </div>
  </section>;
}
