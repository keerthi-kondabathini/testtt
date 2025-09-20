//Adjusts the start date of tasks based on their dependencies.

export function AdjustTaskDates(tasks) {
    const endDateMap = {}; // Store end_date of tasks by id for quick access
  
    const adjustedTasks = tasks.map(task => {
      const startDate = new Date(task.start_date || task.createdAt);
      const endDate = new Date(task.due_date || startDate);
      let adjustedStartDate = startDate;
  
      if (task.dependencies && task.dependencies.length > 0) {
        let latestDependencyDate = new Date(0); // Very old date to start comparison
  
        task.dependencies.forEach(dependencyId => {
          const dependencyEndDate = endDateMap[dependencyId];
          if (dependencyEndDate && dependencyEndDate > latestDependencyDate) {
            latestDependencyDate = dependencyEndDate;
          }
        });
  
        if (latestDependencyDate.getTime() !== 0 && startDate <= latestDependencyDate) {
          adjustedStartDate = new Date(latestDependencyDate.getTime()); // Adjust start_date
        }
      }
      let adjustedDueDate = endDate;
      if(new Date(endDate) <= adjustedStartDate){
        adjustedDueDate = new Date(adjustedStartDate.getTime() + 86400000);
      }
  
      // Update the map with the task's end_date
      endDateMap[task.id] = adjustedDueDate;
  
      // Return the adjusted task
      return {
        ...task,
        start_date: adjustedStartDate,
        due_date: adjustedDueDate // Ensure due_date is always set
      };
    });
  
    return adjustedTasks;
  }
  
   // Adjusts the start date of a single task based on its dependencies
   export function adjustTaskDate(task, allTasks) {
    const endDateMap = allTasks.reduce((map, task) => {
      map[task.id] = new Date(task.end || task.start);
      return map;
    }, {});
  
    let adjustedStartDate = new Date(task.start || task.createdAt);
    let endDate = new Date(task.end || adjustedStartDate);
    console.log(endDateMap, "endDateMap");
    if (task.dependencies && task.dependencies.length > 0) {
      let latestDependencyDate = new Date(0);
  
      task.dependencies.forEach(dependencyId => {
        const dependencyEndDate = endDateMap[dependencyId];
        if (dependencyEndDate && dependencyEndDate > latestDependencyDate) {
          latestDependencyDate = dependencyEndDate;
        }
        console.log(latestDependencyDate, "latestDependencyDate");
      });
  
      if ( adjustedStartDate <= latestDependencyDate) {
        adjustedStartDate = new Date(latestDependencyDate.getTime() );
        console.log(adjustedStartDate, "adjustedStartDate");
      }
      if (endDate <= adjustedStartDate) {
        endDate = new Date(adjustedStartDate.getTime() + 86400000);
      }
    }
    
    return {
      ...task,
      start: adjustedStartDate,
      end: endDate,
    };
  }


  export function AdjustGanttTaskDates(tasks) {
    const endDateMap = {}; // Store end_date of tasks by id for quick access
  
    const adjustedTasks = tasks.map(task => {
      const startDate = new Date(task.start);
      const endDate = new Date(task.end);
      let adjustedStartDate = startDate;
  
      if (task.dependencies && task.dependencies.length > 0) {
        let latestDependencyDate = new Date(0); // Very old date to start comparison
  
        task.dependencies.forEach(dependencyId => {
          const dependencyEndDate = endDateMap[dependencyId];
          if (dependencyEndDate && dependencyEndDate > latestDependencyDate) {
            latestDependencyDate = dependencyEndDate;
          }
        });
  
        if (latestDependencyDate.getTime() !== 0 && startDate <= latestDependencyDate) {
          adjustedStartDate = new Date(latestDependencyDate.getTime()); // Adjust start_date
        }
      }
      let adjustedDueDate = endDate;
      if(new Date(endDate) <= adjustedStartDate){
        adjustedDueDate = new Date(adjustedStartDate.getTime() + 86400000);
      }
  
      // Update the map with the task's end_date
      endDateMap[task.id] = adjustedDueDate;
  
      // Return the adjusted task
      return {
        ...task,
        start: adjustedStartDate,
        end: adjustedDueDate // Ensure due_date is always set
      };
    });
  
    return adjustedTasks;
  }