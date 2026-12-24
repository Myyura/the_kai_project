---
sidebar_label: "平成17年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Mesh-Analysis
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
---
# 東京工業大学 電気電子系 平成17年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

理想変圧器と仮定し，$M$ は正として以下の問に答えよ。ただし，電源角周波数を $\omega$ とする。

1) 図 II.2.1 の黒丸 ● の意味について説明せよ。

2) 黒丸 ● と電流の極性に注意して，図 II.2.1 の電圧電流方程式を求めよ。

3) 図 II.2.2 の閉路方程式を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_2_figII_2_1_II_2_2.png" width="543" alt="図II.2.1-II.2.2 変圧器の極性と負荷を接続した回路" />

### 题目描述

假设为理想变压器且 $M$ 为正数，回答下列问题。设电源角频率为 $\omega$。

1) 说明图 II.2.1 中黑点 ● 的含义。

2) 注意黑点 ● 和电流的极性，求图 II.2.1 的电压电流方程。

3) 求图 II.2.2 的回路方程。

## **Kai**

### 1)

黒丸は二つの巻線の同極性端を表す。一方の黒丸に流れ込む電流が増加すると，他方の黒丸側が正になるように電圧が誘導される。

### 2)

$I_1,I_2$ はともに黒丸から巻線に入る。一方，$V_2$ は黒丸のない側を正としている。よって

$$
\begin{aligned}V_1&=j\omega L_1I_1+j\omega MI_2,\\V_2&=-j\omega MI_1-j\omega L_2I_2.\end{aligned}
$$

### 3)

左，右，上の閉路電流をそれぞれ時計回りに $J_1,J_2,J_3$ とする。黒丸に入る電流は $I_1=J_1-J_3,\ I_2=J_2-J_3$ である。$V_S=Z_1J_1+V_1,\ V_2=Z_2J_2,\ V_1-V_2=Z_3J_3$ に代入して

$$
\begin{aligned}V_S&=(Z_1+j\omega L_1)J_1+j\omega MJ_2-j\omega(L_1+M)J_3,\\0&=j\omega MJ_1+(Z_2+j\omega L_2)J_2-j\omega(L_2+M)J_3,\\0&=-j\omega(L_1+M)J_1-j\omega(L_2+M)J_2\\&\quad+[Z_3+j\omega(L_1+L_2+2M)]J_3.\end{aligned}
$$

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
