import List from './components/List';
import Sidebar from './components/Sidebar';

const App = () => {
  return (
    <main className='h-screen my-8 flex gap-8'>
      <Sidebar />
      <List/>
    </main>
  );
};

export default App;
