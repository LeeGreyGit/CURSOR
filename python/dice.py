import random

def roll_dice():
    """1から6のランダムな数字を返すサイコロ関数"""
    return random.randint(1, 6)

def main():
    """メイン関数 - サイコロを振って結果を表示"""
    print("🎲 サイコロを振ります...")
    result = roll_dice()
    print(f"結果: {result}")

if __name__ == "__main__":
    main()
