'use server';

import db from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addFarmerAction(formData) {
  try {
    const data = {
      member_name: formData.get('member_name'),
      father_husband_name: formData.get('father_husband_name') || null,
      mobile: formData.get('mobile') || null,
      aadhaar_no: formData.get('aadhaar_no') || null,
      village: formData.get('village') || null,
      post_office: formData.get('post_office') || null,
      block: formData.get('block') || null,
      district: formData.get('district') || null,
      no_of_shares: parseInt(formData.get('no_of_shares')) || 0,
      share_capital_value: parseFloat(formData.get('share_capital_value')) || 0,
      face_value: parseFloat(formData.get('face_value')) || 0,
      total_received: parseFloat(formData.get('total_received')) || 0,
      nominee_name: formData.get('nominee_name') || null,
      nominee_relation: formData.get('nominee_relation') || null,
      dob: formData.get('dob') || null,
      date: formData.get('date') || new Date().toISOString().split('T')[0],
    };

    if (!data.member_name || data.member_name.trim() === '') {
      return { success: false, error: 'Farmer name is required.' };
    }

    await db.execute(
      `INSERT INTO farmers_shareholders 
        (date, member_name, father_husband_name, mobile, aadhaar_no, village, post_office, block, district, nominee_name, nominee_relation, share_capital_value, face_value, no_of_shares, total_received, dob)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.date, data.member_name, data.father_husband_name, data.mobile, data.aadhaar_no,
        data.village, data.post_office, data.block, data.district,
        data.nominee_name, data.nominee_relation, data.share_capital_value, data.face_value,
        data.no_of_shares, data.total_received, data.dob
      ]
    );

    revalidatePath('/farmers');
    return { success: true };
  } catch (error) {
    console.error('Error adding farmer:', error);
    return { success: false, error: error.message || 'Failed to add farmer' };
  }
}

export async function addInventoryItemAction(formData) {
  try {
    const data = {
      product_name: formData.get('product_name'),
      brand_name: formData.get('brand_name') || null,
      product_type: formData.get('product_type') || null,
      pack_size: formData.get('pack_size') || null,
      packets: parseInt(formData.get('packets')) || 0,
      rate_per_unit: parseFloat(formData.get('rate_per_unit')) || 0,
      supplier_name: formData.get('supplier_name') || null,
      supplier_address: formData.get('supplier_address') || null,
      gst_number: formData.get('gst_number') || null,
      mobile: formData.get('mobile') || null,
      gst_percent: parseFloat(formData.get('gst_percent')) || 0,
      date: formData.get('date') || new Date().toISOString().split('T')[0],
      financial_year: formData.get('financial_year') || '2025-26',
    };

    if (!data.product_name || data.product_name.trim() === '') {
      return { success: false, error: 'Product name is required.' };
    }

    const invoiceWoGst = data.packets * data.rate_per_unit;
    const gstAmount = (invoiceWoGst * data.gst_percent) / 100;
    const grossInvoice = invoiceWoGst + gstAmount;

    await db.execute(
      `INSERT INTO input_purchases
        (financial_year, date, supplier_name, supplier_address, mobile, gst_number, product_type, brand_name, product_name, pack_size, packets, rate_per_unit, invoice_value_wo_gst, gst_percent, gst_amount, gross_invoice_value, net_invoice_value)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.financial_year, data.date, data.supplier_name, data.supplier_address,
        data.mobile, data.gst_number, data.product_type, data.brand_name,
        data.product_name, data.pack_size, data.packets, data.rate_per_unit,
        invoiceWoGst, data.gst_percent, gstAmount, grossInvoice, grossInvoice
      ]
    );

    revalidatePath('/inventory');
    return { success: true };
  } catch (error) {
    console.error('Error adding inventory item:', error);
    return { success: false, error: error.message || 'Failed to add inventory item' };
  }
}
