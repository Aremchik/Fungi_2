import React, { useState } from 'react';
import "./ImageUploader.css";

interface ImageUploaderProps {
  onImageUpload: (file: File | null, imageUrl?: string) => void;
  onClassify?: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onClassify }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreviewUrl(imageUrl);
      onImageUpload(file);
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const clipboardItems = await navigator.clipboard.read();
      for (const item of clipboardItems) {
        const imageTypes = item.types.find(type => type.startsWith('image/'));
        if (imageTypes) {
          const blob = await item.getType(imageTypes);
          const file = new File([blob], 'pasted-image.png', { type: imageTypes });
          const imageUrl = URL.createObjectURL(blob);
          setPreviewUrl(imageUrl);
          onImageUpload(file);
          break;
        }
      }
    } catch (error) {
      console.error('Error pasting from clipboard:', error);
      alert('Не удалось вставить изображение из буфера обмена');
    }
  };

  const handleUrlUpload = () => {
    const url = prompt('Введите URL изображения:');
    if (url) {
      setPreviewUrl(url);
      onImageUpload(null, url);
    }
  };

  const triggerFileInput = () => {
    const fileInput = document.getElementById('file-input') as HTMLInputElement;
    fileInput?.click();
  };

  const handleClassify = () => {
    if (onClassify) {
      onClassify();
    }
  };

  const clearImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl); 
    }
    setPreviewUrl(null);
    onImageUpload(null);
  };

  return (
    <div className="photo_input_block">
      <div className="block_content">
        <div className="block_header">
          <div className="header_icon"></div>
          <h3>ФОТО</h3>
        </div>
        <div className="input_area">
          {previewUrl ? (
            <div className="image_preview">
              <img src={previewUrl} alt="Preview" className="preview_image" />
              
            </div>
          ) : (
            <div className="input_empty">
              <img src="/images/svg/camera.svg" alt="Camera" />
              <div>Загрузите изображение гриба</div>
            </div>
          )}

          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />

          <div className="input_buttons">
            <button className="input_btn" onClick={triggerFileInput}>
              <img src="/images/svg/attaching_file.svg" alt="Attaching" />
              <div>ФАЙЛ</div>
            </button>
            <button className="input_btn" onClick={handlePasteFromClipboard}>
              <img src="/images/svg/buffer.svg" alt="Buffer" />
              <div>БУФФЕР</div>
            </button>
            <button className="input_btn" onClick={handleUrlUpload}>
              <img src="/images/svg/link.svg" alt="Link" />
              <div>URL</div>
            </button>
          </div>
        </div>

        {previewUrl ? (
          <button className='classify_btn' onClick={handleClassify}>
            <h3>Классифицировать</h3>
          </button>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
};