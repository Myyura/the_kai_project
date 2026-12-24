---
sidebar_label: "平成25年 電気回路4"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Metal-Oxide-Semiconductor-Field-Effect-Transistor-Bias-and-Small-Signal-Analysis
  - Electrical-Electronic.Control-Theory.Bode-Plot-and-Stability-Margins
---
# 東京工業大学 電気電子系 平成25年 電気回路4

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

MOSFET を用いた増幅器の周波数特性について，以下の問に答えよ。ただし，$v_{\rm in},v_{\rm out},v_{\rm gs}$ は小信号電圧を示し，$V_{\rm out},V_{\rm DD},V_{\rm G}$ は大信号電圧（バイアス成分）を示す。また，$R_1,R_2$ は抵抗値を示す。

1) 図 4.1 の増幅器の小信号等価回路を図示せよ。ただし，MOSFET の小信号等価回路として電圧制御電流源とキャパシタからなる図 4.2 の回路を用いよ。$g_m$ は MOSFET のトランスコンダクタンスを示す。$C_{\rm gs}$ は MOSFET のゲート容量とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_4_fig4_1_4_2.png" width="435" alt="図4.1-4.2 ソース入力の増幅器と等価回路" />

2) 問 1) で求めた小信号等価回路を用いて，電圧利得を表す伝達関数 $G(j\omega)\ (=v_{\rm out}/v_{\rm in})$ を求めよ。ただし，$\omega$ は角周波数とする。

3) 問 2) で求めた伝達関数 $G(j\omega)$ から低域利得 $A_0$ を求めよ。

4) 問 2) で求めた伝達関数 $G(j\omega)$ は，周波数が高くなると電圧利得が低下する。電圧利得が，低域利得より 3 dB 低くなる角周波数を遮断角周波数と定義する。遮断角周波数 $\omega_0$ を求めよ。

5) 問 2) で求めた伝達関数 $G(j\omega)$ について，骨格ボード（ボーデ）線図を用い，利得と位相の周波数特性を図示せよ。ただし，図には，低域利得 $A_0$，遮断角周波数 $\omega_0$，遮断角周波数 $\omega_0$ における位相の値を記入せよ。

### 题目描述

回答关于 MOSFET 放大器频率特性的下列问题。$v_{\rm in},v_{\rm out},v_{\rm gs}$ 为小信号电压，$V_{\rm out},V_{\rm DD},V_{\rm G}$ 为大信号电压（偏置分量），$R_1,R_2$ 为电阻。

1) 画出图 4.1 放大器的小信号等效电路。MOSFET 采用图 4.2 由压控电流源和电容构成的模型。$g_m$ 为跨导，$C_{\rm gs}$ 为栅极电容。

2) 用 1) 的等效电路求电压增益传递函数 $G(j\omega)=v_{\rm out}/v_{\rm in}$。$\omega$ 为角频率。

3) 由 2) 的传递函数 $G(j\omega)$ 求低频增益 $A_0$。

4) 2) 所求 $G(j\omega)$ 的电压增益随频率升高而下降。定义比低频增益低 3 dB 时的角频率为截止角频率。求截止角频率 $\omega_0$。

5) 用渐近波特图表示 2) 中 $G(j\omega)$ 的增益、相位频率特性。标出低频增益 $A_0$、截止角频率 $\omega_0$ 及此时的相位。

## **Kai**

### 1)

直流電源を短絡すると，ゲートは $R_1$，ドレインは $R_2$ を通して接地される。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_4_answer.svg" width="540" alt="ソース入力の小信号等価回路" />

### 2)

電圧の向きに注意して分圧すると $v_{\rm gs}=-v_{\rm in}/(1+j\omega R_1C_{\rm gs})$。$v_{\rm out}=-g_mR_2v_{\rm gs}$ だから，

$$
G(j\omega)=\frac{g_mR_2}{1+j\omega R_1C_{\rm gs}}.
$$

### 3)

$\omega=0$ を代入して $A_0=g_mR_2$。

### 4)

$|G|=A_0/\sqrt{1+\omega^2R_1^2C_{\rm gs}^2}$。通常の半電力点をとると $\omega_0=1/(R_1C_{\rm gs})$。厳密に $3.00$ dB とすれば，この値に $\sqrt{10^{3/10}-1}$ を掛ける。

### 5)

利得は $\omega_0$ まで一定，その後は $-20$ dB/dec。位相は $-\tan^{-1}(\omega/\omega_0)$ で，$\omega_0$ では $-45^\circ$。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_4_answer_bode.svg" width="540" alt="ボード線図" />

## **Reference**

- 東京工業大学 電気回路4（問題用紙）
