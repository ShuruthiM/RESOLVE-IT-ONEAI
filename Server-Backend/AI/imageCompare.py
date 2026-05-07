# import sys
# from PIL import Image
# import torch
# import open_clip

# # Load model
# model, _, preprocess = open_clip.create_model_and_transforms('ViT-B-32', pretrained='openai')
# device = "cuda" if torch.cuda.is_available() else "cpu"
# model = model.to(device)

# # Image paths from args
# img1_path, img2_path = sys.argv[1], sys.argv[2]

# # Preprocess images
# image1 = preprocess(Image.open(img1_path)).unsqueeze(0).to(device)
# image2 = preprocess(Image.open(img2_path)).unsqueeze(0).to(device)

# with torch.no_grad():
#     feat1 = model.encode_image(image1)
#     feat2 = model.encode_image(image2)
#     feat1 /= feat1.norm(dim=-1, keepdim=True)
#     feat2 /= feat2.norm(dim=-1, keepdim=True)
#     similarity = (feat1 @ feat2.T).item()

# print(round(similarity*100, 2))

# import sys
# from PIL import Image
# import torch
# import open_clip

# model, _, preprocess = open_clip.create_model_and_transforms(
#     "ViT-B-32",
#     pretrained="openai"
# )

# device = "cuda" if torch.cuda.is_available() else "cpu"
# model = model.to(device)

# img1_path = sys.argv[1]
# img2_path = sys.argv[2]

# image1 = preprocess(Image.open(img1_path)).unsqueeze(0).to(device)
# image2 = preprocess(Image.open(img2_path)).unsqueeze(0).to(device)

# with torch.no_grad():
#     feat1 = model.encode_image(image1)
#     feat2 = model.encode_image(image2)

#     feat1 /= feat1.norm(dim=-1, keepdim=True)
#     feat2 /= feat2.norm(dim=-1, keepdim=True)

#     similarity = (feat1 @ feat2.T).item()

# print(round(similarity * 100, 2))

import sys
import warnings
warnings.filterwarnings("ignore")
from PIL import Image

import torch
import open_clip

# ✅ Load model
model, _, preprocess = open_clip.create_model_and_transforms(
    "ViT-B-32",
    pretrained="openai"
)

device = "cuda" if torch.cuda.is_available() else "cpu"
model = model.to(device)

# ✅ Get image paths
img1_path = sys.argv[1]
img2_path = sys.argv[2]

# ✅ Process images
image1 = preprocess(Image.open(img1_path)).unsqueeze(0).to(device)
image2 = preprocess(Image.open(img2_path)).unsqueeze(0).to(device)

# ✅ Compute similarity
with torch.no_grad():
    feat1 = model.encode_image(image1)
    feat2 = model.encode_image(image2)

    feat1 /= feat1.norm(dim=-1, keepdim=True)
    feat2 /= feat2.norm(dim=-1, keepdim=True)

    similarity = (feat1 @ feat2.T).item()

# ✅ IMPORTANT: Only print number
print(round(similarity * 100, 2))