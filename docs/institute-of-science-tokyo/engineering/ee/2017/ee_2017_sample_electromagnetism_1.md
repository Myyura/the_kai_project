---
sidebar_label: "2017年度 想定問題 電磁気学1"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Gauss-Law
  - Physics.Electromagnetism.Coaxial-Capacitor-and-Line
  - Physics.Electromagnetism.Dielectrics-and-Boundary-Conditions
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電磁気学1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 1.1 のように，長さ $\ell$，半径 $a$ の円柱状の内部導体と，厚さを無視できる長さ $\ell$，半径 $c$ の円筒状外部導体がある。内外の導体の中心軸は一致している。$r=b$ を境界として 2 種類の一様な誘電体で導体間を満たし，内側層と外側層の誘電率をそれぞれ $\varepsilon_1,\varepsilon_2$ とする。

ただし，$r$ は中心軸から半径方向外向きを正とする。また，真空の誘電率は $\varepsilon_0$ とする。内側の導体に $+Q$，外側の導体に $-Q$ の電荷を与えた。以下の問に答えよ。ただし，$\ell$ は $c$ に比べて十分に長く，端部効果は無視する。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electromagnetism_1_fig1_1.png" width="599" alt="図1.1 二層の誘電体をもつ同軸円筒" />

1) $a\le r\le c$ における電束密度の大きさを求めよ。

2) $a<r<b,\ b<r<c$ における電界の大きさをそれぞれ求めよ。

3) 内外の導体間の電位差を求めよ。

4) 内外の導体間の静電容量を求めよ。

5) 2 つの誘電体の境界に生じる分極電荷を求めよ。

### 题目描述

如图 1.1，圆柱形内导体长 $\ell$、半径为 $a$，厚度可忽略的圆筒形外导体长 $\ell$、半径为 $c$。内外导体同轴，两导体间以 $r=b$ 为界填充两种均匀电介质，内外层的介电常数分别为 $\varepsilon_1,\varepsilon_2$。

设 $r$ 从中心轴沿径向向外为正，真空介电常数为 $\varepsilon_0$。内外导体的电荷分别为 $+Q,-Q$。设 $\ell$ 远大于 $c$，忽略边缘效应，回答下列问题。

1) 求 $a\le r\le c$ 处电位移的大小。

2) 分别求 $a<r<b$ 和 $b<r<c$ 处电场的大小。

3) 求内外导体间的电势差。

4) 求内外导体间的电容。

5) 求两种电介质分界面上产生的极化电荷。

## **Kai**

### 1)

半径 $r$，長さ $\ell$ の同軸円筒にガウスの法則を使うと $2\pi r\ell D=Q$。よって $D=Q/(2\pi r\ell)$。

### 2)

誘電体の境界に自由電荷はないので，$D$ の法線成分は連続する。$E=D/\varepsilon$ より

$$
E(r)=\begin{cases}Q/(2\pi\varepsilon_1 r\ell)&(a<r<b),\\Q/(2\pi\varepsilon_2 r\ell)&(b<r<c).\end{cases}
$$

### 3)

内側の電位から外側の電位を引くと

$$
V=\int_a^c E(r)\,dr=\frac{Q}{2\pi\ell}\left(\frac1{\varepsilon_1}\log\frac ba+\frac1{\varepsilon_2}\log\frac cb\right).
$$

### 4)

$$
C=\frac QV=\frac{2\pi\ell}{\dfrac1{\varepsilon_1}\log\dfrac ba+\dfrac1{\varepsilon_2}\log\dfrac cb}.
$$

### 5)

$P=D-\varepsilon_0E$ とし，両層の表面電荷を足す。境界では内側の層の外向き法線が $+r$ 方向，外側の層では $-r$ 方向なので

$$
Q_p=2\pi b\ell[P_1(b)-P_2(b)]=Q\varepsilon_0\left(\frac1{\varepsilon_2}-\frac1{\varepsilon_1}\right).
$$

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 11 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=11)
