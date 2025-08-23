import { BinarySearchTree } from "./balanced_search_tree";

const tree = new BinarySearchTree();
tree.insert(10);
tree.insert(15);
tree.insert(15);
tree.insert(1);
tree.insert(8);
tree.insert(23);
tree.insert(31);

console.log(tree);
