// تحميل بيانات الطلاب من ملف JSON
function loadStudentsData() {
  fetch("students.json")
    .then(response => response.json())
    .then(data => {
      document.getElementById("announcement").textContent = data.announcement;
      document.getElementById("lessonTitle").textContent = data.lesson.title;
      document.getElementById("lessonContent").textContent = data.lesson.content;

      const resourcesList = document.getElementById("resourcesList");
      resourcesList.innerHTML = "";
      data.resources.forEach(item => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.textContent = item.name;
        a.href = item.link;
        li.appendChild(a);
        resourcesList.appendChild(li);
      });
    })
    .catch(error => console.error("خطأ في تحميل بيانات الطلاب:", error));
}

// شاشة التحميل
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash-screen").style.display = "none";
    document.getElementById("main-content").style.display = "block";
    loadStudentsData();
  }, 2500);
});

// زر تحديث
document.getElementById("refreshBtn").addEventListener("click", loadStudentsData);
