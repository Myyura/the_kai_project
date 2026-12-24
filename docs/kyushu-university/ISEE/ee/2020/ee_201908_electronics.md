---
sidebar_label: "2019年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2019年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図1に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。

(2) $G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2020/ee_201908_electronics_q1.png)

### 問2

図2に示す差動増幅回路の出力電圧 $V_o$ を求めよ。但し，すべての演算増幅器は理想的であるとする。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2020/ee_201908_electronics_q2.png)

### 問3

図3に示すLC発振器（コルピッツ発振器）について，次の問いに答えよ。

(1) ループ利得 $T$ を求めよ。

(2) 発振が定常状態にある時の発振周波数と振幅条件を求めよ。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2020/ee_201908_electronics_q3.png)

### 题目描述

#### 第1题

设运算放大器为理想器件。

(1) 求图1的传递函数 $G(s)=V_o(s)/V_i(s)$。

(2) 画出 $G(j\omega)$ 的电压增益和相位波特图的大致形状。

#### 第2题

求图2所示差分放大电路的输出电压 $V_o$。所有运算放大器均为理想器件。

#### 第3题

考虑图3的 LC 振荡器（考毕兹振荡器）。

(1) 求环路增益 $T$。

(2) 求稳态振荡的频率和振幅条件。

## **Kai**

### 問1

(1) 二つの入力端子の電圧を $V$ とおく。入力端子に電流は流れないので

$$
V=\frac{V_i+V_o}2=\frac{V_i}{1+sR_2C},\qquad G(s)=\frac{1-sR_2C}{1+sR_2C}.
$$

(2) $x=\omega R_2C$ とおくと，$|G(j\omega)|=1$，$\angle G(j\omega)=-2\tan^{-1}x$。利得は常に $0\ \mathrm{dB}$，位相は $0^\circ$ から $-180^\circ$ まで下がる。

![電圧利得と位相のボーデ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2020/ee_201908_electronics_a1.png)

### 問2

左の二つの出力を上から $V_u,V_d$ とする。重ね合わせにより，$V_1$ だけを加えると上は非反転，下は反転増幅になる。$V_2$ だけのときは逆になるので

$$
\begin{aligned}V_u&=(1+R_2/R_1)V_1-(R_2/R_1)V_2,\\V_d&=(1+R_2/R_1)V_2-(R_2/R_1)V_1.\end{aligned}
$$

右は差動増幅回路なので

$$
V_o=\frac{R_4}{R_3}(V_d-V_u)=\frac{R_4}{R_3}\left(1+\frac{2R_2}{R_1}\right)(V_2-V_1).
$$

### 問3

(1) $G_i=1/R_i,\ s=j\omega$ とおく。制御電圧のところでループを切り，電流源に $g_mV_{\rm in}$ を与え，$R_i$ に戻る電圧を $V_{\rm out}$ とする。$C_2$ の電圧を $V_x$ とすれば

$$
\begin{aligned}V_x&=\{1+sL(G_i+sC_1)\}V_{\rm out},\\-g_mV_{\rm in}&=sC_2V_x+(G_i+sC_1)V_{\rm out}.\end{aligned}
$$

したがって

$$
T=\frac{V_{\rm out}}{V_{\rm in}}=\frac{-g_m}{G_i(1+s^2LC_2)+s(C_1+C_2+s^2LC_1C_2)}.
$$

(2) $T=1$ となるには分母の虚部がゼロだから

$$
f_0=\frac1{2\pi}\sqrt{\frac{C_1+C_2}{LC_1C_2}}.
$$

このとき分母の実部が $-G_iC_2/C_1$ なので，振幅条件は $g_mR_i=C_2/C_1$。

## **Reference**

- 九州大学大学院 システム情報科学府 2020年度入試 電子回路（問題用紙）
