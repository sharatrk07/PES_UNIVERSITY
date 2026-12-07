
# CHAPTER ~ 3

## 1. Image Segmentation K- Means

``` python
import cv2
import numpy as np
import matplotlib.pyplot as plt

image = cv2.imread(r'butterfly.jpeg')
image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

pixels = image.reshape((-1, 3))
pixels = np.float32(pixels)

criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 100, 0.2)
k = 3
_, labels, centers = cv2.kmeans(pixels, k, None, criteria, 10, cv2.KMEANS_RANDOM_CENTERS)
centers = np.uint8(centers)
segmented_image = centers[labels.flatten()].reshape(image.shape)

plt.figure(figsize=(10, 5))
plt.subplot(1, 2, 1)
plt.imshow(image)

plt.subplot(1, 2, 2)
plt.imshow(segmented_image)
plt.show()
```

## 2. Image Processing

``` python
import cv2
import numpy as np

image = cv2.imread(r'image1.jpeg')
if image is None:
    print("Error: Image not loaded. Please check the file path.")
    
else:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    resized = cv2.resize(image, (224, 224))
    denoised = cv2.GaussianBlur(resized, (5, 5), 0)
    normalized = denoised.astype(np.float32) / 255.0
    enhanced_gray = cv2.equalizeHist(gray)
    
    cv2.imshow('Original Image', image)
    cv2.imshow('Grayscale Image', gray)
    cv2.imshow('Resized Image', resized)
    cv2.imshow('Denoised Image', denoised)
    cv2.imshow('Normalized Image', normalized)
    cv2.imshow('Contrast Enhanced Grayscale Image', enhanced_gray)
    key = cv2.waitKey(0)
    
    if key == 27:
        print("Escape key pressed, closing window...")
        
    else:
        print(f"Key pressed: {key}")
        
    cv2.destroyAllWindows()
```

## 3.  Image Segmentation Threshold

``` python
import cv2
import numpy as np
import matplotlib.pyplot as plt

image = cv2.imread(r'butterfly.jpeg', cv2.IMREAD_GRAYSCALE)

_, global_thresh = cv2.threshold(image, 127, 255, cv2.THRESH_BINARY)
adaptive_thresh_mean = cv2.adaptiveThreshold(image, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 11, 2)
contours, _ = cv2.findContours(global_thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

contour_image = np.copy(image)
cv2.drawContours(contour_image, contours, -1, (255, 0, 0), 2)

plt.figure(figsize=(10, 10))
plt.subplot(2, 2, 1)
plt.title("Original Image")
plt.imshow(image, cmap='gray')

plt.subplot(2, 2, 2)
plt.title("Global Thresholding")
plt.imshow(global_thresh, cmap='gray')

plt.subplot(2, 2, 3)
plt.title("Adaptive Thresholding (Mean)")
plt.imshow(adaptive_thresh_mean, cmap='gray')

plt.subplot(2, 2, 4)
plt.title("Contour Detection")
plt.imshow(contour_image, cmap='gray')
plt.show()
```

## 4. Object Classification ResNet

``` python
import numpy as np
import matplotlib.pyplot as plt
from keras.datasets import cifar10
from keras.models import Sequential
from keras.layers import Flatten, Dense
from keras.applications import ResNet50
from keras.utils import to_categorical
from keras.optimizers import Adam
from sklearn.model_selection import train_test_split

(x_train, y_train), (x_test, y_test) = cifar10.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0
y_train_onehot = to_categorical(y_train, 10)
y_test_onehot = to_categorical(y_test, 10)

x_train, x_val, y_train_onehot, y_val_onehot = train_test_split(x_train, y_train_onehot, test_size=0.2, random_state=42)

resnet_base = ResNet50(weights='imagenet', include_top=False, input_shape=(32,32,3))

for layer in resnet_base.layers:
    layer.trainable = False

model = Sequential([resnet_base, Flatten(), Dense(128, activation='relu'), Dense(10, activation='softmax')])
model.compile(optimizer=Adam(), loss='categorical_crossentropy', metrics=['accuracy'])
model.fit(x_train, y_train_onehot, validation_data=(x_val, y_val_onehot), epochs=5, batch_size=64)
test_loss, test_accuracy = model.evaluate(x_test, y_test_onehot)
print(f"Test Accuracy: {test_accuracy*100:.2f}%")

def display_images(images, labels, predictions=None, num_rows=5, num_cols=5):
    fig, axes = plt.subplots(num_rows, num_cols, figsize=(10,10))
    axes = axes.ravel()
    
    classes = ['airplane', 'automobile', 'bird', 'cat', 'deer', 'dog', 'frog', 'horse', 'ship', 'truck']
    
    for i in range(num_rows * num_cols):
        ax = axes[i]
        ax.imshow(images[i])
        
        if predictions is None:
	        ax.title.set_text(f"Label: {classes[labels[i]]}")
        else:
            ax.title.set_text(f"Label: {classes[labels[i]]}\nPred: {classes[predictions[i]]}")
            
        ax.axis('off')
    plt.tight_layout()
    plt.show()

predictions = np.argmax(model.predict(x_test), axis=1)
display_images(x_test, y_test.squeeze(), predictions)
```

