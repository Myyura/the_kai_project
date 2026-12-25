---
sidebar_label: '2024年2月実施 専門基礎 [A-1]'
tags:
  - Kyoto-University
  - Mathematics.Calculus.Limit
  - Mathematics.Calculus.Double-Integral
  - Mathematics.Linear-Algebra.Eigenvalues-and-Eigenvectors
  - Mathematics.Linear-Algebra.Matrix-Power
---

# 京都大学 情報学研究科 通信情報システムコース 2024年2月実施 専門基礎 \[A-1\]

## **Author**

祭音Myyura

## **Description**

解答は日本語または英語で行うこと。

### (1)

関数 $f(x)$ について、次の極限 $\lim_{x\to0}f(x)$ を求めよ。

Find the limit $\lim_{x\to0}f(x)$ with respect to the following function $f(x)$.

$$
f(x)=\frac{\sinh x}{x}
$$

### (2)

与えられた領域 $D$ において積分 $I$ を求めよ。

Evaluate the following integral $I$ within the given domain $D$.

$$
\begin{aligned}
&D=\{(x,y)\mid 0\le x+y\le 1,\\
&\hspace{6em}0\le x-y\le 1\},\\
&I=\iint_D x^2\,dx\,dy.
\end{aligned}
$$

### (3)

次の行列 $A$ について、以下の問 (i)、(ii)、(iii) に答えよ。ただし $a,b,d$ は実数とする。

Given the matrix $A$ with real entries $a,b,d$, answer (i), (ii) and (iii).

$$
A=\begin{pmatrix}a&b\\0&d\end{pmatrix}
$$

(i) $A$ が相異なる固有値を持つ場合、その固有値と対応する固有ベクトルを求めよ。

Find the eigenvalues and corresponding eigenvectors of $A$, assuming it has distinct eigenvalues.

(ii) 問 (i) で求めた固有値、固有ベクトルを用いて $A^n$ を求めよ。ただし $n$ は正の整数とする。

Using the eigenvalues and eigenvectors from (i), find $A^n$, where $n$ is a positive integer.

(iii) 固有値が重解となる場合について $A^n$ を求めよ。ただし $n$ は正の整数とする。

If the eigenvalues are the same, find $A^n$ for a positive integer $n$.

### 题目描述

请用日语或英语作答。

#### (1)

设 $f(x)=\dfrac{\sinh x}{x}$，求极限 $\lim_{x\to0}f(x)$。

#### (2)

在给定区域 $D$ 上求积分 $I$。

$$
\begin{aligned}
&D=\{(x,y)\mid 0\le x+y\le 1,\\
&\hspace{6em}0\le x-y\le 1\},\\
&I=\iint_D x^2\,dx\,dy.
\end{aligned}
$$

#### (3)

给定上三角矩阵 $A$，其中 $a,b,d$ 为实数。回答下列问题。

$$
A=\begin{pmatrix}a&b\\0&d\end{pmatrix}.
$$

(i) 假设 $A$ 有两个不同的特征值，求特征值及相应的特征向量。

(ii) 利用 (i) 中求得的特征值和特征向量，求正整数 $n$ 时的 $A^n$。

(iii) 若两个特征值相同，求正整数 $n$ 时的 $A^n$。

## **Kai**

### (1)

The Maclaurin series for $\sinh x$ is

$$
\sinh x = x + \frac{x^3}{6} + O(x^5)
$$

Thus,

$$
\frac{\sinh x}{x} = 1 + \frac{x^2}{6} + O(x^4)
$$

As $x \to 0$, we obtain

$$
\lim_{x \to 0} \frac{\sinh x}{x} = 1
$$

### (2)

Put $u=x+y$ and $v=x-y$. Then $0\le u,v\le1$, $x=\frac{u+v}{2}$, $y=\frac{u-v}{2}$, and $\left|\partial(x,y)/\partial(u,v)\right|=\frac12$.

The integral in the $uv$-coordinate system is

