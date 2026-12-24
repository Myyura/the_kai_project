---
sidebar_label: "2017年度 想定問題 電磁気学3"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Conduction-and-Displacement-Current
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Electromagnetic-Induction-and-Inductance
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電磁気学3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 3.1 のように，真空中に半径 $a$ の 2 つの円板状電極が間隔 $d$ で対置するキャパシタがあり，交流電圧が時間 $t$ の関数 $v(t)=V_0\sin\omega t$ として印加されている。円板状電極間の下側の電極から $d/2$ の位置で中心軸から径方向に距離 $r$ の位置を通る円を K とし，この円上にある点を P とする。2 つの円板状電極と円 K は互いに平行である。

点 P に微小面積 $\Delta S$ を持つ起電力検出用のコイル（1 回巻）を設置する。このコイル面の法線方向は円 K の周方向を向くものとする。簡単のため，このコイル自身やコイルに発生する起電力によって，電磁界や電束は影響を受けないものとし，キャパシタの端部効果は無視する。真空の誘電率および透磁率はそれぞれ $\varepsilon_0,\mu_0$ とする。以下の問に答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electromagnetism_3_fig3_1.png" width="613" alt="図3.1 円板状電極と検出コイル" />

1) 導線を流れる電流 $i(t)$ を求めよ。

2) キャパシタ内部に点 P がある場合 $(0\le r<a)$ の点 P における電束密度の大きさ $D(t)$ を求めよ。

3) 以下の場合の点 P における磁界の大きさ $H$ を $r$ と $t$ の関数 $H(r,t)$ として表せ。

a) キャパシタ内部に点 P がある場合 $(0\le r<a)$

b) キャパシタ外部に点 P がある場合 $(a\le r)$

4) キャパシタ外部に点 P がある場合 $(a\le r)$，電磁誘導によりコイルに生じる起電力の大きさ $E$ を $r$ と $t$ の関数 $E(r,t)$ として表せ。

### 题目描述

如图 3.1，真空中两个半径为 $a$、间距为 $d$ 的相对圆盘电极构成电容器，施加随时间 $t$ 变化的交流电压 $v(t)=V_0\sin\omega t$。在距下侧电极 $d/2$ 处，取距中心轴径向距离为 $r$ 的圆 K，圆上一点为 P。两个电极与圆 K 互相平行。

在 P 处放置面积为 $\Delta S$ 的微小单匝线圈以检测电动势，线圈平面的法线沿圆 K 的切向。为简单起见，设线圈本身及其产生的电动势不影响电磁场及电通量，忽略电容器的边缘效应。真空介电常数和磁导率分别为 $\varepsilon_0,\mu_0$。回答下列问题。

1) 求流过导线的电流 $i(t)$。

2) 点 P 位于电容器内部 $(0\le r<a)$ 时，求该点电位移的大小 $D(t)$。

3) 在下列情况下，将点 P 处磁场强度的大小 $H$ 表示为 $r$ 和 $t$ 的函数 $H(r,t)$。

a) 点 P 在电容器内部 $(0\le r<a)$。

b) 点 P 在电容器外部 $(a\le r)$。

4) 点 P 在电容器外部 $(a\le r)$ 时，将电磁感应在线圈中产生的电动势的大小 $E$ 表示为 $r$ 和 $t$ 的函数 $E(r,t)$。

## **Kai**

### 1)

$C=\varepsilon_0\pi a^2/d$ より $i(t)=C\,dv/dt=\dfrac{\varepsilon_0\pi a^2\omega V_0}d\cos\omega t$。

### 2)

上の電極から下に向かう成分は $D_z=\varepsilon_0 v(t)/d$。よって大きさは $D(t)=\varepsilon_0V_0|\sin\omega t|/d$。

### 3)

変位電流密度は $J_d=\partial D_z/\partial t=(\varepsilon_0\omega V_0/d)\cos\omega t$。円 K の内側を通る変位電流の大きさを $2\pi r$ で割ると

$$
H(r,t)=\frac{\varepsilon_0\omega V_0}{2d}|\cos\omega t|\begin{cases}r&(0\le r<a),\\a^2/r&(a\le r).\end{cases}
$$

### 4)

コイルの法線と磁界は平行なので，磁束は符号を含めて $\Phi=\mu_0\Delta S\,J_d a^2/(2r)$。したがって

$$
E(r,t)=\left|-\frac{d\Phi}{dt}\right|=\frac{\mu_0\varepsilon_0\omega^2V_0a^2\Delta S}{2dr}|\sin\omega t|.
$$

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 13 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=13)
