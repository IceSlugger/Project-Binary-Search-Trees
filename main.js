import { Tree, prettyPrint } from './bst.js';

// Helper: Generates an array of random numbers all less than 100
const generateRandomNumbers = (size) => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
};

// 1. Create a binary search tree from random elements
const randomElements = generateRandomNumbers(15);
console.log("Generated Base Data:", randomElements);
const tree = new Tree(randomElements);

console.log("\n=================== INITIAL TREE STATE ===================");
prettyPrint(tree.root);

// 2. Confirm that the tree is balanced
console.log("\nIs the initial tree balanced?:", tree.isBalanced()); // Expected: true

// 3. Print out all elements in traversal sequence formats
const levelOrderData = [];
const preOrderData = [];
const postOrderData = [];
const inOrderData = [];

tree.levelOrderForEach((val) => levelOrderData.push(val));
tree.preOrderForEach((val) => preOrderData.push(val));
tree.postOrderForEach((val) => postOrderData.push(val));
tree.inOrderForEach((val) => inOrderData.push(val));

console.log("Level-Order Traversal:", levelOrderData.join(" -> "));
console.log("Pre-Order Traversal:  ", preOrderData.join(" -> "));
console.log("Post-Order Traversal: ", postOrderData.join(" -> "));
console.log("In-Order Traversal:   ", inOrderData.join(" -> "));

// 4. Unbalance the tree by adding several extreme values > 100
tree.insert(150);
tree.insert(230);
tree.insert(420);
tree.insert(999);

console.log("\n=================== UNBALANCED TREE STATE ===================");
prettyPrint(tree.root);

// 5. Confirm that the tree is unbalanced
console.log("\nIs the tree balanced after adding large values?:", tree.isBalanced()); // Expected: false

// 6. Balance the tree by calling rebalance()
console.log("\nExecuting rebalance()...");
tree.rebalance();

// 7. Confirm that the tree is balanced again
console.log("Is the tree balanced now?:", tree.isBalanced()); // Expected: true

// 8. Print out all elements again after rebalancing
console.log("\n=================== REBALANCED FINAL STATE ===================");
prettyPrint(tree.root);

const finalInOrder = [];
tree.inOrderForEach((val) => finalInOrder.push(val));
console.log("\nFinal In-Order Sorted Layout:", finalInOrder.join(" -> "));