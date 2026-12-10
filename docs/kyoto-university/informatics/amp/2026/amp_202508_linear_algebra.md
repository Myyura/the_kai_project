---
sidebar_label: "2025年8月実施 基礎科目 問題2（線形代数）"
sidebar_position: 2
tags:
  - Kyoto-University
  - Mathematics.Linear-Algebra.Matrix-Inverse
  - Mathematics.Linear-Algebra.Kernel-and-Image
  - Mathematics.Linear-Algebra.Gram-Schmidt-Orthogonalization
  - Mathematics.Linear-Algebra.Tridiagonal-Determinant-Recurrence
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 基礎科目 問題2（線形代数）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

以下の問いに答えよ．

(i) 行列

$$
A=\begin{bmatrix}0&1&1\\-1&0&1\\-1&-1&0\end{bmatrix}
$$

とする．このとき，行列 $(I+A)^{-1}(I-A)$ を求めよ．ただし，$I$ は 3 次単位行列をあらわす．

(ii) 行列

$$
B=\begin{bmatrix}-1&-3&2&2\\1&1&0&-6\\0&2&-2&4\end{bmatrix}
$$

を用いて，線形写像 $f:\mathbb R^4\to\mathbb R^3$ を $f(\boldsymbol{x})=B\boldsymbol{x}$ で定める．このとき，$f$ の核空間 $\operatorname{Ker} f$ と像空間 $\operatorname{Im} f$ のそれぞれの基底を一組ずつ与えよ．

(iii) 3 つのベクトル

$$
\boldsymbol{a}_1=\begin{bmatrix}1\\2\\0\\1\end{bmatrix},\quad
\boldsymbol{a}_2=\begin{bmatrix}0\\1\\1\\-1\end{bmatrix},\quad
\boldsymbol{a}_3=\begin{bmatrix}1\\1\\1\\0\end{bmatrix}
$$

で生成される $\mathbb R^4$ の部分空間 $V$ に対し，標準内積に関する正規直交基底を一組与えよ．

(iv) $n$ を正の整数とし，$t$ を実数とする．$n$ 行 $n$ 列の行列 $D_n=(d_{ij})_{1\le i,j\le n}$ を

$$
d_{ij}=\begin{cases}
1+t^2 & (i=j)\\
t & (|i-j|=1)\\
0 & (\text{それ以外})
\end{cases}
$$

とする．このとき，$D_n$ の行列式を与える $t$ の多項式を求めよ．

### English Translation

Answer the following questions.

(i) Let

$$
A=\begin{bmatrix}0&1&1\\-1&0&1\\-1&-1&0\end{bmatrix}.
$$

Obtain the matrix $(I+A)^{-1}(I-A)$, where $I$ denotes the identity matrix of order 3.

(ii) Define the linear map $f:\mathbb R^4\to\mathbb R^3$ by $f(\boldsymbol{x})=B\boldsymbol{x}$, where

$$
B=\begin{bmatrix}-1&-3&2&2\\1&1&0&-6\\0&2&-2&4\end{bmatrix}.
$$

Provide a basis for the kernel space $\operatorname{Ker} f$ and a basis for the image space $\operatorname{Im} f$.

(iii) Let $V$ be the subspace of $\mathbb R^4$ spanned by the three vectors

$$
\boldsymbol{a}_1=\begin{bmatrix}1\\2\\0\\1\end{bmatrix},\quad
\boldsymbol{a}_2=\begin{bmatrix}0\\1\\1\\-1\end{bmatrix}
\quad\text{and}\quad
\boldsymbol{a}_3=\begin{bmatrix}1\\1\\1\\0\end{bmatrix}.
$$

Provide an orthonormal basis for $V$ with respect to the standard inner product.

(iv) Let $n$ be a positive integer and $t$ a real number. Let $D_n=(d_{ij})_{1\le i,j\le n}$ be an $n\times n$ matrix defined by

$$
d_{ij}=\begin{cases}
1+t^2 & (i=j),\\
t & (|i-j|=1),\\
0 & (\text{otherwise}).
\end{cases}
$$

Find the polynomial in $t$ that gives the value of the determinant of $D_n$.

### 题目描述

回答下列问题。

(i) 设

$$
A=\begin{bmatrix}0&1&1\\-1&0&1\\-1&-1&0\end{bmatrix}.
$$

求矩阵 $(I+A)^{-1}(I-A)$，其中 $I$ 为三阶单位矩阵。

(ii) 设

$$
B=\begin{bmatrix}-1&-3&2&2\\1&1&0&-6\\0&2&-2&4\end{bmatrix},
$$

并由 $f(\boldsymbol{x})=B\boldsymbol{x}$ 定义线性映射 $f:\mathbb R^4\to\mathbb R^3$。分别给出核空间 $\operatorname{Ker} f$ 和像空间 $\operatorname{Im} f$ 的一组基。

