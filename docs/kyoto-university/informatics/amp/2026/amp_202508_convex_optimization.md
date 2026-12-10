---
sidebar_label: "2025年8月実施 専門科目 問題3（凸最適化）"
sidebar_position: 5
tags:
  - Kyoto-University
  - Operations-Research.Linear-Programming.Linear-Programming-Duality
  - Operations-Research.Convex-Optimization.Convex-and-Concave-Functions
  - Operations-Research.Convex-Optimization.Karush-Kuhn-Tucker-Conditions
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題3（凸最適化）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

$a_i$ $(i=1,\ldots,n)$ と $b_i$ $(i=1,\ldots,n)$ を $\frac{b_1}{a_1}\ge\frac{b_2}{a_2}\ge\cdots\ge\frac{b_n}{a_n}$ かつ $\sum_{i=1}^n a_i=2$ である正の定数とする．さらに，関数 $g:\mathbb R\to\mathbb R$ を以下のように定義する．

$$
g(t)=\ln(1+e^t)
$$

ただし，$\ln$ は自然対数関数であり，$e$ は自然対数の底である．次の最適化問題 (P1), (P2), (P3) を考える．

$$
\begin{aligned}
(\mathrm{P1})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n).
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P2})\quad &\text{Minimize} && \sum_{i=1}^n a_i g(x_i) \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1.
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P3})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n),\\
&&& \sum_{i=1}^n a_i g(x_i)\le 2\ln(1+e).
\end{aligned}
$$

問題 (P1), (P2), (P3) の決定変数は $x_i$ $(i=1,\ldots,n)$ である．以下の問いに答えよ．

(i) 問題 (P1) の双対問題を書け．さらにその双対問題の最適値を求めよ．

(ii) 関数 $g$ が凸関数であることを示せ．

(iii) カルーシュ・キューン・タッカー (Karush-Kuhn-Tucker) 条件を用いて問題 (P2) の最適解をひとつ求めよ．

(iv) 問題 (P3) の最適値を $f^*$ とする．以下の不等式が成り立つことを示せ．

$$
\sum_{i=1}^n\frac{b_i}{2}\ge f^*\ge\frac{b_n}{a_n}
$$

### English Translation

Let $a_i$ $(i=1,\ldots,n)$ and $b_i$ $(i=1,\ldots,n)$ be positive constants such that $\frac{b_1}{a_1}\ge\frac{b_2}{a_2}\ge\cdots\ge\frac{b_n}{a_n}$ and $\sum_{i=1}^n a_i=2$. Moreover, let a function $g:\mathbb R\to\mathbb R$ be defined as $g(t)=\ln(1+e^t)$, where $\ln$ is the natural logarithm function and $e$ is the base of the natural logarithm.

Consider the following optimization problems (P1), (P2) and (P3):

$$
\begin{aligned}
(\mathrm{P1})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n).
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P2})\quad &\text{Minimize} && \sum_{i=1}^n a_i g(x_i) \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1.
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P3})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n),\\
&&& \sum_{i=1}^n a_i g(x_i)\le 2\ln(1+e).
\end{aligned}
$$

where the decision variables of problems (P1), (P2) and (P3) are $x_i$ $(i=1,\ldots,n)$. Answer the following questions.

(i) Write out a dual problem of problem (P1). Moreover, obtain the optimal value of this dual problem.

(ii) Show that the function $g$ is convex.

(iii) Obtain an optimal solution of problem (P2) by using the Karush-Kuhn-Tucker conditions.

(iv) Let $f^*$ be the optimal value of problem (P3). Show that the following inequalities hold:

$$
\sum_{i=1}^n\frac{b_i}{2}\ge f^*\ge\frac{b_n}{a_n}.
$$

### 题目描述

