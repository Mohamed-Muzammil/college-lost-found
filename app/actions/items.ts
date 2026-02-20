'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function uploadItem(formData: FormData) {
    const supabase = await createClient();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    // FIX: Get the value from the form, but we will map it to 'location_found' below
    const location = formData.get('location') as string;
    const date_found = formData.get('date_found') as string;
    const file = formData.get('file') as File;

    if (!file) {
        throw new Error('No file uploaded');
    }

    // Upload image to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
        .from('lost-items')
        .upload(filePath, file);

    if (uploadError) {
        throw new Error('Failed to upload image: ' + uploadError.message);
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
        .from('lost-items')
        .getPublicUrl(filePath);

    // Insert into DB
    const { error: insertError } = await supabase
        .from('items')
        .insert({
            title,
            description,
            location_found: location, // ✅ FIXED: Maps 'location' input to 'location_found' column
            date_found: date_found ? new Date(date_found).toISOString() : new Date().toISOString(),
            image_url: publicUrl,
            status: 'lost',
        });

    if (insertError) {
        throw new Error('Failed to save item: ' + insertError.message);
    }

    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true };
}

export async function returnItem(itemId: number, formData: FormData) {
    const supabase = await createClient();

    const student_name = formData.get('student_name') as string;
    const roll_number = formData.get('roll_number') as string;
    const contact_info = formData.get('contact_info') as string;
    const verification_method = formData.get('verification_method') as string;

    // 1. Update item status
    const { error: updateError } = await supabase
        .from('items')
        .update({ status: 'returned' })
        .eq('id', itemId);

    if (updateError) {
        throw new Error('Failed to update item status: ' + updateError.message);
    }

    // 2. Log handover
    const { error: offsetError } = await supabase
        .from('handovers')
        .insert({
            item_id: itemId,
            student_name,
            student_roll_no: roll_number, // Ensure this matches your DB column (usually student_roll_no)
            contact_info,
            verification_method,
        });

    if (offsetError) {
        throw new Error('Failed to log handover: ' + offsetError.message);
    }

    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true };
}