---
sidebar_label: "2012年8月実施 数学 問1（線形代数）"
tags:
  - Kyushu-University
  - Mathematics.Linear-Algebra.Eigenvalues-and-Eigenvectors
  - Mathematics.Linear-Algebra.Basis-and-Dimension
---
# 九州大学 システム情報科学府 情報学専攻・情報知能工学専攻・電気電子工学専攻 共通 2012年8月実施 数学 問1（線形代数）

## **Author**
[思齐塾](https://www.siqishu.com/), 祭音Myyura

日本語解答　祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

> 出典：九州大学[公式問題（保存版）](https://web.archive.org/web/20180413175215id_/http://www.isee.kyushu-u.ac.jp:80/script/wordpress/wp-content/uploads/H25infait.pdf)。

行列

$$
X = \begin{pmatrix} 1 & 0 & 1 & 0  \\ 0 & 1 & 0 & 1  \\ 0 & -1 & 1 & 0 \end{pmatrix}
$$

に対し, $A = XX^T$ とする. ただし, $X^T$ は $X$ の転置行列を表す. また, ベクトル $u$ に対し, $||u|| = \sqrt{u^T u}$ とする. 以下の各問に答えよ.

(1) $A$ の固有値と対応する固有ベクトル $\phi_1, \phi_2, \phi_3$ をすべて求めよ. ただし, 各 $i$ ( $i = 1, 2, 3$ ) に対し, $|\phi_i| = 1$ とせよ.

(2) 問(1) で求めた固有ベクトルを列に持つ正方行列を $\Phi$ とする. すなわち, $\Phi = (\phi_1 \ \phi_2 \ \phi_3)$ . 任意の3次元ベクトル $v \in \mathbb{R}^3$ に対し, $|\Phi v| = |v|$ が成り立つことを示せ.

(3) $\max_{v} \frac{v^T A v}{||v||^2}$ を求めよ.

### 题目描述

给定矩阵

$$
X=\begin{pmatrix}
1&0&1&0\\
0&1&0&1\\
0&-1&1&0
\end{pmatrix},
$$

令 $A=XX^T$，其中 $X^T$ 表示 $X$ 的转置。对向量 $u$ 定义

$$
\lVert u\rVert=\sqrt{u^Tu}.
$$

回答下列问题：

1. 求 $A$ 的全部特征值及相应的特征向量 $\phi_1,\phi_2,\phi_3$，并将每个特征向量单位化，即对 $i=1,2,3$ 均有 $\lVert\phi_i\rVert=1$。
2. 令以上三个特征向量作为列组成方阵

   $$
   \Phi=(\phi_1\ \phi_2\ \phi_3).
   $$

   证明对任意 $v\in\mathbb R^3$，都有 $\lVert\Phi v\rVert=\lVert v\rVert$。
3. 求瑞利商

   $$
   \max_{v\ne0}\frac{v^TAv}{\lVert v\rVert^2}.
   $$

## **Kai**

(1) 首先计算 $A = XX^T$ ：

$$
A = \begin{pmatrix} 1 & 0 & 1 & 0  \\ 0 & 1 & 0 & 1  \\ 0 & -1 & 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0  \\ 0 & 1 & -1  \\ 1 & 0 & 1  \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 0 & 1  \\ 0 & 2 & -1  \\ 1 & -1 & 2 \end{pmatrix}
$$

特征方程为 $|A - \lambda I| = 0$ :

$$
\begin{vmatrix} 2-\lambda & 0 & 1  \\ 0 & 2-\lambda & -1  \\ 1 & -1 & 2-\lambda \end{vmatrix} = (2-\lambda)((2-\lambda)^2 - 1) + 1(0 - (2-\lambda)) = (2-\lambda)((2-\lambda)^2 - 1 - 1) = (2-\lambda)((2-\lambda)^2 - 2) = 0
$$

因此, 特征值为 $\lambda_1 = 2, \lambda_2 = 2+\sqrt{2}, \lambda_3 = 2-\sqrt{2}$ .

对于 $\lambda_1 = 2$ :

$$
(A - 2I)v = 0 \implies \begin{pmatrix} 0 & 0 & 1  \\ 0 & 0 & -1  \\ 1 & -1 & 0 \end{pmatrix} \begin{pmatrix} x \\ y  \\ z \end{pmatrix} = 0
$$

$z = 0, x = y$ .  设 $x=1$ , 则 $y=1, z=0$ . 归一化后得到 $\phi_1 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ .

对于 $\lambda_2 = 2+\sqrt{2}$ :

$$
(A - (2+\sqrt{2})I)v = 0 \implies \begin{pmatrix} -\sqrt{2} & 0 & 1  \\ 0 & -\sqrt{2} & -1  \\ 1 & -1 & -\sqrt{2} \end{pmatrix} \begin{pmatrix} x  \\ y  \\ z \end{pmatrix} = 0
$$

$-\sqrt{2}x + z = 0 \implies z = \sqrt{2}x$
$-\sqrt{2}y - z = 0 \implies -\sqrt{2}y - \sqrt{2}x = 0 \implies y = -x$
设 $x=1$ , 则 $y=-1, z=\sqrt{2}$ . 归一化后得到 $\phi_2 = \frac{1}{2} \begin{pmatrix} 1 \\ -1 \\ \sqrt{2} \end{pmatrix}$ .

对于 $\lambda_3 = 2-\sqrt{2}$ :

$$
(A - (2-\sqrt{2})I)v = 0 \implies \begin{pmatrix} \sqrt{2} & 0 & 1  \\ 0 & \sqrt{2} & -1  \\ 1 & -1 & \sqrt{2} \end{pmatrix} \begin{pmatrix} x  \\ y  \\ z \end{pmatrix} = 0
$$

$\sqrt{2}x + z = 0 \implies z = -\sqrt{2}x$
$\sqrt{2}y - z = 0 \implies \sqrt{2}y + \sqrt{2}x = 0 \implies y = -x$
设 $x=1$ , 则 $y=-1, z=-\sqrt{2}$ . 归一化后得到 $\phi_3 = \frac{1}{2} \begin{pmatrix} 1 \\ -1 \\ -\sqrt{2} \end{pmatrix}$ .

(2) $\Phi = (\phi_1 \ \phi_2 \ \phi_3)$ ，因为 $\phi_1, \phi_2, \phi_3$ 是正交归一向量，因此 $\Phi$ 是正交矩阵, 即 $\Phi^T \Phi = I$ 。故 $|\Phi v|^2 = (\Phi v)^T (\Phi v) = v^T \Phi^T \Phi v = v^T I v = v^T v = |v|^2$ , 所以 $|\Phi v| = |v|$ .

(3) 根据瑞利商的性质, $\max_{v} \frac{v^T A v}{||v||^2}$ 等于 $A$ 的最大特征值, 即 $2 + \sqrt{2}$ .

### 日本語解答

(1) まず

$$
A=XX^T=\begin{pmatrix}2&0&1\\0&2&-1\\1&-1&2\end{pmatrix},\quad \det(\lambda I-A)=(\lambda-2)\{(\lambda-2)^2-2\}.
$$

各固有値について $(A-\lambda I)\phi=0$ を解き，長さを $1$ にすると

$$
\begin{aligned}\lambda_1&=2,&\phi_1&=\tfrac1{\sqrt2}(1,1,0)^T,\\\lambda_2&=2+\sqrt2,&\phi_2&=\tfrac12(1,-1,\sqrt2)^T,\\\lambda_3&=2-\sqrt2,&\phi_3&=\tfrac12(1,-1,-\sqrt2)^T.\end{aligned}
$$

(2) $A$ は実対称行列で固有値がすべて異なるから，$\phi_i^T\phi_j=\delta_{ij}$ である。よって

$$
|\Phi v|^2=v^T\Phi^T\Phi v=v^Tv=|v|^2.
$$

両辺の平方根をとると $|\Phi v|=|v|$ となる。

(3) $u=\Phi^Tv$ とおく。$|u|=|v|$ であり，$v\ne0$ に対して

$$
\frac{v^TAv}{|v|^2}=\frac{\lambda_1u_1^2+\lambda_2u_2^2+\lambda_3u_3^2}{u_1^2+u_2^2+u_3^2}\le\lambda_2.
$$

$v=\phi_2$ のとき等号が成り立つ。したがって最大値は $2+\sqrt2$ である。
