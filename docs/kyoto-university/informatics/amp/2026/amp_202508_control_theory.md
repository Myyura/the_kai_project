---
sidebar_label: "2025年8月実施 専門科目 問題4（制御理論）"
sidebar_position: 6
tags:
  - Kyoto-University
  - Electrical-Electronic.Control-Theory.Controllability-and-Observability
  - Electrical-Electronic.Control-Theory.State-Space-Representation
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題4（制御理論）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

状態方程式

$$
\frac{d}{dt}x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t)
$$

により与えられる線形システムを考える．ただし，$A\in\mathbb R^{n\times n}$，$B\in\mathbb R^{n\times 1}$，$C\in\mathbb R^{1\times n}$，$x(t)\in\mathbb R^n$ は状態，$u(t)\in\mathbb R$ は制御入力，$y(t)\in\mathbb R$ は観測出力とする．以下の問いに答えよ．

(i) システムが可制御ならば，$\begin{bmatrix}A^{n-1}B&\cdots&AB&B\end{bmatrix}$ が正則であることを証明せよ．

(ii) システムが可制御ならば，可制御正準形と同値であることを証明せよ．$A$ の特性多項式 $\det(sI-A)=s^n+\alpha_{n-1}s^{n-1}+\cdots+\alpha_0$ の係数により定義される

$$
\begin{aligned}
t_1&=(A^{n-1}+\alpha_{n-1}A^{n-2}+\cdots+\alpha_1 I)B,\\
t_2&=(A^{n-2}+\alpha_{n-1}A^{n-3}+\cdots+\alpha_2 I)B
\end{aligned}
$$

などのベクトルを用いてもよい．

以下では，$n=3$ および

$$
A:=\begin{bmatrix}0&0&-1\\1&0&-1\\0&1&-1\end{bmatrix},
\quad B:=\begin{bmatrix}1\\1\\1\end{bmatrix},
\quad C:=\begin{bmatrix}0&0&1\end{bmatrix}
$$

とする．

(iii) システムの伝達関数を求めよ．

(iv) システムの可制御正準形を求めよ．

(v) 出力フィードバック制御器

$$
\frac{d}{dt}z(t)=Fz(t)+Gy(t),\qquad u(t)=Hz(t)
$$

を考える．ただし，$F\in\mathbb R^{3\times3}$，$G\in\mathbb R^{3\times1}$，$H\in\mathbb R^{1\times3}$，$z(t)\in\mathbb R^3$ とする．このとき，任意の $x(0),z(0)$ に対して $\lim_{t\to\infty}e^t\lVert x(t)\rVert^2=0$ となる $(F,G,H)$ を一組与えよ．ただし，$\lVert x\rVert:=\sqrt{x^\top x}$ とし，$x^\top$ は $x$ の転置をあらわす．

### English Translation

Consider a linear dynamical system given by the state equation

$$
\frac{d}{dt}x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t)
$$

where $A\in\mathbb R^{n\times n}$, $B\in\mathbb R^{n\times1}$, $C\in\mathbb R^{1\times n}$, $x(t)\in\mathbb R^n$ is a state vector, $u(t)\in\mathbb R$ is a control input, and $y(t)\in\mathbb R$ is an output. Answer the following questions.

(i) Prove that $\begin{bmatrix}A^{n-1}B&\cdots&AB&B\end{bmatrix}$ is nonsingular if the system is controllable.

(ii) Prove that the system is equivalent to a controllability canonical form if the system is controllable. You may use vectors such as

$$
\begin{aligned}
t_1&=(A^{n-1}+\alpha_{n-1}A^{n-2}+\cdots+\alpha_1 I)B,\\
t_2&=(A^{n-2}+\alpha_{n-1}A^{n-3}+\cdots+\alpha_2 I)B
\end{aligned}
$$

defined by the coefficients of the characteristic polynomial of $A$, $\det(sI-A)=s^n+\alpha_{n-1}s^{n-1}+\cdots+\alpha_0$.

