---
sidebar_label: "2022年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 九州大学 システム情報科学府 電気電子工学専攻 2022年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1(a)，(b)に示す回路において，入力電圧 $V_i$ のラプラス変換を $V_i(s)$，出力電圧 $V_o$ のラプラス変換を $V_o(s)$ とするとき，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図1(a)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。

(2) 図1(b)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を導き，周波数伝達関数 $G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_electronics_q1.png)

### 問2

図2に示すLC正弦波発振器について，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 増幅回路（Aの部分）の電圧利得 $G_A$ を求めよ。

(2) RLC回路（Bの部分）の電圧利得（減衰率）$G_B$ を求めよ。

(3) LC正弦波発振器のループ利得 $T$ を求めよ。但し，$T=G_AG_B$ である。

(4) 発振が定常状態にある時の発振角周波数と振幅条件を求めよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_electronics_q2.png)

### 题目描述

#### 第1题

图1(a)、(b)中，输入电压 $V_i$ 和输出电压 $V_o$ 的拉普拉斯变换分别为 $V_i(s)$ 和 $V_o(s)$。设运算放大器为理想器件。

(1) 求图1(a)的传递函数 $G(s)=V_o(s)/V_i(s)$。

(2) 推导图1(b)的传递函数 $G(s)=V_o(s)/V_i(s)$，画出 $G(j\omega)$ 的电压增益和相位波特图的大致形状。

#### 第2题

考虑图2的 LC 正弦波振荡器。设运算放大器为理想器件。

(1) 求 A 部分放大电路的电压增益 $G_A$。

(2) 求 B 部分 RLC 电路的电压增益（衰减率）$G_B$。

(3) 求该振荡器的环路增益 $T$。其中 $T=G_AG_B$。

(4) 求稳态振荡的角频率和振幅条件。

## **Kai**

### 問1

(1) 仮想接地より $V_i/Z_1+V_o/Z_2=0$。よって $G(s)=-Z_2/Z_1$。

(2) $Z_1=R_1,\ Z_2=R_2/(1+sR_2C)$ より $G(s)=-(R_2/R_1)/(1+sR_2C)$。$x=\omega R_2C$ とすると

$$
|G|=\frac{R_2/R_1}{\sqrt{1+x^2}},\qquad\angle G=180^\circ-\tan^{-1}x.
$$

折点 $x=1$ から利得の傾きは $-20\ \mathrm{dB/dec}$ になる。反転増幅なので，位相は $180^\circ$ から $90^\circ$ へ下がる。

![電圧利得と位相の周波数特性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2023/ee_202208_electronics_a1.png)

### 問2

(1) 初段は電圧フォロワなので，後段の反転増幅から $G_A=-R_b/R_a$。

(2) $C_1$ の電圧を $V_x$ とおくと，$V_x=(1+s^2LC_2)V_o$，$V_i=V_x+sR(C_1V_x+C_2V_o)$。$s=j\omega$ とすれば

$$
G_B=\frac1{1-\omega^2LC_2+j\omega R(C_1+C_2-\omega^2LC_1C_2)}.
$$

(3) $T=-(R_b/R_a)G_B$。

(4) 分母の虚部をゼロとおくと

$$
\omega_0=\sqrt{\frac{C_1+C_2}{LC_1C_2}}.
$$

このとき $G_B=-C_1/C_2$。$T=1$ より $R_b/R_a=C_2/C_1$。

## **Reference**

- [九州大学大学院システム情報科学府 令和5年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R05ee.pdf)
