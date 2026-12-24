---
sidebar_label: "2025年度入試 回路理論 問題2"
tags:
  - Waseda-University
  - Mathematics.Differential-Equations.Laplace-Transform
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2025年度入試 回路理論 問題2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

以下で与えられる $F(s)$ について、その逆ラプラス変換を求めよ。

1) $F(s)=\dfrac1{s^3+3s^2+2s}$

2) $F(s)=\dfrac{s^2+6s+6}{s^3+4s^2+5s+2}$

### 2

図の回路でスイッチを 1 の端子に接続し、十分時間が経過してからスイッチを 2 の端子に接続した。スイッチを開いた時刻を $t=0$ とする。$t\ge0$ における電荷 $q(t)$ と電流 $i(t)$ を求めよ。

![設問 2 の回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2025/eb_2025_circuit_2_1.png)

### 3

図の回路でスイッチを閉じ、十分時間が経過した後にスイッチを開いた。スイッチを開いた時刻を $t=0$ とする。$t\ge0$ における電荷 $q(t)$ と電流 $i(t)$ を求めよ。

![設問 3 の回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2025/eb_2025_circuit_2_2.png)

### 题目描述

#### 1

求以下 $F(s)$ 的拉普拉斯逆变换。

1) $F(s)=1/(s^3+3s^2+2s)$。

2) $F(s)=(s^2+6s+6)/(s^3+4s^2+5s+2)$。

#### 2

图中开关接端子 1 足够久后，改接端子 2。将从端子 1 断开的时刻记为 $t=0$，求 $t\ge0$ 时的电荷 $q(t)$ 和电流 $i(t)$。

#### 3

图中开关闭合足够久后断开。将断开时刻记为 $t=0$，求 $t\ge0$ 时的电荷 $q(t)$ 和电流 $i(t)$。

## **Kai**

### 1

1) 分母は $s(s+1)(s+2)$。各極の因子を掛け、その極での値をとれば

$$
F(s)=\frac1{2s}-\frac1{s+1}+\frac1{2(s+2)}.
$$

よって $f(t)=\tfrac12-e^{-t}+\tfrac12e^{-2t}$（$t\ge0$）。

2) 分母は $(s+1)^2(s+2)$。$G(s)=(s+1)^2F(s)$ とおけば $G(-1)=1,\ G'(-1)=3$ なので

$$
F(s)=\frac1{(s+1)^2}+\frac3{s+1}-\frac2{s+2}.
$$

よって $f(t)=(t+3)e^{-t}-2e^{-2t}$（$t\ge0$）。

### 2

切替え前は分圧より $v_C=1/2\,\mathrm V$、$q(0)=2v_C=1\,\mathrm C$。端子 2 に切り替えると $1\,\Omega$ の抵抗 2 本が並列になるので $\tau=(1/2)\cdot2=1\,\mathrm s$。

$$
q(t)=e^{-t}\,\mathrm C,\qquad i(t)=q'(t)=-e^{-t}\,\mathrm A.
$$

### 3

定常状態でコイルは短絡、コンデンサは開放だから $v_C(0)=3(1\parallel2)=2\,\mathrm V$。コイルの電流は下向きに $1\,\mathrm A$ なので、図の向きでは $q(0)=1,\ i(0)=-1$。開放後は

$$
q''+2q'+2q=0,\qquad i=q'.
$$

特性根が $-1\pm j$ なので、初期条件を入れると

$$
q(t)=e^{-t}\cos t\,\mathrm C,\qquad i(t)=-e^{-t}(\cos t+\sin t)\,\mathrm A.
$$

## **Reference**

- [早稲田大学 入試問題（PDF 7 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2024/08/53_M_denki_2024_September2025_April_ippan_senmon.pdf#page=7)
- [早稲田大学 回路理論の訂正](https://www.waseda.jp/inst/admission/assets/uploads/2024/08/53_M_denki_2024_September2025_April_ippan_senmon.pdf#page=1)
