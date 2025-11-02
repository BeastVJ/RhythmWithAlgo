import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Play } from "lucide-react";

interface Node {
  id: number;
  x: number;
  y: number;
  left?: number;
  right?: number;
}

// Binary tree structure (positions are px within svg viewBox)
const treeNodes: Node[] = [
  { id: 1, x: 400, y: 100, left: 2, right: 3 },
  { id: 2, x: 250, y: 200, left: 4, right: 5 },
  { id: 3, x: 550, y: 200, left: 6, right: 7 },
  { id: 4, x: 180, y: 320 },
  { id: 5, x: 320, y: 320 },
  { id: 6, x: 480, y: 320 },
  { id: 7, x: 620, y: 320 },
];

const pseudocode = {
  preorder: `Preorder(node):
  if node == NULL:
    return
  visit(node)
  Preorder(node.left)
  Preorder(node.right)`,

  inorder: `Inorder(node):
  if node == NULL:
    return
  Inorder(node.left)
  visit(node)
  Inorder(node.right)`,

  postorder: `Postorder(node):
  if node == NULL:
    return
  Postorder(node.left)
  Postorder(node.right)
  visit(node)`,
};

const cppCode = {
  preorder: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val): data(val), left(NULL), right(NULL) {}
};

void preorder(Node* root) {
    if (!root) return;
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

int main() {
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->left = new Node(6);
    root->right->right = new Node(7);
    preorder(root);
}`,
  inorder: `void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}`,
  postorder: `void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}`,
};

const TreeTraversalVisualizer: React.FC = () => {
  const [visited, setVisited] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"preorder" | "inorder" | "postorder">(
    "preorder"
  );

  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
  const getNode = (id?: number) => treeNodes.find((n) => n.id === id);

  // Recursive traversal with await delays to animate step-by-step
  const traverse = async (nodeId?: number, type: string) => {
    if (!nodeId) return;
    const node = getNode(nodeId);
    if (!node) return;

    if (type === "preorder") {
      setCurrent(node.id);
      setVisited((prev) => [...prev, node.id]);
      await delay(700);
      await traverse(node.left, type);
      await traverse(node.right, type);
    } else if (type === "inorder") {
      await traverse(node.left, type);
      setCurrent(node.id);
      setVisited((prev) => [...prev, node.id]);
      await delay(700);
      await traverse(node.right, type);
    } else if (type === "postorder") {
      await traverse(node.left, type);
      await traverse(node.right, type);
      setCurrent(node.id);
      setVisited((prev) => [...prev, node.id]);
      await delay(700);
    }
  };

  const startTraversal = async () => {
    if (isRunning) return;
    setVisited([]);
    setIsRunning(true);
    await traverse(1, mode);
    // small pause so last highlight is visible
    await delay(400);
    setCurrent(null);
    setIsRunning(false);
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-50">
      <Link to="/levels/advanced">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Advanced Level
        </Button>
      </Link>

      <h1 className="text-3xl font-bold mb-3 text-center">
        Tree Traversal Visualization
      </h1>
      <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
        Visualize <strong>Preorder</strong>, <strong>Inorder</strong>, and{" "}
        <strong>Postorder</strong> traversal orders of a sample binary tree.
      </p>

      <Card className="p-6 mb-6">
        <div className="flex justify-center gap-3 mb-5">
          <Button
            variant={mode === "preorder" ? "default" : "outline"}
            onClick={() => setMode("preorder")}
            disabled={isRunning}
          >
            Preorder
          </Button>
          <Button
            variant={mode === "inorder" ? "default" : "outline"}
            onClick={() => setMode("inorder")}
            disabled={isRunning}
          >
            Inorder
          </Button>
          <Button
            variant={mode === "postorder" ? "default" : "outline"}
            onClick={() => setMode("postorder")}
            disabled={isRunning}
          >
            Postorder
          </Button>
        </div>

        {/* svg canvas */}
        <div className="w-full h-[420px] bg-gray-100 rounded-lg overflow-visible">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 800 420"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* edges */}
            {treeNodes.map((node) => (
              <React.Fragment key={node.id}>
                {node.left && (
                  <line
                    x1={node.x}
                    y1={node.y + 10}
                    x2={getNode(node.left)?.x}
                    y2={getNode(node.left)?.y - 10}
                    stroke="#9ca3af"
                    strokeWidth={2}
                  />
                )}
                {node.right && (
                  <line
                    x1={node.x}
                    y1={node.y + 10}
                    x2={getNode(node.right)?.x}
                    y2={getNode(node.right)?.y - 10}
                    stroke="#9ca3af"
                    strokeWidth={2}
                  />
                )}
              </React.Fragment>
            ))}

            {/* nodes as circles using CSS transform transitions */}
            {treeNodes.map((node) => {
              const isVisited = visited.includes(node.id);
              const isCurrent = current === node.id;
              const fill = isCurrent ? "#2563eb" : isVisited ? "#16a34a" : "#9ca3af";
              const transformStyle = {
                transformBox: "fill-box" as const,
                transformOrigin: "center" as const,
                transform: isCurrent ? "scale(1.25)" : "scale(1)",
                transition: "transform 260ms cubic-bezier(.2,.9,.2,1), fill 200ms",
              };

              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={22}
                    fill={fill}
                    style={transformStyle}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                  <text
                    x={node.x}
                    y={node.y + 6}
                    textAnchor="middle"
                    fill="white"
                    fontSize="14"
                    fontWeight="700"
                    pointerEvents="none"
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex justify-center mt-6">
          <Button
            onClick={startTraversal}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
            disabled={isRunning}
          >
            <Play className="h-4 w-4 mr-2" />
            Start Visualization
          </Button>
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h3 className="font-bold mb-2 capitalize">{mode} Pseudocode</h3>
        <pre className="bg-gray-100 p-4 rounded text-sm font-mono whitespace-pre-wrap">
          {pseudocode[mode]}
        </pre>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold mb-2">C++ Implementation</h3>
        <pre className="bg-gray-100 p-4 rounded text-sm font-mono whitespace-pre-wrap">
          {cppCode[mode]}
        </pre>
      </Card>
    </div>
  );
};

export default TreeTraversalVisualizer;
