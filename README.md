# Label Maker (GitHub Pages)

Browser tool: upload an Excel sheet and download a PDF of 4 x 2 inch black & white shipping labels (barcode, QR, address, order no). Everything runs in the browser; no data is uploaded anywhere.

## Live site
https://rishuwrites.github.io/shipping-label-maker/

Source repository: https://github.com/rishuwrites/shipping-label-maker

You can also just open `index.html` locally.

## Excel columns (row 1 = header)
AWBNO (barcode; empty = Order is used) | Order | Receiver Name | address1 | address2 | address3 | pincode | tel number (starts with + = printed as-is, else +91- is added) | CURIOUR | date | order type

The `date` column should contain dates. Labels print dates as `DD-MM-YYYY` without a time; Excel serial dates and timestamp text are also handled. Format Excel date cells as `dd-mm-yyyy` to display dates without a time.

## Files
- `index.html` – page, `labels.js` – label layout code (settings at the top)
- `libs/` – SheetJS, jsPDF, JsBarcode, qrcode-generator (bundled, work offline)
- `assets/lenskart-logo.png` – default label logo
- `sample/sample_shipments.xlsx` – dummy data

Print at **Actual size**, paper 4 x 2 in. Upload a different logo on the page to override the default Lenskart logo.
