import { useState, useEffect } from 'react';
import { Paper, Typography, Button, List, ListItem, ListItemText, ListItemIcon, IconButton } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DeleteIcon from '@mui/icons-material/Delete';

export default function DocumentUpload() {
  const [file, setFile] = useState(null);
  const [docs, setDocs] = useState([]);

  const fetchDocs = async () => {
    try {
      const res = await fetch('/api/documents');
      const data = await res.json();
      if (Array.isArray(data)) {
        setDocs(data);
      } else {
          console.error("Failed to load docs:", data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData
      });
      
      if (!res.ok) {
          const err = await res.json();
          alert(`Upload failed: ${err.message || 'Unknown error'}`);
          return;
      }
      
      setFile(null);
      fetchDocs();
    } catch (err) {
      console.error(err);
      alert('Upload failed: Server unreachable');
    }
  };

  const handleDelete = async (id) => {
    try {
        await fetch(`/api/documents/${id}`, { method: 'DELETE' });
        fetchDocs();
    } catch (err) {
        console.error(err);
    }
  };

  return (
    <Paper elevation={3} className="p-6 mt-6">
      <Typography variant="h6" className="mb-4 text-green-700">
        Document Repository (MongoDB GridFS)
      </Typography>
      
      <div className="flex gap-4 mb-6">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
        <Button 
          variant="contained" 
          startIcon={<CloudUploadIcon />}
          onClick={handleUpload}
          disabled={!file}
        >
          Upload
        </Button>
      </div>

      <List>
        {docs.map((doc) => (
          <ListItem key={doc._id} 
            secondaryAction={
              <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(doc._id)}>
                <DeleteIcon />
              </IconButton>
            }
          >
            <ListItemIcon>
              <InsertDriveFileIcon />
            </ListItemIcon>
            <ListItemText 
              primary={doc.filename} 
              secondary={<a href={`/api/documents/download/${doc.filename}`} target="_blank" rel="noopener noreferrer">Download</a>}
            />
          </ListItem>
        ))}
        {docs.length === 0 && <Typography variant="body2" className="text-gray-500">No documents uploaded.</Typography>}
      </List>
    </Paper>
  );
}
