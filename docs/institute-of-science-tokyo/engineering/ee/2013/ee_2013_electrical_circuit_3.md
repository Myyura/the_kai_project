---
sidebar_label: "平成25年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Metal-Oxide-Semiconductor-Field-Effect-Transistor-Bias-and-Small-Signal-Analysis
  - Electrical-Electronic.Circuits.Nodal-Analysis
---
# 東京工業大学 電気電子系 平成25年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

MOSFET を用いた増幅器について，以下の問に答えよ。ただし，$v_{\rm in},v_{\rm out},v_{\rm gs}$ は小信号電圧を示し，$V_{\rm in},V_{\rm out},V_{\rm DD}$ は大信号電圧（バイアス成分）を示す。$G_1,G_2,G_3$ はコンダクタンスを示す。

1) 図 3.1 の増幅器について，小信号源 $v_{\rm in}$ に対する小信号等価回路を図示せよ。ただし，MOSFET の小信号等価回路として電圧制御電流源 1 つからなる図 3.2 の回路を用いよ。$g_m$ は MOSFET のトランスコンダクタンスを示す。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_3_fig3_1_3_2.png" width="572" alt="図3.1-3.2 MOSFET増幅器と等価回路" />

2) 問 1) で求めた小信号等価回路を用いて，電圧利得 $A_v\ (=v_{\rm out}/v_{\rm in})$ を求めよ。

### 题目描述

回答下列 MOSFET 放大器的问题。$v_{\rm in},v_{\rm out},v_{\rm gs}$ 为小信号电压，$V_{\rm in},V_{\rm out},V_{\rm DD}$ 为大信号电压（偏置分量）。$G_1,G_2,G_3$ 为电导。

1) 对于图 3.1 的放大器，画出相对于小信号源 $v_{\rm in}$ 的小信号等效电路。MOSFET 采用图 3.2 中仅由一个压控电流源构成的小信号等效电路，$g_m$ 为跨导。

2) 用 1) 的等效电路求电压增益 $A_v=v_{\rm out}/v_{\rm in}$。

## **Kai**

### 1)

直流電源を短絡すると $v_{\rm gs}=v_{\rm in}$。ドレインから接地側に $g_m v_{\rm in}$ の電流が流れる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electrical_circuit_3_answer.svg" width="540" alt="ドレインから見たコンダクタンスと制御電流源" />

### 2)

ドレイン電圧を $v_d$ とする。ドレインから見た合成コンダクタンスを求め，出力側で分圧すると

$$
v_{\rm out}=\frac{-g_m v_{\rm in}}{G_1+G_2G_3/(G_2+G_3)}\frac{G_2}{G_2+G_3}.
$$

したがって $\displaystyle A_v=-\frac{g_m G_2}{G_1G_2+G_1G_3+G_2G_3}$。

別解として，節点方程式 $G_1v_d+G_3v_{\rm out}+g_mv_{\rm in}=0$ と $G_2(v_d-v_{\rm out})=G_3v_{\rm out}$ から $v_d$ を消してもよい。

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
