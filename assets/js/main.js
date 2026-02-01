const STORAGE = {
  theme: "ape_theme",
  dir: "ape_dir",
};

const studentsData = [
  { name: "Rama Al-Sayed", id: "SVU-2101", program: "Informatics", grade: 82, attendance: 92 },
  { name: "Yazan K.", id: "SVU-2102", program: "Engineering", grade: 67, attendance: 78 },
  { name: "Lina Mahfouz", id: "SVU-2103", program: "Business", grade: 91, attendance: 96 },
  { name: "Omar D.", id: "SVU-2104", program: "Informatics", grade: 49, attendance: 68 },
  { name: "Hala N.", id: "SVU-2105", program: "Engineering", grade: 58, attendance: 72 },
  { name: "Tala S.", id: "SVU-2106", program: "Business", grade: 76, attendance: 88 },
  { name: "Majd R.", id: "SVU-2107", program: "Informatics", grade: 88, attendance: 93 },
  { name: "Nour K.", id: "SVU-2108", program: "Engineering", grade: 64, attendance: 81 },
  { name: "Kareem H.", id: "SVU-2109", program: "Business", grade: 53, attendance: 69 },
  { name: "Samar A.", id: "SVU-2110", program: "Informatics", grade: 95, attendance: 98 },
  { name: "Ziad N.", id: "SVU-2111", program: "Engineering", grade: 71, attendance: 84 },
  { name: "Maya T.", id: "SVU-2112", program: "Business", grade: 62, attendance: 74 },
];

let charts = [];

const riskBadge = (grade, attendance) => {
  if (grade < 50 || attendance < 70) return { label: "High", className: "badge-soft-danger" };
  if (grade < 65 || attendance < 80) return { label: "Medium", className: "badge-soft-warning" };
  return { label: "Low", className: "badge-soft-success" };
};

const setTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    const label = themeToggle.querySelector("span");
    if (theme === "dark") {
      icon.className = "bi bi-brightness-high";
      label.textContent = "Light";
    } else {
      icon.className = "bi bi-moon-stars";
      label.textContent = "Dark";
    }
  }
  refreshCharts();
};

const setDirection = (dir) => {
  document.documentElement.setAttribute("dir", dir);
  const rtlButton = document.getElementById("rtlToggle");
  const ltrCss = document.getElementById("bootstrapLtr");
  const rtlCss = document.getElementById("bootstrapRtl");
  if (rtlButton) rtlButton.textContent = dir === "rtl" ? "LTR" : "RTL";
  if (ltrCss && rtlCss) {
    if (dir === "rtl") {
      ltrCss.disabled = true;
      rtlCss.disabled = false;
    } else {
      ltrCss.disabled = false;
      rtlCss.disabled = true;
    }
  }
};

const renderStudents = (data, page = 1, perPage = 6) => {
  const tbody = document.getElementById("studentsTableBody");
  const pagination = document.getElementById("studentsPagination");
  const countLabel = document.getElementById("studentsCount");
  if (!tbody || !pagination || !countLabel) return;

  const total = data.length;
  const totalPages = Math.max(Math.ceil(total / perPage), 1);
  const start = (page - 1) * perPage;
  const pageItems = data.slice(start, start + perPage);

  tbody.innerHTML = pageItems
    .map((student) => {
      const badge = riskBadge(student.grade, student.attendance);
      return `
        <tr>
          <td>${student.name}</td>
          <td>${student.id}</td>
          <td>${student.program}</td>
          <td>${student.grade}%</td>
          <td>${student.attendance}%</td>
          <td><span class="badge ${badge.className}">${badge.label}</span></td>
        </tr>`;
    })
    .join("");

  countLabel.textContent = `Showing ${pageItems.length} of ${total}`;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  pagination.innerHTML = pages
    .map((p) => {
      const active = p === page ? "active" : "";
      return `<li class="page-item ${active}"><button class="page-link" data-page="${p}">${p}</button></li>`;
    })
    .join("");

  pagination.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => renderStudents(data, Number(btn.dataset.page), perPage));
  });
};

