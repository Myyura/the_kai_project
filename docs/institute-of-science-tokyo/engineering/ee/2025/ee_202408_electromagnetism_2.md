---
sidebar_label: "2024年8月実施 電磁気学2"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Poynting-Theorem
  - Physics.Electromagnetism.Superposition-Principle
---
# 東京工業大学 工学院 電気電子系 2024年8月実施 電磁気学2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

半径 $a$ の無限に長い円柱状導体に，定常直流電流 $I_0$ が流れている。導体の中心軸を $z$ 軸に取り， $z$ 軸の正の向きに電流が流れている。 $x,y,z$ 軸がこの順で右手系をなすよう，図 2.1 のように直交座標を取る。また円柱座標 $(r,\theta,z)$ を図 2.1 に併せて示したように採用する。導体の透磁率は真空中の透磁率 $\mu _0$ に等しいとし，電流密度は導体内で一様とする。この場合に生じる磁束密度について考察する。(150 点)

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electromagnetism_2_fig2_1.png" width="348" alt="図2.1 円柱導体と点P" />

1) 導体の中心軸から距離 $r$ の点において，円柱座標系で磁束密度 $\boldsymbol B=(B_r,B_\theta,B_z)$ を表す。 $B_r$ 及び $B_z$ はゼロである。一方， $B_\theta$ について，以下の①，②の２つの場合についてそれぞれ求め， $I_0,\mu _0,r,a$ のうち必要なものを用いて表せ。

① $r\ge a$ の場合

② $r<a$ の場合

2) 次に，導体外部の点 $P(x,y,0)(\sqrt {x^2+y^2}>a)$ における磁束密度 $\boldsymbol B$ の

① $x$ 成分 $B_x$

② $y$ 成分 $B_y$ をそれぞれ求め， $x,y,I_0,\mu _0,a$ のうち必要なものを用いて表せ。

3) 導体表面から流出するポインティングベクトルと，電力消費の関係を考察する。

① 導体の比抵抗を $\eta$ とするとき，導体の単位長さあたりの電力消費を求め， $I_0,\mu _0,\eta,a$ のうち必要なものを用いて表せ。

② 導体表面におけるポインティングベクトル $\boldsymbol N=(N_r,N_\theta,N_z)$ を求め， $I_0,\mu _0,\eta,a$ のうち必要なものを用いて表せ。

③ ②で求めた導体表面のポインティングベクトルの $r$ 成分 $N_r$ を， $z$ 方向の単位長さ当たりの側面で積分すると，問 3) ①で求めた単位長さあたりの電力消費と等しくなることを示せ。

4) 次に問 1) ～ 問 3) とは条件を変えて，太さの無視できる 2 本の長い直線導体を，図 2.2 のように $(x,y,z)=(d,0,0)$ および $(x,y,z)=(-d,0,0)$ を通るように $z$ 軸に平行に配置し，それぞれ $z$ 軸の正の向き，負の向きに $I_0$ の電流を流す。 導体から十分離れており (すなわち $\sqrt {x^2+y^2}=r\gg d$)，かつ $|x^2-y^2|\gg d^2$ の条件を満たす点 $Q(x,y,0)$ において，以下の物理量を求め， $r,\theta,I_0,\mu _0,d$ のうち必要なものを用いて表せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electromagnetism_2_fig2_2.png" width="371" alt="図2.2 逆向きの電流が流れる2本の導体" />

① 磁束密度 $\boldsymbol B$ の $x$ 成分 $B_x$

② 磁束密度 $\boldsymbol B$ の $y$ 成分 $B_y$

③ 磁束密度 $\boldsymbol B$ の絶対値 $|\boldsymbol B|$

### 题目描述

半径为 $a$ 的无限长圆柱导体中有恒定直流电流 $I_0$。以中心轴为 $z$ 轴，电流沿 $z$ 轴正向。如图 2.1，取 $x,y,z$ 依次构成右手系的直角坐标系和图示圆柱坐标 $(r,\theta,z)$。导体磁导率等于真空磁导率 $\mu_0$，导体内电流密度均匀。考虑此时产生的磁感应强度。（150 分）

1) 在距中心轴 $r$ 的点，以圆柱坐标表示磁感应强度 $\boldsymbol B=(B_r,B_\theta,B_z)$。已知 $B_r,B_z$ 均为零。分别求下列两种情形的 $B_\theta$，从 $I_0,\mu_0,r,a$ 中选用必要的量表示。

① $r\ge a$ 时。

② $r<a$ 时。

