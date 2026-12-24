---
sidebar_label: "2013年8月実施 電磁気学2"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Magnetic-Dipole-Vector-Potential
  - Physics.Electromagnetism.Magnetization-and-Bound-Currents
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Surface-Current-Boundary-Condition
---

# 東京工業大学 電気電子工学専攻・電子物理工学専攻 2013年8月実施 電磁気学2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(A) 図 2.1 に示すように，半径 $a$ の微小円形電流ループが極座標の原点におかれている。直流電流 $I$ が反時計回りに流れているとき，原点から十分離れた距離 $r$ にある観測点につくるベクトルポテンシャル $\boldsymbol A$ を求めたい。ただし，$a/r\ll 1$ としてよい。なお，ベクトルポテンシャルは以下のように定義する。

$$
\boldsymbol A(r,\theta,\phi)=\frac{\mu_0 I}{4\pi}\oint_C\frac{d\boldsymbol l}{R}
$$

ここで，$\mu_0$ は真空の透磁率，$C$ は電流ループ，$R$ はループ上 $\left(a,\dfrac{\pi}{2},\phi'\right)$ の線素ベクトル $d\boldsymbol l$ と観測点 $\mathrm P(r,\theta,\phi)$ の距離である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_201308_electromagnetism_2_fig2_1.png" width="325" alt="図2.1 円形電流ループ上の線素と観測点 P の位置関係" />

1) $\boldsymbol A$ の 3 成分 $A_r,A_\theta,A_\phi$ のうち，$A_r$ と $A_\theta$ がそれぞれ 0 となる理由を説明せよ。

2) $R$ を求めよ。

3) $A_\phi$ を求めよ。ただし，$R$ に関しては，$x\ll 1$ に対し，$x$ の 2 乗以上は無視し，$\dfrac{1}{\sqrt{1+x}}\simeq 1-\dfrac12 x$ と近似してよい。

(B) 図 2.2 に示すように，長さ $l$ の柱状の常磁性体を考える。いま，外部コイルに流れる電流 $I$ によって，磁束密度が一様に磁性体中に生じている。磁性体内では，電流 $J_m$，面積 $S_0$ の微小電流ループが断面内で $N$ 個，長さ方向に $L$ 個，規則的に配列されており，すべての微小電流ループの磁気双極子モーメント $\boldsymbol m$ の向きが揃っているとする。なお，真空の透磁率を $\mu_0$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_201308_electromagnetism_2_fig2_2.png" width="455" alt="図2.2 外部コイル，常磁性体内の微小電流ループ，積分路 C の向き" />

4) 1 個の微小電流ループの磁気双極子モーメントの大きさ $m$ を示せ。

5) 磁化を，単位体積あたりの磁気双極子モーメントの合計（ベクトル和）と定義する。常磁性体内での磁化の大きさを求めよ。

6) アンペアの法則を図 2.2 に示すループ $C$ に適用する。ループ $C$ は磁性体内で長さ方向に平行にとる。この場合のループ $C$ 上での磁束密度ベクトルの線積分の値を求めよ。

(C) 透磁率 $\mu_0$ の空間に一様な磁束密度 $\boldsymbol B_0$ がある。図 2.3 に示すように，半径 $b$，透磁率 $\mu$ の常磁性体球を置いたときの球の内外の磁束密度を求めたい。ただし，$\mu>\mu_0$ とする。

球の外部は，球の中央に $\boldsymbol B_0$ の向きに置いた磁気双極子モーメント $\boldsymbol m$ が作る磁束密度と $\boldsymbol B_0$ の和であると仮定し，球の内部は，$\boldsymbol B_0$ と同じ向きの一様な磁束密度 $\boldsymbol B_1$ と仮定する。なお，磁気双極子モーメント $\boldsymbol m$ が作る磁束密度は，図 2.4 に示す極座標系において以下で与えられる。

$$
\begin{cases}
r\text{方向} & B_r=\dfrac{\mu_0 m\cos\theta}{2\pi r^3}\\[6pt]
\theta\text{方向} & B_\theta=\dfrac{\mu_0 m\sin\theta}{4\pi r^3}
\end{cases}
$$

