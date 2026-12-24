---
sidebar_label: "2018年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2018年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図1(a)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。

(2) 図1(b)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を導き，$G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2019/ee_201808_electronics_q1.png)

### 問2

図2(a)に示すリミッタ回路について，次の問に答えよ。ただし，ダイオードは理想的であるとする。

(1) 入出力電圧特性を図2(b)に示した座標系に図示せよ。

(2) 入力電圧 $V_i$ として図2(c)に示すような正弦波を与えたときの出力電圧 $V_o$ の波形を図示せよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2019/ee_201808_electronics_q2.png)

### 問3

図3に示すLC発振器（ハートレー発振器）について，次の問いに答えよ。

(1) ループ利得 $T$ を求めよ。

(2) 発振が定常状態にある時の発振周波数と振幅条件を求めよ。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2019/ee_201808_electronics_q3.png)

### 题目描述

#### 第1题

设运算放大器为理想器件。

(1) 求图1(a)的传递函数 $G(s)=V_o(s)/V_i(s)$。

(2) 推导图1(b)的传递函数 $G(s)=V_o(s)/V_i(s)$，画出 $G(j\omega)$ 的电压增益和相位波特图的大致形状。

#### 第2题

图2(a)的限幅电路中，二极管为理想器件。

(1) 在图2(b)的坐标系中画出输入输出电压特性。

(2) 输入电压 $V_i$ 为图2(c)所示的正弦波时，画出输出电压 $V_o$ 的波形。

#### 第3题

考虑图3的 LC 振荡器（哈特莱振荡器）。

(1) 求环路增益 $T$。

(2) 求稳态振荡的频率和振幅条件。

## **Kai**

### 問1

(1) 分圧より $V_i=V_oZ_1/(Z_1+Z_2)$。よって $G(s)=1+Z_2/Z_1$。

(2) $Z_1=R_1,\ Z_2=R_2+1/(sC)$ より

$$
G(s)=\frac{1+s(R_1+R_2)C}{sR_1C}.
$$

$x=\omega(R_1+R_2)C$ とおくと，$|G|=(1+R_2/R_1)\sqrt{1+x^{-2}}$，$\angle G=\tan^{-1}x-90^\circ$。傾きは $x=1$ で $-20\ \mathrm{dB/dec}$ から $0$ に変わる。

![電圧利得と位相の周波数特性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2019/ee_201808_electronics_a1.png)

### 問2

(1) $V_i<0$ のとき $D_1$ がオンで $V_o=0$。$0\le V_i\le V_r$ では両方ともオフで $V_o=V_i$。$V_i>V_r$ では $D_2$ がオンで $V_o=V_r$。

(2) 負の半周期はゼロで，正の半周期は $V_r$ を超える部分が平らになる。

![入出力特性と出力波形](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2019/ee_201808_electronics_a2.png)

### 問3

(1) $G_i=1/R_i,\ s=j\omega$ とおく。制御電圧のところでループを切り，電流源に $g_mV_{\rm in}$ を与え，$R_i$ に戻る電圧を $V_{\rm out}$ とする。$L_2$ の電圧を $V_x$ とし，$Y_1=G_i+1/(sL_1)$，$Y_2=1/(sL_2)$ とおくと，

$$
V_x=(1+Y_1/(sC))V_{\rm out},\quad -g_mV_{\rm in}=Y_1V_{\rm out}+Y_2V_x.
$$

したがって

$$
T=\frac{-g_m}{Y_1+Y_2+Y_1Y_2/(sC)}.
$$

(2) 分母の虚部をゼロとおくと $\omega_0^2C(L_1+L_2)=1$。よって

$$
f_0=\frac1{2\pi\sqrt{(L_1+L_2)C}}.
$$

このとき分母の実部は $G_i(1-1/(\omega_0^2L_2C))=-G_iL_1/L_2$。$T=1$ より $g_mR_i=L_1/L_2$。

## **Reference**

- 九州大学大学院 システム情報科学府 2019年度入試 電子回路（問題用紙）
