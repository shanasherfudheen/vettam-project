import Editor from './components/Editor';
import Sidebar from './components/Sidebar';
import './styles.css';

export default function App() {
  return (
    <div style={{display: 'flex'}}>
      <Sidebar />
      <div>
      <h1 style={{ textAlign: 'center' }}>Tiptap Pagination Starter</h1>
      <Editor />
    </div>
    </div>
  );
}