ここで，$m$ は磁気双極子モーメントの大きさである。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_201308_electromagnetism_2_fig2_3_4.png" width="575" alt="図2.3 常磁性体球の表面上の点 P と図2.4 磁気双極子を原点とする極座標" />

7) 図 2.3 に示すように角度 $\theta$ における球表面上の点 P での磁束密度と磁界の境界条件を導け。

8) 磁束密度 $\boldsymbol B_1$ および磁気双極子モーメント $\boldsymbol m$ の大きさを求めよ。

### 题目描述

(A) 如图 2.1，在球坐标系的原点放置一个半径为 $a$ 的微小圆形电流环。直流电流 $I$ 沿逆时针方向流动。求它在距原点足够远、距离为 $r$ 的观测点处产生的磁矢势 $\boldsymbol A$。可认为 $a/r\ll 1$。磁矢势的定义如下。

$$
\boldsymbol A(r,\theta,\phi)=\frac{\mu_0 I}{4\pi}\oint_C\frac{d\boldsymbol l}{R}
$$

其中，$\mu_0$ 为真空磁导率，$C$ 为电流环，$R$ 为环上 $\left(a,\dfrac{\pi}{2},\phi'\right)$ 处的线元 $d\boldsymbol l$ 到观测点 $\mathrm P(r,\theta,\phi)$ 的距离。

1) 在 $\boldsymbol A$ 的三个分量 $A_r,A_\theta,A_\phi$ 中，说明 $A_r$ 和 $A_\theta$ 分别为 0 的原因。

2) 求 $R$。

3) 求 $A_\phi$。计算含 $R$ 的式子时，对于 $x\ll 1$，可忽略 $x$ 的二次及以上各项，采用近似式 $\dfrac{1}{\sqrt{1+x}}\simeq 1-\dfrac12 x$。

(B) 如图 2.2，考虑长度为 $l$ 的柱状顺磁体。外部线圈中流过的电流 $I$ 在顺磁体内产生均匀的磁通密度。顺磁体内规则排列着电流为 $J_m$、面积为 $S_0$ 的微小电流环，每个横截面上有 $N$ 个，沿长度方向有 $L$ 层。设所有微小电流环的磁偶极矩 $\boldsymbol m$ 方向一致。真空磁导率为 $\mu_0$。

4) 写出一个微小电流环的磁偶极矩大小 $m$。

5) 将磁化强度定义为单位体积内磁偶极矩的总和（矢量和）。求顺磁体内部磁化强度的大小。

6) 对图 2.2 中的回路 $C$ 应用安培环路定律。回路 $C$ 在顺磁体内部的部分与其长度方向平行。求磁通密度矢量沿回路 $C$ 的线积分。

(C) 在磁导率为 $\mu_0$ 的空间中有均匀磁通密度 $\boldsymbol B_0$。如图 2.3，放入一个半径为 $b$、磁导率为 $\mu$ 的顺磁球，求球内外的磁通密度。设 $\mu>\mu_0$。

设球外的磁通密度为 $\boldsymbol B_0$ 与球心处沿 $\boldsymbol B_0$ 方向放置的磁偶极矩 $\boldsymbol m$ 所产生的磁通密度之和，球内为与 $\boldsymbol B_0$ 同向的均匀磁通密度 $\boldsymbol B_1$。在图 2.4 所示的球坐标系中，磁偶极矩 $\boldsymbol m$ 产生的磁通密度如下。

$$
\begin{cases}
r\text{方向} & B_r=\dfrac{\mu_0 m\cos\theta}{2\pi r^3}\\[6pt]
\theta\text{方向} & B_\theta=\dfrac{\mu_0 m\sin\theta}{4\pi r^3}
\end{cases}
$$

其中 $m$ 是磁偶极矩的大小。

7) 如图 2.3，推导球面上角度为 $\theta$ 的点 P 处磁通密度和磁场强度的边界条件。

8) 求磁通密度 $\boldsymbol B_1$ 及磁偶极矩 $\boldsymbol m$ 的大小。

## **Kai**

### (A)

#### 1)

