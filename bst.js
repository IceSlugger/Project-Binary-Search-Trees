// 1. Node Class
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// 2. Tree Class
class Tree {
  constructor(array) {
    // Sort array numerically and strip duplicates completely
    const sortedUniqueArray = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(sortedUniqueArray, 0, sortedUniqueArray.length - 1);
  }

  // 3. Build Tree Method (Recursive Mid-point splits)
  buildTree(array, start, end) {
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const node = new Node(array[mid]);

    node.left = this.buildTree(array, start, mid - 1);
    node.right = this.buildTree(array, mid + 1, end);

    return node;
  }

  // 4. Includes Method (Returns true or false)
  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (value === current.data) return true;
      current = value < current.data ? current.left : current.right;
    }
    return false;
  }

  // Helper to retrieve a specific Node reference
  _findNode(value) {
    let current = this.root;
    while (current !== null) {
      if (value === current.data) return current;
      current = value < current.data ? current.left : current.right;
    }
    return null;
  }

  // 5. Insert Method (Maintains leaf properties without duplicates)
  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let current = this.root;
    while (true) {
      if (value === current.data) return; // Prevent duplicate injection
      if (value < current.data) {
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  // 6. DeleteItem Method (Handles 0, 1, or 2 children edge cases safely)
  deleteItem(value) {
    this.root = this._deleteNode(this.root, value);
  }

  _deleteNode(root, value) {
    if (root === null) return null;

    if (value < root.data) {
      root.left = this._deleteNode(root.left, value);
    } else if (value > root.data) {
      root.right = this._deleteNode(root.right, value);
    } else {
      // Target item located!
      // Case A & B: Node has 0 children or only 1 child
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      // Case C: Node has 2 children
      // Find the In-Order Successor (smallest value in the right subtree)
      root.data = this._minValue(root.right);
      // Delete that duplicated successor node downstream
      root.right = this._deleteNode(root.right, root.data);
    }
    return root;
  }

  _minValue(root) {
    let minV = root.data;
    while (root.left !== null) {
      minV = root.left.data;
      root = root.left;
    }
    return minV;
  }

  // 7. LevelOrderForEach Method (Breadth-First using a queue structure)
  levelOrderForEach(callback) {
    if (!callback) throw new Error("A callback function is required.");
    if (this.root === null) return;

    const queue = [this.root];
    while (queue.length > 0) {
      const current = queue.shift();
      callback(current.data);
      if (current.left !== null) queue.push(current.left);
      if (current.right !== null) queue.push(current.right);
    }
  }

  // 8. Depth-First Traversal Paths (In-Order, Pre-Order, Post-Order)
  inOrderForEach(callback) {
    if (!callback) throw new Error("A callback function is required.");
    this._inOrder(this.root, callback);
  }

  _inOrder(node, callback) {
    if (node === null) return;
    this._inOrder(node.left, callback);
    callback(node.data);
    this._inOrder(node.right, callback);
  }

  preOrderForEach(callback) {
    if (!callback) throw new Error("A callback function is required.");
    this._preOrder(this.root, callback);
  }

  _preOrder(node, callback) {
    if (node === null) return;
    callback(node.data);
    this._preOrder(node.left, callback);
    this._preOrder(node.right, callback);
  }

  postOrderForEach(callback) {
    if (!callback) throw new Error("A callback function is required.");
    this._postOrder(this.root, callback);
  }

  _postOrder(node, callback) {
    if (node === null) return;
    this._postOrder(node.left, callback);
    this._postOrder(node.right, callback);
    callback(node.data);
  }

  // 9. Height Method (Max edges down to a leaf node)
  height(value) {
    const targetNode = this._findNode(value);
    if (!targetNode) return undefined;
    return this._getNodeHeight(targetNode);
  }

  _getNodeHeight(node) {
    if (node === null) return -1; // Edges definition means null is structural step -1
    return 1 + Math.max(this._getNodeHeight(node.left), this._getNodeHeight(node.right));
  }

  // 10. Depth Method (Edges tracing back upwards to the absolute root)
  depth(value) {
    let current = this.root;
    let edgeCount = 0;
    while (current !== null) {
      if (value === current.data) return edgeCount;
      edgeCount++;
      current = value < current.data ? current.left : current.right;
    }
    return undefined;
  }

  // 11. IsBalanced Method (Verifies height variance <= 1 everywhere)
  isBalanced() {
    return this._isNodeBalanced(this.root);
  }

  _isNodeBalanced(node) {
    if (node === null) return true;

    const leftHeight = this._getNodeHeight(node.left);
    const rightHeight = this._getNodeHeight(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this._isNodeBalanced(node.left) && this._isNodeBalanced(node.right);
  }

  // 12. Rebalance Method (Flattens tree via In-Order tracking then recreates structure)
  rebalance() {
    const values = [];
    this.inOrderForEach((val) => values.push(val));
    this.root = this.buildTree(values, 0, values.length - 1);
  }
}

// Official visualizer helper
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) return;
  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '} ${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

export { Tree, prettyPrint };