In what follows, let $n=3$ and

$$
A:=\begin{bmatrix}0&0&-1\\1&0&-1\\0&1&-1\end{bmatrix},
\quad B:=\begin{bmatrix}1\\1\\1\end{bmatrix},
\quad C:=\begin{bmatrix}0&0&1\end{bmatrix}
$$

(iii) Find the transfer function of the system.

(iv) Find the controllability canonical form of the system.

(v) Consider the output feedback controller

$$
\frac{d}{dt}z(t)=Fz(t)+Gy(t),\qquad u(t)=Hz(t)
$$

where $F\in\mathbb R^{3\times3}$, $G\in\mathbb R^{3\times1}$, $H\in\mathbb R^{1\times3}$, and $z(t)\in\mathbb R^3$. Find a triplet $(F,G,H)$ for which $\lim_{t\to\infty}e^t\lVert x(t)\rVert^2=0$ for arbitrary $x(0)$ and $z(0)$, where $\lVert x\rVert:=\sqrt{x^\top x}$ with $x^\top$ denoting the transpose of $x$.

### 题目描述

考虑由下列状态方程给出的线性系统：

$$
\frac{d}{dt}x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t)
$$

其中 $A\in\mathbb R^{n\times n}$，$B\in\mathbb R^{n\times1}$，$C\in\mathbb R^{1\times n}$。$x(t)\in\mathbb R^n$ 为状态，$u(t)\in\mathbb R$ 为控制输入，$y(t)\in\mathbb R$ 为观测输出。回答下列问题。

(i) 证明若系统可控，则矩阵 $\begin{bmatrix}A^{n-1}B&\cdots&AB&B\end{bmatrix}$ 可逆。

(ii) 证明若系统可控，则它等价于可控标准形。可以使用由 $A$ 的特征多项式 $\det(sI-A)=s^n+\alpha_{n-1}s^{n-1}+\cdots+\alpha_0$ 的系数定义的向量，例如

$$
\begin{aligned}
t_1&=(A^{n-1}+\alpha_{n-1}A^{n-2}+\cdots+\alpha_1 I)B,\\
t_2&=(A^{n-2}+\alpha_{n-1}A^{n-3}+\cdots+\alpha_2 I)B
\end{aligned}
$$

在以下各问中，令 $n=3$，并取

$$
A:=\begin{bmatrix}0&0&-1\\1&0&-1\\0&1&-1\end{bmatrix},
\quad B:=\begin{bmatrix}1\\1\\1\end{bmatrix},
\quad C:=\begin{bmatrix}0&0&1\end{bmatrix}
$$

(iii) 求系统的传递函数。

(iv) 求系统的可控标准形。

(v) 考虑下列输出反馈控制器：

$$
\frac{d}{dt}z(t)=Fz(t)+Gy(t),\qquad u(t)=Hz(t)
$$

其中 $F\in\mathbb R^{3\times3}$，$G\in\mathbb R^{3\times1}$，$H\in\mathbb R^{1\times3}$，$z(t)\in\mathbb R^3$。给出一组 $(F,G,H)$，使得对于任意初值 $x(0),z(0)$，均有 $\lim_{t\to\infty}e^t\lVert x(t)\rVert^2=0$。这里 $\lVert x\rVert:=\sqrt{x^\top x}$，$x^\top$ 表示 $x$ 的转置。

## **Kai**

### (i)

$\mathcal R=\operatorname{span}\{B,AB,\ldots,A^{n-1}B\}$ とおく．ケーリー・ハミルトンの定理より $A^nB\in\mathcal R$ なので，$\mathcal R$ は $A$ に関して不変である．よって $e^{At}B\in\mathcal R$ であり，原点から時刻 $T$ に到達する状態

$$
x(T)=\int_0^T e^{A(T-\tau)}Bu(\tau)\,d\tau
$$

は必ず $\mathcal R$ に入る．可制御なら任意の状態に到達できるから $\mathcal R=\mathbb R^n$．従ってこの空間を張る $n$ 本の列を逆順に並べた題意の正方行列も正則である．

