import { Button, ButtonGroup, Tooltip, Position } from "@blueprintjs/core";

export function ActivityBar({ activeTab, onSelect }: { activeTab: string; onSelect: (tab: string) => void }) {
  const items = [
    { id: "files", icon: "document", label: "Explorer" },
    { id: "search", icon: "search", label: "Search" },
    { id: "workspace", icon: "cube", label: "Workspace" },
    { id: "logs", icon: "history", label: "Activity Log" },
    { id: "settings", icon: "cog", label: "Settings" },
  ];

  return (
        <div className="w-12 border-r border-[#d3d8de] py-2">
        <ButtonGroup vertical={true} minimal={true} large={true} fill={true}>
            {items.map((item) => (
            <Tooltip key={item.id} content={item.label} position={Position.RIGHT}>
                <Button
                icon={item.icon as any}
                active={activeTab === item.id}
                onClick={() => onSelect(item.id)}
                className="rounded-none h-12"
                />
            </Tooltip>
            ))}
        </ButtonGroup>
        </div>
  );
}