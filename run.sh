#!/bin/bash
# Install dependencies
pip install -r requirements.txt

# Set Flask environment variables
export FLASK_APP=lottery_app.py
export FLASK_ENV=development

# Run the app
python3 lottery_app.py
