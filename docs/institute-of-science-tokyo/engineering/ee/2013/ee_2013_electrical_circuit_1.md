---
sidebar_label: "平成25年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---
# 東京工業大学 電気電子系 平成25年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の問に答えよ。

1) 図 1.1 の回路の合成アドミタンスを求めよ。ただし，$R$ は抵抗値，$L$ はインダクタンスとする。また，角周波数は $\omega$ とする。

2) 問 1) で求めた合成アドミタンスの角周波数 $\omega$ に対する軌跡を，複素平面上（アドミタンス平面）に図示せよ。ただし，合成アドミタンスの実部を横軸，虚部を縦軸として図示すること。

3) 図 1.2 の回路の $1$–$1'$ 端子間に実効値が $V_e$ で角周波数 $\omega$ の交流電圧源を接続した。$RL$ 直列回路を流れる電流 $I_1$ と $RC$ 直列回路を流れる電流 $I_2$ を求めよ。つぎに，回路に流れ込む電流を $I$ としたとき，電源の角周波数 $\omega$ に関係なく電流と電圧とが同位相になるための条件を求めよ。ただし，$R$ は抵抗値，$L$ はインダクタンス，$C$ はキャパシタンスとする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_1_fig1_1_1_2.png" width="430" alt="図1.1-1.2 直列回路と並列回路" />

4) 問 3) の条件のとき，電流 $I$ の実効値を求めよ。

### 题目描述

回答下列问题。

1) 求图 1.1 电路的总导纳。$R$ 为电阻，$L$ 为电感，角频率为 $\omega$。

2) 以总导纳的实部为横轴，虚部为纵轴，在复平面（导纳平面）上画出 1) 所得总导纳随角频率 $\omega$ 变化的轨迹。

3) 在图 1.2 电路的 $1$–$1'$ 端子间接入有效值为 $V_e$、角频率为 $\omega$ 的交流电压源，求 $RL$、$RC$ 串联支路的电流 $I_1,I_2$。设流入电路的总电流为 $I$，求使电流与电压在任意电源角频率下均同相的条件。$R,L,C$ 分别为电阻、电感、电容。

4) 在 3) 的条件下，求电流 $I$ 的有效值。

## **Kai**

### 1)

$$
Y=\frac1{R+j\omega L}.
$$

### 2)

$Y=x+jy$ とおくと，$x=R/(R^2+\omega^2L^2)$，$y=-\omega L/(R^2+\omega^2L^2)$。よって

$$
\left(x-\frac1{2R}\right)^2+y^2=\frac1{4R^2}.
$$

$\omega$ を増やすと $1/R$ から原点に向かって下半円を描く。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_1_answer.svg" width="540" alt="アドミタンス平面上の軌跡" />

### 3)

$$
I_1=\frac{V_e}{R+j\omega L},\qquad I_2=\frac{V_e}{R+1/(j\omega C)}.
$$

$X=\omega L-1/(\omega C)$ とおくと，

$$
\frac{I_1+I_2}{V_e}=\frac{2R+jX}{R^2+L/C+jRX}.
$$

これがすべての $\omega$ で実数になる条件は $R^2+L/C=2R^2$，すなわち $L=R^2C$。

### 4)

このとき合成アドミタンスは $1/R$ なので，$I$ の実効値は $V_e/R$。

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
