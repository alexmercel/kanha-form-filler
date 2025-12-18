chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'fillForm') {
    // Add a small delay to ensure the page is fully loaded
    setTimeout(() => {
      try {
        const dataArray = request.data; // array of data objects

        // Detect available rows by finding name fields
        const nameFields = Array.from(document.querySelectorAll('[id^="txtVisitorsName"]'));
        const availableRows = [];

        nameFields.forEach(field => {
          const id = field.id;
          let suffix = id.replace('txtVisitorsName', ''); // e.g., 'Full' or '22'
          if (suffix === 'Full') suffix = ''; // Handle first row
          availableRows.push({
            suffix,
            nameId: id,
            genderId: 'drpGender' + suffix,
            ageId: 'txtAge_' + suffix,
            fatherId: 'txtFatherHusbandName' + suffix,
            nationalityId: 'DrpNationality' + suffix,
            idProofId: 'textIdProof' + suffix,
            idNumberId: 'textIdProofNo' + suffix
          });
        });

        console.log(`Detected ${availableRows.length} rows:`, availableRows.map(r => r.suffix));

        let totalFilled = 0;

        // Fill up to the number of data entries or available rows, whichever is smaller
        const rowsToFill = Math.min(dataArray.length, availableRows.length);

        for (let i = 0; i < rowsToFill; i++) {
          const data = dataArray[i];
          const row = availableRows[i];
          let filledCount = 0;

          // Fill name
          if (data.name) {
            const nameField = document.getElementById(row.nameId);
            if (nameField) {
              nameField.value = data.name;
              nameField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled name for row ${i+1}: ${row.nameId}`);
            } else {
              console.error(`Name field not found for row ${i+1}: ${row.nameId}`);
            }
          }

          // Fill gender
          if (data.gender) {
            const genderField = document.getElementById(row.genderId);
            if (genderField) {
              genderField.value = data.gender;
              genderField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled gender for row ${i+1}: ${row.genderId}`);
            } else {
              console.error(`Gender field not found for row ${i+1}: ${row.genderId}`);
            }
          }

          // Fill age
          if (data.age) {
            const ageField = document.getElementById(row.ageId);
            if (ageField) {
              ageField.value = data.age;
              ageField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled age for row ${i+1}: ${row.ageId}`);
            } else {
              console.error(`Age field not found for row ${i+1}: ${row.ageId}`);
            }
          }

          // Fill father name
          if (data.fatherName) {
            const fatherField = document.getElementById(row.fatherId);
            if (fatherField) {
              fatherField.value = data.fatherName;
              fatherField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled father name for row ${i+1}: ${row.fatherId}`);
            } else {
              console.error(`Father name field not found for row ${i+1}: ${row.fatherId}`);
            }
          }

          // Fill nationality
          if (data.nationality) {
            const nationalityField = document.getElementById(row.nationalityId);
            if (nationalityField) {
              nationalityField.value = data.nationality;
              nationalityField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled nationality for row ${i+1}: ${row.nationalityId}`);
            } else {
              console.error(`Nationality field not found for row ${i+1}: ${row.nationalityId}`);
            }
          }

          // Fill ID proof
          if (data.idProof) {
            const idProofField = document.getElementById(row.idProofId);
            if (idProofField) {
              idProofField.value = data.idProof;
              idProofField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled ID proof for row ${i+1}: ${row.idProofId}`);
            } else {
              console.error(`ID proof field not found for row ${i+1}: ${row.idProofId}`);
            }
          }

          // Fill ID number
          if (data.idNumber) {
            const idNumberField = document.getElementById(row.idNumberId);
            if (idNumberField) {
              idNumberField.value = data.idNumber;
              idNumberField.dispatchEvent(new Event('change', { bubbles: true }));
              filledCount++;
              console.log(`Filled ID number for row ${i+1}: ${row.idNumberId}`);
            } else {
              console.error(`ID number field not found for row ${i+1}: ${row.idNumberId}`);
            }
          }

          totalFilled += filledCount;
        }

        // Check the declaration checkbox
        const checkbox = document.getElementById('ChkDeclaration');
        if (checkbox) {
          checkbox.checked = true;
          checkbox.dispatchEvent(new Event('change', { bubbles: true }));
          console.log('Checked declaration checkbox');
        } else {
          console.error('Declaration checkbox not found');
        }

        if (totalFilled > 0) {
          sendResponse({ success: true, filledCount: totalFilled, rowsFilled: rowsToFill });
        } else {
          sendResponse({ success: false, error: 'No fields were filled. Check field IDs.' });
        }
      } catch (error) {
        console.error('Error filling form:', error);
        sendResponse({ success: false, error: error.message });
      }
    }, 1000); // 1 second delay
    return true; // Keep the message channel open for async response
  }
});