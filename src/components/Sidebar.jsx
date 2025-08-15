import React from "react";
import "../../src/Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo">Vettam.AI</div>
      <button className="new-chat-btn">New Chat</button>

      <div className="section">
        <div className="section-title">Features</div>
        <div className="item">📁 <span>Workspace</span></div>
        <div className="item">🌐 <span>Research</span></div>
        <div className="item">🌍 <span>Translate</span></div>
        <div className="item">✍️ <span>Write</span></div>
      </div>

      <div className="section">
        <div className="section-title">Tools</div>
        <div className="item">🖊️ <span>Editor</span></div>
        <div className="item">🔖 <span>Bookmarks</span></div>
      </div>

      <div className="chat-history">
        <div className="section-title">Chat History</div>
        <div className="chat-entry">Lorem ipsum dolor sit amet consectetur.</div>
        <div className="chat-entry">Lorem ipsum dolor sit amet consectetur.</div>
        <div className="chat-entry">Lorem ipsum dolor sit amet consectetur.</div>
        <div className="view-more">View more</div>
      </div>
    </div>
  );
};

export default Sidebar;