2) 对导体外的点 $\mathrm P(x,y,0)$，其中 $\sqrt{x^2+y^2}>a$，分别求磁感应强度 $\boldsymbol B$ 的

① $x$ 分量 $B_x$，

② $y$ 分量 $B_y$，从 $x,y,I_0,\mu_0,a$ 中选用必要的量表示。

3) 考察从导体表面流出的坡印廷向量与消耗功率的关系。

① 设导体电阻率为 $\eta$，求单位长度消耗的功率，从 $I_0,\mu_0,\eta,a$ 中选用必要的量表示。

② 求导体表面的坡印廷向量 $\boldsymbol N=(N_r,N_\theta,N_z)$，从 $I_0,\mu_0,\eta,a$ 中选用必要的量表示。

③ 证明将②中导体表面坡印廷向量的径向分量 $N_r$ 在 $z$ 方向单位长度的侧面上积分，结果与 3) ① 中每单位长度消耗的功率相等。

4) 改变 1)～3) 的条件。如图 2.2，两根粗细可忽略的长直导体平行于 $z$ 轴，分别通过 $(d,0,0)$、$(-d,0,0)$，且电流 $I_0$ 分别沿 $z$ 轴正向和负向。在远离导体（即 $\sqrt{x^2+y^2}=r\gg d$）且满足 $|x^2-y^2|\gg d^2$ 的点 $\mathrm Q(x,y,0)$ 求下列各量，从 $r,\theta,I_0,\mu_0,d$ 中选用必要的量表示。

① 磁感应强度的 $x$ 分量 $B_x$。

② 磁感应强度的 $y$ 分量 $B_y$。

③ 磁感应强度的大小 $|\boldsymbol B|$。

## **Kai**

### 1)

半径 $r$ の円内の電流は，外側では $I_0$，内側では $I_0r^2/a^2$。アンペールの法則から

$$
B_\theta=\begin{cases}\dfrac{\mu_0 I_0}{2\pi r}&(r\ge a),\\[4pt]\dfrac{\mu_0 I_0r}{2\pi a^2}&(r<a).\end{cases}
$$

### 2)

向きは $\boldsymbol e_z\times(x,y,0)=(-y,x,0)$ の向きである。長さを $1$ に直して 1) の大きさを掛けると，

$$
B_x=-\frac{\mu_0 I_0y}{2\pi(x^2+y^2)},\qquad B_y=\frac{\mu_0 I_0x}{2\pi(x^2+y^2)}.
$$

### 3)

① 単位長さの抵抗は $\eta/(\pi a^2)$ だから，$\displaystyle P=\frac{\eta I_0^2}{\pi a^2}$。

② 表面では $E_z=\eta I_0/(\pi a^2)$，$H_\theta=I_0/(2\pi a)$。よって

$$
\boldsymbol N=\boldsymbol E\times\boldsymbol H=\left(-\frac{\eta I_0^2}{2\pi^2a^3},0,0\right).
$$

③ エネルギーは内向きに流れる。外向きを正とした積分は $\int N_r\,dS=2\pi a N_r=-P$ であり，流入する電力 $-\int N_r\,dS$ が消費電力 $P$ に等しい。

### 4)

$r_\pm^2=(x\mp d)^2+y^2$，$K=\mu_0 I_0/(2\pi)$ とおく。2) で原点をずらし，負の向きの電流には負号をつけると，

$$
\begin{aligned}(B_x,B_y)&=K\left[\frac{(-y,x-d)}{r_+^2}+\frac{(y,-x-d)}{r_-^2}\right]\\&=\frac{2Kd}{r_+^2r_-^2}(-2xy,x^2-y^2-d^2).\end{aligned}
$$

$r_+^2r_-^2\simeq r^4$，$x^2-y^2-d^2\simeq x^2-y^2$ とし，$x=r\cos\theta,\ y=r\sin\theta$ を代入する。

$$
\begin{aligned}B_x&\simeq-\frac{\mu_0I_0d}{\pi r^2}\sin2\theta,\\B_y&\simeq\frac{\mu_0I_0d}{\pi r^2}\cos2\theta,\\|\boldsymbol B|&\simeq\frac{\mu_0I_0d}{\pi r^2}.\end{aligned}
$$

## **Reference**

- [東京工業大学 電気電子系 2024年実施問題（PDF 7-8 ページ）](https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=exam_ee_20248&key=7d4ffaea867353b8da9f3d54be53f080.pdf&pageId=3186&prevId=&type=1#page=7)
