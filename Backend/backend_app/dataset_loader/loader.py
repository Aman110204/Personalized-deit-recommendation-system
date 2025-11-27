import os
import pandas as pd

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "datasets")

class DatasetLoader:
    def __init__(self):
        self.datasets = {}

    def load(self):
        for file in os.listdir(DATA_DIR):
            if file.endswith(".csv"):
                path = os.path.join(DATA_DIR, file)
                try:
                    df = pd.read_csv(path)
                    self.datasets[file] = df
                except Exception as e:
                    print(f"[ERROR] Could not load {file}: {e}")
        return self.datasets

loader = DatasetLoader()