## 5. Image Transformation

``` python
import cv2
import numpy as np

image = cv2.imread(r'butterfly.jpeg')

M = np.float32([[1, 0, 50], [0, 1, 30]])
translated_image = cv2.warpAffine(image, M, (image.shape[1], image.shape[0]))

scaled_image = cv2.resize(image, None, fx=2, fy=2)

rows, cols, _ = image.shape
M = cv2.getRotationMatrix2D((cols/2, rows/2), 45, 1)
affine_image = cv2.warpAffine(image, M, (cols, rows))

shear_x = np.float32([[1, 0.5, 0], [0, 1, 0]])
sheared_image_x = cv2.warpAffine(image, shear_x, (image.shape[1], image.shape[0]))

shear_y = np.float32([[1, 0, 0], [0.5, 1, 0]])
sheared_image_y = cv2.warpAffine(image, shear_y, (image.shape[1], image.shape[0]))

cv2.imshow('Translated Image', translated_image)
cv2.imshow('Scaled Image', scaled_image)
cv2.imshow('Affine Transformed Image', affine_image)
cv2.imshow('Sheared Image (X-axis)', sheared_image_x)
cv2.imshow('Sheared Image (Y-axis)', sheared_image_y)
cv2.waitKey(0)
cv2.destroyAllWindows()
```

## 6. Image Manipulation

``` python
import cv2
import numpy as np

image = cv2.imread(r'butterfly.jpeg')

cropped_image = image[50:300, 100:400]
resized_image = cv2.resize(image, (500, 500))

rows, cols, _ = image.shape
rotation_matrix = cv2.getRotationMatrix2D((cols / 2, rows / 2), 45, 1)
rotated_image = cv2.warpAffine(image, rotation_matrix, (cols, rows))

flipped_image = cv2.flip(image, 1)

cv2.imshow('Original Image', image)
cv2.imshow('Cropped Image', cropped_image)
cv2.imshow('Resized Image', resized_image)
cv2.imshow('Rotated Image', rotated_image)
cv2.imshow('Flipped Image', flipped_image)

key = cv2.waitKey(0)
cv2.destroyAllWindows()
```

## 7. Object Classification

``` python
import numpy as np
import matplotlib.pyplot as plt
from keras.models import Sequential
from keras.layers import Conv2D, MaxPooling2D, Flatten, Dense
from keras.datasets import cifar10
from keras.utils import to_categorical
from keras.optimizers import Adam
from sklearn.model_selection import train_test_split

(x_train, y_train), (x_test, y_test) = cifar10.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0
y_train_onehot = to_categorical(y_train, 10)
y_test_onehot = to_categorical(y_test, 10)
x_train, x_val, y_train_onehot, y_val_onehot = train_test_split(x_train, y_train_onehot, test_size=0.2, random_state=42)

model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(32,32,3)),
    MaxPooling2D(pool_size=(2,2)),
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(pool_size=(2,2)),
    Conv2D(128, (3,3), activation='relu'),
    MaxPooling2D(pool_size=(2,2)),
    Flatten(),
    Dense(128, activation='relu'),
    Dense(10, activation='softmax')
])

model.compile(optimizer=Adam(), loss='categorical_crossentropy', metrics=['accuracy'])
model.fit(x_train, y_train_onehot, validation_data=(x_val, y_val_onehot), epochs=10, batch_size=64)
test_loss, test_accuracy = model.evaluate(x_test, y_test_onehot)
print(f"Test Accuracy: {test_accuracy*100:.2f}%")

def display_images(images, labels, predictions=None, num_rows=5, num_cols=5):
    fig, axes = plt.subplots(num_rows, num_cols, figsize=(10,10))
    axes = axes.ravel()
    classes = ['airplane', 'automobile', 'bird', 'cat', 'deer', 'dog', 'frog', 'horse', 'ship', 'truck']
    
    for i in range(num_rows * num_cols):
        ax = axes[i]
        ax.imshow(images[i])
        
        if predictions is None:
	        ax.title.set_text(f"Label: {classes[labels[i]]}")
        else:
            ax.title.set_text(f"Label: {classes[labels[i]]}\nPred: {classes[predictions[i]]}")
            
        ax.axis('off')
    plt.tight_layout()
    plt.show()

predictions = np.argmax(model.predict(x_test), axis=1)
display_images(x_test, y_test.squeeze(), predictions)
```

