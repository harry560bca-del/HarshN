// Animate cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    setTimeout(() => { card.style.opacity = "1"; }, i * 500);
  });
});

// Tool Source Codes
function showCode(tool) {
  let codeBox = document.getElementById("code-box");
  let codes = {
    python: `# Python Example
def greet(name):
    return f"Hello, {name}! Welcome to coding."
print(greet("Harshdeep"))`,
    
    java: `// Java Example
public class HelloWorld {
  public static void main(String[] args) {
    System.out.println("Hello Harshdeep, Keep Coding!");
  }
}`,
    
    html: `<!-- HTML Example -->
<!DOCTYPE html>
<html>
<head><title>Sample</title></head>
<body>
  <h1>Hello World</h1>
  <p>This is a simple HTML page.</p>
</body>
</html>`,
    
    css: `/* CSS Example */
body {
  background: linear-gradient(to right, #ff4ecd, #ffd93d);
  color: white;
  font-family: Arial;
}`,
    
    js: `// JavaScript Example
function welcome(user) {
  alert("Welcome " + user + " to Anime Coder World!");
}
welcome("Harshdeep");`
  };
  
  codeBox.textContent = codes[tool] || "No code available.";
}
