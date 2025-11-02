import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Play, Pause, RotateCcw, Square } from "lucide-react";

interface Node {
  id: number;
  visited: boolean;
  distance: number;
}

interface Edge {
  from: number;
  to: number;
}

// Graph data
const initialNodes: Node[] = [
  { id: 0, visited: false, distance: 0 },
  { id: 1, visited: false, distance: Infinity },
  { id: 2, visited: false, distance: Infinity },
  { id: 3, visited: false, distance: Infinity },
  { id: 4, visited: false, distance: Infinity },
];

const initialEdges: Edge[] = [
  { from: 0, to: 1 },
  { from: 0, to: 2 },
  { from: 1, to: 3 },
  { from: 2, to: 4 },
  { from: 3, to: 4 },
];

const BFSVisualizer = () => {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(700);
  const stopRef = useRef(false);

  useEffect(() => {
    resetNodes();
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const resetNodes = () => {
    setNodes(initialNodes.map((n) => ({ ...n, visited: false, distance: Infinity })));
    stopRef.current = false;
    setIsRunning(false);
  };

  const runBFS = async () => {
    setIsRunning(true);
    stopRef.current = false;

    // Build adjacency list
    const adj: Record<number, number[]> = {};
    initialEdges.forEach((e) => {
      if (!adj[e.from]) adj[e.from] = [];
      adj[e.from].push(e.to);
      if (!adj[e.to]) adj[e.to] = [];
      adj[e.to].push(e.from);
    });

    const visited = new Set<number>();
    const queue: number[] = [0];
    const dist: number[] = Array(initialNodes.length).fill(Infinity);
    dist[0] = 0;

    while (queue.length > 0) {
      const u = queue.shift()!;
      if (stopRef.current) break;

      visited.add(u);

      setNodes((prev) =>
        prev.map((node) =>
          node.id === u ? { ...node, visited: true, distance: dist[u] } : node
        )
      );

      await sleep(speed);

      for (const v of adj[u]) {
        if (!visited.has(v) && dist[v] === Infinity) {
          dist[v] = dist[u] + 1;
          queue.push(v);
        }
      }
    }

    setIsRunning(false);
  };

  const stopAlgorithm = () => {
    stopRef.current = true;
    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link to="/levels/advanced">
          <Button variant="ghost" className="mb-8 flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Advanced
          </Button>
        </Link>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3 text-gray-800">Breadth-First Search (BFS)</h1>
          <p className="text-lg text-gray-600">
            Visualize BFS traversal through connected nodes in a graph.
          </p>
        </div>

        {/* Visualization Grid */}
        <Card className="p-6 mb-6">
          <div className="grid grid-cols-5 gap-4 justify-center">
            {nodes.map((node) => (
              <div
                key={node.id}
                className={`flex flex-col items-center justify-center h-24 rounded-lg shadow-md transition-all duration-500 ${
                  node.visited ? "bg-green-500 text-white" : "bg-blue-500 text-white"
                }`}
              >
                <span className="font-bold">Node {node.id}</span>
                <span className="font-mono text-sm">
                  {node.distance === Infinity ? "∞" : node.distance}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Controls */}
        <Card className="p-6 mb-6 flex flex-wrap items-center gap-4">
          <Button
            onClick={runBFS}
            disabled={isRunning}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            {isRunning ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            {isRunning ? "Running..." : "Start"}
          </Button>

          <Button
            onClick={stopAlgorithm}
            disabled={!isRunning}
            variant="destructive"
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            <Square className="mr-2 h-4 w-4" /> Stop
          </Button>

          <Button
            onClick={resetNodes}
            disabled={isRunning}
            variant="outline"
            className="border-gray-500 text-gray-700 hover:bg-gray-100"
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Reset
          </Button>

          <div className="flex items-center gap-2">
            <label className="text-gray-600 text-sm">Speed:</label>
            <input
              type="range"
              min={200}
              max={1500}
              step={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={isRunning}
              className="w-32"
            />
            <span className="text-gray-600 text-sm">{speed}ms</span>
          </div>
        </Card>

        {/* Pseudocode & C++ Implementation */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-3">Pseudocode</h3>
            <pre className="font-mono text-sm bg-gray-100 p-4 rounded-lg overflow-x-auto">
{`function BFS(Graph, source):
    create a queue Q
    mark source as visited
    Q.enqueue(source)

    while Q is not empty:
        u = Q.dequeue()
        for each neighbor v of u:
            if v is not visited:
                mark v as visited
                Q.enqueue(v)`}</pre>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-3">C++ Implementation</h3>
            <pre className="font-mono text-sm bg-gray-100 p-4 rounded-lg overflow-x-auto">
{`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    adj[0] = {1, 2};
    adj[1] = {3};
    adj[2] = {4};
    adj[3] = {4};

    vector<bool> visited(n, false);
    queue<int> q;

    q.push(0);
    visited[0] = true;

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        cout << u << " ";

        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }

    return 0;
}`}</pre>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BFSVisualizer;
