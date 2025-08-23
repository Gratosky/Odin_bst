import { BinarySearchTree } from "./balanced_search_tree";

//Testing the insert method
const tree = new BinarySearchTree();
tree.insert(10);
tree.insert(19);
tree.insert(15);
tree.insert(1);
tree.insert(8);
tree.insert(23);
tree.insert(31);

console.log(tree);

//Testing the find method
console.log("Found 12?", tree.find(12));
console.log("Found 15?", tree.find(15));

//Testing BFS method
const traversal = tree.BFS();
console.log("BFS traversal:", traversal);

//Testing DFS methods
//DFSPreOrder
console.log("DFS Pre-order:", tree.DFSPreOrder());

//DFSPostOrder
console.log("DFS Post-order:", tree.DFSPostOrder());

//DFSInOrder
console.log("DFS In-order:", tree.DFSInOrder());

//Get height of the nodes
console.log("Height of node:", tree.root.height);

//Testing the AVLTree
const avlTree = new BinarySearchTree();
avlTree.insert(10);
avlTree.insert(20);
avlTree.insert(30);
avlTree.insert(40);
avlTree.insert(50);

console.log("Final Tree Height:", avlTree.root.height);
console.log("In-order traversal:", avlTree.DFSInOrder());
