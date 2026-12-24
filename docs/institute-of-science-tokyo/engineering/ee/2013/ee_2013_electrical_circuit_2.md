---
sidebar_label: "平成25年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
---
# 東京工業大学 電気電子系 平成25年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の問に答えよ。必要に応じて，下に示すラプラス変換の表を用いてよい。

図 2.1 の回路において $E$ は直流電圧源の電圧，$R$ は抵抗値，$L$ はインダクタンスである。

1) $t=0$ においてスイッチ $\mathrm S_1$ を閉じた。回路に流れる電流を $i(t)$ として，図 2.1 の回路における微分方程式を導け。

2) 図 2.1 において $t\le0$ のときの電流は，$i(t)=0$ である。このとき，問 1) で求めた微分方程式を解き，回路に流れる電流 $i(t)$ を求めよ。

3) $t=0$ から $t=T$ の間に電圧源がする仕事，抵抗で消費される電力量を求めよ。

図 2.2 の回路において $E$ は直流電圧源の電圧，$R_1,R_2$ は抵抗値，$L$ はインダクタンスである。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_2_fig2_1.png" width="196" alt="図2.1 RL直列回路" />

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_2_fig2_2.png" width="259" alt="図2.2 並列枝を含むRL回路" />

4) $t=0$ においてスイッチ $\mathrm S_2$ を閉じた。図 2.2 における電流 $i_1(t),i_2(t)$ を用いて，図 2.2 の回路における独立な回路方程式を 2 つ導け。

5) 図 2.2 において $t\le0$ のときの電流は，$i_1(t)=0$，$t<0$ のときの電流は，$i_2(t)=0$ である。このとき，問 4) で求めた方程式を解き，電流 $i_1(t),i_2(t)$ を求めよ。

6) 時刻 $t$ に対して $i_1(t),i_2(t)$ のグラフの概形を描け。ただし，$t=0$ のときの値，定常状態に漸近する値に注意して概形を描くこと。

7) スイッチ $\mathrm S_2$ を閉じて十分時間がたったとき，図 2.2 の点線内で示される回路と等価な回路の回路図を示せ。

ラプラス変換表（$a$ は正とする。$t<0$ で $x(t)=0$ とする。$u(t)$ は単位ステップ関数）

$$
\begin{array}{c|c}x(t)&X(s)\\ \hline e^{-at}&1/(s+a)\\u(t)&1/s\end{array}
$$

### 题目描述

回答下列问题。可酌情使用下面的拉普拉斯变换表。

在图 2.1 电路中，$E$ 为直流电压源电压，$R$ 为电阻，$L$ 为电感。

1) 在 $t=0$ 时闭合开关 $\mathrm S_1$。设电流为 $i(t)$，推导图 2.1 电路的微分方程。

2) 图 2.1 中，$t\le0$ 时 $i(t)=0$。解 1) 的微分方程，求电流 $i(t)$。

3) 求从 $t=0$ 到 $t=T$ 电压源做的功和电阻消耗的电能。

图 2.2 中，$E$ 为直流电压源电压，$R_1,R_2$ 为电阻，$L$ 为电感。

4) 在 $t=0$ 时闭合开关 $\mathrm S_2$。用图 2.2 中的电流 $i_1(t),i_2(t)$ 推导两个独立的电路方程。

5) 图 2.2 中 $t\le0$ 时 $i_1(t)=0$，$t<0$ 时 $i_2(t)=0$。解 4) 的方程，求 $i_1(t),i_2(t)$。

6) 画出 $i_1(t),i_2(t)$ 随时间 $t$ 变化的曲线示意图，注意 $t=0$ 时的值和趋于稳态时的渐近值。

7) 画出开关 $\mathrm S_2$ 闭合足够长时间后图 2.2 虚线内电路的等效电路图。

拉普拉斯变换表（$a>0$，$t<0$ 时 $x(t)=0$，$u(t)$ 为单位阶跃函数）

$$
\begin{array}{c|c}x(t)&X(s)\\ \hline e^{-at}&1/(s+a)\\u(t)&1/s\end{array}
$$

## **Kai**

### 1)

一周の電圧を足すと $L\,di/dt+Ri=E$。

### 2)

$\tau=L/R$ とおく。初期値はゼロなので

$$
I(s)=\frac{E}{s(R+sL)}=\frac ER\left(\frac1s-\frac1{s+1/\tau}\right),\qquad i(t)=\frac ER(1-e^{-t/\tau}).
$$

### 3)

電源の仕事と抵抗で消費される電力量はそれぞれ

$$
\begin{aligned}W_E&=\int_0^T Ei\,dt=\frac{E^2}{R}\left[T-\tau(1-e^{-T/\tau})\right],\\W_R&=\int_0^T Ri^2\,dt\\&=\frac{E^2}{R}\left[T-2\tau(1-e^{-T/\tau})+\frac\tau2(1-e^{-2T/\tau})\right].\end{aligned}
$$

差はコイルに蓄えられたエネルギー $Li(T)^2/2$ に等しい。

### 4)

$R_1$ を流れる電流は $i_1+i_2$。並列部分の電圧が等しいことも使うと，

$$
E=R_1(i_1+i_2)+R_2i_2,\qquad L\frac{di_1}{dt}=R_2i_2.
$$

### 5)

$i_2$ を消去し，$\tau'=L(R_1+R_2)/(R_1R_2)$ とおくと，$\tau' i_1'+i_1=E/R_1$。初期条件より，$t\ge0$ で

$$
i_1(t)=\frac E{R_1}(1-e^{-t/\tau'}),\qquad i_2(t)=\frac E{R_1+R_2}e^{-t/\tau'}.
$$

### 6)

$i_1$ は $0$ から $E/R_1$ まで増加する。$i_2$ は $t=0$ で $0$ から $E/(R_1+R_2)$ に跳び，その後 $0$ に近づく。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_2_answer.svg" width="540" alt="二つの枝の電流" />

### 7)

コイルが短絡となり，$R_2$ には電流が流れない。したがって端子間には抵抗 $R_1$ だけが残る。

$$
\circ\!-\!\boxed{R_1}\!-\!\circ
$$

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
