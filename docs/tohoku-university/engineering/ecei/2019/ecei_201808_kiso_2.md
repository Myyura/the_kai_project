---
sidebar_label: "2018年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
  - Mathematics.Differential-Equations.Laplace-Transform
---

# 東北大学 工学研究科 電気・情報系 2018年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a), Fig. 2(b) に示す回路について以下の問に答えよ。電圧源の角周波数は $\omega$ である。また、分布定数線路は無損失で、長さ、特性インピーダンス、位相定数をそれぞれ $L,R_0,\beta$ とする。

(a) Fig. 2(a) に示すフェーザ電圧 $E_{\rm oc}$ を求めよ。

(b) Fig. 2(a) の $E_{\rm oc}$ を用いて Fig. 2(b) に示すフェーザ電圧 $V_R$ を表せ。

(c) Fig. 2(a) の $E_{\rm oc}$ を用いて Fig. 2(b) に示す抵抗 $R$ で消費される電力を表せ。

(d) Fig. 2(a) の $E_{\rm oc}$ を用いて、問 (1)(b) で求めたフェーザ電圧 $V_R$ に対応する瞬時電圧 $v_R(t)=\operatorname{Re}(\sqrt2 V_Re^{j\omega t})$ を表せ。ここで、$E_{\rm oc}$ は実数とする。

(2) Fig. 2(c) に示す回路において、$e_1(t)=\{\sqrt2 E_1\cos(\omega_1t)\}u_{-1}(t)$ とする。ここで、$u_{-1}(t)$ は単位ステップ関数である。時刻 $t=0$ におけるキャパシタ $C_1$ の電荷をゼロとする。$t>0$ における $v_{R1}(t)$ を求めよ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2019/ecei_201808_kiso_2.png)

### 题目描述

(1) 图 2(a)、(b) 中电源角频率为 $\omega$，无损传输线的长度、特性阻抗和相位常数分别为 $L,R_0,\beta$。

(a) 求图 2(a) 的电压相量 $E_{\rm oc}$。

(b) 用图 2(a) 的 $E_{\rm oc}$ 表示图 2(b) 的电压相量 $V_R$。

(c) 用 $E_{\rm oc}$ 表示图 2(b) 中电阻 $R$ 消耗的功率。

(d) 设 $E_{\rm oc}$ 为实数，用它表示 (b) 中 $V_R$ 对应的瞬时电压 $v_R(t)=\operatorname{Re}(\sqrt2 V_Re^{j\omega t})$。

(2) 图 2(c) 中 $e_1(t)=\{\sqrt2 E_1\cos(\omega_1t)\}u_{-1}(t)$，其中 $u_{-1}(t)$ 为单位阶跃函数。$t=0$ 时电容 $C_1$ 的电荷为零。求 $t>0$ 时的 $v_{R1}(t)$。

## **Kai**

### (1)

(a) 電源側は整合しているから、送り出す進行波は $E/2$。開放端の反射係数は $1$ なので、$E_{\rm oc}=Ee^{-j\beta L}$。

(b) 電源を短絡すると、負荷側から見た線路のインピーダンスは $R_0$。$X=1/(\omega C),\ D=R_0+R$ とおくと、分圧より

$$
V_R=\frac{R}{D-jX}E_{\rm oc}.
$$

(c) 実効値を用いて $P=|V_R|^2/R=R|E_{\rm oc}|^2/(D^2+X^2)$。

(d) $V_R$ の位相の進みを入れると

$$
v_R(t)=\frac{\sqrt2 RE_{\rm oc}}{\sqrt{D^2+X^2}}\cos\left(\omega t+\tan^{-1}\frac XD\right).
$$

### (2)

$a=1/(R_1C_1)$ とおく。ラプラス変換して分圧を使えば

$$
V_{R1}(s)=\frac{s}{s+a}\frac{\sqrt2 E_1s}{s^2+\omega_1^2}.
$$

部分分数に分けて逆変換する。

$$
\begin{aligned}v_{R1}(t)=\frac{\sqrt2 E_1}{a^2+\omega_1^2}\big[&a^2e^{-at}+\omega_1^2\cos\omega_1t\\&-a\omega_1\sin\omega_1t\big].\end{aligned}
$$

$t=0^+$ で $\sqrt2 E_1$ となり、初期電荷がないことと合う。

## **Reference**

- [東北大学 入試問題（PDF 4–5 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201808kiso.pdf#page=4)
