---
sidebar_label: "2023年8月実施 ベクトル解析"
tags:
  - Kyushu-University
  - Mathematics.Vector-Calculus.Line-Integral
  - Mathematics.Vector-Calculus.Green-Theorem
---

# 九州大学 システム情報科学府 情報理工学専攻・電気電子工学専攻 2023年8月実施 ベクトル解析

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

直交座標系において，$x,\ y$ 軸方向の単位ベクトルをそれぞれ $\boldsymbol i,\ \boldsymbol j$ とする。次の (1)，(2) に示すベクトル場 $\boldsymbol F$ と経路 $C$ について，線積分 $\displaystyle\int_C\boldsymbol F\cdot d\boldsymbol r$ をそれぞれ求めよ。

(1) ベクトル場 $\boldsymbol F$ を $\boldsymbol F=(2xy^3-y)\boldsymbol i+(3x^2y^2-x)\boldsymbol j$ とし，経路 $C$ を曲線 $y^3+x^2-2xy=1$ の点 $(-13,-4)$ から点 $(5,-4)$ までの部分とする。

(2) ベクトル場 $\boldsymbol F$ を $\boldsymbol F=(3e^{2x}+4y)\boldsymbol i+(x+7ye^y)\boldsymbol j$ とする。経路 $C$ は，点 $\mathrm P(0,0)$，点 $\mathrm Q(2,2)$，点 $\mathrm R(4,6)$，点 $\mathrm S(1,3)$ を頂点とする四辺形で，$\mathrm P,\ \mathrm Q,\ \mathrm R,\ \mathrm S,\ \mathrm P$ の順に向きづけられているとする。

### 题目描述

直角坐标系中，$\boldsymbol i,\boldsymbol j$ 分别为 $x,y$ 轴方向的单位向量。对下面两组向量场 $\boldsymbol F$ 和路径 $C$，分别计算线积分 $\displaystyle\int_C\boldsymbol F\cdot d\boldsymbol r$。

(1) $\boldsymbol F=(2xy^3-y)\boldsymbol i+(3x^2y^2-x)\boldsymbol j$，$C$ 为曲线 $y^3+x^2-2xy=1$ 上从 $(-13,-4)$ 到 $(5,-4)$ 的一段。

(2) $\boldsymbol F=(3e^{2x}+4y)\boldsymbol i+(x+7ye^y)\boldsymbol j$，$C$ 为依次经过 $\mathrm P(0,0)$、$\mathrm Q(2,2)$、$\mathrm R(4,6)$、$\mathrm S(1,3)$ 再回到 $\mathrm P$ 的四边形边界。

## **Kai**

### (1)

$\boldsymbol F=(P,Q)$ とおくと，$P_y=Q_x=6xy^2-1$ が平面全体で成り立つ。よって積分は経路によらない。

$P$ を $x$ で積分し，$y$ で微分すると $Q$ になるようにすれば，原始関数は $f(x,y)=x^2y^3-xy$ となる。したがって

$$
\int_C\boldsymbol F\cdot d\boldsymbol r=f(5,-4)-f(-13,-4)=-1580-(-10868)=9288.
$$

また，経路を直線 $y=-4$ 上の線分に取り替えてもよい。この場合も

$$
\int_{-13}^5(-128x+4)\,dx=9288.
$$

### (2)

四辺形の内部を $D$ とする。経路は反時計回りである。対角線 $\mathrm{PR}$ で分けると，面積は

$$
|D|=\frac12(2\cdot6-2\cdot4)+\frac12(4\cdot3-6\cdot1)=5.
$$

$Q_x-P_y=1-4=-3$ なので，グリーンの定理より

$$
\oint_C\boldsymbol F\cdot d\boldsymbol r=\iint_D(Q_x-P_y)\,dx\,dy=-3\cdot5=-15.
$$

## **Reference**

- [九州大学大学院システム情報科学府 2024年度入学試験問題](https://www.isee.kyushu-u.ac.jp/wp/wp-content/uploads/R06ee.pdf)
