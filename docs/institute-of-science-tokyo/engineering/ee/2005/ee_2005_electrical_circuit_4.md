---
sidebar_label: "平成17年 電気回路4"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
---
# 東京工業大学 電気電子系 平成17年 電気回路4

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 II.4.1 に示した回路において，電流源 $i_d$ は容量 $C$ に発生する電圧 $v_c$ に比例する電流 $i_d=gv_c$ が流れるようになっている。ここで $g$ は定数である。また $v_s$ は入力信号源電圧，$R_s$ は信号源抵抗である。以下の問に答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_4_figII_4_1.png" width="262" alt="図II.4.1 電圧制御電流源を含む回路" />

1) この回路の入力インピーダンス $Z_{\rm in}=v_1/i_1$ を角周波数 $\omega$ を用いて示せ。

2) この回路において入力インピーダンス整合が取れる条件を求めよ。

3) インピーダンス整合が取れている条件において容量 $C$ に発生する電圧 $v_c$ を求めよ。

4) インピーダンス整合が取れている条件において次式で定義した電圧利得を求めよ。

$$
G=\left|\frac{v_2}{v_1}\right|.
$$

### 题目描述

在图 II.4.1 中，电流源 $i_d$ 的电流与电容 $C$ 上的电压 $v_c$ 成正比，即 $i_d=gv_c$。其中 $g$ 为常数，$v_s$ 为输入信号源电压，$R_s$ 为信号源电阻。回答下列问题。

1) 用角频率 $\omega$ 表示该电路的输入阻抗 $Z_{\rm in}=v_1/i_1$。

2) 求该电路实现输入阻抗匹配的条件。

3) 求阻抗匹配时电容 $C$ 上的电压 $v_c$。

4) 求阻抗匹配时由下式定义的电压增益。

$$
G=\left|\frac{v_2}{v_1}\right|.
$$

## **Kai**

### 1)

$v_c=i_1/(j\omega C)$ で，$L$ に流れる電流は $i_1+gv_c$ である。$v_1=v_c+j\omega L(i_1+gv_c)$ より

$$
Z_{\rm in}=\frac1{j\omega C}+j\omega L\left(1+\frac g{j\omega C}\right)=\frac{gL}C+j\left(\omega L-\frac1{\omega C}\right).
$$

### 2)

$Z_{\rm in}=R_s$ より，$\omega=1/\sqrt{LC}$ かつ $gL/C=R_s$。

### 3)

整合時は $v_1=v_s/2$ だから

$$
v_c=\frac{v_1}{j\omega CR_s}=\frac{v_s}{2j\omega gL}.
$$

### 4)

$v_2=-gv_cR_L$ なので $v_2/v_1=-R_L/(j\omega L)$。よって $G=R_L/(\omega L)$。

## **Reference**

- 東京工業大学 電気回路4（問題用紙）
