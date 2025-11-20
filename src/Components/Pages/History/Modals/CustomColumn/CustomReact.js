import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
 import { SortableItem } from "./SortableItem";
 import "./styles.css";

const initialSelected = [
  { id: "1", label: "DocumentName" },
  { id: "2", label: "Status" },
];
const initialUnselected = [
  { id: "3", label: "Owner" },
  { id: "4", label: "Created" },
  { id: "5", label: "Pages" },
];

const CustomReact = (sortedColumns) => {
  const [selectedItems, setSelectedItems] = useState(initialSelected);
  const [unselectedItems, setUnselectedItems] = useState(initialUnselected);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const sourceList = selectedItems.find(i => i.id === active.id)
      ? selectedItems
      : unselectedItems;

    const destinationList = selectedItems.find(i => i.id === over.id)
      ? selectedItems
      : unselectedItems;

    const setSource = sourceList === selectedItems ? setSelectedItems : setUnselectedItems;
    const setDestination = destinationList === selectedItems ? setSelectedItems : setUnselectedItems;

    const movedItem = sourceList.find(i => i.id === active.id);
    const newSource = sourceList.filter(i => i.id !== active.id);
    const indexInDest = destinationList.findIndex(i => i.id === over.id);
    const newDest = [
      ...destinationList.slice(0, indexInDest),
      movedItem,
      ...destinationList.slice(indexInDest),
    ];

    setSource(newSource);
    setDestination(newDest);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="list-container">
        <div className="list-box">
          <h4>Available Columns</h4>
          <SortableContext
            items={unselectedItems.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            {unselectedItems.map((item) => (
              // <SortableItem key={item.id} id={item.id} label={item.label} />
              <div>{item.id} </div>
            ))}
          </SortableContext>
        </div>

        <div className="list-box">
          <h4>Selected Columns</h4>
          <SortableContext
            items={selectedItems.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            {selectedItems.map((item) => (
              // <SortableItem key={item.id} id={item.id} label={item.label} />
              <div>{item.id} </div>
            ))}
          </SortableContext>
        </div>
      </div>
    </DndContext>
  );
};

export default CustomReact;
