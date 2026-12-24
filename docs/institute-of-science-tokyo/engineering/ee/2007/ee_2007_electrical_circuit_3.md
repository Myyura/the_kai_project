---
sidebar_label: "平成19年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Superposition-Theorem
  - Mathematics.Fourier-Analysis.Fourier-Series
---
# 東京工業大学 電気電子系 平成19年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

抵抗 $R$ と容量 $C$ から成る並列回路について，以下の問に答えよ。

1) 図 3.1 に示すように，角周波数 $\omega$ 振幅 $V$ の電圧源を接続したとき，電流 $i(t)$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_3_fig3_1.png" width="326" alt="図3.1 正弦波電圧源を接続した並列回路" />

2) 図 3.2 に示すように，角周波数 $\omega_1$ で振幅 $V_1$ の電圧源と，角周波数 $\omega_2$ で振幅 $V_2$ の電圧源を接続したとき，電流 $i(t)$ を重ね合わせの理を用いて求めたい。まず，重ね合わせの理を説明せよ。次に，電流 $i(t)$ を導出の過程も示して求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_3_fig3_2.png" width="327" alt="図3.2 二つの電圧源を接続した回路" />

3) 図 3.3 に示す周期 $T$ で振幅 $T/4$ の三角波 $f(t)$ のフーリエ級数表現を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_3_fig3_3.png" width="228" alt="図3.3 三角波" />

4) 図 3.4 に示すように，回路に三角波の電圧 $v(t)$ を印加して定常状態になったとき，電流 $i(t)$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_3_fig3_4.png" width="422" alt="図3.4 三角波を印加した回路" />

### 题目描述

针对电阻 $R$ 和电容 $C$ 组成的并联电路，回答下列问题。

1) 如图 3.1 接入角频率 $\omega$、振幅 $V$ 的电压源，求电流 $i(t)$。

2) 如图 3.2，分别接入角频率 $\omega_1$、振幅 $V_1$ 和角频率 $\omega_2$、振幅 $V_2$ 的两个电压源。先说明叠加原理，再利用叠加原理求电流 $i(t)$，写出推导过程。

3) 求图 3.3 所示周期为 $T$、振幅为 $T/4$ 的三角波 $f(t)$ 的傅里叶级数表示。

4) 如图 3.4，在电路上施加三角波电压 $v(t)$，求稳态电流 $i(t)$。

## **Kai**

### 1)

並列なので各枝の電流を足す。

$$
i(t)=\frac{v(t)}R+C\frac{dv}{dt}=\frac VR\sin\omega t+\omega CV\cos\omega t.
$$

### 2)

線形回路では，各独立電源を一つずつ働かせたときの応答の和が全体の応答になる。他の理想電圧源は短絡し，理想電流源は開放する。

$v_2$ を短絡すると 1) より $i_1=(V_1/R)\sin\omega_1t+\omega_1CV_1\cos\omega_1t$。$v_1$ を短絡した場合も同様なので

$$
i(t)=\sum_{k=1}^2 V_k\left(\frac{\sin\omega_kt}{R}+\omega_kC\cos\omega_kt\right).
$$

### 3)

奇関数だから正弦項だけを求める。$\Omega=2\pi/T$ とすると

$$
\begin{aligned} b_n&=\frac4T\left[\int_0^{T/4}t\sin n\Omega t\,dt+\int_{T/4}^{T/2}(T/2-t)\sin n\Omega t\,dt\right]\\ &=\frac{2T}{n^2\pi^2}\sin\frac{n\pi}2.\end{aligned}
$$

よって $f(t)=\displaystyle\sum_{n=1}^{\infty}\frac{2T}{n^2\pi^2}\sin\frac{n\pi}2\sin(n\Omega t)$。

### 4)

$T=2\pi/\omega$ とおく。三角波の傾きは上りで 1，下りで $-1$ なので

$$
i(t)=\frac{v(t)}R+C\frac{dv}{dt}=\begin{cases}t/R+C&(-T/4<t<T/4),\\ (T/2-t)/R-C&(T/4<t<3T/4).\end{cases}
$$

これを周期 $T$ で繰り返す。折れ点ではコンデンサ電流が $2C$ だけ跳ぶ。

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
