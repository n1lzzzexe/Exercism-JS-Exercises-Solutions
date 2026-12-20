export class Size {
  constructor(width = 80, height = 60) {
    this.width = width;
    this.height = height;
  }

  resize(newWidth, newHeight) {
    this.width = newWidth;
    this.height = newHeight;
  }
}

export class Position {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  move(newX, newY) {
    this.x = newX;
    this.y = newY;
  }
}

export class ProgramWindow {
  constructor(screenSize) {
    this.screenSize = screenSize || new Size(800, 600);
    this.size = new Size();
    this.position = new Position();
  }

 resize(newSize) {
  const maxWidth = this.screenSize.width - this.position.x;
  const maxHeight = this.screenSize.height - this.position.y;

  // Make sure you pass maxWidth here, NOT this.screenSize.width
  const clampedWidth = Math.max(1, Math.min(newSize.width, maxWidth));
  const clampedHeight = Math.max(1, Math.min(newSize.height, maxHeight));

  this.size.resize(clampedWidth, clampedHeight);
}

  move(newPosition) {
    // Ensure position is not negative
    const x = Math.max(0, newPosition.x);
    const y = Math.max(0, newPosition.y);
    
    // Don't let window go off screen
    const maxX = this.screenSize.width - this.size.width;
    const maxY = this.screenSize.height - this.size.height;
    
    this.position.move(
      Math.min(x, maxX),
      Math.min(y, maxY)
    );
  }
}
export function changeWindow(programWindow) {
  // Move to (0, 0) first or resize first so current position doesn't clip the 400x300 size
  programWindow.move(new Position());
  programWindow.resize(new Size(400, 300));
  programWindow.move(new Position(100, 150));

  return programWindow;
}


