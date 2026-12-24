---
sidebar_label: "2024年8月実施 電磁気学1"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Electric-Potential-and-Field
  - Physics.Electromagnetism.Superposition-Principle
---
# 東京工業大学 工学院 電気電子系 2024年8月実施 電磁気学1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

真空中において，電荷量 $Q$ に帯電した円板 $A$ を考える。図1.1 のように，円板 $A$ の半径を $a$ とし，円板の中心から円板に垂直に $z$ 軸を定め，座標は円筒座標系 $(r,\theta,z)$ を用いる。円板は一様な面電荷密度で帯電しているものとし，円板の厚さは無視せよ。真空の誘電率を $\varepsilon _0$ として，以下の問に答えよ。ただし，答案用紙に指示がある場合は導出過程を示すこと。(150 点)

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electromagnetism_1_fig1_1.png" width="357" alt="図1.1 一様に帯電した円板A" />

1) 帯電した円板 $A$ の面電荷密度 $\sigma$ を， $Q$， $a$ などを用いて式で示せ。

2) 電荷量 $Q$ を一定とする条件の下で，円板 $A$ の半径 $a$ を無限に小さくする極限 $(a\to 0)$ では，円板 $A$ の作る電位は点電荷の作る電位と見なしてよい。この場合の $z$ 軸上の電位 $V(0,0,z)$ を， $z$ の正負で場合分けして式で示せ。ただし，無限遠 $(z\to \pm \infty )$ で電位 $V\to 0$ とする。

① $z>0$

② $z<0$

3) $a$ が正の有限値 $(a>0)$ のとき，円板 $A$ によって形成される $z$ 軸上の電位 $V(0,0,z)$ の表式を求めたい。

① 円板 $A$ 上の点 $(r,\theta,0)$ における微小面積素片を点電荷とみなすことにより，微小面積素片が $z$ 軸上の点 $(0,0,z)$ に作る電位 $dV$ を $\sigma$， $\varepsilon _0$ などを用いて式で示せ。

② $z\ge0$ では $V(0,0,z)$ は次の式で表されることを示せ。

$$
V(0,0,z)=\frac{\sigma}{2\varepsilon_0}(\sqrt{a^2+z^2}-z).\tag{1.1}
$$

ただし，無限遠 $(z\to\infty)$ で，電位 $V\to0$ とする。

③ $z<0$ における $V(0,0,z)$ を式で示せ。

4) $z$ 軸上 $(z\ge 0)$ における電界ベクトル $\boldsymbol E=(E_r,E_\theta,E_z)$ の各成分を， $\sigma$， $a$， $z$，および $\varepsilon _0$ を用いて式で示せ。

5) 図1.2 のように，点 $(0,0,d)$ を中心とし，電荷量 $-Q$ で一様に帯電した半径 $a$ の円板 $B$ を，円板 $A$ に平行に置いた。このとき， $z$ 軸上の範囲 $0\le z\le d$ における $V(0,0,z)$ を式で示せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electromagnetism_1_fig1_2.png" width="379" alt="図1.2 互いに平行な円板AとB" />

6) 図1.2 の配置において， $\sigma$ を一定に保つ条件の下で，円板 $A$ および円板 $B$ の半径 $a$ を同時に無限大にする極限 $(a\to \infty )$ を考える。そのとき， $z$ 軸上での円板間の電位差を $\Delta V=V(0,0,0)-V(0,0,d)$ と定義し，その極限値を，5)で求めた $V(0,0,z)$ の表式を用いて計算して式で示せ。

### 题目描述

考虑真空中电荷量为 $Q$ 的圆盘 A。如图 1.1，圆盘半径为 $a$，过圆心作垂直于圆盘的 $z$ 轴，采用圆柱坐标 $(r,\theta,z)$。假设面电荷密度均匀，忽略圆盘厚度。设真空介电常数为 $\varepsilon_0$，回答下列问题。答题纸有要求时须写出推导过程。（150 分）

1) 用 $Q,a$ 等表示圆盘 A 的面电荷密度 $\sigma$。

2) 保持 $Q$ 不变，令圆盘 A 的半径 $a\to0$，此时可将圆盘产生的电势视为点电荷的电势。按 $z$ 的正负分别写出 $z$ 轴上电势 $V(0,0,z)$。取 $z\to\pm\infty$ 时 $V\to0$。

