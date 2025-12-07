// Shape drawing script edited by Zamantha Almanza

// Base class Shape
class Shape {
    constructor(color) {
        this.color = color;
    }

    // Placeholder method to be overridden by subclasses
    draw() {
        return '';
    }
}

// Circle class extending Shape
class Circle extends Shape {
    constructor(color) {
        super(color);
    }

    draw() {
        const circle = document.createElement('div');
        circle.className = 'shape circle';
        circle.style.backgroundColor = this.color;
        circle.style.width = '100px';
        circle.style.height = '100px';
        return circle;
    }
}

// Triangle class extending Shape
class Triangle extends Shape {
    constructor(color) {
        super(color);
    }

    draw() {
        const triangle = document.createElement('div');
        triangle.className = 'shape triangle';
        triangle.style.borderBottomColor = this.color;
        return triangle;
    }
}

//Rectangle class extending Shape
class Rectangle extends Shape {
    constructor(color) {
        super(color);
    }

    //Draw method degines rectangle's size and color
    draw() {
        const rectangle = document.createElement('div');
        rectangle.className = 'shape rectangle';
        rectangle.style.backgroundColor = this.color;
        rectangle.style.width = '100px';
        rectangle.style.height = '100px';
        return rectangle;
    }
}

//ShapeManager class to manage shapes
class ShapeManager {
    //Constructor initializing empty array to store shapes
    constructor () {
        this.shapes = [];
    }

    //addShape method to add new shapes to shapes array and calls updateShapeContainer
    addShape(newShape) {
        this.shapes.push(newShape);
        this.updateShapeContainer();
    }

    //updateShapeContainer method to update UI by rendering each shape in the array
    updateShapeContainer () {
        const shapeContainer = document.getElementById('shapeContainer');
        shapeContainer.innerHTML = '';

        this.shapes.forEach(shape => {
            const shapeElement = shape.draw();
            shapeContainer.appendChild(shapeElement);
        });
    }
}

// Initialize ShapeManager
// The ShapeManager instance will manage all shapes created through the form
const shapeManager = new ShapeManager();

// Handle form submission to add a new shape
document.getElementById('addShapeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const shapeType = document.getElementById('shapeType').value;
    const color = document.getElementById('color').value;

    let newShape;

    // Ensure that the Rectangle class is implemented before testing this functionality
    switch (shapeType) {
        case 'circle':
            newShape = new Circle(color);
            break;
        case 'rectangle':
            newShape = new Rectangle(color);
            break;
        case 'triangle':
            newShape = new Triangle(color);
            break;
    }

    shapeManager.addShape(newShape);

    // Clear form inputs
    document.getElementById('shapeType').value = 'circle';
    document.getElementById('color').value = '#000000';
});