$z$ 軸と観測点 P を含む平面を考える。この面に関して対称な 2 つの線素は P までの距離が等しく，面内の成分は逆向きで打ち消し合う。$r$ 方向も $\theta$ 方向もこの面内にあるので，$A_r=A_\theta=0$。

#### 2)

$u=\phi'-\phi$ とおく。観測点の $xy$ 平面への射影は原点から $r\sin\theta$ の位置にあるので

$$
\begin{aligned}
R^2&=(r\sin\theta)^2+(r\cos\theta)^2\\
&\quad+a^2-2ar\sin\theta\cos u,\\
R&=\sqrt{r^2+a^2-2ar\sin\theta\cos u}.
\end{aligned}
$$

#### 3)

線素を P での $\phi$ 方向に射影すると $d\boldsymbol l\cdot\boldsymbol e_\phi=a\cos u\,du$。また，$a/r$ の 1 次までとれば

$$
\frac1R\simeq\frac1r\left(1+\frac ar\sin\theta\cos u\right).
$$

1 周すると $\cos u$ の積分は 0 で，$\cos^2u$ の積分は $\pi$ だから

$$
\begin{aligned}
A_\phi&\simeq\frac{\mu_0 Ia}{4\pi r}\int_0^{2\pi}
\left(\cos u+\frac ar\sin\theta\cos^2u\right)du\\
&=\frac{\mu_0 Ia^2}{4r^2}\sin\theta.
\end{aligned}
$$

### (B)

#### 4)

電流とループの面積の積なので $m=J_m S_0$。

#### 5)

柱の断面積を $S$ とする。$NL$ 個の磁気双極子モーメントが同じ向きなので，その和を体積 $Sl$ で割ると

$$
M=\frac{NLm}{Sl}=\frac{NLJ_m S_0}{Sl}.
$$

各ループが断面をすき間なく分けると仮定すれば，$S=NS_0$ より $M=LJ_m/l$ となる。

#### 6)

図の向きに $C$ を回ると，外部コイルの電流と 1 回鎖交するので $\oint_C\boldsymbol H\cdot d\boldsymbol l=I$。磁性体の中では進む向きと磁化の向きが同じで，外では磁化は 0 である。したがって

$$
\begin{aligned}
\oint_C\boldsymbol B\cdot d\boldsymbol l
&=\mu_0\oint_C(\boldsymbol H+\boldsymbol M)\cdot d\boldsymbol l\\
&=\mu_0(I+Ml)\\
&=\mu_0\left(I+\frac{NLJ_m S_0}{S}\right).
\end{aligned}
$$

$S=NS_0$ とすれば $\mu_0(I+LJ_m)$ となる。

### (C)

#### 7)

球面をまたぐ薄い円柱に磁束に関するガウスの法則を使うと，$B_r$ は連続する。また，自由表面電流がないので，球面をまたぐ細い長方形にアンペアの法則を使うと $H_\theta$ も連続する。

一様磁場の $\theta$ 成分は $-B\sin\theta$ なので，$r=b$ で

$$
\begin{aligned}
B_1\cos\theta
&=\left(B_0+\frac{\mu_0m}{2\pi b^3}\right)\cos\theta,\\
-\frac{B_1}{\mu}\sin\theta
&=\left(-\frac{B_0}{\mu_0}+\frac{m}{4\pi b^3}\right)\sin\theta.
\end{aligned}
$$

#### 8)

上の 2 式はどの $\theta$ でも成り立つ。$x=m/(4\pi b^3)$ とおくと

$$
B_1=B_0+2\mu_0x,\qquad
B_1=\frac{\mu}{\mu_0}B_0-\mu x.
$$

よって $(\mu+2\mu_0)x=(\mu/\mu_0-1)B_0$ となるので

$$
B_1=\frac{3\mu B_0}{\mu+2\mu_0},\qquad
m=\frac{4\pi b^3B_0}{\mu_0}\frac{\mu-\mu_0}{\mu+2\mu_0}.
$$

## **Reference**

- 東京工業大学 電気電子工学専攻・電子物理工学専攻 大学院修士課程入試問題（2013年8月21日実施）電磁気学（午後2）第2問（PDF 4–6ページ）
