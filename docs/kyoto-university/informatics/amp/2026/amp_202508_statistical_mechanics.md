---
sidebar_label: "2025年8月実施 専門科目 問題5（統計力学）"
sidebar_position: 7
tags:
  - Kyoto-University
  - Physics.Thermodynamics.Canonical-Partition-Function
  - Physics.Thermodynamics.Heat-Capacity-and-Degrees-of-Freedom
---

# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題5（統計力学）

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

カノニカル分布に従う温度 $T$，体積 $V$，粒子数 $N$ の古典系を考える．ボルツマン定数を $k_B=1$，プランク定数を $h=1$ とし，系のエネルギーを $E$，逆温度を $\beta=1/T$，分配関数を $Z$ とする．また，物理量 $X$ について，カノニカル分布下での平均値を $\langle X\rangle$ と表記する．以下の問いに答えよ．

(i) $\langle E\rangle$ を $Z$，$\dfrac{\partial Z}{\partial\beta}$ を用いて表せ．

(ii) $\langle(E-\langle E\rangle)^2\rangle$ を $Z$，$\dfrac{\partial Z}{\partial\beta}$，$\dfrac{\partial^2 Z}{\partial\beta^2}$ を用いて表せ．

(iii) 定積熱容量 $C_V$ が以下で与えられることを示せ．

$$
C_V=\frac{\langle(E-\langle E\rangle)^2\rangle}{T^2}
$$

(iv) 系はエネルギーが以下の式で与えられる同種粒子の理想気体であるとする．

$$
E=\sum_{i=1}^N\frac{1}{2m}\left(p_{xi}^2+p_{yi}^2+p_{zi}^2\right)
$$

ここで，$m$ を同種粒子の質量，$i$ 番目の同種粒子の運動量ベクトルを $(p_{xi},p_{yi},p_{zi})$ と表記している．$Z$，$\langle E\rangle$，$\langle(E-\langle E\rangle)^2\rangle$ を $T$，$V$，$N$，$m$ を用いて表せ．$\log(N!)$ は $N\log N-N$ で近似してもよい．

### English Translation

We consider a classical system obeying the canonical distribution, containing $N$ particles, with volume $V$ and temperature $T$. Let the Boltzmann constant be $k_B=1$ and the Planck constant be $h=1$. Let $E$ be the total energy, $\beta=1/T$ be the inverse temperature, and $Z$ be the partition function. Let $\langle X\rangle$ be the average of a physical quantity $X$ with respect to the canonical distribution. Answer the following questions.

(i) Express $\langle E\rangle$ in terms of $Z$ and $\dfrac{\partial Z}{\partial\beta}$.

(ii) Express $\langle(E-\langle E\rangle)^2\rangle$ in terms of $Z$, $\dfrac{\partial Z}{\partial\beta}$, and $\dfrac{\partial^2 Z}{\partial\beta^2}$.

(iii) Prove that the heat capacity at constant volume, $C_V$, is given by

$$
C_V=\frac{\langle(E-\langle E\rangle)^2\rangle}{T^2}.
$$

(iv) Assume that the system is an ideal gas of identical particles whose energy is given by the following formula:

$$
E=\sum_{i=1}^N\frac{1}{2m}\left(p_{xi}^2+p_{yi}^2+p_{zi}^2\right).
$$

Here $m$ is the mass of the identical particles and $(p_{xi},p_{yi},p_{zi})$ is the momentum vector of the $i$-th particle. Express $Z$, $\langle E\rangle$ and $\langle(E-\langle E\rangle)^2\rangle$ in terms of $T$, $V$, $N$, and $m$, where you may approximate $\log(N!)$ with $N\log N-N$.

### 题目描述

考虑一个服从正则分布的经典系统，温度为 $T$，体积为 $V$，粒子数为 $N$。取玻尔兹曼常数 $k_B=1$、普朗克常数 $h=1$。系统的能量为 $E$，逆温度为 $\beta=1/T$，配分函数为 $Z$。用 $\langle X\rangle$ 表示物理量 $X$ 在正则分布下的平均值。回答以下问题。

