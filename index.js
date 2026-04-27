function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();
  const priorityQueue = [];

  // Initialize distances
  for (let vertex in graph) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  // Push start node
  priorityQueue.push({ node: start, distance: 0 });

  while (priorityQueue.length > 0) {
    // Sort queue by smallest distance (simple priority queue)
    priorityQueue.sort((a, b) => a.distance - b.distance);

    const { node: currentNode } = priorityQueue.shift();

    if (visited.has(currentNode)) continue;
    visited.add(currentNode);

    // Explore neighbors
    for (let neighbor in graph[currentNode]) {
      const weight = graph[currentNode][neighbor];
      const newDistance = distances[currentNode] + weight;

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
        priorityQueue.push({ node: neighbor, distance: newDistance });
      }
    }
  }

  return distances;
}

const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 }
};

const result = dijkstra(graph, 'A');
console.log(result);

// Expected:
// { A: 0, B: 4, C: 2, D: 5 }