---
sidebar_label: "2024年9月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Nodal-Analysis
---

# 九州大学 システム情報科学府 電気電子工学専攻 2024年9月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1(a)，(b)に示す回路において次の問いに答えよ。ただし，ダイオードは順方向抵抗をゼロ，逆方向抵抗を無限大とし，入力電圧 $v_i(t)$ には図1(c)に示す正弦波 $v_i(t)=V_m\sin 2\pi t$ を与える。

(1) 図1(a)に示す回路において，出力電圧 $v_o(t)$ の波形を図示せよ。ただし，$E_1<V_m$ とする。

(2) 図1(b)に示す回路において，出力電圧 $v_o(t)$ の波形を図示せよ。ただし，$E_2<E_1<V_m$ とする。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_electronics_q1.png)

### 問2

次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図2(a)に示す回路の $V_o$ を求めよ。

(2) 図2(b)に示す回路の $V_o$ を求めよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_electronics_q2.png)

### 题目描述

#### 第1题

图1(a)、(b)的二极管正向电阻为零，反向电阻为无穷大。输入为图1(c)所示正弦波 $v_i(t)=V_m\sin 2\pi t$。

(1) 设 $E_1<V_m$，画出图1(a)的输出电压 $v_o(t)$ 波形。

(2) 设 $E_2<E_1<V_m$，画出图1(b)的输出电压 $v_o(t)$ 波形。

#### 第2题

设运算放大器为理想器件。

(1) 求图2(a)中电路的 $V_o$。

(2) 求图2(b)中电路的 $V_o$。

## **Kai**

### 問1

(1) $v_i\le E_1$ ではダイオードがオフで，$R$ に電流が流れず $v_o=v_i$。$v_i>E_1$ ではオンになり，$v_o=v_i-R(v_i-E_1)/R=E_1$。よって正弦波の上側が切れる。

(2) $v_i<E_2$ なら右のダイオード，$v_i>E_1$ なら左のダイオードがオンになる。その間は両方ともオフなので

$$
v_o(t)=\begin{cases}E_2&v_i(t)<E_2,\\ v_i(t)&E_2\le v_i(t)\le E_1,\\E_1&v_i(t)>E_1.\end{cases}
$$

![図1(a)と(b)の出力波形](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2025/ee_202409_electronics_a1.png)

### 問2

(1) 抵抗の分圧から $V_i=R_1V_o/(R_1+R_2)$。よって $V_o=(1+R_2/R_1)V_i$。

(2) 上の出力を $V_x$ とする。ミラーの定理で，$R_3$ の両端から流れ出す電流をそれぞれ $(V_1-V_2)/R_3$，$(V_2-V_1)/R_3$ として扱えば，二つの増幅器を別々に計算できる。

$$
\begin{aligned}V_x&=\left(1+\frac{R_2}{R_1}\right)V_1+\frac{R_2}{R_3}(V_1-V_2),\\V_o&=V_2+R_1\left(\frac{V_2-V_1}{R_3}-\frac{V_x-V_2}{R_2}\right).\end{aligned}
$$

代入すると

$$
V_o=\left(1+\frac{R_1}{R_2}+\frac{2R_1}{R_3}\right)(V_2-V_1).
$$

$V_1=V_2$ のときも $R_3$ に電流は流れず，$V_o=0$ となる。

別解として，二つの反転入力で直接電流の式を立ててもよい。

$$
\begin{aligned}\frac{V_x-V_1}{R_2}&=\frac{V_1}{R_1}+\frac{V_1-V_2}{R_3},\\\frac{V_x-V_2}{R_2}+\frac{V_1-V_2}{R_3}&=\frac{V_2-V_o}{R_1}.\end{aligned}
$$

辺々引けば $V_x$ が消え，上と同じ結果を得る。

## **Reference**

- [九州大学大学院システム情報科学府 令和7年度 電気電子工学専攻 入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R07ee.pdf)