## 8. Face Detection - Haar Cascade

``` python
import cv2

face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

image = cv2.imread(r'sample1.jpeg')
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))

for (x, y, w, h) in faces:
    cv2.rectangle(image, (x, y), (x+w, y+h), (255, 0, 0), 2)
    roi_gray = gray[y:y+h, x:x+w]
    roi_color = image[y:y+h, x:x+w]
    eyes = eye_cascade.detectMultiScale(roi_gray)
    
    for (ex, ey, ew, eh) in eyes:
        cv2.rectangle(roi_color, (ex, ey), (ex+ew, ey+eh), (0, 255, 0), 2)

cv2.imshow('Detected Faces and Eyes', image)
cv2.waitKey(0)
cv2.destroyAllWindows()
```

---

---

# CHAPTER ~ 4

## 1. Image Segmentation using U-net Model

``` python
import tensorflow as tf
import numpy as np
from PIL import Image
import matplotlib.pyplot as plt

def encoder_block(inputs, num_filters):
    x = tf.keras.layers.Conv2D(num_filters, 3, padding='same', activation='relu')(inputs)
    x = tf.keras.layers.Conv2D(num_filters, 3, padding='same', activation='relu')(x)
    p = tf.keras.layers.MaxPooling2D((2, 2))(x)
    return x, p

def decoder_block(inputs, skip_features, num_filters):
    x = tf.keras.layers.Conv2DTranspose(num_filters, 3, strides=2, padding='same')(inputs)
    x = tf.keras.layers.Concatenate()([x, skip_features])
    x = tf.keras.layers.Conv2D(num_filters, 3, padding='same', activation='relu')(x)
    x = tf.keras.layers.Conv2D(num_filters, 3, padding='same', activation='relu')(x)
    return x

def unet_model(input_shape=(128, 128, 3), num_classes=1):
    inputs = tf.keras.layers.Input(input_shape)
    s1, p1 = encoder_block(inputs, 64)
    s2, p2 = encoder_block(p1, 128)
    s3, p3 = encoder_block(p2, 256)
    s4, p4 = encoder_block(p3, 512)
    
    b1 = tf.keras.layers.Conv2D(1024, 3, padding='same', activation='relu')(p4)
    b1 = tf.keras.layers.Conv2D(1024, 3, padding='same', activation='relu')(b1)
    
    d1 = decoder_block(b1, s4, 512)
    d2 = decoder_block(d1, s3, 256)
    d3 = decoder_block(d2, s2, 128)
    d4 = decoder_block(d3, s1, 64)
    outputs = tf.keras.layers.Conv2D(num_classes, 1, activation='sigmoid')(d4)
    return tf.keras.models.Model(inputs, outputs, name='U-Net')

def preprocess_image(img_path, target_size):
    img = Image.open(img_path).resize(target_size)
    img_array = np.array(img) / 255.0
    return np.expand_dims(img_array, axis=0), img

def predict_and_visualize(model, img_path, target_size, output_path):
    img_array, original_img = preprocess_image(img_path, target_size)
    prediction = (np.squeeze(model.predict(img_array)) > 0.5).astype(np.uint8)
    predicted_img = Image.fromarray((prediction * 255).astype(np.uint8)).resize(original_img.size)
    predicted_img.save(output_path)
    
    plt.figure(figsize=(10, 5))
    plt.subplot(1, 2, 1); plt.title("Original"); plt.imshow(original_img); plt.axis("off")
    plt.subplot(1, 2, 2); plt.title("Prediction"); plt.imshow(predicted_img, cmap="gray"); plt.axis("off")
    plt.show()

if __name__ == "__main__":
    model = unet_model(input_shape=(128, 128, 3), num_classes=1)
    model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
    img_path = r'image1.jpeg'
    output_path = 'predicted_image.jpg'
    predict_and_visualize(model, img_path, target_size=(128, 128), output_path=output_path)
```

