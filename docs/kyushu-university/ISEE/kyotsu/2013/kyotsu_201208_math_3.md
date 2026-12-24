---
sidebar_label: "2012年8月実施 数学 問3（ベクトル解析）"
tags:
  - Kyushu-University
  - Mathematics.Vector-Calculus.Gradient-Divergence-and-Curl
  - Mathematics.Vector-Calculus.Line-Integral
---

# 九州大学 システム情報科学府 情報学専攻・情報知能工学専攻・電気電子工学専攻 共通 2012年8月実施 数学 問3（ベクトル解析）

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

直交座標系において，$x,y,z$ 軸方向の単位ベクトルをそれぞれ $\boldsymbol i,\boldsymbol j,\boldsymbol k$ とする。次の各問に答えよ。

(1) $\boldsymbol r=x\boldsymbol i+y\boldsymbol j+z\boldsymbol k,\ r=|\boldsymbol r|\ (r>0)$ とする。また，$\boldsymbol a$ を定ベクトルとし，$\boldsymbol a=a_1\boldsymbol i+a_2\boldsymbol j+a_3\boldsymbol k,\ a=|\boldsymbol a|\ (a>0)$ とする。以下を計算せよ。

(a) $\displaystyle\nabla\cdot\left(\frac{\boldsymbol r}{r^3}\right)$

(b) $\displaystyle\nabla\times\left(\frac{\boldsymbol a\times\boldsymbol r}{r^3}\right)$

(2) ベクトル場 $\boldsymbol A=(3x^2+6y)\boldsymbol i-14yz\boldsymbol j+10xz^2\boldsymbol k$ について，次の曲線 $C$ に対する線積分を計算せよ。

$$
C:\quad\boldsymbol r=(t,t^2,t^3)\qquad(0\le t\le1)
$$

### 题目描述

在直角坐标系中，$\boldsymbol i,\boldsymbol j,\boldsymbol k$ 分别为 $x,y,z$ 轴方向的单位向量。回答下列各问。

(1) 设 $\boldsymbol r=x\boldsymbol i+y\boldsymbol j+z\boldsymbol k,\ r=|\boldsymbol r|>0$。设常向量 $\boldsymbol a=a_1\boldsymbol i+a_2\boldsymbol j+a_3\boldsymbol k,\ a=|\boldsymbol a|>0$。计算下列各式。

(a) $\displaystyle\nabla\cdot\left(\frac{\boldsymbol r}{r^3}\right)$

(b) $\displaystyle\nabla\times\left(\frac{\boldsymbol a\times\boldsymbol r}{r^3}\right)$

(2) 求向量场 $\boldsymbol A=(3x^2+6y)\boldsymbol i-14yz\boldsymbol j+10xz^2\boldsymbol k$ 沿下列曲线 $C$ 的线积分。

$$
C:\quad\boldsymbol r=(t,t^2,t^3)\qquad(0\le t\le1)
$$

## **Kai**

### (1)

#### (a)

球座標を使うと，$\boldsymbol r/r^3$ は動径方向の成分 $1/r^2$ だけをもつ。$r>0$ なので

$$
\nabla\cdot\frac{\boldsymbol r}{r^3}=\frac1{r^2}\frac{d}{dr}\left(r^2\frac1{r^2}\right)=0.
$$

直交座標でも，$\partial r/\partial x=x/r$ などを使えば

$$
\nabla\cdot\frac{\boldsymbol r}{r^3}=\frac3{r^3}-\frac{3(x^2+y^2+z^2)}{r^5}=0.
$$

#### (b)

$\boldsymbol a\times\boldsymbol r=(a_2z-a_3y,a_3x-a_1z,a_1y-a_2x)$ より，求める回転の第 $1$ 成分は

$$
\frac{\partial}{\partial y}\frac{a_1y-a_2x}{r^3}-\frac{\partial}{\partial z}\frac{a_3x-a_1z}{r^3}=\frac{3x(\boldsymbol a\cdot\boldsymbol r)-a_1r^2}{r^5}.
$$

$x,y,z$ と添字 $1,2,3$ をそれぞれ順に入れ替えると，他の成分も求まる。よって

$$
\nabla\times\frac{\boldsymbol a\times\boldsymbol r}{r^3}=\frac{3(\boldsymbol a\cdot\boldsymbol r)\boldsymbol r-r^2\boldsymbol a}{r^5}.
$$

別解として，$\boldsymbol B=\boldsymbol r/r^3$ とおく。$\boldsymbol a$ は一定で，(a) より $\nabla\cdot\boldsymbol B=0$ だから

$$
\nabla\times(\boldsymbol a\times\boldsymbol B)=-(\boldsymbol a\cdot\nabla)\boldsymbol B=-\frac{\boldsymbol a}{r^3}+\frac{3(\boldsymbol a\cdot\boldsymbol r)\boldsymbol r}{r^5}.
$$

### (2)

$\boldsymbol r'=(1,2t,3t^2)$，$\boldsymbol A(\boldsymbol r(t))=(9t^2,-14t^5,10t^7)$ より

$$
\int_C\boldsymbol A\cdot d\boldsymbol r=\int_0^1(9t^2-28t^6+30t^9)\,dt=3-4+3=2.
$$

## **Reference**

- [九州大学大学院システム情報科学府 2013年度入学試験問題](https://web.archive.org/web/20180413175215id_/http://www.isee.kyushu-u.ac.jp:80/script/wordpress/wp-content/uploads/H25infait.pdf)
