import '/Resume.css'

export default function Resume() {
  return (
    <div className="resume-container">
      <embed 
        src="assets/LucasStandridgeResume (1).pdf#pagemode=none"
        type="application/pdf"
        width="100%"
        height="800px"
      />

      <p>All projects were done 100% by me. <br></br>
      I try to keep a personal policy on AI usage. If you have any questions about what that policy looks like,
      please reach out about it! </p>

      <a href="/assets/LucasStandridgeResume (1).pdf"
      download
      className = "download-button">
        Download Resume
      </a>
    </div>
  )
}
