"""Regenerate the hotel handout with PyMuPDF."""
import json
from pathlib import Path
import pymupdf as pdf

web = Path(__file__).resolve().parents[1]
guide = json.loads((web / "src/data/sswHotelGuide.json").read_text(encoding="utf8"))
doc = pdf.open()
for i, g in enumerate(guide, 1):
    page = doc.new_page(width=595, height=842)
    steps = "".join(f'<p><b>{n}. </b>{s}</p>' for n,s in enumerate(g["steps"],1))
    html = f"""
    <div class="top">AI SENSEI　 /　 SSW 1　 /　 PERHOTELAN</div>
    <h1>{g["title"]}</h1><div class="jp">{g["ja"]}</div>
    <p>{g["terms"]}</p>
    <h2>Langkah kerja</h2>{steps}
    <div class="quote"><div class="jp">{g["phrase"]}</div>{g["meaning"]}</div>
    <h2>Coba jawab</h2><p>{g["ask"]}</p>
    <h2>Pembahasan</h2><p>{g["answer"]}</p>
    """
    css = """
    body{font-family:sans-serif;color:#192741;font-size:13pt;line-height:1.55;margin:0}
    h1{font-size:23pt;margin:14pt 0 0}
    .jp{color:#08665b;font-size:14pt}
    h2,.top,b{color:#08665b;font-weight:bold}
    .top{font-size:10pt}
    h2{margin:15pt 0 3pt;font-size:13pt}
    p{margin:6pt 0}
    .quote{margin:16pt 0;background:#e9f6f1;padding:12pt}
    """
    page.draw_rect((0,0,595,10),color=None,fill=(.03,.4,.36))
    space,scale = page.insert_htmlbox((42,40,553,770),html,css=css,scale_low=.95)
    assert space >= 0
    page.draw_line((42,783),(553,783),color=(.75,.83,.8))
    page.insert_text((42,805),"Ringkasan AI Sensei   /   Acuan bidang ujian: caipt.or.jp/tokuteiginou/", fontsize=9)
    page.insert_link({"kind":pdf.LINK_URI,"from":pdf.Rect(145,790,365,812),"uri":"https://caipt.or.jp/tokuteiginou/"})
    page.insert_text((520,805),f"{i:02} / 05", fontsize=10)
doc.subset_fonts()
doc.save(web / "public/panduan-ssw-hotel.pdf",garbage=4,deflate=True)
