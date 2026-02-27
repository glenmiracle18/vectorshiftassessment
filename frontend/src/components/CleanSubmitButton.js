// CleanSubmitButton.js

import React, { useState } from "react";
import { Button } from "./ui/Button";
import { useStore } from "../store";
import toast from "react-hot-toast";
import { ChevronRight } from "./ui/Icons";

export const CleanSubmitButton = () => {
  const [loading, setLoading] = useState(false);
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const submitPipeline = async () => {
    setLoading(true);

    try {
      const pipelineData = {
        nodes: nodes,
        edges: edges,
      };

      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pipelineData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(
          (t) => (
            <div className="max-w-lg">
              <div className="font-semibold text-green-800 mb-2">
                Pipeline Validated Successfully!
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {data.validation.num_nodes} nodes, {data.validation.num_edges} edges
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-blue-600 hover:text-blue-800">
                  View Full Response
                </summary>
                <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-40">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </details>
            </div>
          ),
          { duration: 8000 }
        );
      } else {
        toast.error(
          (t) => (
            <div className="max-w-lg">
              <div className="font-semibold text-red-800 mb-2">
                Pipeline Validation Failed
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {data.detail || "Unknown error occurred"}
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-blue-600 hover:text-blue-800">
                  View Full Response
                </summary>
                <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-40">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </details>
            </div>
          ),
          { duration: 8000 }
        );
      }
    } catch (error) {
      toast.error(
        (t) => (
          <div className="max-w-lg">
            <div className="font-semibold text-red-800 mb-2">
              Connection Error
            </div>
            <div className="text-sm text-gray-600">
              Could not connect to backend server
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {error.message}
            </div>
          </div>
        ),
        { duration: 6000 }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute top-4 right-4 z-30">
      <div className="flex justify-center p-4">
        <Button
          onClick={submitPipeline}
          disabled={loading || nodes.length === 0}
          size="lg"
          className="min-w-[200px] gap-2 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
        >
          {loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
              Processing...
            </>
          ) : (
            <>
              Submit Pipeline
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
