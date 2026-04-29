DROP POLICY IF EXISTS "Users can join rooms as themselves" ON public.room_participants;

DROP POLICY IF EXISTS "Users can manage own ingestions" ON public.campaign_ingestions;
CREATE POLICY "Users can manage ingestions for own connections"
ON public.campaign_ingestions
FOR ALL
TO authenticated
USING (
  user_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.integration_connections c
    WHERE c.id = connection_id AND c.user_id = auth.uid()
  )
)
WITH CHECK (
  user_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.integration_connections c
    WHERE c.id = connection_id AND c.user_id = auth.uid()
  )
);