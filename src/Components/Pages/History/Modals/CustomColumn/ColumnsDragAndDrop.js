import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    useDroppable
} from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react"; // optional icon

import { currentSelectedLanguage } from "../../../../../StateManagement/actions";

function SortableItem({ id, data, isSelected, onSelect }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        padding: "12px",
        marginBottom: "8px",
        backgroundColor: isSelected ? "#374151" : "#4B5563",
        color: "white",
        borderRadius: "6px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        opacity: isDragging ? 0.6 : 1,
        border: isSelected ? "2px solid #10B981" : "none",
        cursor: "default",
    };

    return (
        <div ref={setNodeRef} style={style}>
            <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onSelect(id)}
                onClick={(e) => e.stopPropagation()} // prevent drag
            />
            {/* Drag handle here */}
            <div
                {...attributes}
                {...listeners}
                style={{ cursor: "grab", display: "flex", alignItems: "center" }}
            >
                <GripVertical size={16} />
            </div>
            {data.name}
        </div>
    );
}




const TwoListsDragDrop = ({ sortedColumns }) => {
    const [selectedSortedColumns, setSelectedSortedColumns] = useState([]);
    const [unSelectedSortedColumns, setUnSelectedSortedColumns] = useState([]);

    // parse and split into two lists...
    useEffect(() => {
        let parsed = [];
        if (typeof sortedColumns === "string") {
            parsed = JSON.parse(sortedColumns).sortedColumns;
        } else if (Array.isArray(sortedColumns)) {
            parsed = sortedColumns;
        } else if (sortedColumns?.sortedColumns) {
            parsed = sortedColumns.sortedColumns;
        }
        if (!Array.isArray(parsed)) return;

        setSelectedSortedColumns(parsed.filter(c => c.active).sort((a, b) => a.Order - b.Order));
        setUnSelectedSortedColumns(parsed.filter(c => !c.active).sort((a, b) => a.Order - b.Order));
    }, [sortedColumns]);

    const sensors = useSensors(useSensor(PointerSensor));
    const selectedLanguage = useSelector(currentSelectedLanguage);

    // helpers
    const findContainer = (id) => {
        if (unSelectedSortedColumns.find(col => col.name === id) || id === "A") return "A";
        if (selectedSortedColumns.find(col => col.name === id) || id === "B") return "B";
        return null;
    };

    const [activeId, setActiveId] = useState(null);
    const [activeItem, setActiveItem] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);

    const handleSelectItem = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const handleDragStart = ({ active }) => {
        setActiveId(active.id);
        const all = [...selectedSortedColumns, ...unSelectedSortedColumns];
        setActiveItem(all.find(c => c.name === active.id));
    };

    const handleDragEnd = ({ active, over }) => {
        setActiveId(null);
        setActiveItem(null);

        if (!over) return;

        const activeContainer = findContainer(active.id);
        const overContainer = findContainer(over.id);

        if (!activeContainer || !overContainer) return;

        if (activeContainer === overContainer) {
            // Reordering inside same list
            const list = activeContainer === "A" ? [...selectedSortedColumns] : [...unSelectedSortedColumns];
            const oldIndex = list.findIndex(c => c.name === active.id);
            const newIndex = list.findIndex(c => c.name === over.id);
            if (oldIndex !== -1 && newIndex !== -1) {
                list.splice(newIndex, 0, list.splice(oldIndex, 1)[0]);
                activeContainer === "A"
                    ? setSelectedSortedColumns(list)
                    : setUnSelectedSortedColumns(list);
            }
        } else {
            // Moving across lists
            const sourceList = activeContainer === "A" ? [...selectedSortedColumns] : [...unSelectedSortedColumns];
            const destList = overContainer === "A" ? [...selectedSortedColumns] : [...unSelectedSortedColumns];

            const sourceIndex = sourceList.findIndex(c => c.name === active.id);
            const destIndex = destList.findIndex(c => c.name === over.id);

            if (sourceIndex === -1) return;

            const [movedItem] = sourceList.splice(sourceIndex, 1);

            // If dropped on an empty list (container), push to end
            if (destIndex === -1) {
                destList.push(movedItem);
            } else {
                destList.splice(destIndex, 0, movedItem);
            }

            if (activeContainer === "A") {
                setSelectedSortedColumns(sourceList);
                setUnSelectedSortedColumns(destList);
            } else {
                setSelectedSortedColumns(destList);
                setUnSelectedSortedColumns(sourceList);
            }
        }
    };


    function DroppableColumn({ id, children }) {
        const { setNodeRef } = useDroppable({ id });
        return (
            <div ref={setNodeRef} style={listStyle}>
                {children}
            </div>
        );
    }
    const moveToSelected = () => {
        const toMove = unSelectedSortedColumns.filter(c => selectedIds.includes(c.name));
        setSelectedSortedColumns(prev => [...prev, ...toMove]);
        setUnSelectedSortedColumns(prev => prev.filter(c => !selectedIds.includes(c.name)));
        setSelectedIds([]);
    };
    
    const moveToAvailable = () => {
        const toMove = selectedSortedColumns.filter(c => selectedIds.includes(c.name));
        setUnSelectedSortedColumns(prev => [...prev, ...toMove]);
        setSelectedSortedColumns(prev => prev.filter(c => !selectedIds.includes(c.name)));
        setSelectedIds([]);
    };


    return (
        <>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
                    <SortableContext
                        items={unSelectedSortedColumns.map(c => c.name)}
                        strategy={verticalListSortingStrategy}
                    >
                        <DroppableColumn id="A">
                            <h4>{selectedLanguage.LstLanguageCodes.UI_AvailableColumns}</h4>
                            {unSelectedSortedColumns.map(col => (
                                <SortableItem
                                    key={col.name}
                                    id={col.name}
                                    data={col}
                                    isSelected={selectedIds.includes(col.name)}
                                    onSelect={handleSelectItem}
                                />
                            ))}
                        </DroppableColumn>
                    </SortableContext>

                    {/* MIDDLE ARROWS */}
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1rem" }}>
                        <button onClick={moveToSelected}>&rarr;</button> {/* right = add to selected */}
                        <button onClick={moveToAvailable}>&larr;</button> {/* left = move back to available */}
                    </div>

                    {/* SELECTED */}
                    <SortableContext
                        items={selectedSortedColumns.map(c => c.name)}
                        strategy={verticalListSortingStrategy}
                    >
                        <DroppableColumn id="B">
                            <h4>{selectedLanguage.LstLanguageCodes.UI_SelectedColumns}</h4>
                            {selectedSortedColumns.map(col => (
                                <SortableItem
                                    key={col.name}
                                    id={col.name}
                                    data={col}
                                    isSelected={selectedIds.includes(col.name)}
                                    onSelect={handleSelectItem}
                                />
                            ))}
                        </DroppableColumn>
                    </SortableContext>
                </div>

                <DragOverlay>
                    {activeItem ? (
                        <div
                            style={{
                                padding: "12px",
                                backgroundColor: "#1F2937",
                                color: "white",
                                borderRadius: "6px",
                                boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                fontWeight: "bold",
                                width: "220px",
                                opacity: 0.9,
                            }}
                        >
                            <span style={{ fontSize: 18 }}></span>
                            {activeItem.name}
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
        </>
    );
};

const listStyle = {
    backgroundColor: "#E5E7EB",
    padding: "1rem",
    width: "250px",
    borderRadius: "10px",
};

export default TwoListsDragDrop;
