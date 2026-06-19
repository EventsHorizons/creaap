-- Enable Supabase Realtime for live tables
ALTER PUBLICATION supabase_realtime ADD TABLE "Notification";
ALTER PUBLICATION supabase_realtime ADD TABLE "Message";
ALTER PUBLICATION supabase_realtime ADD TABLE "PostLike";
ALTER PUBLICATION supabase_realtime ADD TABLE "Match";
