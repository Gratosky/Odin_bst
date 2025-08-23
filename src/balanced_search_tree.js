class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  //Method to insert a value to the tree
  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) return undefined;

      if (value < current.value) {
        if (current.left === null) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  //Method to find a value in the tree
  find(value) {
    if (this.root === null) return false;

    let current = this.root;
    let found = false;

    while (current && !found) {
      if (value < current.value) {
        current = current.left;
      } else if (value > current.value) {
        current = current.right;
      } else {
        found = true;
      }
    }

    if (found) return current;
    return false;
  }

  //Breadth-first search method
  BFS() {
    let node = this.root;
    let queue = [];
    let results = [];

    if (!node) return results;

    queue.push(node);

    while (queue.length) {
      node = queue.shift();
      results.push(node.value);

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }

    return results;
  }

  //depth-first searchmethods
  //Pre-order traversal
  DFSPreOrder() {
    let results = [];
    function traverse(node) {
      if (node) {
        results.push(node.value);
        traverse(node.left);
        traverse(node.right);
      }
    }
    traverse(this.root);
    return results;
  }

  //Post-order traversal
  DFSPostOrder() {
    let results = [];
    function traverse(node) {
      if (node) {
        traverse(node.left);
        traverse(node.right);
        results.push(node.value);
      }
    }
    traverse(this.root);
    return results;
  }

  //In-order traversal
  DFSInOrder() {
    let results = [];
    function traverse(node) {
      if (node) {
        traverse(node.left);
        results.push(node.value);
        traverse(node.right);
      }
    }
    traverse(this.root);
    return results;
  }
}
