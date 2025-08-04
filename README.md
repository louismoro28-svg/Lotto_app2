# Lottery App

This is a lottery prediction and analysis web application built with Flask, Pandas, Scikit-learn, and Chart.js.

## Features
- **Multi-state, multi-game support** (Play 3, Play 4, Mega Millions, Powerball, etc.)
- **ML-powered predictions** using Gradient Boosting
- **Hot & mirror number analysis**
- **Weekly performance tracking** with downloadable CSV & PNG
- **Archived predictions** for any date
- **Backtesting** for historical performance analysis
- **Historical weekly report generation**
- **Automated jobs** for daily predictions, nightly archiving, and weekly reports
- **Email/SMS notifications**

## Requirements
- Python 3.8+
- See `requirements.txt` for dependencies

## Installation
```bash
# Clone or copy this folder
cd lottery_app

# Install dependencies
pip install -r requirements.txt
```

## Running the App
You can run the app manually:
```bash
python3 lottery_app.py
```

Or use the provided script:
```bash
./run.sh
```

## Configuration
Edit `config.json` to change:
- States/games
- Notification settings
- Prediction parameters
- Schedule times

## Accessing the Dashboard
Once the app is running, visit:
```
http://localhost:5000/dashboard
```

## File Structure
```
lottery_app/
│── lottery_app.py         # Main backend
│── config.json            # Settings
│── requirements.txt       # Python dependencies
│── run.sh                 # Startup script
│── templates/
│   └── dashboard.html     # Main dashboard UI
│── static/
│   ├── css/style.css      # Styles
│   └── js/dashboard.js    # Dashboard logic
```

## License
This project is provided as-is, without any warranty.


## Screenshots

### Predictions Table
A sample of the top predicted lottery combinations with their final scores.
![Predictions Table](screenshots/predictions_table.png)

### Weekly Performance Chart
Sample hit rate trends over the last several weeks for multiple games.
![Weekly Chart](screenshots/weekly_chart.png)

### Backtest Results
Example backtesting results showing hit rates from past predictions.
![Backtest Results](screenshots/backtest_results.png)

### Historical Weekly Report Downloads
Sample download links for past weekly reports and trend charts.
![Historical Downloads](screenshots/historical_downloads.png)