$$
\begin{aligned}
I&=\int _{0}^{1}\int _{0}^{1}\frac{(u+v)^{2}}{4}\cdot \frac{1}{2}\,du\,dv\\
&=\int _{0}^{1}\int _{0}^{1}\frac{(u+v)^{2}}{8}\,du\,dv
\end{aligned}
$$

Integrating with respect to $u$ first gives

$$
\begin{aligned}
I&=\int _{0}^{1}\frac{1}{8}\left[\frac{(u+v)^{3}}{3}\right]_{0}^{1}\,dv\\
&=\int _{0}^{1}\frac{1}{24}[(1+v)^{3}-v^{3}]\,dv\\
&=\int _{0}^{1}\frac{1+3v+3v^{2}}{24}\,dv
\end{aligned}
$$

Finally, integrating with respect to $v$ gives

$$
\begin{aligned}
I&=\frac{1}{24}\left[v+\frac{3v^{2}}{2}+v^{3}\right]_{0}^{1}\\
&=\frac{1}{24}\left(1+\frac{3}{2}+1\right)\\
&=\frac{1}{24}\left(\frac{7}{2}\right)\\
&=\frac{7}{48}
\end{aligned}
$$

### (3)

#### (i)

We have

$$
A-\lambda I=\begin{pmatrix} a - \lambda & b \\ 0 & d - \lambda \end{pmatrix}
$$

So the characteristic equation is

$$
\det(A-\lambda I)=(a - \lambda)(d - \lambda) = 0.
$$

The eigenvalues are $\lambda_1=a$ and $\lambda_2=d$.

We can choose one eigenvector for each eigenvalue.

* For $\lambda_1 = a$, the eigenvector is $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$.
* For $\lambda_2 = d$, the eigenvector is $\begin{pmatrix} \frac{b}{d-a} \\ 1 \end{pmatrix}$.

#### (ii)

If $A$ has distinct eigenvalues, it is diagonalizable. We can write $A=PDP^{-1}$, where $D$ is the diagonal matrix of eigenvalues and $P$ is the matrix whose columns are the corresponding eigenvectors.

$$
\begin{aligned}
P&=\begin{pmatrix}1&\frac{b}{d-a}\\ 0&1\end{pmatrix},\\
D&=\begin{pmatrix}a&0\\ 0&d\end{pmatrix}
\end{aligned}
$$

The inverse of $P$ is $P^{-1}=\begin{pmatrix}1&-\frac{b}{d-a}\\ 0&1\end{pmatrix}$.

Then $A^{n}=PD^{n}P^{-1}$ gives

$$
\begin{aligned}
A^{n}&=\begin{pmatrix}1&\frac{b}{d-a}\\ 0&1\end{pmatrix}\begin{pmatrix}a^{n}&0\\ 0&d^{n}\end{pmatrix}\\
&\quad{}\times\begin{pmatrix}1&-\frac{b}{d-a}\\ 0&1\end{pmatrix}
\end{aligned}
$$

$$
\begin{aligned}
A^{n}&=\begin{pmatrix}a^{n}&\frac{bd^{n}}{d-a}\\ 0&d^{n}\end{pmatrix}\\
&\quad{}\times\begin{pmatrix}1&-\frac{b}{d-a}\\ 0&1\end{pmatrix}\\
&=\begin{pmatrix}a^{n}&-\frac{ba^{n}}{d-a}+\frac{bd^{n}}{d-a}\\ 0&d^{n}\end{pmatrix}
\end{aligned}
$$

$$
A^{n}=\begin{pmatrix}a^{n}&b\frac{d^{n}-a^{n}}{d-a}\\ 0&d^{n}\end{pmatrix}
$$

#### (iii)

If $a=d$, write

$$
A=aI+N,\quad N=\begin{pmatrix}0&b\\0&0\end{pmatrix}.
$$

Since $N^2=0$, the binomial theorem gives

$$
\begin{aligned}
A^n &= \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}^n\\
&= \begin{pmatrix} a^n & nba^{n-1} \\ 0 & a^n \end{pmatrix}
\end{aligned}
$$

for every positive integer $n$, with the upper-right entry interpreted as $b$ when $n=1$. (When $b=0$, $A=aI$ is diagonalizable, and the same formula still applies.)
