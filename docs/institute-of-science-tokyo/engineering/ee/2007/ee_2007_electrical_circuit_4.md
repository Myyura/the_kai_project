---
sidebar_label: "平成19年 電気回路4"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Mathematics.Differential-Equations.Laplace-Transform
---
# 東京工業大学 電気電子系 平成19年 電気回路4

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

抵抗 $R$，容量 $C$，インダクタンス $L$ から成る回路について，以下の問に答えよ。なお，下表のラプラス変換表を用いてよい。

$t<0$ では $x(t)=0$ とし，$a,\omega$ は正とする。

$$
\begin{array}{c|c}x(t)&X(s)\\\hline \delta(t)&1\\U(t)&1/s\\t&1/s^2\\t^2/2&1/s^3\\e^{-at}&1/(s+a)\\\sin\omega t&\omega/(s^2+\omega^2)\\\cos\omega t&s/(s^2+\omega^2)\\dx(t)/dt&sX(s)-x(0)\\x(t-a)&e^{-as}X(s)\end{array}
$$

1) 図 4.1 の回路において，時刻 $t=0$ でスイッチを閉じた。ただし，すべての回路素子の初期電圧および初期電流は 0 とする。

a) 微分方程式をたてよ。

b) ラプラス変換を用いて $V_o(s)$ を求めよ。

c) $L=50\mathrm H,\ C=10000\mathrm{\mu F},\ R=150\Omega$ としたとき，$v_o(t)$ を求めよ。

d) $v_o(t)$ の概形を図示せよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_4_fig4_1.png" width="321" alt="図4.1 直流電源と直列RLC回路" />

2) 図 4.2 に示す波形のラプラス変換を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_4_fig4_2.png" width="230" alt="図4.2 矩形パルス" />

3) 図 4.3 に示すように，回路に電圧 $v_i(t)$ を印加したとき，$v_o(t)$ を求めよ。ただし，$L=50\mathrm H,\ C=10000\mathrm{\mu F},\ R=150\Omega$ とし，すべての回路素子の初期電圧および初期電流は 0 とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_4_fig4_3.png" width="521" alt="図4.3 矩形パルスを印加した回路" />

### 题目描述

对由电阻 $R$、电容 $C$ 和电感 $L$ 构成的电路回答下列问题。可使用下列拉普拉斯变换表。

设 $t<0$ 时 $x(t)=0$，且 $a,\omega$ 均为正数。

$$
\begin{array}{c|c}x(t)&X(s)\\\hline \delta(t)&1\\U(t)&1/s\\t&1/s^2\\t^2/2&1/s^3\\e^{-at}&1/(s+a)\\\sin\omega t&\omega/(s^2+\omega^2)\\\cos\omega t&s/(s^2+\omega^2)\\dx(t)/dt&sX(s)-x(0)\\x(t-a)&e^{-as}X(s)\end{array}
$$

1) 在图 4.1 中，时刻 $t=0$ 闭合开关，所有元件的初始电压和电流均为 0。

a) 列出微分方程。

b) 用拉普拉斯变换求 $V_o(s)$。

c) 当 $L=50\mathrm H,\ C=10000\mathrm{\mu F},\ R=150\Omega$ 时，求 $v_o(t)$。

d) 画出 $v_o(t)$ 的概形。

2) 求图 4.2 所示波形的拉普拉斯变换。

3) 如图 4.3，在电路中施加电压 $v_i(t)$，求 $v_o(t)$。设 $L=50\mathrm H,\ C=10000\mathrm{\mu F},\ R=150\Omega$，各元件的初始电压和电流均为 0。

## **Kai**

### 1)

a) $i=C\,dv_o/dt$ を $L\,di/dt+Ri+v_o=E$ に代入すると

$$
LC\,v_o''+RC\,v_o'+v_o=E,\qquad v_o(0)=v_o'(0)=0.
$$

b) 初期値が 0 だから，ラプラス変換して

$$
V_o(s)=\frac E{s(LCs^2+RCs+1)}.
$$

c) $LC=1/2,\ RC=3/2$ を代入する。

$$
V_o(s)=\frac{2E}{s(s+1)(s+2)}=E\left(\frac1s-\frac2{s+1}+\frac1{s+2}\right).
$$

よって $v_o(t)=E(1-e^{-t})^2\quad(t\ge0)$。

d) 原点での傾きは 0 で，$t=\log 2$ で変曲し，単調に $E$ に近づく。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_4_answer.svg" width="540" alt="直列RLC回路のステップ応答" />

### 2)

$v_i(t)=E\{U(t)-U(t-\tau)\}$ より $V_i(s)=E(1-e^{-s\tau})/s$。

### 3)

1) の応答を $\tau$ だけ遅らせて引けばよい。したがって

$$
v_o(t)=E\left[(1-e^{-t})^2 U(t)-(1-e^{-(t-\tau)})^2U(t-\tau)\right].
$$

## **Reference**

- 東京工業大学 電気回路4（問題用紙）