设 $a_i,b_i$ $(i=1,\ldots,n)$ 为正数，满足 $\frac{b_1}{a_1}\ge\frac{b_2}{a_2}\ge\cdots\ge\frac{b_n}{a_n}$ 且 $\sum_{i=1}^n a_i=2$。定义函数 $g:\mathbb R\to\mathbb R$ 为 $g(t)=\ln(1+e^t)$，其中 $\ln$ 表示自然对数，$e$ 为自然对数的底。考虑下列三个优化问题，决策变量均为 $x_i$ $(i=1,\ldots,n)$。

$$
\begin{aligned}
(\mathrm{P1})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n).
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P2})\quad &\text{Minimize} && \sum_{i=1}^n a_i g(x_i) \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1.
\end{aligned}
$$

$$
\begin{aligned}
(\mathrm{P3})\quad &\text{Minimize} && \sum_{i=1}^n b_ix_i \\
&\text{subject to} && \sum_{i=1}^n a_ix_i\ge 1,\\
&&& x_i\ge 0\quad(i=1,\ldots,n),\\
&&& \sum_{i=1}^n a_i g(x_i)\le 2\ln(1+e).
\end{aligned}
$$

(i) 写出 (P1) 的对偶问题，并求该对偶问题的最优值。

(ii) 证明 $g$ 是凸函数。

(iii) 利用卡鲁什–库恩–塔克（KKT）条件求 (P2) 的一个最优解。

(iv) 设 (P3) 的最优值为 $f^*$，证明 $\sum_{i=1}^n b_i/2\ge f^*\ge b_n/a_n$。

## **Kai**

### (i)

制約 $1-\sum_i a_ix_i\le 0$ に対する乗数を $\lambda\ge 0$ とする．ラグランジュ関数は

$$
L(x,\lambda)=\lambda+\sum_{i=1}^n(b_i-\lambda a_i)x_i.
$$

$x_i\ge 0$ のもとでの下限は，すべての $i$ で $b_i-\lambda a_i\ge 0$ ならば $\lambda$，それ以外では $-\infty$ である．よって双対問題は

$$
\max_{\lambda\ge 0}\ \lambda
\quad\text{subject to}\quad
a_i\lambda\le b_i\quad(i=1,\ldots,n).
$$

実行可能な $\lambda$ の上端は $\min_i b_i/a_i=b_n/a_n$ であり，これが双対最適値である．

### (ii)

$$
g'(t)=\frac{e^t}{1+e^t},\qquad
g''(t)=\frac{e^t}{(1+e^t)^2}>0.
$$

したがって $g$ は $\mathbb R$ 上で狭義凸である．

### (iii)

(P2) の KKT 条件は，$i=1,\ldots,n$ に対し

$$
\begin{aligned}
a_i\bigl(g'(x_i)-\lambda\bigr)&=0,\qquad \lambda\ge 0,\\
1-\sum_i a_ix_i&\le 0,\qquad
\lambda\Bigl(1-\sum_i a_ix_i\Bigr)=0
\end{aligned}
$$

である．$a_i>0$ および $g'>0$ より $\lambda=g'(x_i)>0$ であり，相補性から $\sum_i a_ix_i=1$．また $g'$ は狭義単調増加なので $x_i$ はすべて等しい．$\sum_i a_i=2$ を用いると

$$
x_1=\cdots=x_n=\tfrac12,\qquad
\lambda=\frac{e^{1/2}}{1+e^{1/2}}.
$$

この組は KKT 条件を満たす．目的関数は凸で制約は線形であるため，得られた $x$ は最適解である．

### (iv)

(P3) の実行可能解は (P1) でも実行可能である．したがって (i) の双対実行可能解 $\lambda=b_n/a_n$ と弱双対性より $f^*\ge b_n/a_n$．一方，全成分が $1/2$ の点では $\sum_i a_ix_i=1$ かつ

$$
\sum_i a_i g(x_i)=2\ln(1+e^{1/2})<2\ln(1+e).
$$

この点は非負なので (P3) でも実行可能であり，その目的関数値 $\sum_i b_i/2$ が $f^*$ の上界となる．

## **Reference**

- [京都大学大学院情報学研究科 数理工学コース 入試問題（2025年8月実施、PDF pp. 9–10）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=9)
