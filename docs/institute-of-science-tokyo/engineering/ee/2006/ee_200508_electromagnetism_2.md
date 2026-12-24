---
sidebar_label: "2005年8月実施 電磁気学2"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Lorentz-Force-and-Charged-Particle-Motion
  - Mathematics.Vector-Calculus.Gradient-Divergence-and-Curl
---

# 東京工業大学 電気電子工学専攻・電子物理工学専攻 2005年8月実施 電磁気学2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

直交座標系の $x,y,z$ 軸方向の単位ベクトルを $\boldsymbol i,\boldsymbol j,\boldsymbol k$ として，下記の問に答えよ。

1) 図 2.1 に示すように無限に長い導線に電流 $I$ が流れており，導線から距離 $r$ の位置を点電荷 $q$ が導線に平行に電流と同じ向きに速度 $\boldsymbol v$ で等速度運動をしている。このとき，以下の問に答えよ。ただし，真空の透磁率を $\mu_0$ とする。

a) 導線から距離 $r$ の位置に誘起される磁界の大きさを求めよ。

b) 点電荷に働く力の大きさを求めよ。

c) 点電荷に働く力 $\boldsymbol F$ と磁束密度 $\boldsymbol B$ の方向を解答用紙に矢印で示せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_200508_electromagnetism_2_fig2_1.png" width="285" alt="図2.1 無限に長い導線を流れる電流 I と同じ向きに運動する点電荷 q" />

2) $\varphi(x,y,z)$ はスカラー関数，$\boldsymbol A(x,y,z)$ はベクトル関数で

$$
\begin{aligned}
\boldsymbol A(x,y,z)&=A_x(x,y,z)\boldsymbol i\\
&\quad+A_y(x,y,z)\boldsymbol j\\
&\quad+A_z(x,y,z)\boldsymbol k
\end{aligned}
$$

と表されるとする。このとき，

$$
\operatorname{rot}(\varphi\boldsymbol A)
=\operatorname{grad}(\varphi)\times\boldsymbol A+\varphi\operatorname{rot}(\boldsymbol A)
$$

が成立することを，$x$ 成分について示せ。

### 题目描述

设直角坐标系中沿 $x,y,z$ 轴方向的单位向量分别为 $\boldsymbol i,\boldsymbol j,\boldsymbol k$，回答下列问题。

1) 如图 2.1，无限长直导线中通有电流 $I$。点电荷 $q$ 在距导线 $r$ 处以速度 $\boldsymbol v$ 做匀速直线运动，运动方向平行于导线，与电流方向相同。设真空磁导率为 $\mu_0$，回答下列问题。

a) 求距导线 $r$ 处产生的磁场强度的大小。

b) 求点电荷所受力的大小。

c) 在答题纸上用箭头标出点电荷所受的力 $\boldsymbol F$ 和磁通密度 $\boldsymbol B$ 的方向。

2) 设 $\varphi(x,y,z)$ 是标量函数，$\boldsymbol A(x,y,z)$ 是向量函数，且可写成

$$
\begin{aligned}
\boldsymbol A(x,y,z)&=A_x(x,y,z)\boldsymbol i\\
&\quad+A_y(x,y,z)\boldsymbol j\\
&\quad+A_z(x,y,z)\boldsymbol k.
\end{aligned}
$$

就 $x$ 分量证明下式成立。

$$
\operatorname{rot}(\varphi\boldsymbol A)
=\operatorname{grad}(\varphi)\times\boldsymbol A+\varphi\operatorname{rot}(\boldsymbol A).
$$

## **Kai**

### 1)

#### a)

導線を中心とする半径 $r$ の円周上では，磁界の大きさ $H$ は一定である。アンペールの法則より $2\pi rH=I$ だから，

$$
H=\frac{I}{2\pi r}.
$$

#### b)

$\boldsymbol v$ と $\boldsymbol B$ は垂直で，$B=\mu_0 H$ である。$v=|\boldsymbol v|$ とすると，ローレンツ力の大きさは

$$
|\boldsymbol F|=|q|vB=\frac{\mu_0 I|q|v}{2\pi r}.
$$

#### c)

右ねじの法則より，$\boldsymbol B$ は紙面の奥向き（$\otimes$）である。$\boldsymbol F=q\boldsymbol v\times\boldsymbol B$ より，$q>0$ なら導線に向かい，$q<0$ なら導線から遠ざかる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_200508_electromagnetism_2_answer.svg" width="550" alt="磁束密度は紙面の奥向き。正電荷は導線に向かい、負電荷は導線から離れる向きに力を受ける" />

### 2)

$\partial_y=\partial/\partial y,\ \partial_z=\partial/\partial z$ と書く。積の微分を使うと，

$$
\begin{aligned}
[\operatorname{rot}(\varphi\boldsymbol A)]_x
&=\partial_y(\varphi A_z)-\partial_z(\varphi A_y)\\
&=(\partial_y\varphi)A_z-(\partial_z\varphi)A_y\\
&\quad+\varphi(\partial_y A_z-\partial_z A_y)\\
&=[\operatorname{grad}(\varphi)\times\boldsymbol A]_x\\
&\quad+\varphi[\operatorname{rot}(\boldsymbol A)]_x.
\end{aligned}
$$

よって両辺の $x$ 成分は等しい。

## **Reference**

- 東京工業大学 電気電子工学専攻・電子物理工学専攻 大学院修士課程入試問題（2005年8月17日実施）電磁気学（午後）第2問（PDF 3ページ）