(i) 用 $Z$ 和 $\dfrac{\partial Z}{\partial\beta}$ 表示 $\langle E\rangle$。

(ii) 用 $Z$、$\dfrac{\partial Z}{\partial\beta}$ 和 $\dfrac{\partial^2 Z}{\partial\beta^2}$ 表示 $\langle(E-\langle E\rangle)^2\rangle$。

(iii) 证明定容热容 $C_V$ 满足

$$
C_V=\frac{\langle(E-\langle E\rangle)^2\rangle}{T^2}.
$$

(iv) 设系统是由全同粒子组成的理想气体，其能量为

$$
E=\sum_{i=1}^N\frac{1}{2m}\left(p_{xi}^2+p_{yi}^2+p_{zi}^2\right).
$$

其中 $m$ 为粒子质量，$(p_{xi},p_{yi},p_{zi})$ 为第 $i$ 个粒子的动量矢量。用 $T$、$V$、$N$ 和 $m$ 表示 $Z$、$\langle E\rangle$ 和 $\langle(E-\langle E\rangle)^2\rangle$。可用 $N\log N-N$ 近似 $\log(N!)$。

## **Kai**

### (i)

位相空間の状態数を表す測度を $\mathrm d\Gamma$ とすると，分配関数は $Z=\int e^{-\beta E}\,\mathrm d\Gamma$ である．$V,N$ を固定して微分すれば

$$
\frac{\partial Z}{\partial\beta}
=-\int E e^{-\beta E}\,\mathrm d\Gamma=-Z\langle E\rangle.
$$

したがって $\displaystyle \langle E\rangle=-\frac{1}{Z}\frac{\partial Z}{\partial\beta}$ となる．

### (ii)

もう一度微分すると $\partial^2 Z/\partial\beta^2=Z\langle E^2\rangle$ である．よって

$$
\begin{aligned}
\langle(E-\langle E\rangle)^2\rangle
&=\langle E^2\rangle-\langle E\rangle^2\\
&=\frac{1}{Z}\frac{\partial^2 Z}{\partial\beta^2}
-\left(\frac{1}{Z}\frac{\partial Z}{\partial\beta}\right)^2
=\frac{\partial^2\log Z}{\partial\beta^2}.
\end{aligned}
$$

### (iii)

(i)，(ii) より $\partial\langle E\rangle/\partial\beta=-\langle(E-\langle E\rangle)^2\rangle$ である．$\mathrm d\beta/\mathrm dT=-1/T^2$ を用いれば

$$
C_V=\left(\frac{\partial\langle E\rangle}{\partial T}\right)_{V,N}
=\frac{\partial\langle E\rangle}{\partial\beta}\frac{\mathrm d\beta}{\mathrm dT}
=\frac{\langle(E-\langle E\rangle)^2\rangle}{T^2}.
$$

### (iv)

同種粒子の並べ替えによる重複を $N!$ で除く．位置積分は $V^N$ となり，各運動量成分のガウス積分は $\int_{\mathbb R}e^{-\beta p^2/(2m)}\,\mathrm dp=\sqrt{2\pi m/\beta}$ である．$h=1$ なので

$$
Z=\frac{V^N}{N!}\left(\frac{2\pi m}{\beta}\right)^{3N/2}
=\frac{V^N(2\pi mT)^{3N/2}}{N!}.
$$

$\log Z$ の $\beta$ に依存する項は $-\frac{3N}{2}\log\beta$ のみである．(i)，(ii) を適用すると

$$
\langle E\rangle=\frac{3N}{2\beta}=\frac{3}{2}NT,\qquad
\langle(E-\langle E\rangle)^2\rangle
=\frac{3N}{2\beta^2}=\frac{3}{2}NT^2.
$$

## **Reference**

- [京都大学大学院情報学研究科 数理工学コース 2025年8月実施試験（統計力学，PDF pp. 13–14）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=13)
