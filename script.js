// Initialize CodeMirror Editor
var editor = CodeMirror.fromTextArea(document.getElementById("code-editor"), {
    mode: "python",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4
});
editor.setValue("import turtle\n\n# Создаем черепашку\nt = turtle.Turtle()\nt.shape(\"turtle\")\nt.color(\"green\")\n\n# Рисуем квадрат\nt.speed(3)\nfor _ in range(4):\n    t.forward(100)\n    t.left(90)\n");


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
