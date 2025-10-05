// Make.com Webhook URL
const WEBHOOK_URL = "https://hook.eu2.make.com/uy4n9dgrlaqakthzik9jvtpyui3riuof"

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Mobile menu toggle
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const navMenu = document.querySelector(".nav-menu")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex"
  })
}

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 10, 15, 0.95)"
  } else {
    navbar.style.background = "rgba(10, 10, 15, 0.8)"
  }
})

// Skills circular progress bars
function drawSkillCircle(canvas) {
  const ctx = canvas.getContext("2d")
  const percentage = Number.parseInt(canvas.dataset.percentage)
  const centerX = canvas.width / 2
  const centerY = canvas.height / 2
  const radius = 60
  const lineWidth = 10

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Background circle
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
  ctx.lineWidth = lineWidth
  ctx.stroke()

  // Progress circle with gradient
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, "#00d4ff")
  gradient.addColorStop(0.5, "#b537ff")
  gradient.addColorStop(1, "#ff2e97")

  const endAngle = (percentage / 100) * 2 * Math.PI - Math.PI / 2
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, -Math.PI / 2, endAngle)
  ctx.strokeStyle = gradient
  ctx.lineWidth = lineWidth
  ctx.lineCap = "round"
  ctx.stroke()

  // Percentage text
  ctx.fillStyle = "#ffffff"
  ctx.font = "bold 24px Inter"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(percentage + "%", centerX, centerY)
}

// Animate skill circles on scroll
const skillCanvases = document.querySelectorAll(".skill-canvas")
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
}

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const canvas = entry.target
      canvas.width = 150
      canvas.height = 150

      let currentPercentage = 0
      const targetPercentage = Number.parseInt(canvas.dataset.percentage)

      const animateSkill = () => {
        if (currentPercentage < targetPercentage) {
          currentPercentage++
          canvas.dataset.percentage = currentPercentage
          drawSkillCircle(canvas)
          requestAnimationFrame(animateSkill)
        }
      }

      animateSkill()
      skillObserver.unobserve(canvas)
    }
  })
}, observerOptions)

skillCanvases.forEach((canvas) => {
  skillObserver.observe(canvas)
})

// Download Resume with Make.com logging
document.getElementById("downloadResume").addEventListener("click", async function () {
  
  const originalText = this.innerHTML

  try {
    // Log download to Make.com
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "resume_download",
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
      }),
    })

    // Simulate resume download
    this.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"></path></svg> Downloaded!'

    setTimeout(() => {
      this.innerHTML = originalText
    }, 2000)

    // In a real scenario, you would trigger an actual file download here
    console.log("Resume download initiated")
  } catch (error) {
    console.error("Error logging resume download:", error)
    this.innerHTML = originalText
  }
})

// Feedback Form Submission
document.getElementById("feedbackForm").addEventListener("submit", async function (e) {
  e.preventDefault()
  
  const submitButton = this.querySelector('button[type="submit"]')
  const btnText = submitButton.querySelector(".btn-text")
  const btnLoader = submitButton.querySelector(".btn-loader")
  const messageDiv = this.querySelector(".form-message")

  // Get form data
  const formData = {
    type: "feedback",
    name: this.querySelector("#feedback-name").value,
    email: this.querySelector("#feedback-email").value,
    message: this.querySelector("#feedback-message").value,
    timestamp: new Date().toISOString(),
  }

  // Show loading state
  submitButton.disabled = true
  btnText.style.display = "none"
  btnLoader.style.display = "inline-flex"
  messageDiv.style.display = "none"

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      messageDiv.textContent = "Thank you for your feedback! I'll get back to you soon."
      messageDiv.className = "form-message success"
      this.reset()
    } else {
      throw new Error("Failed to submit feedback")
    }
  } catch (error) {
    console.error("Error submitting feedback:", error)
    messageDiv.textContent = "Oops! Something went wrong. Please try again."
    messageDiv.className = "form-message error"
  } finally {
    submitButton.disabled = false
    btnText.style.display = "inline"
    btnLoader.style.display = "none"
  }
})

// Project Enquiry Form Submission
document.getElementById("enquiryForm").addEventListener("submit", async function (e) {
  e.preventDefault()
  
  const submitButton = this.querySelector('button[type="submit"]')
  const btnText = submitButton.querySelector(".btn-text")
  const btnLoader = submitButton.querySelector(".btn-loader")
  const messageDiv = this.querySelector(".form-message")

  // Get form data
  const formData = {
    type: "project_enquiry",
    name: this.querySelector("#enquiry-name").value,
    email: this.querySelector("#enquiry-email").value,
    projectType: this.querySelector("#enquiry-project").value,
    budget: this.querySelector("#enquiry-budget").value,
    details: this.querySelector("#enquiry-details").value,
    timestamp: new Date().toISOString(),
  }

  // Show loading state
  submitButton.disabled = true
  btnText.style.display = "none"
  btnLoader.style.display = "inline-flex"
  messageDiv.style.display = "none"

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      messageDiv.textContent =
        "Thank you for your enquiry! I'll review your project details and get back to you within 24 hours."
      messageDiv.className = "form-message success"
      this.reset()
    } else {
      throw new Error("Failed to submit enquiry")
    }
  } catch (error) {
    console.error("Error submitting enquiry:", error)
    messageDiv.textContent = "Oops! Something went wrong. Please try again."
    messageDiv.className = "form-message error"
  } finally {
    submitButton.disabled = false
    btnText.style.display = "inline"
    btnLoader.style.display = "none"
  }
})

// Add scroll animations for sections
const sections = document.querySelectorAll(".section")
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px",
  },
)

sections.forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(20px)"
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  sectionObserver.observe(section)
})
