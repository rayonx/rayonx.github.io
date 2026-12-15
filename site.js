const clock = document.querySelector("time")
const malaysiaTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kuala_Lumpur",
  hour: "numeric",
  minute: "2-digit",
})

function updateClock() {
  const now = new Date()
  clock.dateTime = now.toISOString()
  clock.textContent = malaysiaTime.format(now)
}

updateClock()
setInterval(updateClock, 10000)

const mode = document.querySelector(".mode-btn")
const themeMeta = document.querySelector("meta[name=\"theme-color\"]")

function applyTheme(light) {
  document.body.classList.toggle("light", light)
  mode.setAttribute("aria-pressed", String(light))
  const label = light ? "Dark mode" : "Light mode"
  mode.setAttribute("aria-label", label)
  mode.title = label
  if (themeMeta) themeMeta.content = light ? "#f6f5f1" : "#181a1d"
}

try {
  if (localStorage.getItem("theme") === "light") applyTheme(true)
} catch {}

mode.hidden = false
mode.addEventListener("click", () => {
  const light = !document.body.classList.contains("light")
  applyTheme(light)
  try {
    localStorage.setItem("theme", light ? "light" : "dark")
  } catch {}
})

const computer = document.querySelector(".computer")
const faces = [...computer.querySelectorAll(".face")]
let activeFace = 0
computer.disabled = false
computer.addEventListener("click", () => {
  faces[activeFace].classList.remove("is-active")
  activeFace = (activeFace + 1) % faces.length
  faces[activeFace].classList.add("is-active")
})

const viewer = document.querySelector("dialog")
const closeBtn = viewer.querySelector(".dialog-close")
const titleEl = viewer.querySelector("#dialog-title")
const screenshot = new Image()
viewer.append(screenshot)

let triggerLink = null
for (const link of document.querySelectorAll(".screenshot")) {
  link.addEventListener("click", (event) => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    triggerLink = link
    const title = link.closest("article").querySelector("h3").textContent
    titleEl.textContent = title
    viewer.setAttribute("aria-label", title)
    screenshot.alt = link.dataset.alt || ""
    screenshot.src = link.href
    viewer.showModal()
    closeBtn.focus()
  })
}

closeBtn.addEventListener("click", () => viewer.close())
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close()
})
viewer.addEventListener("close", () => {
  if (triggerLink) triggerLink.focus()
})
