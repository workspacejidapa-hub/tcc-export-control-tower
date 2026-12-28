import asyncio,sys
from playwright.async_api import async_playwright
async def run(path):
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1440,'height':1000}); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)[:150]))
    await pg.goto('file://'+path); await pg.wait_for_timeout(1500)
    ins=pg.locator('input'); 
    await ins.nth(0).fill('thanawat.b'); await ins.nth(1).fill('demo1234'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(1500)
    out=[]
    for h in ['dashboard','loadcal','ready','pickup','trading','booking','shipment','tracking','payment','users','admin']:
      await pg.evaluate(f"location.hash='{h}'"); await pg.wait_for_timeout(700)
      t=await pg.locator('main').inner_text() if await pg.locator('main').count() else ''
      out.append((h,len(t),t[:40].replace('\n',' ')))
    print(path.split('/')[-1], out, 'errs', errs)
    await b.close()
for a in sys.argv[1:]: asyncio.run(run(a))
