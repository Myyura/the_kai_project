---
sidebar_label: "2005年8月実施 電磁気学3"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Electromagnetic-Induction-and-Inductance
  - Physics.Electromagnetism.Rotating-Conductor-Motional-Electromotive-Force
  - Electrical-Electronic.Circuits.Mutual-Inductance
---

# 東京工業大学 電気電子工学専攻・電子物理工学専攻 2005年8月実施 電磁気学3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

単位長さの巻数 $n$ の十分長いソレノイドに電流 $I$ を流すことより，ソレノイドの内部に一様な磁界 $\boldsymbol H$ が誘起されている。このソレノイドの内部に，図 3.1 に示すように面積 $S$ で巻数 1 の円形のコイルをおいた。コイルは完全導体でできており，図 3.1 のように $x$-$x'$ を回転軸として自由に回転できるものとする。また，コイルには抵抗 $R$ が接続されており，この部分は磁界の影響を受けないものとする。このとき，以下の問に答えよ。ただし，真空の透磁率を $\mu_0$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_200508_electromagnetism_3_fig3_1.png" width="734" alt="図3.1 円形コイルと磁束密度との関係、および抵抗 R を接続した円形コイルの正面図" />

1) ソレノイドに流す電流 $I$ と内部に誘起される磁界の大きさ $H=|\boldsymbol H|$ との関係を求めよ。

2) コイル面の法線方向と磁界がなす角を $\theta$ として，コイルに鎖交する磁束を $\mu_0,H,S,\theta$ を用いて表せ。

3) ソレノイドとコイルの相互インダクタンスを求めよ。

4) 次にコイルを角速度 $\omega$ で回転させた。このとき，コイルに誘起される電圧を求めよ。1) で用いた磁界の大きさの記号 $H$ を用いて解答して良い。

5) コイルが $\theta=0$ から半回転（$\theta=\pi$）するまでに流れる電流の $\theta$ に対する平均値を求めよ。ただし，回転の角速度は十分小さくて自己インダクタンスの効果は無視できるものとする。また，1) で用いた磁界の大きさの記号 $H$ を用いて解答して良い。

### 题目描述

在单位长度匝数为 $n$ 的足够长的螺线管中通入电流 $I$，在其内部产生均匀磁场 $\boldsymbol H$。如图 3.1，在螺线管内部放置一个面积为 $S$ 的单匝圆形线圈。线圈由理想导体制成，可以如图 3.1 所示绕 $x$-$x'$ 轴自由转动。线圈还接有一个电阻 $R$，电阻部分不受磁场影响。设真空磁导率为 $\mu_0$，回答下列问题。

1) 求螺线管中流过的电流 $I$ 与其内部产生的磁场强度大小 $H=|\boldsymbol H|$ 之间的关系。

2) 设线圈平面的法线与磁场的夹角为 $\theta$，用 $\mu_0,H,S,\theta$ 表示与线圈交链的磁通量。

3) 求螺线管与线圈之间的互感。

4) 接着让线圈以角速度 $\omega$ 转动。求此时线圈中产生的感应电压。可以使用第 1) 问中表示磁场强度大小的符号 $H$ 作答。

5) 求线圈从 $\theta=0$ 转过半圈（$\theta=\pi$）期间，流过线圈的电流关于 $\theta$ 的平均值。假设转动角速度足够小，可以忽略自感的影响。也可以使用第 1) 问中表示磁场强度大小的符号 $H$ 作答。

## **Kai**

### 1)

ソレノイドは十分長いので，外部の磁界は無視できる。内部と外部を通る長方形の経路をとる。軸に平行な辺の長さを $\ell$ とすると，この経路を貫く電流は $n\ell I$ である。アンペールの法則より

$$
H\ell=n\ell I,\qquad H=nI.
$$

### 2)

磁束密度は $B=\mu_0 H$ で，コイル面に垂直な成分は $B\cos\theta$ である。したがって

$$
\Phi=BS\cos\theta=\mu_0 HS\cos\theta.
$$

### 3)

コイルは 1 巻なので，$\Phi=MI$ より

$$
M=\frac{\Phi}{I}=\mu_0 nS\cos\theta.
$$

### 4)

問 2) の法線の向きに右ねじが進むときの回転方向を正とする。$I$ は一定で，$d\theta/dt=\omega$ だから，ファラデーの法則より

$$
e=-\frac{d\Phi}{dt}
=\mu_0 HS\omega\sin\theta.
$$

$\theta=0$ のときを $t=0$ とすれば，$e(t)=\mu_0 HS\omega\sin(\omega t)$ となる。

### 5)

自己インダクタンスを無視できるので，$i=e/R$ である。したがって半回転の平均は

$$
\begin{aligned}
\bar i&=\frac1\pi\int_0^\pi i(\theta)\,d\theta\\
&=\frac{\mu_0 HS\omega}{\pi R}\int_0^\pi\sin\theta\,d\theta
=\frac{2\mu_0 HS\omega}{\pi R}.
\end{aligned}
$$

## **Reference**

- 東京工業大学 電気電子工学専攻・電子物理工学専攻 大学院修士課程入試問題（2005年8月17日実施）電磁気学（午後）第3問（PDF 4ページ）
