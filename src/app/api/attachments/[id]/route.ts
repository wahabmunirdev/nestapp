import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

// DELETE /api/attachments/[id] - Delete an attachment
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Get attachment with task to verify ownership
  const { data: attachment, error: fetchError } = await supabase
    .from('attachments')
    .select(`
      *,
      task:tasks!inner(user_id)
    `)
    .eq('id', id)
    .single();

  if (fetchError || !attachment) {
    return NextResponse.json({ error: 'Attachment not found' }, { status: 404 });
  }

  // Verify task belongs to user
  if (attachment.task.user_id !== user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  // Delete file from storage
  const { error: storageError } = await supabase.storage
    .from('attachments')
    .remove([attachment.file_path]);

  if (storageError) {
    console.error('Storage delete error:', storageError);
  }

  // Delete attachment record
  const { error: deleteError } = await supabase
    .from('attachments')
    .delete()
    .eq('id', id);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

// GET /api/attachments/[id] - Get attachment download URL
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Get attachment with task to verify ownership
  const { data: attachment, error: fetchError } = await supabase
    .from('attachments')
    .select(`
      *,
      task:tasks!inner(user_id)
    `)
    .eq('id', id)
    .single();

  if (fetchError || !attachment) {
    return NextResponse.json({ error: 'Attachment not found' }, { status: 404 });
  }

  // Verify task belongs to user
  if (attachment.task.user_id !== user.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  // Generate signed URL for download
  const { data: signedUrl, error: urlError } = await supabase.storage
    .from('attachments')
    .createSignedUrl(attachment.file_path, 3600);

  if (urlError) {
    return NextResponse.json({ error: urlError.message }, { status: 500 });
  }

  return NextResponse.json({ url: signedUrl.signedUrl, fileName: attachment.file_name });
}
