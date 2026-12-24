---
sidebar_label: "平成18年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
---
# 東京工業大学 電気電子系 平成18年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

CR 受動回路に関する以下の問に答えよ。

1) 図 2.1 の回路について以下の問に答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_2_fig2_1.png" width="367" alt="図2.1 CR受動回路" />

a) $V_{\rm out}/V_{\rm in}$ を複素数を用いて示せ。ただし，入力信号の角周波数を $\omega$ とする。

b) a) において実部と虚部が等しくなるときの周波数を $f_c$ とする。$f_c$ を回路定数により表せ。

c) 入力信号の周波数を $f$ として，$f\gg f_c$ のとき，$f$ が 2 倍になると $|V_{\rm out}/V_{\rm in}|$ は何 dB 変化するかを式を用いて説明せよ。

d) $C=1\ \mathrm{\mu F},\ R=1\ \mathrm{k\Omega}$ の時，$f$（横軸）と $|V_{\rm out}/V_{\rm in}|$ [dB]（縦軸）の関係をグラフにして，その概形を示せ。周波数軸は対数軸として，$f_c$ の位置も示すこと。

2) 図 2.2 に示すウィーンブリッジに関して，以下の問に答えよ。ただし，G は検流計を表すものとし，平衡とは検流計には電流が流れない状態のことをいう。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_2_fig2_2.png" width="317" alt="図2.2 ウィーンブリッジ" />

a) 平衡時の角周波数 $\omega$ を図 2.2 の回路定数を用いて表せ。計算過程も示すこと。

b) 平衡時の $R_1/R_2$ を他の定数を用いて表せ。計算過程も示すこと。

c) $C_3=C_4,\ R_3=R_4$ の時，平衡時の $Z_3$（$R_3$ と $C_3$ を並列に接続したインピーダンス）を流れる電流 $I_3$ に対する電圧 $V_3$ の位相は何度になるかを理由と共に示せ。

d) c) の時，$R_1$ 両端の電圧 $V_1$ に対する $Z_4$ の両端の電圧 $V_4$ の位相は何度になるかを理由と共に示せ。

### 题目描述

回答下列关于 CR 无源电路的问题。

1) 针对图 2.1 的电路回答下列问题。

a) 用复数表示 $V_{\rm out}/V_{\rm in}$。设输入信号的角频率为 $\omega$。

b) 将 a) 中实部与虚部相等时的频率记为 $f_c$。用电路参数表示 $f_c$。

c) 设输入信号频率为 $f$。当 $f\gg f_c$ 时，用公式说明频率变为原来的两倍，$|V_{\rm out}/V_{\rm in}|$ 改变多少 dB。

d) 当 $C=1\ \mathrm{\mu F},\ R=1\ \mathrm{k\Omega}$ 时，以 $f$ 为横轴、$|V_{\rm out}/V_{\rm in}|$ [dB] 为纵轴画出曲线概形。频率轴采用对数刻度，并标出 $f_c$ 的位置。

2) 针对图 2.2 所示的文氏电桥回答下列问题。G 表示检流计，平衡指无电流通过检流计的状态。

a) 用图 2.2 中的电路参数表示平衡时的角频率 $\omega$，写出计算过程。

b) 用其他参数表示平衡时的 $R_1/R_2$，写出计算过程。

c) 若 $C_3=C_4,\ R_3=R_4$，求平衡时电压 $V_3$ 相对于流过 $Z_3$（$R_3$ 和 $C_3$ 并联的阻抗）的电流 $I_3$ 的相位角，并说明理由。

d) 在 c) 的条件下，求 $Z_4$ 两端的电压 $V_4$ 相对于 $R_1$ 两端的电压 $V_1$ 的相位角，并说明理由。

## **Kai**

### 1)

a) 分圧より

$$
H=\frac{V_{\rm out}}{V_{\rm in}}=\frac{1/(j\omega C)}{R+1/(j\omega C)}=\frac{1-j\omega RC}{1+(\omega RC)^2}.
$$

b) $e^{j\omega t}$ の表記では虚部が負なので，実部と虚部の大きさを等しくする。$2\pi f_cRC=1$ より $f_c=1/(2\pi RC)$。

c) $|H|=1/\sqrt{1+(f/f_c)^2}\simeq f_c/f$ だから，周波数が 2 倍になると $20\log_{10}(1/2)\simeq-6.02\ \mathrm{dB}$ だけ変わる。

d) $f_c\simeq159\ \mathrm{Hz}$。この点で約 $-3\ \mathrm{dB}$ となり，高域では 1 桁ごとに約 20 dB 下がる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2006/ee_2006_electrical_circuit_2_answer.svg" width="540" alt="CR回路の利得と遮断周波数" />

### 2)

a) 平衡時は $R_1Z_3=R_2Z_4$ なので，$\tau_k=R_kC_k$ とおくと

$$
\frac{R_1}{R_2}=\frac{Z_4}{Z_3}=\frac{(1+j\omega\tau_3)(1+j\omega\tau_4)}{j\omega C_4R_3}.
$$

左辺は実数だから $1-\omega^2\tau_3\tau_4=0$。よって $\omega=1/\sqrt{R_3R_4C_3C_4}$。

b) 残った実部から $R_1/R_2=(\tau_3+\tau_4)/(C_4R_3)=C_3/C_4+R_4/R_3$。

c) $\omega\tau_3=\omega\tau_4=1$ なので $V_3/I_3=R_3/(1+j)$。よって $V_3$ は $I_3$ より $45^\circ$ 遅れる。

d) $R_1$ と $Z_4$ の電流は同じで，$V_4/V_1=Z_4/R_1=R_4(1-j)/R_1$。よって $V_4$ は $V_1$ より $45^\circ$ 遅れる。

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
