---
sidebar_label: "2017年度 想定問題 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Metal-Oxide-Semiconductor-Field-Effect-Transistor-Bias-and-Small-Signal-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の問に答えよ。ただし，$v_{\mathrm{in}},v_{\mathrm{out}},v_{\mathrm{gs}}$ は小信号電圧を示し，$V_{\mathrm{in}},V_{\mathrm{out}},V_{\mathrm{DD}}$ は大信号電圧（バイアス成分）を示す。$R$ は抵抗値，$L$ はインダクタンス，$C$ はキャパシタンスとする。ただし，図 3.1 と図 3.2 の回路で用いている MOSFET の小信号等価回路は，電圧制御電流源のみからなる図 3.3 の回路で表される。ここで，$g_m$ は MOSFET のトランスコンダクタンスとする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electrical_circuit_3_fig3_1_3_3.png" width="720" alt="図3.1-3.3 増幅器，発振器およびMOSFETの小信号等価回路" />

1) 図 3.1 に示す増幅器の小信号等価回路を図示せよ。

2) 問 1) で求めた小信号等価回路を用いて，電圧利得を表す伝達関数 $A_1(j\omega)\ ( = v_{\mathrm{out}}/v_{\mathrm{in}})$ を求めよ。ただし，$\omega$ は角周波数とする。

3) 図 3.2 に示す発振器について，点 X に対する開ループ利得 $A_2(j\omega)$ を求めよ。

4) 問 3) の結果から，図 3.2 の回路が発振するための位相条件 $(\mathrm{Im}[A_2(j\omega)]=0)$ を用いて，発振周波数 $f_0$ を求めよ。

5) 問 4) の結果と，図 3.2 の回路が発振するための利得条件 $(\mathrm{Re}[A_2(j\omega)]>1)$ を用いて，$g_m$ が満たすべき条件を不等式により示せ。

### 题目描述

回答下列问题。$v_{\mathrm{in}},v_{\mathrm{out}},v_{\mathrm{gs}}$ 表示小信号电压，$V_{\mathrm{in}},V_{\mathrm{out}},V_{\mathrm{DD}}$ 表示大信号电压（偏置分量）。$R$ 为电阻，$L$ 为电感，$C$ 为电容。图 3.1 和图 3.2 中 MOSFET 的小信号等效电路如图 3.3，仅由压控电流源构成。$g_m$ 为 MOSFET 的跨导。

1) 画出图 3.1 放大器的小信号等效电路。

2) 利用 1) 所求的小信号等效电路，求电压增益传递函数 $A_1(j\omega)=v_{\mathrm{out}}/v_{\mathrm{in}}$。$\omega$ 为角频率。

3) 对图 3.2 的振荡器，求从 X 点断环时的开环增益 $A_2(j\omega)$。

4) 根据 3) 的结果和图 3.2 电路的振荡相位条件 $\mathrm{Im}[A_2(j\omega)]=0$，求振荡频率 $f_0$。

5) 利用 4) 的结果和图 3.2 电路的振荡增益条件 $\mathrm{Re}[A_2(j\omega)]>1$，以不等式表示 $g_m$ 须满足的条件。

## **Kai**

### 1)

直流電源は交流的に接地し，MOSFET を図 3.3 の電流源に置き換える。ソースは接地されているから $v_{\mathrm{gs}}=v_{\mathrm{in}}$。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electrical_circuit_3_answer.svg" width="540" alt="増幅器の小信号等価回路" />

### 2)

ドレインから見た負荷を $Z$ とおくと，

$$
Z=\frac{R+j\omega L}{1-\omega^2LC+j\omega CR},\qquad A_1(j\omega)=-g_m Z.
$$

### 3)

同じ増幅器を 2 段通るので，$A_2(j\omega)=A_1(j\omega)^2=g_m^2Z^2$。

### 4)

$R>0$ なので $\operatorname{Re}Z>0$。したがって $Z^2$ が実数になるには $\operatorname{Im}Z=0$ であればよい。

$$
\operatorname{Im}\frac1Z=\omega C-\frac{\omega L}{R^2+\omega^2L^2}=0.
$$

$\omega>0$ より

$$
f_0=\frac1{2\pi}\sqrt{\frac1{LC}-\frac{R^2}{L^2}}\qquad(L>R^2C).
$$

### 5)

このとき $Z=L/(RC)$。よって $g_m^2L^2/(R^2C^2)>1$ から $\displaystyle g_m>\frac{RC}{L}$。

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 9 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=9)
