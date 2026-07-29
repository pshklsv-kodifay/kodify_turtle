// Initialize CodeMirror Editor
var editor = CodeMirror.fromTextArea(document.getElementById("code-editor"), {
    mode: "python",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4
});
editor.setValue("import turtle\n\n# --- Подготовка ---\nt = turtle.Turtle()\nt.shape(\"turtle\") # Set the shape to a turtle\n");

const pixelArtTemplate = `import turtle

# --- Подготовка ---
t = turtle.Turtle()
t.speed(0) # Максимальная скорость для мгновенной отрисовки
t.penup()
t.hideturtle() # Спрячем черепашку, чтобы не мешала

PIXEL_SIZE = 20 # Размер одного "пикселя"

# --- Волшебная функция для рисования пикселя ---
def draw_pixel(x, y, color):
    t.goto(x * PIXEL_SIZE, y * PIXEL_SIZE)
    t.pendown()
    t.begin_fill()
    t.fillcolor(color)
    for _ in range(4):
        t.forward(PIXEL_SIZE)
        t.left(90)
    t.end_fill()
    t.penup()

draw_pixel(0, 0, "green")
# Добавьте здесь еще вызовы draw_pixel, чтобы дорисовать персонажа!
`;

const patternTemplate = `import turtle
t = turtle.Turtle()
t.speed(0) # Увеличим скорость
screen = turtle.Screen()
screen.bgcolor("black")
t.pencolor("yellow")`;

document.getElementById('load-template-button').addEventListener('click', function() {
    editor.setValue(pixelArtTemplate);
});

document.getElementById('load-pattern-template-button').addEventListener('click', function() {
    editor.setValue(patternTemplate);
});


function outf(text) {
    // This function can be used to display program output, but we don't have a dedicated area for it.
    // We can log it to the console for debugging.
    console.log(text);
}

function builtinRead(x) {
    if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined)
            throw "File not found: '" + x + "'";
    return Sk.builtinFiles["files"][x];
}

function runit() {
   var prog = editor.getValue(); // Get code from CodeMirror editor
   
   // Clear the canvas
   var canvas = document.getElementById('turtle-canvas');
   while (canvas.firstChild) {
       canvas.removeChild(canvas.firstChild);
   }

   Sk.pre = "output";
   Sk.configure({output:outf, read:builtinRead});
   (Sk.TurtleGraphics || (Sk.TurtleGraphics = {})).target = 'turtle-canvas';
   
   var myPromise = Sk.misceval.asyncToPromise(function() {
       return Sk.importMainWithBody("<stdin>", false, prog, true);
   });

   myPromise.then(function(mod) {
       console.log('Success');
   },
    function(err) {
        // Display error to the user in a more friendly way
        var errorDiv = document.createElement('pre');
        errorDiv.style.color = 'red';
        errorDiv.textContent = err.toString();
        canvas.appendChild(errorDiv);
        console.log(err.toString());
   });
}

document.getElementById('run-button').addEventListener('click', runit);
