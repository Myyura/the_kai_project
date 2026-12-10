---
sidebar_label: "2025年8月実施 基礎科目 問題1（微積分）"
sidebar_position: 1
tags:
  - Kyoto-University
  - Mathematics.Calculus.Taylor-Series
  - Mathematics.Calculus.Definite-Integral
  - Mathematics.Calculus.Extrema
  - Mathematics.Calculus.Double-Integral
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 基礎科目 問題1（微積分）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

以下の問いに答えよ．

(i) $f(x)=\sqrt{1+\sin x}$ の $x=0$ を中心とするテイラー展開を

$$
f(x)=\sum_{n=0}^{\infty}a_n x^n
$$

とする．定数 $a_0,a_1,a_2,a_3$ を求めよ．

(ii) 定積分

$$
\int_{\pi/3}^{\pi/2}\frac{1}{\sin x}\,dx
$$

を求めよ．

(iii) $x,y$ を実数とする．$2x^2+3y^2=1$ の制約のもとで $x-y$ の最大値と最小値を求めよ．

(iv) $D=\{(x,y)\in\mathbb R^2\mid x^2\le y\le 2\}$ とする．2 重積分

$$
\iint_D x^2y\,dx\,dy
$$

の値を求めよ．

### English Translation

Answer the following questions.

(i) Let

$$
f(x)=\sum_{n=0}^{\infty}a_n x^n
$$

be the Taylor expansion of $f(x)=\sqrt{1+\sin x}$ around $x=0$. Evaluate the constants $a_0,a_1,a_2$ and $a_3$.

(ii) Evaluate the definite integral

$$
\int_{\pi/3}^{\pi/2}\frac{1}{\sin x}\,dx.
$$

(iii) Let $x$ and $y$ be real variables. Find the maximum and minimum values of the function $x-y$ under the constraint $2x^2+3y^2=1$.

(iv) Let $D=\{(x,y)\in\mathbb R^2\mid x^2\le y\le 2\}$. Compute the value of the double integral

$$
\iint_D x^2y\,dx\,dy.
$$

### 题目描述

回答下列问题。

(i) 设 $f(x)=\sqrt{1+\sin x}$ 在 $x=0$ 处的泰勒展开为 $f(x)=\sum_{n=0}^{\infty}a_n x^n$。求常数 $a_0,a_1,a_2,a_3$。

(ii) 求定积分 $\displaystyle\int_{\pi/3}^{\pi/2}\frac{1}{\sin x}\,dx$。

(iii) 设 $x,y$ 为实数。在约束 $2x^2+3y^2=1$ 下，求 $x-y$ 的最大值和最小值。

(iv) 设 $D=\{(x,y)\in\mathbb R^2\mid x^2\le y\le 2\}$。求二重积分 $\displaystyle\iint_D x^2y\,dx\,dy$。

## **Kai**

### (i)

$1+\sin x=(\cos(x/2)+\sin(x/2))^2$ であり，右辺の括弧内は $x=0$ の近傍で正である．したがって

$$
f(x)=\cos\frac{x}{2}+\sin\frac{x}{2}
=1+\frac{x}{2}-\frac{x^2}{8}-\frac{x^3}{48}+O(x^4).
$$

よって $(a_0,a_1,a_2,a_3)=(1,1/2,-1/8,-1/48)$ となる．

### (ii)

$u=\tan(x/2)$ とおくと $\sin x=2u/(1+u^2)$，$dx=2\,du/(1+u^2)$ であるから，

$$
\int_{\pi/3}^{\pi/2}\frac{dx}{\sin x}
=\int_{1/\sqrt{3}}^1\frac{du}{u}
=\frac12\log 3.
$$

### (iii)

コーシー・シュワルツの不等式より

$$
|x-y|
=\left|(\sqrt2 x,\sqrt3 y)\cdot(1/\sqrt2,-1/\sqrt3)\right|
\le \sqrt{2x^2+3y^2}\,\sqrt{\frac12+\frac13}
=\sqrt{\frac56}.
$$

$(x,y)=(3,-2)/\sqrt{30}$ およびその符号を反転した点は制約を満たし，それぞれ上限と下限を達成する．よって最大値は $\sqrt{5/6}$，最小値は $-\sqrt{5/6}$ である．

### (iv)

$0\le y\le 2$ に対し $-\sqrt y\le x\le\sqrt y$ なので，

$$
\iint_D x^2y\,dx\,dy
=\int_0^2 y\left[\frac{x^3}{3}\right]_{-\sqrt y}^{\sqrt y}\,dy
=\frac23\int_0^2 y^{5/2}\,dy
=\frac{32\sqrt2}{21}.
$$

## **Reference**

- [京都大学大学院情報学研究科 2025年8月実施 数理工学コース 入試問題（微積分、日本語 p.1・英語 p.2）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=1)
