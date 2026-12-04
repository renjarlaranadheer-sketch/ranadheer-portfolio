"""Generate with: bun -e 'import * as d from "./src/data/portfolio.ts"; await Bun.write("/tmp/pdf/content.json", JSON.stringify(d))'; python3 scripts/generate-portfolio.py /tmp/pdf/content.json /tmp/pdf/portfolio.pdf"""
import json, sys, subprocess
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
for name, query in [('Body','DejaVu Sans'),('Bold','DejaVu Sans:bold')]:
    pdfmetrics.registerFont(TTFont(name,subprocess.check_output(['fc-match','-f','%{file}',query],text=True).strip()))
d=json.load(open(sys.argv[1])); p=d['profile']; ink=colors.HexColor('#242424'); red=colors.HexColor('#c94322'); muted=colors.HexColor('#626262')
styles={
 'title':ParagraphStyle('title',fontName='Bold',fontSize=28,leading=33,textColor=ink,spaceAfter=12),
 'h':ParagraphStyle('h',fontName='Bold',fontSize=13,leading=18,textColor=red,spaceBefore=18,spaceAfter=6),
 'body':ParagraphStyle('body',fontName='Body',fontSize=9,leading=14,textColor=ink,spaceAfter=5),
 'small':ParagraphStyle('small',fontName='Body',fontSize=8,leading=12,textColor=muted,spaceAfter=7),
}
def text(t,style='body'): return Paragraph(escape(t),styles[style])
def footer(c,doc):
 c.setStrokeColor(red);c.line(46,35,A4[0]-46,35);c.setFont('Body',8);c.setFillColor(muted);c.drawString(46,22,p['name']+' | Portfolio');c.drawRightString(A4[0]-46,22,str(doc.page))
f=[text(p['name'],'title'),text(p['role'],'h'),text('Computer Science graduate seeking entry-level Data Analyst / Business Intelligence roles.'),text('Contact','h')]
for label,value,url in [('Email',p['email'],'mailto:'+p['email']),('Phone',p['phone'],'tel:'+p['phone'].replace(' ','')),('LinkedIn',p['linkedin'],p['linkedin']),('GitHub',p['github'],p['github'])]:
 f.append(Paragraph(f'<b>{label}</b> · <link href="{url}">{escape(value)}</link>',styles['body']))
f.append(text('Technical skills','h'))
for g in d['skillGroups']: f.extend([text(g['title'],'h'),text(' · '.join(g['items']))])
f.extend([text('Education','h')])
for e in d['education']: f.extend([text(e['degree']+' — '+e['score']),text(e['school']+' | '+e['period'],'small')])
for n,pr in enumerate(d['projects'],1):
 f.extend([PageBreak(),text(f'Case study 0{n}','h'),text(pr['title'],'title'),text(pr['context']+' | '+pr['tag'],'small'),text(pr['summary']),text('Challenge','h'),text(pr['challenge']),text('Data & scope','h'),text(pr['data']),text('Key decisions','h')])
 for i,t in enumerate(pr['decisions'],1):f.append(text(f'{i:02d}. {t}'))
 f.append(text('Results','h'))
 for t in pr['results']:f.append(text('• '+t))
 if pr.get('note'):f.append(text(pr['note'],'small'))
 f.extend([text('What I learned','h'),text(pr['learned'])])
f.extend([PageBreak(),text('Experience & credentials','title'),text(d['experience']['company'],'h'),text(d['experience']['title']),text(d['experience']['period'],'small')])
for t in d['experience']['points']: f.append(text('• '+t))
f.append(text('Certifications','h'))
for c in d['certifications']: f.append(text(c['name']+' | '+c['issuer']+' | '+c['year']))
f.append(text('Job simulations','h'))
for s in d['simulations']:
 f.extend([text(s['name'],'h'),text(s['meta'],'small')]);f.extend(text('• '+t) for t in s['points'])
SimpleDocTemplate(sys.argv[2],pagesize=A4,leftMargin=46,rightMargin=46,topMargin=42,bottomMargin=50,title=p['name']+' — Portfolio',author=p['name']).build(f,onFirstPage=footer,onLaterPages=footer)
