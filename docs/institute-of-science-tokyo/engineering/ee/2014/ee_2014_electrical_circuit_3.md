---
sidebar_label: "平成26年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Three-Phase-Circuit
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---
# 東京工業大学 電気電子系 平成26年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 3.1 に示すように，三相対称電源に三相対称 $RLC$ 並列負荷が Y 結線されている。周波数 $f=50$ Hz で線間電圧は $200$ V である。$R=10\ \Omega,\ 2\pi fL=10\ \Omega,\ \dfrac1{2\pi fC}=20\ \Omega$ である。以下の問に有効数字 2 桁の数字で答えよ。電圧，電流はすべて実効値である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_3_fig3_1.png" width="245" alt="図3.1 三相対称負荷" />

1) Y 結線された負荷の相電圧を求めよ。

2) $R$ を流れる電流，$L$ を流れる電流，$C$ を流れる電流を求めよ。

3) 電流 $I$ を求めよ。

4) 図 3.2 に示すように，さらに，$\Delta$ 結線のコンデンサ $C_0$ を接続する。電流 $I$ を最小にする $C_0$ のリアクタンスを求めよ。また，そのときの電流 $I$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_3_fig3_2.png" width="311" alt="図3.2 Δ結線のコンデンサを接続した回路" />

### 题目描述

如图 3.1，在三相对称电源上以 Y 形连接三相对称 $RLC$ 并联负载。频率 $f=50$ Hz，线电压 $200$ V。已知 $R=10\ \Omega,\ 2\pi fL=10\ \Omega,\ 1/(2\pi fC)=20\ \Omega$。回答下列问题，保留两位有效数字。电压、电流均为有效值。

1) 求 Y 形连接负载的相电压。

2) 分别求流过 $R,L,C$ 的电流。

3) 求电流 $I$。

4) 如图 3.2，再接入 $\Delta$ 形连接的电容器 $C_0$。求使电流 $I$ 最小的 $C_0$ 的电抗及此时的电流 $I$。

## **Kai**

### 1)

平衡三相なので $\displaystyle V=\frac{200}{\sqrt3}\ \mathrm V\simeq 1.2\times10^2\ \mathrm V$。

### 2)

相電圧を基準にとると

$$
I_R=\frac{20}{\sqrt3}\ \mathrm A,\quad I_L=-j\frac{20}{\sqrt3}\ \mathrm A,\quad I_C=j\frac{10}{\sqrt3}\ \mathrm A.
$$

実効値は順に $12\ \mathrm A,\ 12\ \mathrm A,\ 5.8\ \mathrm A$。

### 3)

$$
I=|I_R+I_L+I_C|=\frac{10\sqrt5}{\sqrt3}\ \mathrm A\simeq13\ \mathrm A.
$$

### 4)

追加したコンデンサを Y 型に直すと一相の容量は $3C_0$。無効電流が打ち消し合うとき最小だから，$\omega=2\pi f$ として

$$
3\omega C_0=\frac1{10}-\frac1{20}=\frac1{20}.
$$

よって $C_0$ のリアクタンスは $\displaystyle X_{C_0}=-\frac1{\omega C_0}=-6.0\times10^1\ \Omega$，電流は $\displaystyle I_{\min}=|I_R|\simeq12\ \mathrm A$。

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
