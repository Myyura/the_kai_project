---
sidebar_label: "2014年8月実施 数学 問3（ベクトル解析）"
tags:
  - Kyushu-University
  - Mathematics.Vector-Calculus.Line-Integral
  - Mathematics.Vector-Calculus.Gradient-Divergence-and-Curl
---

# 九州大学 システム情報科学府 情報学専攻・情報知能工学専攻・電気電子工学専攻 共通 2014年8月実施 数学 問3（ベクトル解析）

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

直交座標系において，$x,y,z$ 軸方向の単位ベクトルをそれぞれ $\boldsymbol i,\boldsymbol j,\boldsymbol k$ とする。次の各問に答えよ。

(1) 点 $(1,0,1)$ から点 $(0,1,1)$ にいたる曲線 $C$ に沿って，次の線積分を計算せよ。

$$
\int_C\frac{x^2\,dx+dy+z\,dz}{x^2+y^2+z^2},\qquad C:\ x^2+y^2=1\ (x\ge0,y\ge0),\quad z=1
$$

(2) ベクトル場を $\boldsymbol F=ze^{2xy}\boldsymbol i+2xy\cos y\boldsymbol j+(x+2y)\boldsymbol k$ とする。点 $(2,0,3)$ における $\nabla\times\boldsymbol F$，及び $\nabla\times(\nabla\times\boldsymbol F)$ を計算せよ。

### 题目描述

直角坐标系中，$\boldsymbol i,\boldsymbol j,\boldsymbol k$ 分别为 $x,y,z$ 轴方向的单位向量。回答下列各问。

(1) 沿从 $(1,0,1)$ 到 $(0,1,1)$ 的曲线 $C$ 计算线积分

$$
\int_C\frac{x^2\,dx+dy+z\,dz}{x^2+y^2+z^2},\qquad C:\ x^2+y^2=1\ (x\ge0,y\ge0),\quad z=1.
$$

(2) 设向量场 $\boldsymbol F=ze^{2xy}\boldsymbol i+2xy\cos y\boldsymbol j+(x+2y)\boldsymbol k$。求点 $(2,0,3)$ 处的 $\nabla\times\boldsymbol F$ 和 $\nabla\times(\nabla\times\boldsymbol F)$。

## **Kai**

### (1)

$x=\cos\theta,\ y=\sin\theta,\ z=1$ とおくと，$0\le\theta\le\pi/2$ である。分母は $2$ で，$dz=0$ より

$$
\frac12\int_0^{\pi/2}(\cos\theta-\cos^2\theta\sin\theta)\,d\theta=\frac12\left[\sin\theta+\frac{\cos^3\theta}{3}\right]_0^{\pi/2}=\frac13.
$$

### (2)

まず回転を求めると

$$
\boldsymbol G=\nabla\times\boldsymbol F=(2,\ e^{2xy}-1,\ 2y\cos y-2xz e^{2xy}).
$$

よって $\boldsymbol G(2,0,3)=(2,0,-12)$ である。もう一度回転をとると

$$
\nabla\times\boldsymbol G=\begin{pmatrix}2\cos y-2y\sin y-4x^2ze^{2xy}\\(2z+4xyz)e^{2xy}\\2ye^{2xy}\end{pmatrix}.
$$

特に，第 $1$ 成分は $2-4\cdot2^2\cdot3=-46$ となる。したがって

$$
\left.\nabla\times(\nabla\times\boldsymbol F)\right|_{(2,0,3)}=(-46,6,0).
$$

## **Reference**

- [九州大学大学院システム情報科学府 2015年度入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/H27ee.pdf)
