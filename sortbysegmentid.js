function filterBySegment(data, segmentId) {
    // Filter segments by segmentId
    const filteredSegments = data.segments.filter(entry => entry.segment_id === segmentId);

    // Filter SNVs by segmentId
    const filteredSnvs = data.snvs.filter(entry => entry.segment_id === segmentId);

    // Filter tree nodes' segments by segmentId
    const treeNodes = data.tree.nodes.map(node => {
        const filteredNodeSegments = node.segments.filter(entry => entry.segment_id === segmentId);
        return filteredNodeSegments.length ? { node_id: node.node_id, segments: filteredNodeSegments } : null;
    }).filter(node => node !== null);

    // Construct the filtered data structure
    const filteredData = {
        segments: filteredSegments,
        snvs: filteredSnvs,
        tree: {
            nodes: treeNodes,
            edges: data.tree.edges
        }
    };

    return filteredData;
}
//example
const data = {
    segments: [
        { segment_id: 1, name: "Segment 1" },
        { segment_id: 2, name: "Segment 2" }
    ],
    snvs: [
        { segment_id: 1, snv_id: "SNV1" },
        { segment_id: 2, snv_id: "SNV2" }
    ],
    tree: {
        nodes: [
            {
                node_id: "node1",
                segments: [
                    { segment_id: 1, segment_info: "Segment info 1" },
                    { segment_id: 2, segment_info: "Segment info 2" }
                ]
            },
            {
                node_id: "node2",
                segments: [
                    { segment_id: 2, segment_info: "Segment info 3" }
                ]
            }
        ],
        edges: [
            { source: "node1", target: "node2" }
        ]
    }
};

// Call the function with a specific segment_id
const segmentIdToFilter = 1;
const filteredData = filterBySegment(data, segmentIdToFilter);

console.log(JSON.stringify(filteredData, null, 2));
