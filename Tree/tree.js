function TreeNode(value) {
    this.value = value
    this.children = []
}

function BinaryTreeNode(value) {
    this.value = value
    this.left = null
    this.right = null
}

function BinaryTree() {
    this.root = null
}

function BinarySearchTree() {
    this._root = null
}


// 삽입
BinarySearchTree.prototype.insert = function(value) {
    var thisNode = {left: null, right: null, value: value}
    if (!this._root) {
        this._root = thisNode
    } else {
        var currentRoot = this._root
        while(true) {
            if (currentRoot.value>value) {
                if (currentRoot.left!=null) {
                    currentRoot = currentRoot.left
                } else {
                    currentRoot.left = thisNode
                    break
                }
            } else if (currentRoot.value<value) {
                if (currentRoot.right!=null) {
                    currentRoot = currentRoot.right
                } else {
                    currentRoot.right = thisNode
                    break
                }
            } else {
                break
            }
        }
    }
}


// 삭제
BinarySearchTree.prototype.remove = function (value) {

    return deleteRecursively(this._root, value)

    function deleteRecursively(root, value) {
        if (!root) {
            return null
        } else if (value<root.value) {
            root.left = deleteRecursively(root.left, value)
        } else if (value>root.value) {
            root.right = deleteRecursively(root.right, value)
        } else {
            // 자식이 없는 경우
            if (!root.left && !root.right) {
                return null
            } else if (!root.left) {
                root = root.right
                return root
            } else if (!root.right) {
                root = root.left
                return root
            } else {
                var temp = findMin(root.right)
                root.value = temp.value
                root.right = deleteRecursively(root.right, temp.value)
                return root
            }
        }
        return root
    }

    function findMin(root) {
        while(root.left) {
            root = root.left
        }
        return root
    }
}

// 검색
BinarySearchTree.prototype.findNode = function (value) {
    var currentRoot = this._root,
        found = false
    while(currentRoot) {
        if (currentRoot.value>value) {
            currentRoot = currentRoot.left
        } else if (currentRoot.value<value) {
            currentRoot = currentRoot.right
        } else {
            found = true
            break
        }
    }
    return found
}

var bst1 = new BinarySearchTree()
bst1.insert(1)
bst1.insert(3)
bst1.insert(2)
// console.log(bst1.findNode(3));
// console.log(bst1.findNode(5));
// console.log(bst1._root.right);

function AVLTree(value) {
    this.left = null
    this.right = null
    this.value = value
    this.depth = 1
}

AVLTree.prototype.setDepthBasedOnChildren = function () {
    if (this.node == null) {
        this.depth = 1
    }

    if (this.left != null) {
        this.depth = this.left.depth + 1
    }
    if (this.right != null && this.depth <= this.right.depth) {
        this.depth = this.right.depth + 1
    }
}

 