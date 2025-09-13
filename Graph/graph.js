class UndirectedGraph {
    constructor() {
        this.edges = {}
    }
    addVertex(vertex) {
        this.edges[vertex] = {}
    }
    addEdge(vertex1, vertex2, weight) {
        if (weight == undefined) weight = 0

        this.edges[vertex1][vertex2] = weight
        this.edges[vertex2][vertex1] = weight
    }

    removeEdge(vertex1, vertex2) {
        if (this.edges[vertex1] && this.edges[vertex1][vertex2] != undefined) {
            delete this.edges[vertex1][vertex2]
        }
        if (this.edges[vertex2] && this.edges[vertex2][vertex1] != undefined) {
            delete this.edges[vertex2][vertex1]
        }
    }
    removeVertex(vertex) {
        for (var adjacentVertex in this.edges[vertex]) {
            this.removeEdge(adjacentVertex, vertex)
        }
        delete this.edges[vertex]
    }
}



var graph1 = new UndirectedGraph()
graph1.addVertex(1)
graph1.addVertex(2)
graph1.addEdge(1,2, 1)
// console.log(graph1.edges);


class DirectedGraph {
    constructor() {
        this.edges = {}
    }
    addVertex(vertex) {
        this.edges[vertex] = {}
    }
    addEdge(origVertex, destVertex, weight) {
        if (weight === undefined) weight = 0

        this.edges[origVertex][destVertex] = weight
    }
    removeEdge(origVertex, destVertex) {
        if (this.edges[origVertex] && this.edges[origVertex][destVertex] != undefined) delete this.edges[origVertex][destVertex]
    }
    removeVertex(vertex) {
        for (var adjacentVertex in this.edges[vertex]) {
            this.removeEdge(adjacentVertex, vertex)
        }
        delete this.edges[vertex]
    }
}



var digraph = new DirectedGraph()
digraph.addVertex("A")
digraph.addVertex("B")
digraph.addVertex("C")
digraph.addEdge("A", "B", 1)
// digraph.addEdge("A", "C", 4)
digraph.addEdge("B", "C", 2)
digraph.addEdge("C", "A", 3)
// console.log(digraph);

// BFS breadth-first search
DirectedGraph.prototype.traverseBFS = function(vertex, fn) {
    var queue = [],
        visited = {}

    queue.push(vertex)

    while(queue.length) {
        vertex = queue.shift()
        if (!visited[vertex]) {
            visited[vertex] = true
            fn(vertex)
            for (var adjacentVertex in this.edges[vertex]) {
                queue.push(adjacentVertex)
            }
        }
    }
}
// digraph.traverseBFS("B", (vertex) => console.log(vertex))

// DFS depth-first search
DirectedGraph.prototype.traverseDFS = function(vertex, fn) {
    var visited = {}
    this._traverseDFS(vertex, visited, fn)
}

DirectedGraph.prototype._traverseDFS = function(vertex, visited, fn) {
    visited[vertex] = true
    fn(vertex)
    for (var adjacentVertex in this.edges[vertex]) {
        if (!visited[adjacentVertex]) {
            this._traverseDFS(adjacentVertex, visited, fn)
        }
    }
}

// Dijkstra's algorithm (최단 경로 알고리즘)
function _isEmpty(obj) {
    return Object.keys(obj).length === 0
}

function _extractMin(Q, dist) {
    var minimumDistance = Infinity,
        nodeWithMinimunDistance = null;

    for (var node in Q) {
        if (dist[node] <= minimumDistance) {
            minimumDistance = dist[node]
            nodeWithMinimunDistance = node
        }
    }
    return nodeWithMinimunDistance
}

DirectedGraph.prototype.Dijkstra = function(source) {
    // 정점 집합 Q를 생성한다
    var Q = {}, dist = {}
    for (var vertex in this.edges) {
        dist[vertex] = Infinity
        Q[vertex] = this.edges[vertex]
    }
    dist[source] = 0

    while(!_isEmpty(Q)) {
        var u = _extractMin(Q, dist)

        delete Q[u]

        for (var neighbor in this.edges[u]) {
            var alt = dist[u] + this.edges[u][neighbor]
            if (alt < dist[neighbor]) {
                dist[neighbor] = alt
            }
        }
    }
    return dist
}

var digraph1 = new DirectedGraph()
digraph1.addVertex("A")
digraph1.addVertex("B")
digraph1.addVertex("C")
digraph1.addVertex("D")
digraph1.addEdge("A", "B", 1)
digraph1.addEdge("B", "C", 1)
digraph1.addEdge("C", "A", 1)
digraph1.addEdge("A", "D", 1)
console.log(digraph1);
console.log(digraph1.Dijkstra("A"));

