#!/bin/bash

echo "Running database migration..."
node migrate.js

if [ $? -eq 0 ]; then
  echo "Migration successful!"
  echo "Seeding database..."
  node seed.js
  
  if [ $? -eq 0 ]; then
    echo "Database initialization completed successfully!"
  else
    echo "Error seeding database"
    exit 1
  fi
else
  echo "Error running migration"
  exit 1
fi