### (ii)

$t_n=B$ とし，$j=n-1,n-2,\ldots,1$ の順に $t_j=At_{j+1}+\alpha_j B$ と定める．各 $t_j$ は $A^{n-j}B$ とそれより次数の低い $A^kB$ の線形結合であり，最高次の係数は $1$ である．従って $T=[t_1\;\cdots\;t_n]$ は (i) の行列に対角成分がすべて $1$ の三角行列を右から掛けたものなので正則である．

$j\ge 2$ では $At_j=t_{j-1}-\alpha_{j-1}t_n$，またケーリー・ハミルトンの定理より $At_1=-\alpha_0t_n$．座標を $x=T\xi$ とすると，変換後の行列は

$$
A_c=T^{-1}AT=
\begin{bmatrix}
0&1&&0\\
&\ddots&\ddots&\\
0&&0&1\\
-\alpha_0&-\alpha_1&\cdots&-\alpha_{n-1}
\end{bmatrix},
\qquad B_c=T^{-1}B=e_n,\qquad C_c=CT.
$$

ここで $e_n$ は第 $n$ 標準基底ベクトルである．これが可制御正準形であり，$T$ が正則なので元のシステムと同値である．

### (iii)

$D(s)=\det(sI-A)=s^3+s^2+s+1$ とおく．$(sI-A)v=B$ を解くと

$$
v=\frac{1}{D(s)}\begin{bmatrix}s^2\\s^2+s\\s^2+s+1\end{bmatrix}.
$$

出力行列 $C$ は第 $3$ 成分を取り出すので，伝達関数は $C(sI-A)^{-1}B=(s^2+s+1)/D(s)$ である．

### (iv)

$\alpha_0=\alpha_1=\alpha_2=1$ より，(ii) の変換行列は

$$
T=\begin{bmatrix}(A^2+A+I)B&(A+I)B&B\end{bmatrix}
=\begin{bmatrix}0&0&1\\0&1&1\\1&1&1\end{bmatrix}.
$$

ゆえに $x=T\xi$ としたとき，$\dot\xi=A_c\xi+B_cu,\ y=C_c\xi$ の係数は

$$
A_c=\begin{bmatrix}0&1&0\\0&0&1\\-1&-1&-1\end{bmatrix},\quad
B_c=\begin{bmatrix}0\\0\\1\end{bmatrix},\quad
C_c=\begin{bmatrix}1&1&1\end{bmatrix}.
$$

### (v)

$z$ を状態推定値として $\dot z=Az+Bu+G(y-Cz)$，$u=Hz$ とおく．次の組を選ぶ．

$$
H=\begin{bmatrix}0&-2&0\end{bmatrix},\qquad
G=\begin{bmatrix}0\\2\\2\end{bmatrix},\qquad
F=A+BH-GC=\begin{bmatrix}0&-2&-1\\1&-2&-3\\0&-1&-3\end{bmatrix}.
$$

実際，$A+BH$ と $A-GC$ の特性多項式はともに $(s+1)^3$ である．推定誤差 $\varepsilon=x-z$ を用いると

$$
\frac{d}{dt}\begin{bmatrix}x\\\varepsilon\end{bmatrix}
=M\begin{bmatrix}x\\\varepsilon\end{bmatrix},
\qquad
M=\begin{bmatrix}A+BH&-BH\\0&A-GC\end{bmatrix}.
$$

従って $M$ の特性多項式は $(s+1)^6$ となり，$(M+I)^6=0$．よって $e^{Mt}=e^{-t}\sum_{k=0}^5 t^k(M+I)^k/k!$ であり，任意の初期値に対し $e^t\lVert x(t)\rVert^2=O\bigl((1+t^{10})e^{-t}\bigr)\to0$ が成り立つ．

## **Reference**

- [京都大学大学院情報学研究科 数理工学コース 入試問題（2025年8月実施、PDF pp. 11–12）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=11)
