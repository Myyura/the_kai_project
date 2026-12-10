---
sidebar_label: "2025年8月実施 専門科目 問題6（常微分方程式）"
sidebar_position: 8
tags:
  - Kyoto-University
  - Mathematics.Differential-Equations.Second-Order-Linear-Ordinary-Differential-Equation
  - Mathematics.Differential-Equations.Reduction-of-Order
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題6（常微分方程式）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

$f(t),g(t)$ を実関数とし，実常微分方程式

$$
\frac{\mathrm d^2x}{\mathrm dt^2}+f(t)\frac{\mathrm dx}{\mathrm dt}+g(t)x=0 \tag{1}
$$

を考える．以下の問いに答えよ．

(i) $f(t)=2$，$g(t)=-3$ とする．式 (1) の一般解を求めよ．

(ii) $f(t)=-\dfrac{2t}{1+t^2}$，$g(t)=0$ とする．式 (1) の一般解を求めよ．

(iii) $f(t)=0$ とし，式 (1) は特解 $x=\dfrac{1}{1+t^2}$ をもつとする．このとき，式 (1) の一般解を求めよ．

### English Translation

Let $f(t)$ and $g(t)$ be real functions and consider the real ordinary differential equation:

$$
\frac{\mathrm d^2x}{\mathrm dt^2}+f(t)\frac{\mathrm dx}{\mathrm dt}+g(t)x=0. \tag{1}
$$

Answer the following questions.

(i) Let $f(t)=2$ and $g(t)=-3$. Find the general solution of Eq. (1).

(ii) Let $f(t)=-\dfrac{2t}{1+t^2}$ and $g(t)=0$. Find the general solution of Eq. (1).

(iii) Let $f(t)=0$ and assume that Eq. (1) has a particular solution $x=\dfrac{1}{1+t^2}$. Find the general solution of Eq. (1).

### 题目描述

设 $f(t)$、$g(t)$ 为实函数，考虑实常微分方程

$$
\frac{\mathrm d^2x}{\mathrm dt^2}+f(t)\frac{\mathrm dx}{\mathrm dt}+g(t)x=0. \tag{1}
$$

回答以下问题。

(i) 设 $f(t)=2$、$g(t)=-3$，求式 (1) 的通解。

(ii) 设 $f(t)=-\dfrac{2t}{1+t^2}$、$g(t)=0$，求式 (1) 的通解。

(iii) 设 $f(t)=0$，且已知式 (1) 有特解 $x=\dfrac{1}{1+t^2}$。求式 (1) 的通解。

## **Kai**

以下，$C_1,C_2$ は任意の実定数とする．

### (i)

特性方程式は $r^2+2r-3=(r-1)(r+3)=0$ であり，異なる実根 $1,-3$ をもつ．従って一般解は

$$
x(t)=C_1e^t+C_2e^{-3t}.
$$

### (ii)

$v=x'$ とおくと $v'-\frac{2t}{1+t^2}v=0$，すなわち $\left(\frac{v}{1+t^2}\right)'=0$ である．従って $x'=C_2(1+t^2)$ であり，積分して

$$
x(t)=C_1+C_2\left(t+\frac{t^3}{3}\right).
$$

### (iii)

$u(t)=1/(1+t^2)$ は全ての実数 $t$ で零にならないので $x=uv$ とおく．$f=0$ と $u''+gu=0$ より

$$
0=(uv)''+guv=2u'v'+uv'',\qquad (u^2v')'=0.
$$

従って $v'=C_2/u^2=C_2(1+t^2)^2$ となる．積分して $u$ を掛けると，一般解は

$$
x(t)=\frac{C_1+C_2\left(t+\dfrac{2t^3}{3}+\dfrac{t^5}{5}\right)}{1+t^2}.
$$

## **Reference**

- [京都大学大学院情報学研究科 数理工学コース 2025年8月実施試験（常微分方程式，PDF pp. 15–16）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=15)
