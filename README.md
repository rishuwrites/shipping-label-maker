# Label Maker (GitHub Pages)

Browser tool: upload an Excel sheet and download a PDF of 4 x 2 inch black & white shipping labels (barcode, QR, address, order no). Everything runs in the browser; no data is uploaded anywhere.

## Publish on GitHub Pages
1. Create a repo and upload all files in this folder (keep the folder structure).
2. Repo **Settings → Pages → Build from branch → main / (root)**.
3. Open https://YOUR-USERNAME.github.io/REPO-NAME/

You can also just open `index.html` locally.

## Excel columns (row 1 = header)
AWBNO (barcode; empty = Order is used) | Order | Receiver Name | address1 | address2 | address3 | pincode | tel number (starts with + = printed as-is, else +91- is added) | CURIOUR | date | order type

The `date` column should contain dates. Excel cells that include a time are printed as date-only on the label; Excel serial dates and timestamp text are also handled.

## Files
- `index.html` – page, `labels.js` – label layout code (settings at the top)
- `libs/` – SheetJS, jsPDF, JsBarcode, qrcode-generator (bundled, work offline)
- `sample/sample_shipments.xlsx` – dummy data

Print at **Actual size**, paper 4 x 2 in. Replace the logo from the page (upload) or edit `DEFAULT_LOGO` in `labels.js`.
