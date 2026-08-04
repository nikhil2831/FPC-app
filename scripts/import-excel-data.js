const mysql = require('mysql2/promise');
const xlsx = require('xlsx');

function safeString(val) {
  if (val === undefined || val === null) return null;
  return String(val).trim();
}

function safeNumber(val) {
  if (val === undefined || val === null || val === '') return 0;
  const num = Number(val);
  return isNaN(num) ? 0 : num;
}

function safeDate(val) {
  if (!val) return null;
  if (val instanceof Date) {
    return val.toISOString().split('T')[0];
  }
  // Handle Excel serial date if cellDates wasn't sufficient
  if (typeof val === 'number') {
    const d = new Date(Math.round((val - 25569) * 86400 * 1000));
    return d.toISOString().split('T')[0];
  }
  // Try to parse string
  const d = new Date(val);
  if (!isNaN(d.getTime())) {
    return d.toISOString().split('T')[0];
  }
  return null;
}

async function importData() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'fpc_intelligence_os',
  });

  try {
    console.log('Reading Excel file...');
    const filePath = 'C:/Users/nisha/OneDrive/Desktop/Bhaiya/krisnnnnn.xlsx';
    const workbook = xlsx.readFile(filePath, { cellDates: true });

    // 1. Import Farmers_Shareholders
    if (workbook.Sheets['Farmers_Shareholders']) {
      console.log('Importing Farmers_Shareholders...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['Farmers_Shareholders']);
      for (const row of data) {
        if (!row['Name of the Member']) continue; // Skip empty rows
        
        await connection.execute(`
          INSERT INTO farmers_shareholders (
            sl_no, date, member_name, father_husband_name, mobile, aadhaar_no, 
            village, post_office, block, district, nominee_name, nominee_relation,
            share_capital_value, face_value, no_of_shares, total_received, bank_deposit, cash_in_hand, dob
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['SI #']), safeDate(row['Date']), safeString(row['Name of the Member']), 
          safeString(row['Father / Husband Name']), safeString(row['Mobile']), safeString(row['ADHAR No']),
          safeString(row['Village']), safeString(row['Name of the Post Office']), safeString(row['Name of Block']),
          safeString(row['Name of District']), safeString(row['Name of the Nominee']), safeString(row['Relationship with shareholder']),
          safeNumber(row['Value of share capital (INR)']), safeNumber(row['Face value of share']), safeNumber(row['No of Shares']),
          safeNumber(row['Total Recived amount (INR)']), safeNumber(row['Bank deposit amount (INR)']), safeNumber(row['Cash in Hand amount (INR)']),
          safeDate(row['shearholder Date of Birth'])
        ]);
      }
    }

    // 2. Import input_purchases (krisnnnnn)
    if (workbook.Sheets['krisnnnnn']) {
      console.log('Importing input_purchases...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['krisnnnnn']);
      for (const row of data) {
        if (!row['Supplier name']) continue;
        
        await connection.execute(`
          INSERT INTO input_purchases (
            sl_no, financial_year, date, transaction_type, supplier_name, supplier_address,
            contact_person, mobile, gst_number, product_type, brand_name, product_name,
            pack_size, packets, rate_per_unit, invoice_value_wo_gst, gst_percent, gst_amount,
            gross_invoice_value, net_invoice_value, payment_status, payment_date, payment_amount,
            mode_of_payment, cheque_no, remarks, purchase_price_per_pack
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['a']), safeString(row['FInancial Year']), safeDate(row['Date']), safeString(row['Transaction type']),
          safeString(row['Supplier name']), safeString(row['Supplier address']), safeString(row['Contact person name']),
          safeString(row['Mobile number']), safeString(row['GST number']), safeString(row['Product type']),
          safeString(row['Brand name']), safeString(row['Product name']), safeString(row['Pack size']),
          safeNumber(row['Packet']), safeNumber(row['Rate per unit']), safeNumber(row['Invoice value without GST']),
          safeNumber(row['GST %']), safeNumber(row['GST amount (Rs)']), safeNumber(row['Gross invoice value (Rs)']),
          safeNumber(row['Net invoice value (Rs)']), safeString(row['Payment status']), safeDate(row['Payment date']),
          safeNumber(row['Payment amount (Rs)']), safeString(row['Mode of payment']), safeString(row['Cheque number/ cash voucher #']),
          safeString(row['Remarks']), safeNumber(row['Purchase price per pack (Rs)'])
        ]);
      }
    }

    // 3. Import input_sales
    if (workbook.Sheets['Input_Sales']) {
      console.log('Importing input_sales...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['Input_Sales']);
      for (const row of data) {
        if (!row['Farmer Name']) continue;
        
        await connection.execute(`
          INSERT INTO input_sales (
            sl_no, financial_year, date, transaction_type, farmer_name, gender, village,
            block, contact_no, is_shareholder, uid, product_cat, product_name, no_of_packets,
            rate_per_unit, invoice_amount, payment_status, received_amount, dues_amount,
            gst_filling, due_deadline, payment_receive_date
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['SL No']), safeString(row['Financial Year']), safeDate(row['Date']), safeString(row['Transaction type']),
          safeString(row['Farmer Name']), safeString(row['Gender']), safeString(row['Village name']),
          safeString(row['Block/ Cluster name']), safeString(row['Contact No.']), safeString(row['Shareholder (Yes/ No)']),
          safeString(row['Unique ID number']), safeString(row['Product Cat']), safeString(row['Product name']),
          safeNumber(row['Number of packet/Bottle']), safeNumber(row['Rate per unit (Rs)']), safeNumber(row['Invoice amount (Rs)']),
          safeString(row['Payment status']), safeNumber(row['Received amount (Rs)']), safeNumber(row['Dues amount (Rs)']),
          safeString(row['GST Filling (Yes /No)']), safeDate(row['Due Payment Deadline Date']), safeDate(row['Payment Recive Date'])
        ]);
      }
    }

    // 4. Import output_purchases
    if (workbook.Sheets['Output Purchase']) {
      console.log('Importing output_purchases...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['Output Purchase']);
      for (const row of data) {
        if (!row['Produce name']) continue;
        
        await connection.execute(`
          INSERT INTO output_purchases (
            sl_no, financial_year, date, mandi_challan_no, produce_name, farmer_name, is_shareholder,
            gender, contact_no, village, block, fpc_staff_name, designation, grade, no_of_bags,
            weight_qtl, rate_qtl, gross_material_amount, transport_cost_rate, transport_cost_amount,
            gross_invoice_amount, quality_deduction, farmer_invoice_amount, mandi_tax_percent,
            mandi_tax_amount, kkc_tax_percent, kkc_amount, total_mandi_tax, bank_account_holder,
            relation, mode_of_payment, payment_status, payment_date, voucher_no
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['Sl.No']), safeString(row['Financial Year']), safeDate(row['Date']), safeString(row['Mandi farmer challan number']),
          safeString(row['Produce name']), safeString(row['Farmer name']), safeString(row['Shareholder (Yes/ No)']),
          safeString(row['Gender']), safeString(row['Contact No.']), safeString(row['village']),
          safeString(row['Block/ Cluster name']), safeString(row['Name of FPC/ PG staff']), safeString(row['Designation']),
          safeString(row['Grade']), safeNumber(row['No of Bags']), safeNumber(row['Weight (Qtl)']), safeNumber(row['Rate/Qtl']),
          safeNumber(row['Gross Material amount (Rs)']), safeNumber(row['Transportation cost paid by farmer (Rate /Qtl)']),
          safeNumber(row['Transportation cost amount (Rs)']), safeNumber(row['Gross Invoice amount (Rs)']),
          safeNumber(row['Quality & other Deduction (Rs/ Qtl)']), safeNumber(row['Farmer Invoice Amount']),
          safeNumber(row['Mandi tax (%)']), safeNumber(row['Mandi Tax (Amount)']), safeNumber(row['Kisan Kalyan Cess tax (%)']),
          safeNumber(row['KKC Amount 0.5% (INR)']), safeNumber(row['Total mandi Tax (Rs)']), safeString(row['Bank account holder name']),
          safeString(row['Account holder relation with farmer (if different)']), safeString(row['Mode of Payment']),
          safeString(row['Payment Status']), safeDate(row['Payment Date']), safeString(row['Cash Voucher or Cheque number'])
        ]);
      }
    }

    // 5. Import output_sales
    if (workbook.Sheets['Output_Sales']) {
      console.log('Importing output_sales...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['Output_Sales']);
      for (const row of data) {
        if (!row['Produce name']) continue;
        
        await connection.execute(`
          INSERT INTO output_sales (
            sl_no, financial_year, date, produce_name, buyer_name, gst_number, address,
            contact_person, contact_number, grade, no_of_bags, invoice_weight, invoice_rate,
            invoice_amount, net_weight, invoice_value_wo_gst, gst_percent, gst_amount,
            invoice_amount_with_gst, eway_bill_no, tds_deduction, misc_deduction, gst_hold_amount,
            net_received_amount, payment_mode, payment_status, payment_received_date, utr_number, remarks, expense_bhada
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['Sl. No']), safeString(row['Financial Year']), safeDate(row['Date']), safeString(row['Produce name']),
          safeString(row['Buyer Name']), safeString(row['GST Number']), safeString(row['Address']),
          safeString(row['Contact person name']), safeString(row['Contact number']), safeString(row['Grade (A,B,C)']),
          safeNumber(row['Number of Bags']), safeNumber(row['Invoice weight (Qtl)']), safeNumber(row['Invoice rate (INR/Qtl)']),
          safeNumber(row['Invoice amount (Rs)']), safeNumber(row['Net weight as per weighment slip (Qtl)']),
          safeNumber(row['Invoice value without GST']), safeNumber(row['GST %']), safeNumber(row['GST amount (Rs)']),
          safeNumber(row['Invoice amount with GST']), safeString(row['E-Way bill no.']), safeNumber(row['TDS deduction']),
          safeNumber(row['Miscelleneous deducton (Rs in Qtl)']), safeNumber(row['GST hold amount (INR)']),
          safeNumber(row['Net received amount (Rs)']), safeString(row['Payment mode']), safeString(row['Payment status']),
          safeDate(row['Payment received date']), safeString(row['UTR number']), safeString(row['Remarks']), safeNumber(row['Expence-BHADA,HAMALI PALA KARNA'])
        ]);
      }
    }

    // 6. Import expenses
    if (workbook.Sheets['Expenses']) {
      console.log('Importing expenses...');
      const data = xlsx.utils.sheet_to_json(workbook.Sheets['Expenses']);
      for (const row of data) {
        if (!row['Expense type']) continue;
        
        await connection.execute(`
          INSERT INTO expenses (
            sl_no, date, expense_type, challan_no, particulars, amount, gst_percent,
            gst_amount, net_bill_amount, payment_mode, payment_date, payment_amount,
            cheque_no, dues_amount
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          safeNumber(row['Sl #']), safeDate(row['Date']), safeString(row['Expense type']), safeString(row['Challan no. / bill no. / voucher no.']),
          safeString(row['Particulars']), safeNumber(row['Amount (Rs)']), safeNumber(row['GST (%)']), safeNumber(row['GSt amount (INR)']),
          safeNumber(row['Net bill amount (Rs)']), safeString(row['Payment mode']), safeDate(row['Payment date']),
          safeNumber(row['Payment amount (Rs)']), safeString(row['Cheque no./ Cash voucher no.']), safeNumber(row['Dues amount (Rs)'])
        ]);
      }
    }

    console.log('Data import complete!');

  } catch (error) {
    console.error('Migration error:', error);
  } finally {
    await connection.end();
  }
}

importData();
