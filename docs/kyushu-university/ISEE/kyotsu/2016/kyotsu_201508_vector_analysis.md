---
sidebar_label: "2015年8月実施 ベクトル解析"
tags:
  - Kyushu-University
  - Mathematics.Vector-Calculus.Surface-Integral
  - Mathematics.Vector-Calculus.Divergence-Theorem
---

# 九州大学 システム情報科学府 情報理工学専攻・電気電子工学専攻 2015年8月実施 ベクトル解析

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

直交座標系において，$x,y,z$ 軸方向の単位ベクトルをそれぞれ $\boldsymbol i,\boldsymbol j,\boldsymbol k$ とする。ベクトル場を $\boldsymbol A=xz\boldsymbol i+yz^2\boldsymbol j+3z\boldsymbol k$ とし，面 $S$ を $\{(x,y,z):x^2+y^2\le z^2,\ 0\le z\le 2\}$ の全表面とする。$\boldsymbol A$ の $S$ 上の面積分を計算せよ。

### 题目描述

在直角坐标系中，令 $\boldsymbol i,\boldsymbol j,\boldsymbol k$ 分别为 $x,y,z$ 轴方向的单位向量。设向量场 $\boldsymbol A=xz\boldsymbol i+yz^2\boldsymbol j+3z\boldsymbol k$，曲面 $S$ 为区域 $\{(x,y,z):x^2+y^2\le z^2,\ 0\le z\le 2\}$ 的整个边界。求 $\boldsymbol A$ 在 $S$ 上的曲面积分。

## **Kai**

### 発散定理を使う方法

円すいの内部を $V$，外向き単位法線を $\boldsymbol n$ とする。$\nabla\cdot\boldsymbol A=z+z^2+3$ であり，高さ $z$ での断面積は $\pi z^2$ である。よって

$$
\begin{aligned}\iint_S\boldsymbol A\cdot\boldsymbol n\,dS&=\iiint_V(z+z^2+3)\,dV\\&=\pi\int_0^2(z^3+z^4+3z^2)\,dz\\&=\pi\left[\frac{z^4}{4}+\frac{z^5}{5}+z^3\right]_0^2=\frac{92\pi}{5}.\end{aligned}
$$

### 直接計算する方法

上面では $\boldsymbol A\cdot\boldsymbol n=6$ なので，積分は $6\cdot4\pi=24\pi$ となる。

側面は $\boldsymbol r=(z\cos\theta,z\sin\theta,z)$ とおく。外向きには

$$
\boldsymbol r_\theta\times\boldsymbol r_z=(z\cos\theta,z\sin\theta,-z).
$$

したがって，側面の積分は

$$
\int_0^2\int_0^{2\pi}(z^3\cos^2\theta+z^4\sin^2\theta-3z^2)\,d\theta\,dz=\pi\int_0^2(z^3+z^4-6z^2)\,dz=-\frac{28\pi}{5}.
$$

両方を足すと $24\pi-28\pi/5=92\pi/5$ となる。

## **Reference**

- [九州大学大学院システム情報科学府 2016年度入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/H28ee.pdf)
