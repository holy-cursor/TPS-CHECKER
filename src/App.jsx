import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SpeedTest from './components/SpeedTest';

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SpeedTest />
    </QueryClientProvider>
  );
}

export default App;
