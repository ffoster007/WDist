
import { Button, Tooltip, Position } from "@blueprintjs/core";
import { useLocation, useNavigate } from "react-router";

const items = [
  { path: "/explorer", icon: "document", label: "Explorer" },
  { path: "/search", icon: "search", label: "Search" },
  { path: "/workspace", icon: "cube", label: "Workspace" },
  { path: "/logs", icon: "history", label: "Activity Log" },
  { path: "/settings", icon: "cog", label: "Settings" },
] as const;

export function ActivityBar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-12 h-full shrink-0 border-r border-[#d3d8de] py-2">
      <div className="flex flex-col items-center gap-2">
        {items.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Tooltip
              key={item.path}
              content={item.label}
              position={Position.RIGHT}
            >
              <Button
                minimal
                icon={item.icon as any}
                active={isActive}
                onClick={() => navigate(item.path)}
                style={{
                  width: 40,
                  height: 40,
                  minWidth: 40,
                  padding: 0,
                }}
                className="rounded-md"
              />
            </Tooltip>
          );
        })}
      </div>
    </aside>
  );
}
