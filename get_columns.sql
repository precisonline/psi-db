SELECT
  column_name, 
  data_type, 
  character_maximum_length, 
  is_nullable, 
  is_identity
FROM information_schema.columns WHERE table_catalog = 'kevin' and table_name = '$1';  