(iii) 在 $\mathbb R^4$ 中，三个向量

$$
\boldsymbol{a}_1=\begin{bmatrix}1\\2\\0\\1\end{bmatrix},\quad
\boldsymbol{a}_2=\begin{bmatrix}0\\1\\1\\-1\end{bmatrix},\quad
\boldsymbol{a}_3=\begin{bmatrix}1\\1\\1\\0\end{bmatrix}
$$

张成子空间 $V$。给出 $V$ 关于标准内积的一组标准正交基。

(iv) 设 $n$ 为正整数，$t$ 为实数。定义 $n\times n$ 矩阵 $D_n=(d_{ij})_{1\le i,j\le n}$，其中

$$
d_{ij}=\begin{cases}
1+t^2 & (i=j),\\
t & (|i-j|=1),\\
0 & (\text{其他情形}).
\end{cases}
$$

将 $\det D_n$ 表示成关于 $t$ 的多项式。

## **Kai**

### (i)

$\det(I+A)=4$ である．逆行列を求め，$I-A=2I-(I+A)$ を用いると，

$$
\begin{aligned}
(I+A)^{-1}
&=\frac12\begin{bmatrix}1&-1&0\\0&1&-1\\1&0&1\end{bmatrix},\\
(I+A)^{-1}(I-A)
&=2(I+A)^{-1}-I
=\begin{bmatrix}0&-1&0\\0&0&-1\\1&0&0\end{bmatrix}.
\end{aligned}
$$

### (ii)

$B$ の行簡約形は

$$
\begin{bmatrix}1&0&1&-8\\0&1&-1&2\\0&0&0&0\end{bmatrix}
$$

である．$B\boldsymbol{x}=0$ の解は $x_1=-x_3+8x_4$，$x_2=x_3-2x_4$ と表され，$x_3,x_4$ は自由である．よって核空間の基底は

$$
\left\{\begin{bmatrix}-1\\1\\1\\0\end{bmatrix},
       \begin{bmatrix}8\\-2\\0\\1\end{bmatrix}\right\}.
$$

主成分は第 1 列と第 2 列にあるため，元の行列 $B$ の対応する 2 列から像空間の基底

$$
\left\{\begin{bmatrix}-1\\1\\0\end{bmatrix},
       \begin{bmatrix}-3\\1\\2\end{bmatrix}\right\}
$$

を得る．

### (iii)

まず $\boldsymbol{u}_1=(\boldsymbol{a}_1+\boldsymbol{a}_2-\boldsymbol{a}_3)/2=(0,1,0,0)^\top$ とおく．$\boldsymbol{a}_1,\boldsymbol{a}_2$ の $\boldsymbol{u}_1$ 方向の成分を取り除くと，

$$
\boldsymbol{u}_2=\boldsymbol{a}_1-2\boldsymbol{u}_1=(1,0,0,1)^\top,\qquad
\boldsymbol{v}=\boldsymbol{a}_2-\boldsymbol{u}_1=(0,0,1,-1)^\top.
$$

$\boldsymbol{v}\cdot\boldsymbol{u}_2=-1$，$\|\boldsymbol{u}_2\|^2=2$ なので，$\boldsymbol{u}_3=2\boldsymbol{v}+\boldsymbol{u}_2=(1,0,2,-1)^\top$ は $\boldsymbol{u}_2$ と直交する．これらは $V$ 内の互いに直交する 3 本の非零ベクトルであり，$\dim V\le 3$ なので，正規化して得られる

$$
\left\{
\begin{bmatrix}0\\1\\0\\0\end{bmatrix},
\ \frac1{\sqrt2}\begin{bmatrix}1\\0\\0\\1\end{bmatrix},
\ \frac1{\sqrt6}\begin{bmatrix}1\\0\\2\\-1\end{bmatrix}
\right\}
$$

が所要の基底である．

### (iv)

$\Delta_n=\det D_n$ とし，$\Delta_0=1$ とおく．$\Delta_1=1+t^2$ である．$n\ge 2$ のとき第 1 行で余因子展開する．第 2 列の成分 $t$ に対する小行列式は，その第 1 列で展開すると $t\Delta_{n-2}$ になる．したがって

$$
\Delta_n=(1+t^2)\Delta_{n-1}-t^2\Delta_{n-2}.
$$

これを $\Delta_n-\Delta_{n-1}=t^2(\Delta_{n-1}-\Delta_{n-2})$ と書き直す．$\Delta_1-\Delta_0=t^2$ から $\Delta_n-\Delta_{n-1}=t^{2n}$ が従い，和を取れば，すべての実数 $t$ に対して

$$
\det D_n=1+t^2+t^4+\cdots+t^{2n}=\sum_{k=0}^n t^{2k}.
$$

## **Reference**

- [京都大学大学院情報学研究科 2025年8月実施 数理工学コース 入試問題（線形代数、日本語 p.3・英語 p.4）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=3)
