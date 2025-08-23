class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  //Method to insert a value to the tree
  insert(value) {
    this.root = this._insertNode(this.root, value);
  }

  //Private method to traverse the tree recursively and place the node on the right position
  _insertNode(node, value) {
    if (node === null) {
      return new Node(value);
    }

    if (value < node.value) {
      node.left = this._insertNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._insertNode(node.right, value);
    } else {
      return node;
    }

    //On way back up te call stack, update height and check balance
    node.height =
      1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    const balanceFactor = this.getBalanceFactor(node);

    //Perform rotations to fix imbalances
    //Left-Left case
    if (balanceFactor > 1 && value < node.left.value) {
      return this.rotateRight(node);
    }

    //Right-Right case
    if (balanceFactor < -1 && value > node.right.value) {
      return this.rotateLeft(node);
    }

    //Left-Right case
    if (balanceFactor > 1 && value > node.left.value) {
      node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }

    //Right-Left case
    if (balanceFactor < -1 && value < node.right.value) {
      node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }

    return node;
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

  //Helper to get height of a given node
  getHeight(node) {
    if (!node) {
      return 0;
    }
    return node.height;
  }

  //Helper method to calculate the balance factor
  getBalanceFactor(node) {
    if (!node) {
      return 0;
    }
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  //Method to rotate tree to right
  rotateRight(pivot) {
    let newRoot = pivot.left;

    let temp = newRoot.right;

    newRoot.right = pivot;
    pivot.left = temp;

    pivot.height =
      1 + Math.max(this.getHeight(pivot.left), this.getHeight(pivot.right));
    newRoot.height =
      1 + Math.max(this.getHeight(newRoot.left), this.getHeight(newRoot.right));

    return newRoot;
  }

  //Method to rotate tree to the left
  rotateLeft(pivot) {
    let newRoot = pivot.right;

    let temp = newRoot.left;

    newRoot.left = pivot;
    pivot.right = temp;

    pivot.height =
      1 + Math.max(this.getHeight(pivot.right), this.getHeight(pivot.left));
    newRoot.height =
      1 + Math.max(this.getHeight(newRoot.right), this.getHeight(newRoot.left));

    return newRoot;
  }

  //IsBalanced method to check if tree is balanced
  isBalanced(node = this.root) {
    if (!node) {
      return true;
    }

    const balanceFactor = this.getBalanceFactor(node);
    if (balanceFactor > 1 || balanceFactor < -1) {
      return false;
    }

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  //Rebalance method to rebuild tree from scratch
  rebalance() {
    const sortedValues = this.DFSInOrder();

    this.root = this._buildBalancedTree(
      sortedValues,
      0,
      sortedValues.length - 1
    );
  }

  _buildBalancedTree(arr, start, end) {
    if (start > end) {
      return null;
    }

    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);

    node.left = this._buildBalancedTree(arr, start, mid - 1);
    node.right = this._buildBalancedTree(arr, mid + 1, end);

    node.height =
      1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));

    return node;
  }
}
