import { CollapsibleNodeTray } from './components/CollapsibleNodeTray';
import { CleanPipelineUI } from './components/CleanPipelineUI';
import { CleanSubmitButton } from './components/CleanSubmitButton';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Canvas takes full screen */}
      <div className="absolute inset-0">
        <CleanPipelineUI />
      </div>
      {/* Floating submit button */}
      <CleanSubmitButton />
      {/* Tray overlays on top */}
      <CollapsibleNodeTray />
      {/* Toast notifications */}
      <Toaster 
        position="bottom-center"
        toastOptions={{
          duration: 6000,
          style: {
            maxWidth: '600px',
            padding: '16px',
          }
        }}
      />
    </div>
  );
}

export default App;
