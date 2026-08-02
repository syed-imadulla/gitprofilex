from PIL import Image
import pytesseract
img = Image.open('/home/syed-imadulla/.gemini/antigravity-ide/brain/54ef9bfe-c5f6-4c7c-be7e-80211ae6d42f/media__1785658502026.png')
text = pytesseract.image_to_string(img)
print(text)
