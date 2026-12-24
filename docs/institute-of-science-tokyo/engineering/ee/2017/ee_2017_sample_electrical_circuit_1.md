---
sidebar_label: "2017年度 想定問題 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 1.1 に示す回路について以下の問に答えよ。ただし，インダクタンス，キャパシタンス，抵抗値，および時刻はそれぞれ，$L,C,R,t$ とする。電源電圧は角周波数 $\omega$ の正弦波交流 $v(t)$ であり，その実効値を $V_e$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electrical_circuit_1_fig1_1.png" width="345" alt="図1.1 RL枝とRC枝の並列回路" />

1) 端子 $1$–$1'$ から右側を見込む並列アドミタンスを求めよ。

2) インダクタンス $L$ は可変であるとするとき，端子 $1$–$1'$ に流れる電流 $i(t)$ が角周波数 $\omega$ に関係なく電源電圧と同位相になるための $L$ の条件を求めよ。

3) 問 2) の条件が満たされるとき，電流 $i(t)$ の実効値 $I_e$ を求めよ。ただし，問 2) で求めた $L$ の条件を用いて簡単化すること。

4) 問 2) の条件が満たされるとき，この回路で消費される電力 $P$ を求めよ。

### 题目描述

对图 1.1 的电路回答下列问题。电感、电容、电阻和时间分别为 $L,C,R,t$。电源电压为角频率 $\omega$ 的正弦交流电压 $v(t)$，有效值为 $V_e$。

1) 求从端子 $1$–$1'$ 向右看去的并联导纳。

2) 设电感 $L$ 可调，求使流入端子 $1$–$1'$ 的电流 $i(t)$ 在任意角频率 $\omega$ 下都与电源电压同相的 $L$ 的条件。

3) 满足 2) 的条件时，求电流 $i(t)$ 的有效值 $I_e$，用 2) 所得 $L$ 的条件化简。

4) 满足 2) 的条件时，求此电路消耗的功率 $P$。

## **Kai**

### 1)

二つの枝が並列なので，

$$
Y=\frac1{R+j\omega L}+\frac1{R+1/(j\omega C)}.
$$

### 2)

$X=\omega L-1/(\omega C)$ とおいて通分すると

$$
Y=\frac{2R+jX}{R^2+L/C+jRX}.
$$

$X\ne0$ でこれが実数になるには，実部と虚部の比から $2R/(R^2+L/C)=1/R$。よって $L=R^2C$。このとき $X=0$ の場合も含めて常に $Y=1/R$ である。

### 3)

$I_e=V_eY=V_e/R$。

### 4)

電流と電圧は同位相だから $P=V_e I_e=V_e^2/R$。

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 7 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=7)
