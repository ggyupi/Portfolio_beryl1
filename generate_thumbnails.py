import fitz
import os

pdf_dir = "public/assets/proyek"

pdfs = [
    "Laporan PBL SMT 5_Kelompok 5.pdf",
    "TI-2A_Kelompok-4.pdf"
]

for pdf_name in pdfs:
    pdf_path = os.path.join(pdf_dir, pdf_name)
    if os.path.exists(pdf_path):
        doc = fitz.open(pdf_path)
        page = doc.load_page(0)  # first page
        pix = page.get_pixmap(dpi=150)
        img_name = pdf_name.replace(".pdf", ".png")
        img_path = os.path.join(pdf_dir, img_name)
        pix.save(img_path)
        print(f"Saved {img_path}")
    else:
        print(f"File not found: {pdf_path}")
