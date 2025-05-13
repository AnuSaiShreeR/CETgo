#!/bin/bash

echo "Starting database seeding..."

echo "Step 1: Seeding categories and quotas..."
node seed-categories.js

if [ $? -eq 0 ]; then
  echo "Step 1 completed successfully!"

  echo "Step 2: Seeding colleges and branches..."
  node seed-colleges.js

  if [ $? -eq 0 ]; then
    echo "Step 2 completed successfully!"

    echo "Step 3: Seeding other data (mistakes, seat distributions, cutoffs)..."
    node seed-others.js

    if [ $? -eq 0 ]; then
      echo "Step 3 completed successfully!"
      echo "Database seeding completed successfully!"
    else
      echo "Error in Step 3"
      exit 1
    fi
  else
    echo "Error in Step 2"
    exit 1
  fi
else
  echo "Error in Step 1"
  exit 1
fi