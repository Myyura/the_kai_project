---
sidebar_label: "平成17年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
---
# 東京工業大学 電気電子系 平成17年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 II.1.1 の端子 1-2 からみたノルトンの等価回路を作れ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_1_figII_1_1.png" width="470" alt="図II.1.1 電圧源と電流源を含む回路" />

### 题目描述

求从图 II.1.1 的端子 1、2 看入的诺顿等效电路。

## **Kai**

電圧源を短絡し，電流源を開放すると，端子から見たインピーダンスは

$$
Z_N=(Z_1+Z_2)\parallel Z_3=\frac{(Z_1+Z_2)Z_3}{Z_1+Z_2+Z_3}.
$$

次に端子 1，2 を短絡する。$Z_3$ の両端の電圧は 0 である。左の電圧源と $Z_1$ を電流源に変換して分流を使うと

$$
I_{\rm sc}=\left(\frac{V_0}{Z_1}+I_0\right)\frac{Z_1}{Z_1+Z_2}=\frac{V_0+Z_1I_0}{Z_1+Z_2}.
$$

よって，端子 2 から 1 に向く電流源 $I_{\rm sc}$ と $Z_N$ を並列につなげばよい。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_1_answer.svg" width="540" alt="ノルトンの等価回路" />

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
