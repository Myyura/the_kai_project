---
sidebar_label: "平成26年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---
# 東京工業大学 電気電子系 平成26年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 2.1 の回路について以下の問に答えよ。インダクタを $L$，キャパシタを $C_1$ および $C_2$ とし，時間を $t$ として電流 $i(t)$ および電圧 $v_1(t),v_2(t)$ の正方向を図 2.1 のように定義する。時刻 $t=0$ でスイッチ S をオンした。$v_1(0)=E\ (E>0),\ v_2(0)=0$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_2_fig2_1.png" width="254" alt="図2.1 二つのキャパシタとインダクタの直列回路" />

1) 電流 $i(t)$ の振動角周波数 $\omega$ を求めよ。

2) 電流 $i(t)$ を $\omega$ を使って表せ。

3) キャパシタ $C_2$ の電圧 $v_2(t)$ の最大値を求めよ。

### 题目描述

对图 2.1 的电路回答下列问题。设电感为 $L$，电容为 $C_1,C_2$，时间为 $t$，电流 $i(t)$ 和电压 $v_1(t),v_2(t)$ 的正方向如图。$t=0$ 时闭合开关 S。设 $v_1(0)=E\ (E>0),\ v_2(0)=0$。

1) 求电流 $i(t)$ 的振荡角频率 $\omega$。

2) 用 $\omega$ 表示电流 $i(t)$。

3) 求电容 $C_2$ 的电压 $v_2(t)$ 的最大值。

## **Kai**

### 1)

初期電流は $0$ なので，ラプラス変換すると

$$
I(s)=\frac{E/s}{sL+1/(sC_1)+1/(sC_2)}=\frac{E/L}{s^2+\omega^2}.
$$

よって $\displaystyle\omega=\sqrt{\frac1{LC_1}+\frac1{LC_2}}$。

### 2)

逆変換して $\displaystyle i(t)=\frac E{\omega L}\sin\omega t$。

### 3)

$V_2(s)=I(s)/(sC_2)$ を逆変換すると，

$$
v_2(t)=\frac{E}{\omega^2LC_2}(1-\cos\omega t).
$$

$\cos\omega t=-1$ で最大となり，最大値は $\displaystyle\frac{2E}{\omega^2LC_2}=\frac{2EC_1}{C_1+C_2}$。

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
