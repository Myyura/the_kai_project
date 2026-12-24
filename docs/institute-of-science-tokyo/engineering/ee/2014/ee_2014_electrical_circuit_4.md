---
sidebar_label: "平成26年 電気回路4"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Circuits.Operational-Amplifier
---
# 東京工業大学 電気電子系 平成26年 電気回路4

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

演算増幅器を用いた回路について以下の問に答えよ。

1) 図 4.1 の回路の利得 $V_2/V_1$ を算出せよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_4_fig4_1.png" width="263" alt="図4.1 演算増幅器を用いたフィルタ" />

2) 低域の遮断周波数を $1$ kHz，高域の遮断周波数を $100$ kHz とし，最大利得が $40$ dB となるように $R_2,C_1,C_2$ の値を決定せよ。なお，$R_1=1$ kΩ とせよ。

3) $10$ Hz で波高値 $0.1$ V の三角波を入力した。入力波形，出力波形の概形を描け。

4) 図 4.2 の回路で $R_1$ は $R_2,R_3$ に比較して十分大きいと仮定せよ。入力電圧 $v_1$ を用いて出力電流 $i_0$ を求めよ。また，$i_0=-v_1/R\ (R=1\ \Omega)$ となる抵抗の条件を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_4_fig4_2.png" width="320" alt="図4.2 電圧電流変換回路" />

### 题目描述

回答下列有关运算放大器电路的问题。

1) 计算图 4.1 电路的增益 $V_2/V_1$。

2) 取 $R_1=1$ kΩ，确定 $R_2,C_1,C_2$，使下截止频率为 $1$ kHz，上截止频率为 $100$ kHz，最大增益为 $40$ dB。

3) 输入频率为 $10$ Hz、峰值为 $0.1$ V 的三角波，画出输入和输出波形的示意图。

4) 在图 4.2 的电路中，假设 $R_1$ 远大于 $R_2,R_3$。用输入电压 $v_1$ 表示输出电流 $i_0$，并求使 $i_0=-v_1/R\ (R=1\ \Omega)$ 成立的电阻条件。

## **Kai**

### 1)

入力側は直列，帰還側は並列なので，$s=j\omega$ として

$$
H(s)=-\frac{R_2/(1+sR_2C_2)}{R_1+1/(sC_1)}=-\frac{sR_2C_1}{(1+sR_1C_1)(1+sR_2C_2)}.
$$

### 2)

$a=1/(R_1C_1),\ b=1/(R_2C_2)$ とおく。分子・分母を $s$ で割ると，

$$
|H|=\frac{(R_2/R_1)b}{\sqrt{(a+b)^2+(\omega-ab/\omega)^2}}.
$$

最大値は $\omega=\sqrt{ab}$ のときの $100$。半電力点は $|\omega-ab/\omega|=a+b$ なので，下限と上限を $\omega_l,\omega_h$ とすれば，

$$
ab=\omega_l\omega_h,\qquad a+b=\omega_h-\omega_l.
$$

したがって $\{a,b\}=1000\pi\{99-\sqrt{9401},99+\sqrt{9401}\}$。小さい方を $a$ に選べば，

$$
\begin{aligned}C_1&=\frac1{R_1a}\simeq156\ \mathrm{nF},\\R_2&=100R_1\frac{a+b}{b}\simeq101\ \mathrm{k\Omega},\\C_2&=\frac1{R_2b}\simeq16.1\ \mathrm{pF}.\end{aligned}
$$

$a,b$ を入れ替えた組も条件を満たす。

### 3)

$10\ \mathrm{Hz}$ は低域の遮断周波数より十分低い。折れ点の近くを除けば $v_2\simeq-R_2 C_1\,dv_1/dt$ とみなせる。傾きは $\pm4\ \mathrm{V/s}$ なので，出力は約 $\mp0.063\ \mathrm V$ の矩形波になる。折れ点では急に切り替わらず少し丸くなる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_4_answer.svg" width="540" alt="三角波入力と反転微分波形" />

### 4)

演算増幅器の出力を $u$，負荷電圧を $v_3$ とする。仮想短絡から $(v_1+u)/2=v_3/2$。したがって

$$
i_0\simeq\frac{u-v_3}{R_2}=-\frac{v_1}{R_2}.
$$

よって $R_2=1\ \Omega$ とし，$R_1\gg R_2,R_3$ とすればよい。

## **Reference**

- 東京工業大学 電気回路4（問題用紙）
