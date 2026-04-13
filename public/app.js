const { useEffect, useState } = React;

const tones = [
  { value: "formal", label: "Formal" },
  { value: "casual", label: "Casual" },
  { value: "concise", label: "Concise" }
];

const styles = {
  page: {
    minHeight: "100vh",
    padding: "28px"
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "14px",
    color: "rgba(22, 22, 22, 0.54)",
    fontSize: "0.72rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase"
  },
  topBarDivider: {
    flex: 1,
    height: "1px",
    backgroundColor: "rgba(22, 22, 22, 0.1)"
  },
  shell: {
    display: "grid",
    gridTemplateColumns: "minmax(280px, 0.95fr) minmax(340px, 1.35fr)",
    minHeight: "calc(100vh - 56px)",
    border: "1px solid rgba(22, 22, 22, 0.12)",
    backgroundColor: "rgba(255, 250, 242, 0.88)",
    boxShadow: "0 24px 80px rgba(74, 54, 32, 0.08)",
    overflow: "hidden"
  },
  aside: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "34px 30px 30px",
    background:
      "linear-gradient(180deg, rgba(255, 248, 238, 0.96) 0%, rgba(243, 233, 219, 0.92) 100%)",
    borderRight: "1px solid rgba(22, 22, 22, 0.1)"
  },
  eyebrow: {
    margin: 0,
    fontSize: "0.74rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#8a4c24"
  },
  title: {
    margin: "18px 0 16px",
    fontFamily: "\"Newsreader\", serif",
    fontSize: "clamp(2.7rem, 5vw, 4.8rem)",
    lineHeight: 0.92,
    fontWeight: 700,
    maxWidth: "8ch",
    color: "#1d1b19"
  },
  intro: {
    margin: 0,
    maxWidth: "30ch",
    fontSize: "0.94rem",
    lineHeight: 1.8,
    color: "rgba(22, 22, 22, 0.76)"
  },
  asideMeta: {
    display: "grid",
    gap: "16px",
    marginTop: "32px"
  },
  metaRow: {
    paddingTop: "14px",
    borderTop: "1px solid rgba(22, 22, 22, 0.08)"
  },
  metaLabel: {
    display: "block",
    marginBottom: "6px",
    fontSize: "0.72rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "rgba(22, 22, 22, 0.48)"
  },
  metaValue: {
    margin: 0,
    fontSize: "0.88rem",
    lineHeight: 1.65,
    color: "rgba(22, 22, 22, 0.82)"
  },
  panel: {
    display: "grid",
    gridTemplateRows: "auto auto 1fr",
    padding: "34px 30px 30px"
  },
  panelHeader: {
    display: "flex",
    alignItems: "end",
    justifyContent: "space-between",
    gap: "16px",
    paddingBottom: "18px",
    borderBottom: "1px solid rgba(22, 22, 22, 0.08)"
  },
  panelTitle: {
    margin: 0,
    fontFamily: "\"Newsreader\", serif",
    fontSize: "2rem",
    lineHeight: 1
  },
  panelCaption: {
    margin: "8px 0 0",
    maxWidth: "42ch",
    fontSize: "0.84rem",
    lineHeight: 1.7,
    color: "rgba(22, 22, 22, 0.6)"
  },
  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "999px",
    backgroundColor: "#8a4c24",
    boxShadow: "0 0 0 6px rgba(138, 76, 36, 0.12)"
  },
  formGrid: {
    display: "grid",
    gap: "18px",
    paddingTop: "22px"
  },
  labelRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "8px"
  },
  label: {
    fontSize: "0.76rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "rgba(22, 22, 22, 0.58)"
  },
  helper: {
    fontSize: "0.75rem",
    color: "rgba(22, 22, 22, 0.46)"
  },
  countAccent: {
    color: "#8a4c24"
  },
  textarea: {
    width: "100%",
    minHeight: "190px",
    padding: "18px",
    border: "1px solid rgba(22, 22, 22, 0.12)",
    borderRadius: "0",
    backgroundColor: "rgba(255, 255, 255, 0.72)",
    color: "#161616",
    lineHeight: 1.7,
    outline: "none",
    transition: "border-color 160ms ease, background-color 160ms ease",
    resize: "vertical"
  },
  toneRow: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap"
  },
  toneButton: {
    padding: "10px 14px",
    border: "1px solid rgba(22, 22, 22, 0.12)",
    backgroundColor: "transparent",
    color: "rgba(22, 22, 22, 0.74)",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontSize: "0.74rem",
    cursor: "pointer",
    transition: "transform 160ms ease, background-color 160ms ease, color 160ms ease"
  },
  toneButtonActive: {
    backgroundColor: "#1d1b19",
    color: "#f6efe6"
  },
  actionRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    paddingTop: "8px"
  },
  primaryButton: {
    border: "none",
    padding: "14px 18px",
    minWidth: "160px",
    backgroundColor: "#8a4c24",
    color: "#fff9f2",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontSize: "0.74rem",
    cursor: "pointer",
    transition: "transform 180ms ease, opacity 180ms ease, background-color 180ms ease"
  },
  secondaryButton: {
    border: "1px solid rgba(22, 22, 22, 0.12)",
    padding: "14px 18px",
    backgroundColor: "transparent",
    color: "#1d1b19",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontSize: "0.74rem",
    cursor: "pointer",
    transition: "transform 180ms ease, opacity 180ms ease"
  },
  disabledButton: {
    opacity: 0.5,
    cursor: "not-allowed"
  },
  feedback: {
    minHeight: "20px",
    fontSize: "0.78rem",
    letterSpacing: "0.02em"
  },
  error: {
    color: "#9c2f1a"
  },
  success: {
    color: "#2f6442"
  },
  outputWrap: {
    display: "grid",
    gap: "10px",
    alignContent: "start",
    paddingTop: "18px"
  },
  outputHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px"
  },
  outputNote: {
    fontSize: "0.75rem",
    color: "rgba(22, 22, 22, 0.45)"
  },
  microRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    paddingTop: "4px",
    color: "rgba(22, 22, 22, 0.44)",
    fontSize: "0.72rem"
  }
};

