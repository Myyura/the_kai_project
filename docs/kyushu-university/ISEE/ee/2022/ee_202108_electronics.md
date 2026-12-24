---
sidebar_label: "2021年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2021年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図1(a)に示す回路の出力電圧 $V_o(s)$ を，入力電圧 $V_1(s),V_2(s)$ の関数として表せ。

(2) 図1(b)に示す回路の出力電圧 $V_o(s)$ を，入力電圧 $V_1(s),V_2(s)$ の関数として表せ。

(3) 図1(b)に示す回路において，差動入力電圧 $V_d(s)$ を $V_d(s)=V_1(s)-V_2(s)$ により定義する。伝達関数 $G(s)=V_o(s)/V_d(s)$ を導き，$G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2022/ee_202108_electronics_q1.png)

### 問2

図2に示すRC正弦波発振器について，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 非反転増幅器（Aの部分）の電圧利得 $G_A$ を求めよ。

(2) RC回路（Bの部分）の電圧利得（減衰率）$G_B$ を求めよ。

(3) RC正弦波発振器のループ利得 $T$ を求めよ。但し，$T=G_AG_B$ である。

(4) 発振が定常状態にある時の発振角周波数と振幅条件を求めよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2022/ee_202108_electronics_q2.png)

### 题目描述

#### 第1题

设运算放大器为理想器件。

(1) 用输入电压 $V_1(s),V_2(s)$ 表示图1(a)的输出电压 $V_o(s)$。

(2) 用输入电压 $V_1(s),V_2(s)$ 表示图1(b)的输出电压 $V_o(s)$。

(3) 在图1(b)中定义差分输入电压 $V_d(s)=V_1(s)-V_2(s)$。推导传递函数 $G(s)=V_o(s)/V_d(s)$，画出 $G(j\omega)$ 的电压增益和相位波特图的大致形状。

#### 第2题

考虑图2的 RC 正弦波振荡器。设运算放大器为理想器件。

(1) 求 A 部分同相放大电路的电压增益 $G_A$。

(2) 求 B 部分 RC 电路的电压增益（衰减率）$G_B$。

(3) 求该振荡器的环路增益 $T$。其中 $T=G_AG_B$。

(4) 求稳态振荡的角频率和振幅条件。

## **Kai**

### 問1

(1) 重ね合わせを使う。$V_1$ による出力は $-Z_bV_1/Z_a$，$V_2$ による出力は $(1+Z_b/Z_a)Z_bV_2/(Z_a+Z_b)$。よって

$$
V_o(s)=\frac{Z_b}{Z_a}\{V_2(s)-V_1(s)\}.
$$

(2) $Z_a=R_a,\ Z_b=R_b/(1+sR_bC)$ より

$$
V_o(s)=\frac{R_b\{V_2(s)-V_1(s)\}}{R_a(1+sR_bC)}.
$$

(3) $G(s)=-(R_b/R_a)/(1+sR_bC)$。$x=\omega R_bC$ とすると

$$
|G|=\frac{R_b/R_a}{\sqrt{1+x^2}},\qquad\angle G=180^\circ-\tan^{-1}x.
$$

折点 $x=1$ から利得の傾きは $-20\ \mathrm{dB/dec}$ になる。反転増幅なので，位相は $180^\circ$ から $90^\circ$ へ下がる。

![電圧利得と位相のボーデ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2022/ee_202108_electronics_a1.png)

### 問2

(1) 非反転増幅器の利得は $G_A=1+R_b/R_a$。

(2) 直列部分を $Z_s=R+1/(j\omega C)$，並列部分を $Z_p=(1/R+j\omega C)^{-1}$ とすると

$$
G_B=\frac{Z_p}{Z_s+Z_p}=\frac1{3+j(\omega RC-1/(\omega RC))}.
$$

(3) $T=G_AG_B=(1+R_b/R_a)G_B$。

(4) 位相条件から $\omega_0=1/(RC)$。このとき $G_B=1/3$ なので，定常発振の条件 $T=1$ より $R_b=2R_a$。

## **Reference**

- [九州大学大学院システム情報科学府 令和4年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R04ee.pdf)
