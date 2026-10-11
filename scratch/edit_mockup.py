from PIL import Image
import numpy as np
from scipy.ndimage import label, binary_dilation

def edit_sdc_mockup():
    print("Loading refer.png...")
    img = Image.open('D:/projects/SDC/mockups/refer.png').convert('RGB')
    arr = np.array(img, dtype=np.float32)
    H, W, _ = arr.shape
    print(f"Image dimensions: {W}x{H}")

    # Old sky blue is ~[171, 218, 252]
    old_blue = np.array([171.0, 218.0, 252.0])
    
    # Distance from old sky blue
    diff = np.linalg.norm(arr - old_blue, axis=2)
    is_blue_mask = diff < 45.0

    # Separate outer canvas from inner section using connected component from (0,0)
    labeled, num_features = label(is_blue_mask)
    outer_label = labeled[0, 0]
    outer_mask = (labeled == outer_label)
    inner_mask = is_blue_mask & (~outer_mask)

    print(f"Outer blue pixels: {np.sum(outer_mask)}, Inner blue pixels: {np.sum(inner_mask)}")

    # Define new color palette matching the SDC rocket logo
    # Outer background: Sleek subtle light electric-azure mist gradient (#EDF3F9 to #F5F8FC)
    # Inner page background: Crisp warm light porcelain (#FAF9F5)
    
    # Create outer gradient
    y_coords, x_coords = np.mgrid[0:H, 0:W]
    # Subtle gradient from top-left #EBF2F8 to bottom-right #F5F8FB
    t = (x_coords / W * 0.5 + y_coords / H * 0.5)
    outer_r = 235.0 + t * 12.0 # 235 -> 247
    outer_g = 242.0 + t * 8.0  # 242 -> 250
    outer_b = 248.0 + t * 5.0  # 248 -> 253
    outer_bg = np.stack([outer_r, outer_g, outer_b], axis=2)

    # Inner background: Pure, elegant light porcelain (#FAF9F5)
    inner_bg = np.array([250.0, 249.0, 245.0])

    # Re-composite outer canvas with smooth anti-aliased transitions
    # Compute blend weight based on distance
    weight_outer = np.clip(1.0 - (diff / 45.0), 0.0, 1.0)
    # Only apply where outer_mask or nearby
    outer_dilated = binary_dilation(outer_mask, iterations=3)
    
    # Replace outer pixels
    for c in range(3):
        arr[:, :, c] = np.where(outer_dilated, 
                                arr[:, :, c] * (1.0 - weight_outer) + outer_bg[:, :, c] * weight_outer, 
                                arr[:, :, c])

    # Re-composite inner section with smooth anti-aliased transitions
    inner_dilated = binary_dilation(inner_mask, iterations=3)
    weight_inner = np.clip(1.0 - (diff / 45.0), 0.0, 1.0)
    
    for c in range(3):
        arr[:, :, c] = np.where(inner_dilated & (~outer_dilated),
                                arr[:, :, c] * (1.0 - weight_inner) + inner_bg[c] * weight_inner,
                                arr[:, :, c])

    # Enhance the pink elements to Logo Neon Fuchsia (#BA10C0 = [186, 16, 192])
    # Detect pastel pink [254, 152, 244]
    pastel_pink = np.array([254.0, 152.0, 244.0])
    pink_diff = np.linalg.norm(arr - pastel_pink, axis=2)
    is_pink = pink_diff < 40.0
    
    # Replace pastel pink with Logo Neon Fuchsia (#BA10C0)
    fuchsia = np.array([186.0, 16.0, 192.0])
    for c in range(3):
        arr[:, :, c] = np.where(is_pink, fuchsia[c], arr[:, :, c])

    # Enhance the "Open Source & Technology Builders" chip to Electric Cyan (#00D2FF = [0, 210, 255])
    pill_lime = np.array([207.0, 255.0, 94.0])
    pill_region = np.zeros((H, W), dtype=bool)
    pill_region[1850:1970, 600:1250] = True
    is_chip_lime = (np.linalg.norm(arr - pill_lime, axis=2) < 35.0) & pill_region
    
    cyan = np.array([0.0, 210.0, 255.0])
    for c in range(3):
        arr[:, :, c] = np.where(is_chip_lime, cyan[c], arr[:, :, c])

    # Enhance "ABOUT" active underline in navbar to Electric Cyan (#00D2FF)
    about_region = np.zeros((H, W), dtype=bool)
    about_region[340:390, 1930:2085] = True
    peri_color = np.array([102.0, 99.0, 253.0])
    is_about_peri = (np.linalg.norm(arr - peri_color, axis=2) < 55.0) & about_region
    for c in range(3):
        arr[:, :, c] = np.where(is_about_peri, cyan[c], arr[:, :, c])

    # Enhance SDC* asterisk to Logo Cosmic Violet (#6F21AD = [111, 33, 173])
    asterisk_region = np.zeros((H, W), dtype=bool)
    asterisk_region[320:355, 850:895] = True
    is_asterisk = (np.linalg.norm(arr - peri_color, axis=2) < 60.0) & asterisk_region
    violet = np.array([111.0, 33.0, 173.0])
    for c in range(3):
        arr[:, :, c] = np.where(is_asterisk, violet[c], arr[:, :, c])

    # Convert back to uint8 image
    result = np.clip(arr, 0, 255).astype(np.uint8)
    out_img = Image.fromarray(result)
    
    out_path = 'D:/projects/SDC/mockups/sdc-light-redesign.png'
    out_img.save(out_path, format='PNG', optimize=True)
    print(f"Saved redesigned mockup to {out_path}")

if __name__ == '__main__':
    edit_sdc_mockup()
