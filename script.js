async function modifyPdf() {
    // These libraries are now loaded on the page
    const { PDFDocument, rgb, StandardFonts } = PDFLib;
    
    // Fetch the blank PDF template
    const url = 'leave.pdf' // Make sure leave.pdf is in the same folder!
    const existingPdfBytes = await fetch(url).then(res => res.arrayBuffer());

    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pages = pdfDoc.getPages();
    const firstPage = pages[0];

    // --- START OF CHANGES ---
    // Get all data from sessionStorage INSTEAD of document.getElementById
    const id = sessionStorage.getItem('studentId');
    const name = sessionStorage.getItem('studentName');
    const contact = sessionStorage.getItem('studentContact');
    const room = sessionStorage.getItem('studentRoom');
    const hostel = sessionStorage.getItem('studentHostel');
    const departureISO = sessionStorage.getItem('departureDate');
    const returnISO = sessionStorage.getItem('returnDate');

    // Convert date strings from sessionStorage into Date objects
    const departuredate = new Date(departureISO);
    const returnndate = new Date(returnISO);
    // --- END OF CHANGES ---

    // This logic can stay the same
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const wardens = ['Rajesh Kumar', 'Srinivas Appari', 'Nitin Chaturvedi', 'Krishnendra Shekhawat', 'Surekha Bhanot', 'Kumar Sankar Bhattacharya', 'Praveen Kumar A.V.', 'MM Pandey', 'Sharad Shrivastava', 'Nirankush Dutta'];
    const hostels = ['Srinivasa Ramanujan Bhawan', 'Krishna Bhawan', 'Gandhi Bhawan', 'Vishwakarma Bhawan', 'Meera Bhawan', 'Shankar Bhawan', 'Vyas Bhawan', 'Ram Bhawan', 'Budh Bhawan', 'Ashok Bhawan'];

    // Draw text on the PDF using the variables from sessionStorage
    firstPage.drawText(id, {
        x: 302,  
        y: 710, 
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(name, {
        x: 302,  
        y: 688,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(contact, {
        x: 302,  
        y: 667,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(hostel, {
        x: 302,  
        y: 647,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(room, {
        x: 302,  
        y: 627,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(wardens[hostels.indexOf(hostel)], {
        x: 302,  
        y: 607,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(`${departuredate.getDate()}-${months[departuredate.getMonth()]}-${departuredate.getFullYear()}`, {
        x: 302,  
        y: 587, 
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });
    firstPage.drawText(`${returnndate.getDate()}-${months[returnndate.getMonth()]}-${returnndate.getFullYear()}`, {
        x: 302,  
        y: 567,  
        size: 12.2,
        font: helveticaFont,
        color: rgb(0, 0, 0)
    });

    const pdfBytes = await pdfDoc.save();
    download(pdfBytes, id + '.pdf', 'application/pdf');
}