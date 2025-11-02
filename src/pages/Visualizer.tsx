import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Play } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Algorithm data
const algorithms: Record<string, any> = {
  "array-basics": {
    title: "Array Basics",
    description: "Learn how arrays store and access elements in memory",
    pseudocode: `Initialize array A
For i from 0 to length(A)-1:
    Access A[i]`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    for(int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    return 0;
}`,
    data: [
      { index: 0, value: 1 },
      { index: 1, value: 2 },
      { index: 2, value: 3 },
      { index: 3, value: 4 },
      { index: 4, value: 5 },
    ],
  },
  "swap-numbers": {
    title: "Swapping Numbers",
    description: "Understand the fundamental swap operation",
    pseudocode: `temp = a
a = b
b = temp`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 10, temp;
    temp = a;
    a = b;
    b = temp;
    cout << "a = " << a << ", b = " << b;
    return 0;
}`,
    data: [
      { index: 0, value: 5 },
      { index: 1, value: 10 },
    ],
  },
  "loops": {
    title: "Loops & Iteration",
    description: "See how loops work with step-by-step visualization",
    pseudocode: `for i from 1 to 5:
    print i`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    for(int i = 1; i <= 5; i++) {
        cout << i << " ";
    }
    return 0;
}`,
    data: [
      { index: 0, value: 1 },
      { index: 1, value: 2 },
      { index: 2, value: 3 },
      { index: 3, value: 4 },
      { index: 4, value: 5 },
    ],
  },
  "conditionals": {
    title: "If-Else Logic",
    description: "Visualize decision-making in code with branching paths",
    pseudocode: `if a > b:
    print "a is greater"
else:
    print "b is greater"`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 10;
    if(a > b)
        cout << "a is greater";
    else
        cout << "b is greater";
    return 0;
}`,
    data: [
      { index: 0, value: 5 },
      { index: 1, value: 10 },
    ],
  },
};

const Visualizer: React.FC = () => {
  const { level, algoId } = useParams<{ level: string; algoId: string }>();
  const algo = algoId ? algorithms[algoId] : null;
  const [chartData, setChartData] = useState(algo?.data || []);

  // Map level param to display name
  const levelMap: Record<string, string> = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };
  const displayLevel = levelMap[level || "beginner"] || "Beginner";

  if (!algo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold mb-4">Algorithm not found</h1>
        <Link to={`/levels/beginner`}>
          <Button variant="ghost">Back to Beginner</Button>
        </Link>
      </div>
    );
  }

  // Start visualization function
  const startVisualization = () => {
    if (algoId === "array-basics" || algoId === "loops") {
      // Highlight each bar one by one
      const newData = [...chartData];
      newData.forEach((_, idx) => {
        setTimeout(() => {
          const updated = newData.map((item, i) => ({
            ...item,
            highlight: i === idx,
          }));
          setChartData(updated);
        }, idx * 700);
      });
    } else if (algoId === "swap-numbers") {
      // Animate swapping bars
      const newData = [...chartData];
      setTimeout(() => {
        const swapped = [newData[1], newData[0]];
        setChartData(swapped);
      }, 500);
    } else if (algoId === "conditionals") {
      // Highlight the greater value
      const [a, b] = chartData;
      const updated = chartData.map((item, idx) => ({
        ...item,
        highlight: idx === (a.value > b.value ? 0 : 1),
      }));
      setChartData(updated);
    }
  };

  return (
    <div className="min-h-screen px-8 py-12 bg-gray-50">
      {/* Back Button */}
      <Link to={`/levels/beginner`}>
        <Button variant="ghost" className="mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {displayLevel}
        </Button>
      </Link>

      {/* Header */}
      <h1 className="text-4xl font-bold mb-4 text-center">{algo.title}</h1>
      <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">{algo.description}</p>

      {/* Visualization */}
      <Card className="p-6 mb-4">
        <h2 className="font-bold mb-2 text-lg">Visualization (Bar Chart)</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="index" label={{ value: "Index", position: "insideBottom", offset: -5 }} />
              <YAxis label={{ value: "Value", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="value"
                fill="#3b82f6"
                isAnimationActive={false}
                // Color based on highlight
                fillOpacity={1}
                // Dynamic fill color per bar
                shape={(props: any) => {
                  const { x, y, width, height, index } = props;
                  const color = chartData[index].highlight ? "#ef4444" : "#3b82f6";
                  return <rect x={x} y={y} width={width} height={height} fill={color} />;
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Start Visualization Button */}
      <div className="flex justify-center mb-8">
        <Button
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
          onClick={startVisualization}
        >
          <Play className="h-4 w-4" /> Start Visualization
        </Button>
      </div>

      {/* Pseudocode */}
      <Card className="p-6 mb-8">
        <h2 className="font-bold mb-2 text-lg">Pseudocode</h2>
        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">{algo.pseudocode}</pre>
      </Card>

      {/* C++ Code */}
      <Card className="p-6 mb-8">
        <h2 className="font-bold mb-2 text-lg">C++ Implementation</h2>
        <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">{algo.cpp}</pre>
      </Card>
    </div>
  );
};

export default Visualizer;
