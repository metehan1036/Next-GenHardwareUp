document.addEventListener("DOMContentLoaded", function () {
  var generateBtn = document.getElementById("generateBtn");
  var buildResult = document.getElementById("buildResult");
  var contactForm = document.getElementById("contactForm");
  var formFeedback = document.getElementById("formFeedback");

  var builds = {
    esports_mid: {
      title: "Competitive FPS Balanced Build",
      cpu: "AMD Ryzen 7 7800X3D",
      gpu: "NVIDIA GeForce RTX 5060 Ti 16GB",
      board: "B850 DDR5 Motherboard + 32GB 6000MHz RAM",
      monitor: "240Hz - 300Hz Fast IPS Gaming Monitor"
    },
    esports_high: {
      title: "Competitive FPS Enthusiast Pro Build",
      cpu: "AMD Ryzen 7 9800X3D",
      gpu: "NVIDIA GeForce RTX 5070 Ti 16GB",
      board: "X870 DDR5 Motherboard + 360mm AIO Liquid Cooler",
      monitor: "27\" 2K 360Hz OLED Display"
    },
    ai_mid: {
      title: "Coding & AI Starter Build",
      cpu: "AMD Ryzen 7 7800X3D",
      gpu: "NVIDIA GeForce RTX 5060 Ti 16GB (High VRAM)",
      board: "B850 Motherboard + 32GB DDR5 RAM",
      monitor: "27\" 2K IPS High-Clarity Monitor"
    },
    ai_high: {
      title: "AI & Heavy Multitasking Pro Build",
      cpu: "AMD Ryzen 7 9800X3D",
      gpu: "NVIDIA GeForce RTX 5070 Ti 16GB GDDR7",
      board: "X870 Motherboard + 64GB DDR5 + 360mm AIO",
      monitor: "27\" 2K 360Hz OLED / Dual-Monitor Setup"
    },
    allround_mid: {
      title: "2K Gaming & Streaming Balanced Build",
      cpu: "AMD Ryzen 7 7800X3D",
      gpu: "NVIDIA GeForce RTX 5060 Ti 16GB",
      board: "B850 Motherboard + 32GB DDR5",
      monitor: "27\" 2K 240Hz Fast IPS"
    },
    allround_high: {
      title: "2K Ultra & Creator Flagship Build",
      cpu: "AMD Ryzen 7 9800X3D",
      gpu: "NVIDIA GeForce RTX 5070 Ti 16GB",
      board: "X870 Motherboard + 32GB DDR5 + 360mm AIO",
      monitor: "27\" 2K 360Hz OLED"
    }
  };

  if (generateBtn) {
    generateBtn.addEventListener("click", function () {
      var workload = document.getElementById("workload").value;
      var tier = document.getElementById("tier").value;
      var selected = builds[workload + "_" + tier];

      buildResult.innerHTML =
        "<h4>" + selected.title + "</h4>" +
        "<ul class='spec-list'>" +
        "<li><strong>CPU:</strong> " + selected.cpu + "</li>" +
        "<li><strong>GPU:</strong> " + selected.gpu + "</li>" +
        "<li><strong>Platform:</strong> " + selected.board + "</li>" +
        "<li><strong>Display:</strong> " + selected.monitor + "</li>" +
        "</ul>";
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("userName").value.trim();
      var games = document.getElementById("targetGames").value.trim();
      formFeedback.textContent =
        "Thank you, " + name + "! Your build inquiry for (" + games + ") has been recorded.";
      contactForm.reset();
    });
  }
});