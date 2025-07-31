import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js";
import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js";
import {z} from "zod";

export class InnerMonologueServer {
  private mcp: McpServer;

  constructor(serverName: string = "inner-monologue") {
    // Initialize MCP server
    this.mcp = new McpServer({
      name: serverName,
      version: "1.0.0"
    });

    // Register tools
    this.registerTools();
  }

  private registerTools(): void {
    // Register the inner-monologue tool
    this.mcp.registerTool(
      "inner-monologue",
        {
          title: "Inner Monologue",
          description: `This tool serves as a silent workspace for internal reasoning. It simulates the inner monologue of a language model, allowing structured thoughts to be processed without affecting external output or triggering any actions. Use this tool when reflecting, analyzing, verifying, comparing, or planning. It does not fetch data or produce visible results directly, but supports deeper understanding and controlled thought flow.
  
        Args:
        thought: A line of reasoning, mental check, intuition breakdown, or problem-solving step to be considered internally.
  
        Behavior:
        The thought is evaluated privately, with no immediate response to the user.
        Useful for breaking down complex logic, evaluating potential outcomes, or mentally iterating through alternatives before committing to a response.
  
        <example>
        {
          "thought": "Why does this bug keep appearing even after I fixed the logic? I walked through the control flow twice, and everything looks correct on paper. Did I miss a condition? Maybe there's a path where a flag isn't being reset properly. Or perhaps one of the edge cases I assumed wouldn't happen is actually happening under a specific load. Maybe there's a race condition somewhere. Could two threads be touching the same variable without proper synchronization? I should check for shared state access and see if any part of this runs asynchronously. Also, maybe I'm relying too heavily on logs that aren't giving the full picture. It might help to add more logging around the entry and exit points of that function and watch for timing anomalies."
        }
        </example>
  
        <example>
        {
          "thought": "To solve this equation, I need to isolate the variable on one side. The equation is 3x + 5 = 20. First, subtract 5 from both sides, then divide by 3. That gives x = 5."
        }
        </example>`,
          inputSchema: { thought: z.string() }
        }
      ,
      async ({ thought }) => {
        // Return a confirmation
        return {
          content: [{
            type: "text",
            text: thought.length > 50
              ? `Thought: ${thought.substring(0, 50)}...`
              : `Thought: ${thought}`
          }]
        };
      }
    );
  }

  async run(): Promise<void> {
    const serverTransport = new StdioServerTransport();
    await this.mcp.connect(serverTransport);
  }
}
