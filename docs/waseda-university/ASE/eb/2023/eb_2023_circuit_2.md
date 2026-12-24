---
sidebar_label: "2023年度入試 回路理論 問題2"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2023年度入試 回路理論 問題2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

次の RC 回路 (circuit) を考える。

![RC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_2_1.png)

電源電圧 (power supply voltage) $e(t)\,[\mathrm V]$ は次で与えられているものとする。

$$
e(t)=\begin{cases}0,&t<0,\\1/a,&0\le t<a,\\0,&a\le t.\end{cases}
$$

コンデンサ (capacitor) の初期電荷 (initial charge) は零 (zero) とする。

(1) $0\le t<a$ における回路方程式 (circuit equation) と，$a\le t$ における回路方程式を求めよ。

(2) $t\ge0$ におけるコンデンサの電圧 (current) $v(t)\,[\mathrm V]$ を求めよ。

(3) $a\to0$ とした場合におけるコンデンサの電圧 $v(t)\,[\mathrm V]$ を求めよ。

### 2

次の RLC 回路を考える。

![RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2023/eb_2023_circuit_2_2.png)

図の回路で $t=0$ でスイッチ (switch) を閉じる。コンデンサの初期電荷 $q(0)$ は $q(0)=q_0$ であるものとする。次の (1)～(3) の場合について，$t\ge0$ におけるコンデンサの電荷 $q(t)$ を求めよ。

(1) $L=1\,\mathrm H,\ R=2\,\Omega,\ C=1\,\mathrm F,\ q_0=1\,\mathrm C$

(2) $L=2\,\mathrm H,\ R=0\,\Omega,\ C=0.5\,\mathrm F,\ q_0=2\,\mathrm C$

(3) $L=2\,\mathrm H,\ R=4\,\Omega,\ C=0.1\,\mathrm F,\ q_0=2\,\mathrm C$

### 题目描述

#### 1

考虑图中的 RC 电路。电源电压 $e(t)\,[\mathrm V]$ 如下，电容的初始电荷为零。

$$
e(t)=\begin{cases}0,&t<0,\\1/a,&0\le t<a,\\0,&a\le t.\end{cases}
$$

(1) 分别写出 $0\le t<a$ 和 $a\le t$ 时的电路方程。

(2) 求 $t\ge0$ 时的电容电压 $v(t)\,[\mathrm V]$。

(3) 求 $a\to0$ 时的电容电压 $v(t)\,[\mathrm V]$。

#### 2

图中的 RLC 电路在 $t=0$ 闭合开关。电容的初始电荷为 $q(0)=q_0$。分别求以下三种情况下 $t\ge0$ 时的电容电荷 $q(t)$。

(1) $L=1\,\mathrm H,\ R=2\,\Omega,\ C=1\,\mathrm F,\ q_0=1\,\mathrm C$。

(2) $L=2\,\mathrm H,\ R=0\,\Omega,\ C=0.5\,\mathrm F,\ q_0=2\,\mathrm C$。

(3) $L=2\,\mathrm H,\ R=4\,\Omega,\ C=0.1\,\mathrm F,\ q_0=2\,\mathrm C$。

## **Kai**

### 1

(1) $R=C=1$ より $i=v'$。したがって $v'+v=1/a$（$0\le t<a$）、$v'+v=0$（$a\le t$）。

(2) $v(0)=0$、$t=a$ で電圧が連続であることを使うと

$$
v(t)=\begin{cases}(1-e^{-t})/a&0\le t<a,\\(1-e^{-a})e^{-(t-a)}/a&t\ge a.\end{cases}
$$

ラプラス変換でも $V(s)=(1-e^{-as})/[as(s+1)]$ となる。

(3) $t>0$ を固定すれば $(e^a-1)/a\to1$ より $v(t)\to e^{-t}\,\mathrm V$。右極限は $1\,\mathrm V$ だが、$t=0$ で先に値をとると常に $0$ である。

### 2

$i=q'$ とおく。$Li'+Ri+q/C=0$ より

$$
Li''+Ri'+i/C=0,\qquad i(0)=0,\quad i'(0)=-q_0/(LC).
$$

各場合で電流を求め、$q(t)=q_0+\int_0^t i(u)\,du$ に代入する。

(1) 特性根は重根 $-1$。$i=-te^{-t}$ より $q(t)=(1+t)e^{-t}\,\mathrm C$。

(2) 特性根は $\pm j$。$i=-2\sin t$ より $q(t)=2\cos t\,\mathrm C$。

(3) 特性根は $-1\pm2j$。$i=-5e^{-t}\sin 2t$ より

$$
q(t)=e^{-t}(2\cos 2t+\sin 2t)\,\mathrm C.
$$

## **Reference**

- [早稲田大学 入試問題（PDF 5 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2022/09/53_M_denki_2022_September2023_April_ippan_senmon.pdf#page=5)
