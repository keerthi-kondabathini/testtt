import React, { useState } from 'react';
import {Button, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectTaskData } from 'src/slices/taskSlice';

const DependencyManager = ({ task, onUpdate, dependency }) => {
  const [selectedDependency, setSelectedDependency] = useState('');
  let {tasks} = useSelector(selectTaskData)
  tasks = tasks?.filter(
    (t) => t?.section === task.section 
  );

  const handleAddDependency = (event) => {
    const taskId = event.target.value;
    setSelectedDependency(tasks.find((t) => t.id === taskId)?.name);
    if (!dependency.includes(taskId)) {
      const newDependencies = [...dependency, taskId];
      dependency = newDependencies;
      onUpdate({ dependencies: newDependencies });
    }
    setSelectedDependency('');
  };

  const handleRemoveDependency = (taskId) => {
    dependency = dependency.filter((id) => id !== taskId);
    onUpdate({ dependencies: dependency});
  };

  return (
    // <div>
    //   <h3>Manage Dependencies for {task.name}</h3>
    //   <div>
    //     <h4>Current Dependencies</h4>
    //     <ul>
    //       {dependencies.map((dep) => (
    //         <li key={dep}>
    //           {tasks.find((t) => t.id === dep)?.name}
    //           <Button onClick={() => handleRemoveDependency(dep)}>Remove</Button>
    //         </li>
    //       ))}
    //     </ul>
    //   </div>
    //   <div>
    //     <h4>Add Dependency</h4>
    //     <FormControl fullWidth>
    //       <InputLabel>Select Task</InputLabel>
    //       <Select
    //         value={selectedDependency}
    //         onChange={handleAddDependency}
    //       >
    //         {tasks
    //           .filter((t) => t.id !== task.id && !dependencies.includes(t.id))
    //           .map((t) => (
    //             <MenuItem key={t.id} value={t.id}>
    //               {t.name}
    //             </MenuItem>
    //           ))}
    //       </Select>
    //     </FormControl>
    //   </div>
    //   <Button onClick={handleSave} color="primary">Save</Button>
    // </div>
    <div>
    {dependency.length > 0 && (
      <div>
        <h3>Selected Dependencies:</h3>
        <ul>
          {dependency.map((depend) => (
            <li key={depend}>
              {tasks.find((task) => task.id === depend)?.name}{' '}
              <Button onClick={() => handleRemoveDependency(depend)}>Remove</Button>
            </li>
          ))}
        </ul>
      </div>
    )}

<FormControl sx={{ width: '100%' }}>
      {/* <InputLabel>Select Dependency</InputLabel> */}
      <Select
        value={selectedDependency}
        onChange={handleAddDependency}
        displayEmpty
        renderValue={(selected) => (selected ? selected : 'Select a dependency')}
      >
        {tasks
          .filter((t) => t.id !== task.id && !dependency.includes(t.id))
          .map((t) => (
            <MenuItem key={t.id} value={t.id}>
              {t.name}
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  </div>
  );
};

export default DependencyManager;