function App() {
  const [isNarrow, setIsNarrow] = useState(window.innerWidth < 920);
  const [email, setEmail] = useState(
    "Hi Denver,\n\nCould you send over the revised project timeline before tomorrow afternoon? I also need to confirm whether the Friday demo is still on track so I can update the client.\n\nThanks,\nMaya"
  );
  const [tone, setTone] = useState("formal");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    function handleResize() {
      setIsNarrow(window.innerWidth < 920);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  async function handleGenerateReply() {
    if (!email.trim()) {
      setError("Please paste an email before generating a reply.");
      setReply("");
      setCopyMessage("");
      return;
    }

    setLoading(true);
    setError("");
    setCopyMessage("");

    try {
      const response = await fetch("/generate-reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, tone })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate reply.");
      }

      setReply(data.reply || "");
    } catch (requestError) {
      setReply("");
      setError(requestError.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyReply() {
    if (!reply) {
      return;
    }

    try {
      await navigator.clipboard.writeText(reply);
      setCopyMessage("Reply copied to clipboard.");
    } catch (copyError) {
      setCopyMessage("Could not copy reply.");
    }
  }

  function renderToneButton(option) {
    const isActive = tone === option.value;

    return React.createElement(
      "button",
      {
        key: option.value,
        type: "button",
        onClick: () => setTone(option.value),
        style: Object.assign(
          {},
          styles.toneButton,
          isActive ? styles.toneButtonActive : null
        )
      },
      option.label
    );
  }

  return React.createElement(
    "main",
    { style: styles.page },
    React.createElement(
      "div",
      { style: styles.topBar },
      React.createElement("span", null, "AI Email Reply Assistant"),
      React.createElement("div", { style: styles.topBarDivider }),
      React.createElement("span", null, "Demo Preview")
    ),
    React.createElement(
      "section",
      {
        style: Object.assign(
          {},
          styles.shell,
          isNarrow
            ? {
                gridTemplateColumns: "1fr",
                minHeight: "auto"
              }
            : null
        )
      },
      React.createElement(
        "aside",
        {
          style: Object.assign(
            {},
            styles.aside,
            isNarrow
              ? {
                  borderRight: "none",
                  borderBottom: "1px solid rgba(22, 22, 22, 0.1)"
                }
              : null
          )
        },
        React.createElement(
          "div",
          null,
          React.createElement("p", { style: styles.eyebrow }, "Reply Desk"),
          React.createElement("h1", { style: styles.title }, "Draft the response before you send it."),
          React.createElement(
            "p",
            { style: styles.intro },
            "Start with the incoming note, choose the tone you need, and shape the draft before it leaves your inbox."
          )
        ),
        React.createElement(
          "div",
          { style: styles.asideMeta },
          React.createElement(
            "div",
            { style: styles.metaRow },
            React.createElement("span", { style: styles.metaLabel }, "Flow"),
            React.createElement(
              "p",
              { style: styles.metaValue },
              "Frontend to backend to AI service. The browser never sends requests straight to the model."
            )
          ),
          React.createElement(
            "div",
            { style: styles.metaRow },
            React.createElement("span", { style: styles.metaLabel }, "Modes"),
            React.createElement(
              "p",
              { style: styles.metaValue },
              "Formal for polished replies, casual for warmer language, concise for short follow-ups."
            )
          )
        )
      ),
      React.createElement(
        "div",
        { style: styles.panel },
        React.createElement(
          "div",
          { style: styles.panelHeader },
          React.createElement(
            "div",
            null,
            React.createElement("h2", { style: styles.panelTitle }, "Compose"),
            React.createElement(
              "p",
              { style: styles.panelCaption },
              "Paste the incoming message, generate a reply, and revise the final wording in place."
            )
          ),
          React.createElement("div", { style: styles.statusDot, "aria-hidden": "true" })
        ),
        React.createElement(
          "div",
          { style: styles.formGrid },
          React.createElement(
            "div",
            null,
            React.createElement(
              "div",
              { style: styles.labelRow },
              React.createElement("label", { htmlFor: "email", style: styles.label }, "Email input"),
              React.createElement(
                "span",
                { style: styles.helper },
                React.createElement("span", { style: styles.countAccent }, email.trim().length),
                " chars"
              )
            ),
            React.createElement("textarea", {
              id: "email",
              style: Object.assign({}, styles.textarea, {
                minHeight: isNarrow ? "170px" : "210px"
              }),
              value: email,
              onChange: (event) => setEmail(event.target.value),
              placeholder: "Paste the email you want to reply to..."
            }),
            React.createElement(
              "div",
              { style: styles.microRow },
              React.createElement("span", null, "Incoming message"),
              React.createElement("span", null, "Tone changes the reply only")
            )
          ),
          React.createElement(
            "div",
            null,
            React.createElement(
              "div",
              { style: styles.labelRow },
              React.createElement("span", { style: styles.label }, "Tone"),
              React.createElement("span", { style: styles.helper }, tone)
            ),
            React.createElement("div", { style: styles.toneRow }, tones.map(renderToneButton))
          ),
          React.createElement(
            "div",
            { style: styles.actionRow },
            React.createElement(
              "button",
              {
                type: "button",
                onClick: handleGenerateReply,
                disabled: loading,
                style: Object.assign(
                  {},
                  styles.primaryButton,
                  loading ? styles.disabledButton : null
                )
              },
              loading ? "Generating..." : "Generate reply"
            ),
            React.createElement(
              "button",
              {
                type: "button",
                onClick: handleCopyReply,
                disabled: !reply,
                style: Object.assign(
                  {},
                  styles.secondaryButton,
                  !reply ? styles.disabledButton : null
                )
              },
              "Copy reply"
            )
          ),
          React.createElement(
            "div",
            { style: styles.feedback, "aria-live": "polite" },
            error
              ? React.createElement("span", { style: styles.error }, error)
              : copyMessage
                ? React.createElement("span", { style: styles.success }, copyMessage)
                : null
          )
        ),
        React.createElement(
          "div",
          { style: styles.outputWrap },
          React.createElement(
            "div",
            { style: styles.outputHeader },
            React.createElement("label", { htmlFor: "reply", style: styles.label }, "Generated reply"),
            React.createElement(
              "span",
              { style: styles.outputNote },
              "Editable before sending"
            )
          ),
          React.createElement("textarea", {
            id: "reply",
            style: Object.assign({}, styles.textarea, {
              minHeight: "220px",
              backgroundColor: "rgba(255, 251, 245, 0.88)"
            }),
            value: reply,
            onChange: (event) => setReply(event.target.value),
            placeholder: "Your generated reply will appear here..."
          }),
          React.createElement(
            "div",
            { style: styles.microRow },
            React.createElement("span", null, reply ? "Draft ready for edits" : "No reply generated yet"),
            React.createElement("span", null, reply ? `${reply.trim().length} chars` : "Editable output")
          )
        )
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
