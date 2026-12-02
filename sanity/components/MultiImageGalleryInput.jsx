import { useRef, useState } from 'react';
import { insert, setIfMissing, useClient } from 'sanity';

export function MultiImageGalleryInput(props) {
  const { onChange, renderDefault } = props;
  const client = useClient({ apiVersion: '2026-01-01' });
  const inputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const uploadFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((file) =>
      file.type.startsWith('image/')
    );
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedItems = await Promise.all(
        files.map(async (file) => {
          const asset = await client.assets.upload('image', file, {
            filename: file.name,
          });
          return {
            _type: 'image',
            _key: crypto.randomUUID(),
            asset: {
              _type: 'reference',
              _ref: asset._id,
            },
          };
        })
      );

      onChange([
        setIfMissing([]),
        insert(uploadedItems, 'after', [-1]),
      ]);
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    uploadFiles(e.dataTransfer.files);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => uploadFiles(e.target.files)}
        style={{ display: 'none' }}
      />
      <div
        role="button"
        tabIndex={0}
        onClick={() => !isUploading && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !isUploading) {
            inputRef.current?.click();
          }
        }}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          padding: '20px',
          borderRadius: '8px',
          border: isDragging
            ? '2px dashed #2276fc'
            : '2px dashed rgba(150, 150, 150, 0.45)',
          background: isDragging ? 'rgba(34, 118, 252, 0.12)' : 'rgba(150, 150, 150, 0.06)',
          textAlign: 'center',
          cursor: isUploading ? 'wait' : 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '4px' }}>
          {isUploading
            ? 'Uploading photos...'
            : 'Drag & drop multiple photos here, or click to select'}
        </div>
        <div style={{ fontSize: '11px', opacity: 0.7 }}>
          Supports selecting or dropping multiple images at once
        </div>
      </div>
      {renderDefault(props)}
    </div>
  );
}