① $z>0$

② $z<0$

3) 当 $a$ 为有限正值时，求圆盘 A 在 $z$ 轴上产生的电势 $V(0,0,z)$ 的表达式。

① 将圆盘 A 上 $(r,\theta,0)$ 处的微小面元视为点电荷，用 $\sigma,\varepsilon_0$ 等表示该面元在 $z$ 轴上的点 $(0,0,z)$ 产生的电势 $dV$。

② 证明 $z\ge0$ 时 $V(0,0,z)$ 可表示为下式。

$$
V(0,0,z)=\frac{\sigma}{2\varepsilon_0}(\sqrt{a^2+z^2}-z).\tag{1.1}
$$

取 $z\to\infty$ 时 $V\to0$。

③ 写出 $z<0$ 时的 $V(0,0,z)$。

4) 用 $\sigma,a,z,\varepsilon_0$ 表示 $z$ 轴上 $(z\ge0)$ 电场向量 $\boldsymbol E=(E_r,E_\theta,E_z)$ 的各分量。

5) 如图 1.2，将以 $(0,0,d)$ 为中心、带电量为 $-Q$、均匀带电的半径为 $a$ 的圆盘 B 与 A 平行放置。写出 $z$ 轴上 $0\le z\le d$ 范围内的 $V(0,0,z)$。

6) 对图 1.2 的配置，保持 $\sigma$ 不变，令圆盘 A、B 的半径 $a$ 同时趋于无穷。定义轴上两圆盘间的电势差为 $\Delta V=V(0,0,0)-V(0,0,d)$。利用 5) 所得的 $V(0,0,z)$ 计算并写出该电势差的极限。

## **Kai**

### 1)

面積は $\pi a^2$ だから，$\displaystyle\sigma=\frac{Q}{\pi a^2}$。

### 2)

原点からの距離は $|z|$ なので，

$$
V(0,0,z)=\begin{cases}\dfrac{Q}{4\pi\varepsilon_0 z}&(z>0),\\[4pt]-\dfrac{Q}{4\pi\varepsilon_0 z}&(z<0).\end{cases}
$$

### 3)

① 面素の電荷は $\sigma r\,dr\,d\theta$ であるから，

$$
dV=\frac{\sigma r\,dr\,d\theta}{4\pi\varepsilon_0\sqrt{r^2+z^2}}.
$$

② 円板全体で積分すると，

$$
\begin{aligned}V(0,0,z)&=\frac{\sigma}{4\pi\varepsilon_0}\int_0^{2\pi}d\theta\int_0^a\frac{r\,dr}{\sqrt{r^2+z^2}}\\&=\frac{\sigma}{2\varepsilon_0}\left(\sqrt{a^2+z^2}-|z|\right).\end{aligned}
$$

$z\ge0$ では $|z|=z$ なので式 (1.1) を得る。

③ $z<0$ では $\displaystyle V(0,0,z)=\frac{\sigma}{2\varepsilon_0}(\sqrt{a^2+z^2}+z)$。

### 4)

対称性から $E_r=E_\theta=0$。式 (1.1) を微分して，

$$
E_z=-\frac{\partial V}{\partial z}=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{a^2+z^2}}\right).
$$

$z=0$ では上側からの極限をとった。

### 5)

B の面電荷密度は $-\sigma$，点までの軸方向の距離は $d-z$ なので，

$$
\begin{aligned}V(0,0,z)&=V_A+V_B\\&=\frac{\sigma}{2\varepsilon_0}\left(\sqrt{a^2+z^2}-\sqrt{a^2+(d-z)^2}+d-2z\right).\end{aligned}
$$

### 6)

$z=0,d$ を代入し，根号の差を有理化すると，

$$
\begin{aligned}\Delta V&=\frac{\sigma}{\varepsilon_0}\left(a+d-\sqrt{a^2+d^2}\right)\\&=\frac{\sigma}{\varepsilon_0}\left(d-\frac{d^2}{a+\sqrt{a^2+d^2}}\right)\longrightarrow\frac{\sigma d}{\varepsilon_0}.\end{aligned}
$$

## **Reference**

- [東京工業大学 電気電子系 2024年実施問題（PDF 5-6 ページ）](https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=exam_ee_20248&key=7d4ffaea867353b8da9f3d54be53f080.pdf&pageId=3186&prevId=&type=1#page=5)
