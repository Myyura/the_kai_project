---
sidebar_label: "平成25年 電磁気学2"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Electromagnetic-Induction-and-Inductance
---
# 東京工業大学 電気電子系 平成25年 電磁気学2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 2.1 のような構造のギャップを持った磁性体を考える。磁性体の断面は半径 $r$ の円形であり，磁性体の長さ（平均磁路長）は $\ell$ とする。透磁率は $\mu_1$ である。ギャップ部分の透磁率は真空の透磁率 $\mu_0$ とする。また磁性体にはコイルが巻かれており，その巻数は $N$ とする。$\ell$ は $r$ より十分大きく，また $\mu_1\gg\mu_0$ であるため，磁性体断面内の磁界は一様と考え，円外の磁界は 0（ゼロ）と考えてよい。ギャップ長 $g$ は $r$ と比べて十分小さく，ギャップ内においても磁束は磁性体と同じ断面を通るとしてよい。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electromagnetism_2_fig2_1.png" width="242" alt="図2.1 ギャップをもつ磁性体" />

1) コイルに直流電流 $I$ を流した時のギャップ内の磁束密度を求めよ。

2) コイルの自己インダクタンスを求めよ。

図 2.1 のギャップに，図 2.2 のように厚さ $g$ の直方体の磁性体をはめ込んだ。直方体の厚さ方向以外の二辺は $g$ より十分大きい。この直方体の磁性体の透磁率は $\mu_2$ であり，$\mu_1\gg\mu_2\gg\mu_0$ である。ギャップ部が半分まで埋まったときの様子を図 2.1 および図 2.2 の視点アからながめて図 2.3 に示す。コイルに直流電流 $I$ を流した。図 2.3 の斜線で示したギャップ内の磁界 $H_M$ は一様，円外の磁界は 0（ゼロ）と考える。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electromagnetism_2_fig2_2_2_3.png" width="221" alt="図2.2-2.3 ギャップの半分を埋めたとき" />

3) ギャップ内での磁性体が埋まった部分の磁束密度 $B_2$ および磁性体が埋まっていない部分での磁束密度 $B_0$ を，$H_M$ を用いて表せ。

4) 透磁率 $\mu_1$ 内での磁束密度 $B_1$ は一様と考えてよいとする。磁束の総数は変わらないことから，磁束密度 $B_1$ を $H_M$ を用いて表せ。

5) アンペアの法則より $H_M$ とコイルに流れる直流電流 $I$ の関係を表せ。

### 题目描述

考虑图 2.1 所示带气隙的磁性材料。截面为半径 $r$ 的圆，磁性材料长度（平均磁路长度）为 $\ell$，磁导率为 $\mu_1$。气隙磁导率为真空磁导率 $\mu_0$。线圈匝数为 $N$。由于 $\ell$ 远大于 $r$ 且 $\mu_1\gg\mu_0$，可认为圆截面内磁场均匀，圆外为零。气隙长度 $g$ 远小于 $r$，故气隙中磁通也通过与磁性材料相同的截面。

1) 求线圈通以直流电流 $I$ 时气隙内的磁感应强度。

2) 求线圈的自感。

如图 2.2，在气隙中插入厚度为 $g$ 的长方体磁性材料，其余两边远大于 $g$。其磁导率为 $\mu_2$，且 $\mu_1\gg\mu_2\gg\mu_0$。图 2.3 为从图 2.1 和图 2.2 的视点ア观察到的气隙填满一半的情形。线圈通以直流电流 $I$。设图 2.3 斜线区域内的磁场强度 $H_M$ 均匀，圆外磁场为零。

3) 用 $H_M$ 表示气隙中磁性材料填充部分和未填充部分的磁感应强度 $B_2,B_0$。

4) 设磁导率为 $\mu_1$ 的材料内部磁感应强度 $B_1$ 均匀。由总磁通量不变，用 $H_M$ 表示 $B_1$。

5) 根据安培定律给出 $H_M$ 与线圈直流电流 $I$ 的关系。

## **Kai**

### 1)

磁束が通る断面積は同じなので，磁性体内とギャップ内の磁束密度は等しい。アンペアの法則より

$$
\frac B{\mu_1}\ell+\frac B{\mu_0}g=NI,\qquad B=\frac{NI}{\ell/\mu_1+g/\mu_0}.
$$

### 2)

$$
L=\frac{N\pi r^2 B}{I}=\frac{N^2\pi r^2}{\ell/\mu_1+g/\mu_0}.
$$

### 3)

$B_2=\mu_2 H_M$，$B_0=\mu_0H_M$。

### 4)

断面積は半分ずつだから，$\displaystyle B_1=\frac{B_2+B_0}{2}=\frac{\mu_2+\mu_0}{2}H_M$。

### 5)

$gH_M+\ell B_1/\mu_1=NI$ に 4) を代入して

$$
H_M=\frac{NI}{g+\dfrac{\mu_2+\mu_0}{2\mu_1}\ell}.
$$

## **Reference**

- 東京工業大学 電磁気学2（問題用紙）
