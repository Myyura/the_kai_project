---
sidebar_label: "2023年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 九州大学 システム情報科学府 電気電子工学専攻 2023年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1に示す回路において，入力電圧 $V_i$ のラプラス変換を $V_i(s)$，出力電圧 $V_o$ のラプラス変換を $V_o(s)$，入力電流 $I_i$ のラプラス変換を $I_i(s)$ とするとき，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 電圧利得の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。

(2) 電圧利得の周波数伝達関数 $G(j\omega)$ について，大きさ $|G(j\omega)|$ と位相 $\angle G(j\omega)$ のボード線図を折れ線近似で描け。

(3) 入力インピーダンス $Z_i(s)=V_i(s)/I_i(s)$ を求めよ。

(4) 入力インピーダンスの周波数特性 $Z_i(j\omega)$ について，大きさ $|Z_i(j\omega)|$ と位相 $\angle Z_i(j\omega)$ のグラフを折れ線近似で描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_electronics_q1.png)

### 問2

図2に示すLC正弦波発振器について，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 増幅回路（Aの部分）の電圧利得 $G_A$ を求めよ。

(2) RLC回路（Bの部分）の電圧利得（減衰率）$G_B$ を求めよ。

(3) LC正弦波発振器のループ利得 $T$ を求めよ。

(4) 発振が定常状態にある時の発振角周波数と振幅条件を求めよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_electronics_q2.png)

### 题目描述

#### 第1题

图1中，输入电压 $V_i$、输出电压 $V_o$、输入电流 $I_i$ 的拉普拉斯变换分别为 $V_i(s),V_o(s),I_i(s)$。设运算放大器为理想器件。

(1) 求电压增益的传递函数 $G(s)=V_o(s)/V_i(s)$。

(2) 用折线近似画出频率响应 $G(j\omega)$ 的幅值 $|G(j\omega)|$ 和相位 $\angle G(j\omega)$ 的波特图。

(3) 求输入阻抗 $Z_i(s)=V_i(s)/I_i(s)$。

(4) 用折线近似画出输入阻抗 $Z_i(j\omega)$ 的幅值 $|Z_i(j\omega)|$ 和相位 $\angle Z_i(j\omega)$ 的频率特性图。

#### 第2题

考虑图2的 LC 正弦波振荡器。设运算放大器为理想器件。

(1) 求 A 部分放大电路的电压增益 $G_A$。

(2) 求 B 部分 RLC 电路的电压增益（衰减率）$G_B$。

(3) 求该振荡器的环路增益 $T$。

(4) 求稳态振荡的角频率和振幅条件。

## **Kai**

### 問1

(1) 二つの入力端子の電圧を $V$ とおく。入力端子に電流は流れないので

$$
V=\frac{V_i+V_o}2=\frac{V_i}{1+sR_2C},\qquad G(s)=\frac{1-sR_2C}{1+sR_2C}.
$$

(2) $x=\omega R_2C$ とおくと，$|G(j\omega)|=1$，$\angle G(j\omega)=-2\tan^{-1}x$。利得は常に $0\ \mathrm{dB}$，位相は $0^\circ$ から $-180^\circ$ まで下がる。

(3) $I_i=sCV+(V_i-V)/R_1$ に (1) の $V$ を代入すると

$$
Z_i(s)=\frac{R_1(1+sR_2C)}{sC(R_1+R_2)}.
$$

(4) $R_p=R_1R_2/(R_1+R_2)$ とすると $|Z_i|=R_p\sqrt{1+x^{-2}}$，$\angle Z_i=\tan^{-1}x-90^\circ$。大きさの傾きは $x=1$ で $-20\ \mathrm{dB/dec}$ から $0$ に変わる。位相は (2)，(4) ともに $0.1\le x\le10$ で直線近似する。

![電圧利得と入力インピーダンスの折れ線近似](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2024/ee_202308_electronics_a1.png)

### 問2

(1) 非反転増幅なので $G_A=(R_a+R_b)/R_a$。

(2) 入力電圧源と $R_1$ をノートン等価回路に直す。$V_i/R_1=V_o(1/R_1+1/R_2+1/(j\omega L)+j\omega C)$ より

$$
G_B=\frac1{1+R_1/R_2+jR_1(\omega C-1/(\omega L))}.
$$

(3) $T=G_AG_B=(1+R_b/R_a)G_B$。

(4) 虚部がゼロになるのは $\omega_0=1/\sqrt{LC}$。このとき $T=1$ より $(1+R_b/R_a)R_2/(R_1+R_2)=1$，すなわち $R_b/R_a=R_1/R_2$。

## **Reference**

- [九州大学大学院システム情報科学府 令和6年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R06ee.pdf)
