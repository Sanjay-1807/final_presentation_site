# Ghost Kitchen Command Center · research portfolio

Interactive website for our Master's Research Project (Scenario 1: The Ghost Kitchen).
Team 06: Nithin Reddy Gurram, Sanjay Gaviriboina, Haripriya Dommeti, Nithinkumar Kanugula.

## Files

All files sit at the root of the repo (no folders), so the GitHub upload is one drag and drop.

```
index.html                      the whole site (20 sections)
style.css                       design (light theme)
content.js                      project text: stakeholders, research, rules, KPIs, EA, RACI, references
data.js                         Dataset 1 (2025) + Dataset 2 (2026), 5,000 orders
dashboard.js                    dashboard charts, filters, KPI cards, before vs after comparison
main.js                         navigation, stakeholder map, data flow, EA diagram, RACI, charter tabs, app walkthrough
chart.umd.js, lucide.min.js     libraries (local copies)
app-*.jpg, food-*.jpg, ea-*.jpg, erd.jpg                                               screenshots, food photos, diagrams
Ghost_Kitchen_Synthetic_Dataset_1.xlsx, Ghost_Kitchen_Synthetic_Dataset_2.xlsx       datasets for download
make_portfolio_data.py          rebuilds data.js from the two Excel files
```

## Publish on GitHub Pages

1. Sign in at https://github.com and click **New repository**. Name it `ghost-kitchen-portfolio`, set it to **Public**, click **Create repository**.
2. Click **uploading an existing file**. Unzip `ghost-kitchen-portfolio.zip`, open the unzipped folder, select **all the files inside it** and drag them into the upload box.
3. Click **Commit changes**.
4. Go to **Settings > Pages**. Set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
5. After 1 to 3 minutes the site is live at `https://sanjay-1807.github.io/ghost-kitchen-portfolio/`.

## Rebuild the data file

```
python make_portfolio_data.py Ghost_Kitchen_Synthetic_Dataset_1.xlsx Ghost_Kitchen_Synthetic_Dataset_2.xlsx data.js
```

## Design

* Colors match the Command Center app: navy and amber, white cards, light grey background.
* No motion effects. Charts draw once when they load.
* Before (2025) is always orange and after (2026) is always blue; every chart has an insight sentence underneath.
