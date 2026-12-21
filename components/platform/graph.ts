import cytoscape from "cytoscape";
import type { ParsedGraph } from "@/lib/platform/graph-parser";

// Renderer and COSE layout from the student workspace's GraphVisualizer.
export function createGraph(container: HTMLDivElement, graph: ParsedGraph, dark: boolean) {
    const { directed } = graph;
    const elements: cytoscape.ElementDefinition[] = [
      ...graph.nodes.map((node) => ({
        data: { id: node.id, label: node.label },
      })),
      ...graph.edges.map((edge) => ({
        data: {
          id: edge.id,
          source: edge.source,
          target: edge.target,
        },
      })),
    ];

    const instance = cytoscape({
      container,
      elements,
      layout: {
        name: "preset",
        fit: false,
      },
      minZoom: 0.2,
      userZoomingEnabled: false,
      maxZoom: 3.5,
      selectionType: "single",
      style: [
        {
          selector: "node",
          style: {
            "background-color": dark ? "#18181b" : "#ffffff",
            "border-color": dark ? "#a1a1aa" : "#27272a",
            "border-width": 2,
            color: dark ? "#fafafa" : "#18181b",
            "font-family": "Geist, ui-sans-serif, system-ui",
            "font-size": 14,
            "font-weight": 600,
            height: 48,
            label: "data(label)",
            "text-halign": "center",
            "text-valign": "center",
            width: 48,
          },
        },
        {
          selector: "node:selected",
          style: {
            "background-color": dark ? "#0c4a6e" : "#e0f2fe",
            "border-color": "#0284c7",
            "overlay-color": "#38bdf8",
            "overlay-opacity": 0.12,
          },
        },
        {
          selector: "edge",
          style: {
            "curve-style": "bezier",
            "line-color": dark ? "#71717a" : "#52525b",
            "line-style": "solid",
            "target-arrow-color": dark ? "#a1a1aa" : "#3f3f46",
            "target-arrow-shape": directed ? "triangle" : "none",
            "arrow-scale": 1.05,
            width: 1.8,
          },
        },
        {
          selector: "edge:selected",
          style: {
            "line-color": "#0284c7",
            "target-arrow-color": "#0284c7",
            width: 3,
          },
        },
      ],
    });
    instance.layout({
            name: "cose",
            animate: false,
            componentSpacing: 90,
            edgeElasticity: () => 90,
            gravity: 0.16,
            idealEdgeLength: () => 115,
            nodeOverlap: 24,
            nodeRepulsion: () => 7000,
            padding: 40,
            randomize: true,
    }).run();
    return instance;
}
