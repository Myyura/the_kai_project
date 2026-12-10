---
sidebar_label: "2025年8月実施 専門科目 問題1（複素関数/フーリエ解析）"
sidebar_position: 3
tags:
  - Kyoto-University
  - Mathematics.Complex-Analysis.Mobius-Transformation
  - Mathematics.Complex-Analysis.Maximum-Modulus-Principle
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題1（複素関数/フーリエ解析）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

複素数平面上の単位円板を $D=\{z\in\mathbb C\mid |z|<1\}$ とし，$z$ の共役複素数を $\overline z$ で表す．定数 $\alpha\in D$ を用い，写像 $\phi_\alpha$ を次に定める．

$$
\phi_\alpha(z)=\frac{\alpha-z}{1-\overline\alpha z}
$$

このとき，以下の問いに答えよ．

(i) $D$ において $\phi_\alpha(z)$ が正則で，$\phi_\alpha(D)\subset D$ の成り立つことを示せ．

(ii) $\phi_\alpha$ が $D$ から $D$ への全単射写像であることを示せ．

(iii) 正則関数 $f:D\to D$ が $f(0)=0$ を満たすならば，任意の $z\in D$ に対して $|f(z)|\le |z|$ が成り立つことを示せ．

(iv) 任意の正則関数 $g:D\to D$ と $z\in D$ に対して，

$$
\left|\frac{g(\alpha)-g(z)}{1-\overline{g(\alpha)}g(z)}\right|
\le \left|\frac{\alpha-z}{1-\overline\alpha z}\right|
$$

が成り立つことを示せ．

### English Translation

Let $D=\{z\in\mathbb C\mid |z|<1\}$ be the unit disk in the complex plane, and let $\overline z$ denote the complex conjugate of $z$. Define the mapping $\phi_\alpha$ for a constant $\alpha\in D$ as

$$
\phi_\alpha(z)=\frac{\alpha-z}{1-\overline\alpha z}.
$$

Answer the following questions.

(i) Show that $\phi_\alpha(z)$ is holomorphic on $D$ and that $\phi_\alpha(D)\subset D$ holds.

(ii) Show that $\phi_\alpha$ is a bijective mapping from $D$ to $D$.

(iii) Show that if the holomorphic function $f:D\to D$ satisfies $f(0)=0$, then $|f(z)|\le |z|$ holds for any $z\in D$.

(iv) Show that

$$
\left|\frac{g(\alpha)-g(z)}{1-\overline{g(\alpha)}g(z)}\right|
\le \left|\frac{\alpha-z}{1-\overline\alpha z}\right|
$$

holds for any holomorphic function $g:D\to D$ and $z\in D$.

### 题目描述

设 $D=\{z\in\mathbb C\mid |z|<1\}$ 为复平面上的单位圆盘，以 $\overline z$ 表示 $z$ 的共轭复数。对给定常数 $\alpha\in D$，定义映射

$$
\phi_\alpha(z)=\frac{\alpha-z}{1-\overline\alpha z}.
$$

(i) 证明 $\phi_\alpha$ 在 $D$ 上全纯，且 $\phi_\alpha(D)\subset D$。

(ii) 证明 $\phi_\alpha$ 是从 $D$ 到 $D$ 的双射。

(iii) 设全纯函数 $f:D\to D$ 满足 $f(0)=0$。证明对任意 $z\in D$ 都有 $|f(z)|\le |z|$。

(iv) 证明对任意全纯函数 $g:D\to D$ 及任意 $z\in D$ 都有

$$
\left|\frac{g(\alpha)-g(z)}{1-\overline{g(\alpha)}g(z)}\right|
\le \left|\frac{\alpha-z}{1-\overline\alpha z}\right|.
$$

## **Kai**

### (i)

$z\in D$ では $|\overline\alpha z|<1$ なので分母は消えず，$\phi_\alpha$ は正則である．さらに

$$
|1-\overline\alpha z|^2-|\alpha-z|^2
=(1-|\alpha|^2)(1-|z|^2)>0
$$

より $|\phi_\alpha(z)|<1$ である．

### (ii)

$w=\phi_\alpha(z)\in D$ とおく．$w(1-\overline\alpha z)=\alpha-z$ を $z$ について解くと，$1-\overline\alpha w\ne 0$ より

$$
z=\frac{\alpha-w}{1-\overline\alpha w}=\phi_\alpha(w).
$$

したがって $\phi_\alpha\circ\phi_\alpha$ は $D$ 上の恒等写像であり，$\phi_\alpha$ は自身を逆写像とする全単射である．

### (iii)

$h(z)=f(z)/z$ とおく．$f(0)=0$ より $h(0)=f'(0)$ と定めれば，$h$ は $D$ 全体で正則である．任意の $z\in D$ を固定し，$|z|<r<1$ とする．円周 $|\zeta|=r$ では $|h(\zeta)|\le 1/r$ なので，最大値原理から $|h(z)|\le 1/r$ となる．$r\uparrow 1$ とすれば $|h(z)|\le 1$，従って $|f(z)|\le |z|$ を得る．

### (iv)

$F=\phi_{g(\alpha)}\circ g\circ\phi_\alpha$ とおく．(i) より $F:D\to D$ は正則であり，$\phi_\alpha(0)=\alpha$ から $F(0)=0$ である．(iii) を $w=\phi_\alpha(z)$ に適用し，(ii) の $\phi_\alpha(w)=z$ を用いれば

$$
|\phi_{g(\alpha)}(g(z))|=|F(w)|\le |w|=|\phi_\alpha(z)|.
$$

両辺に写像の定義を代入すれば所望の不等式となる．

## **Reference**

- [京都大学大学院情報学研究科・数理工学コース 2025年8月実施 専門科目 問題1（PDF pp. 5–6）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=5)