const initStudentTable = () => {
  const searchInput = document.getElementById("studentSearch");
  if (!searchInput) return;
  let currentData = [...studentsData];

  const applyFilter = () => {
    const query = searchInput.value.trim().toLowerCase();
    currentData = studentsData.filter((student) => {
      return (
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.program.toLowerCase().includes(query)
      );
    });
    renderStudents(currentData, 1);
  };

  searchInput.addEventListener("input", applyFilter);
  renderStudents(currentData, 1);
};

const buildCharts = () => {
  charts.forEach((chart) => chart.destroy());
  charts = [];

  const styles = getComputedStyle(document.documentElement);
  const text = styles.getPropertyValue("--text").trim();
  const border = styles.getPropertyValue("--border").trim();
  const primary = styles.getPropertyValue("--primary").trim();
  const accent = styles.getPropertyValue("--accent").trim();
  const muted = styles.getPropertyValue("--muted").trim();

  const grid = {
    color: border,
  };

  const baseOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: text },
      },
    },
    scales: {
      x: { ticks: { color: muted }, grid },
      y: { ticks: { color: muted }, grid },
    },
  };

  const trendCtx = document.getElementById("trendChart");
  if (trendCtx) {
    charts.push(
      new Chart(trendCtx, {
        type: "line",
        data: {
          labels: ["F20", "S21", "F21", "S22", "F22", "S23"],
          datasets: [
            {
              label: "KPI Score",
              data: [72, 76, 79, 82, 85, 88],
              borderColor: primary,
              backgroundColor: "rgba(30, 77, 216, 0.18)",
              tension: 0.4,
              fill: true,
              pointRadius: 3,
            },
          ],
        },
        options: baseOptions,
      })
    );
  }

  const barCtx = document.getElementById("kpiBarChart");
  if (barCtx) {
    charts.push(
      new Chart(barCtx, {
        type: "bar",
        data: {
          labels: ["Informatics", "Business", "Engineering", "Math"],
          datasets: [
            {
              label: "KPI Attainment",
              data: [88, 81, 76, 84],
              backgroundColor: [primary, accent, "#f59e0b", "#10b981"],
              borderRadius: 8,
            },
          ],
        },
        options: baseOptions,
      })
    );
  }

  const pieCtx = document.getElementById("completionPie");
  if (pieCtx) {
    charts.push(
      new Chart(pieCtx, {
        type: "pie",
        data: {
          labels: ["Completed", "In Progress", "At Risk"],
          datasets: [
            {
              data: [62, 26, 12],
              backgroundColor: [primary, accent, "#ef4444"],
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              labels: { color: text },
              position: "bottom",
            },
          },
        },
      })
    );
  }

  const donutCtx = document.getElementById("gapDonut");
  if (donutCtx) {
    charts.push(
      new Chart(donutCtx, {
        type: "doughnut",
        data: {
          labels: ["Conceptual", "Practical", "Assessment"],
          datasets: [
            {
              data: [45, 30, 25],
              backgroundColor: ["#0ea5e9", "#f97316", "#22c55e"],
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              labels: { color: text },
              position: "bottom",
            },
          },
        },
      })
    );
  }
};

const refreshCharts = () => {
  if (typeof Chart === "undefined") return;
  buildCharts();
};

const initReveal = () => {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  elements.forEach((el) => observer.observe(el));
};

const initRefreshTime = () => {
  const refreshEl = document.getElementById("refreshTime");
  if (!refreshEl) return;
  const now = new Date();
  refreshEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

document.addEventListener("DOMContentLoaded", () => {
  const storedTheme = localStorage.getItem(STORAGE.theme) || "light";
  const storedDir = localStorage.getItem(STORAGE.dir) || "ltr";

  setTheme(storedTheme);
  setDirection(storedDir);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE.theme, next);
      setTheme(next);
    });
  }

  const rtlToggle = document.getElementById("rtlToggle");
  if (rtlToggle) {
    rtlToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("dir") === "rtl" ? "ltr" : "rtl";
      localStorage.setItem(STORAGE.dir, next);
      setDirection(next);
    });
  }

  initStudentTable();
  refreshCharts();
  initReveal();
  initRefreshTime();
});
