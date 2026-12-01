import matplotlib.pyplot as plt
import numpy as np
import os

# Set style
plt.style.use('seaborn-v0_8-whitegrid' if 'seaborn-v0_8-whitegrid' in plt.style.available else 'default')
fig_dir = os.path.join(os.getcwd(), 'paper_assets')
os.makedirs(fig_dir, exist_ok=True)

# Data
categories = ['2020 Baseline', '2020 Random Forest', '2021 Baseline', '2021 Random Forest']
mae_values = [84.49, 100.02, 52.77, 52.58]
rmse_values = [216.33, 236.21, 139.20, 130.08]

colors = ['#1f77b4', '#aec7e8', '#2ca02c', '#98df8a']

# 1. MAE Plot
fig, ax = plt.subplots(figsize=(6, 3.8), dpi=300)
bars = ax.bar(categories, mae_values, color=colors, width=0.55, edgecolor='black', linewidth=0.8)
ax.set_ylabel('Mean Absolute Error (MAE)', fontsize=11, fontweight='bold')
ax.set_title('MAE Comparison Across Test Periods', fontsize=12, fontweight='bold', pad=12)
ax.set_ylim(0, 120)
ax.grid(axis='y', linestyle='--', alpha=0.7)

# Add values on top of bars
for bar in bars:
    height = bar.get_height()
    ax.annotate(f'{height:.2f}',
                xy=(bar.get_x() + bar.get_width() / 2, height),
                xytext=(0, 3),  # 3 points vertical offset
                textcoords="offset points",
                ha='center', va='bottom', fontsize=9, fontweight='bold')

plt.xticks(fontsize=9, fontweight='bold')
plt.yticks(fontsize=9)
plt.tight_layout()
mae_path = os.path.join(fig_dir, 'mae_comparison.png')
plt.savefig(mae_path, dpi=300, bbox_inches='tight')
plt.close()
print(f"Saved MAE chart to {mae_path}")

# 2. RMSE Plot
fig, ax = plt.subplots(figsize=(6, 3.8), dpi=300)
bars = ax.bar(categories, rmse_values, color=colors, width=0.55, edgecolor='black', linewidth=0.8)
ax.set_ylabel('Root Mean Squared Error (RMSE)', fontsize=11, fontweight='bold')
ax.set_title('RMSE Comparison Across Test Periods', fontsize=12, fontweight='bold', pad=12)
ax.set_ylim(0, 270)
ax.grid(axis='y', linestyle='--', alpha=0.7)

# Add values on top of bars
for bar in bars:
    height = bar.get_height()
    ax.annotate(f'{height:.2f}',
                xy=(bar.get_x() + bar.get_width() / 2, height),
                xytext=(0, 3),
                textcoords="offset points",
                ha='center', va='bottom', fontsize=9, fontweight='bold')

plt.xticks(fontsize=9, fontweight='bold')
plt.yticks(fontsize=9)
plt.tight_layout()
rmse_path = os.path.join(fig_dir, 'rmse_comparison.png')
plt.savefig(rmse_path, dpi=300, bbox_inches='tight')
plt.close()
print(f"Saved RMSE chart to {rmse_path}")
