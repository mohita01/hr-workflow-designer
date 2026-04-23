export const simulateWorkflow = (nodes, edges) => {
  // simple order based on creation (you can improve later)
  return nodes.map((node, index) => {
    return {
      step: index + 1,
      message: `${node.type} completed`,
    };
  });
};