## 2. Template Matching

``` python
import cv2 as cv
import numpy as np

card_img = cv.imread(r'red-heart.png')
template = cv.imread(r'heart.png')
gray_image = cv.cvtColor(card_img, cv.COLOR_BGR2GRAY)
gray_template = cv.cvtColor(template, cv.COLOR_BGR2GRAY)
threshold = 0.6
all_locations = []
img_height, img_width = gray_image.shape

for scale in np.arange(0.5, 1.5, 0.1):
    resized_template = cv.resize(gray_template, (0, 0), fx=scale, fy=scale)
    w, h = resized_template.shape[::-1]
    
    if w > img_width or h > img_height:
        continue
    result = cv.matchTemplate(gray_image, resized_template, cv.TM_CCOEFF_NORMED)
    locations = np.where(result >= threshold)
    
    for pt in zip(*locations[::-1]):
        all_locations.append((pt[0], pt[1], w, h))

if len(all_locations) > 0:
    boxes = np.array(all_locations)
    x_coords = boxes[:, 0]
    y_coords = boxes[:, 1]
    widths = boxes[:, 2]
    heights = boxes[:, 3]
    
    x2_coords = x_coords + widths
    y2_coords = y_coords + heights
    boxes = np.array([x_coords, y_coords, x2_coords, y2_coords]).T
    indices = cv.dnn.NMSBoxes(boxes.tolist(), [1] * len(boxes), score_threshold=0.6, nms_threshold=0.3)
    
    if len(indices) > 0:
        for i in indices.flatten():
            x1, y1, x2, y2 = boxes[i]
            cv.rectangle(card_img, (x1, y1), (x2, y2), (0, 255, 0), 2)

cv.imshow('Detected Hearts on Original Image', card_img)
cv.waitKey(0)
cv.destroyAllWindows()
```

## 3. Image Captioning

``` python
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image

processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

image_path = r'cat_dog.jpeg'
image = Image.open(image_path)

inputs = processor(images=image, return_tensors="pt")
out = model.generate(**inputs)
caption = processor.decode(out[0], skip_special_tokens=True)

image.show()
print("Generated Caption:", caption)
```

## 4. Video Analysis

``` python
import os
import cv2
from transformers import BlipProcessor, BlipForConditionalGeneration

print("Loading BLIP model...")
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")
print("Model loaded successfully!")

def generate_caption(frame):
    try:
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        inputs = processor(rgb_frame, return_tensors="pt")
        out = model.generate(**inputs)
        return processor.decode(out[0], skip_special_tokens=True)
        
    except Exception as e:
        print(f"Error: {e}")
        return "No caption"

video_path = r'YouTube (1).mp4'
if not os.path.exists(video_path):
    print(f"Video file '{video_path}' not found!")
    
else:
    print(f"Video file '{video_path}' found. Starting processing...")
    output_folder = 'captured_frames'
    os.makedirs(output_folder, exist_ok=True)
    video = cv2.VideoCapture(video_path)
    
    if not video.isOpened():
        print("Error opening the video file.")
        
    else:
        total_frames = int(video.get(cv2.CAP_PROP_FRAME_COUNT))
        print(f"Total frames: {total_frames}")
        frame_interval = max(1, total_frames // 5)
        frame_count, saved_frames = 0, 0
        
        while saved_frames < 5:
            video.set(cv2.CAP_PROP_POS_FRAMES, frame_count)
            ret, frame = video.read()
            
            if not ret:
                print(f"Could not read frame at {frame_count}.")
                break
                
            caption = generate_caption(frame)
            filename = f"{caption.replace(' ', '_')[:30]}_{saved_frames+1}.jpg"
            output_path = os.path.join(output_folder, filename)
            cv2.imwrite(output_path, frame)
            
            print(f"Frame {saved_frames+1}\nCaption: '{caption}'\nStored at: {os.path.abspath(output_path)}\n")
            frame_count += frame_interval
            saved_frames += 1
            
        video.release()
        cv2.destroyAllWindows()
        print("Video processing completed successfully!")
        
    folder_path = os.path.abspath(output_folder)
    print(f"All frames are stored in: {folder_path}")
```



