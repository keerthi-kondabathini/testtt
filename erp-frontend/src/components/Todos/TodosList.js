import { Box, Collapse } from '@mui/material';
import { TransitionGroup } from 'react-transition-group';
import TodosCard from './TodosCard';
import useTodos from './todos.hook';

const TodosList = () => {
  const { searchQuery, todos } = useTodos();

  const filteredTodos = todos?.filter((todo) =>
    todo?.title.toLowerCase().includes(searchQuery?.toLowerCase())
  );

  return (
    <Box height={'100%'} sx={{ overflowY: 'auto' }}>
      <TransitionGroup>
        {filteredTodos?.map((todo) => (
          <Collapse key={todo?.id}>
            <TodosCard key={todo?.id} todo={todo} />
          </Collapse>
        ))}
      </TransitionGroup>
    </Box>
  );
};

export default TodosList;
