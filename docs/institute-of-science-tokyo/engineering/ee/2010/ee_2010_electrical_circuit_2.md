---
sidebar_label: "平成22年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Mathematics.Fourier-Analysis.Fourier-Series
---
# 東京工業大学 電気電子系 平成22年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

1) 図 2.1 のような電圧 $v_1$ の三角波電源がある。電圧 $v_1$ は，最大値 $100$ V，周期 $T$ [s] で繰り返す三角波波形である。まず，図 2.2 のように三角波電源 $v_1$ を抵抗 $R$ に接続する。つぎに，図 2.3 のように電圧 $V_1$ の直流電圧源を抵抗 $R$ に接続する。図 2.2 の抵抗 $R$ の消費電力平均値と図 2.3 の抵抗 $R$ の消費電力が等しい場合，$V_1$ を $v_1$ の実効値という。三角波電源の電圧 $v_1$ の実効値 $V_1$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_2_fig2_1_2_3.png" width="424" alt="図2.1-2.3 三角波電圧と比較用の回路" />

2) 図 2.4 のような電流 $i$ を流す電流源がある。電流 $i$ の最大値は $10$ A である。まず，図 2.5 のように電流源を抵抗 $R$ に接続する。つぎに，図 2.6 のように電流 $I$ の直流電流源を抵抗 $R$ に接続する。図 2.5 の抵抗 $R$ の消費電力平均値と図 2.6 の抵抗 $R$ の消費電力が等しい場合，電流 $I$ を電流 $i$ の実効値という。電流 $i$ の実効値 $I$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_2_fig2_4_2_6.png" width="416" alt="図2.4-2.6 電流波形と比較用の回路" />

3) 図 2.7 は，図 2.1 に示した電圧 $v_1$ の三角波電源を未知の負荷 P に接続した回路である。図 2.8 のように，電圧 $v_1$ により負荷 P には最大値 $10$ A の電流 $i$ が流れた。負荷 P の消費電力平均値を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_2_fig2_7_2_8.png" width="603" alt="図2.7-2.8 負荷と電圧・電流波形" />

4) 図 2.1 の三角波電源の電圧 $v_1$ をフーリエ級数展開せよ。

5) 図 2.9 のように，電圧 $v_2$ および $v_3$ の二つの正弦波電圧源を直列に接続する。電圧 $v_2$ と $v_3$ の実効値を $V_2$ および $V_3$ とする。電圧 $v_2$ と $v_3$ の周波数と位相が一致している場合，合成電圧 $v_2+v_3$ の実効値は $|V_2+V_3|$ となることを導出せよ。また，$v_2$ と $v_3$ の周波数が異なる場合，合成電圧 $v_2+v_3$ の実効値は $\sqrt{V_2^2+V_3^2}$ となることを導出せよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electrical_circuit_2_fig2_9_2_10.png" width="417" alt="図2.9-2.10 二つの電源の直列接続" />

6) 図 2.10 のように，図 2.1 に示した電圧 $v_1$ の三角波電圧源と電圧 $v_2$ の正弦波電圧源を直列に接続する。正弦波電圧源の電圧 $v_2$ の振幅，周期，位相を自由に変えられると仮定し，抵抗 $R$ の消費電力を最小にする電圧 $v_2$ の式およびその理由を示せ。

### 题目描述

1) 图 2.1 的三角波电源电压 $v_1$ 峰值为 $100$ V，周期为 $T$ [s]。先如图 2.2 将该电源接到电阻 $R$，再如图 2.3 将电压为 $V_1$ 的直流电源接到 $R$。若图 2.2 中 $R$ 的平均功率与图 2.3 中 $R$ 的功率相等，则称 $V_1$ 为 $v_1$ 的有效值。求 $V_1$。

2) 电流源产生图 2.4 所示的电流 $i$，峰值为 $10$ A。先如图 2.5 将电流源接到电阻 $R$，再如图 2.6 将电流为 $I$ 的直流电流源接到 $R$。若图 2.5 中 $R$ 的平均功率与图 2.6 中 $R$ 的功率相等，则称 $I$ 为 $i$ 的有效值。求 $I$。

3) 图 2.7 将图 2.1 中电压为 $v_1$ 的三角波电源接到未知负载 P。如图 2.8，负载中流过峰值为 $10$ A 的电流 $i$。求负载的平均功率。

4) 将图 2.1 中的三角波电压 $v_1$ 展开为傅里叶级数。

5) 如图 2.9，串联电压为 $v_2,v_3$ 的正弦波电源，设有效值分别为 $V_2,V_3$。推导合成电压 $v_2+v_3$ 的有效值在频率、相位均相同时为 $|V_2+V_3|$，频率不同时为 $\sqrt{V_2^2+V_3^2}$。

6) 如图 2.10，将图 2.1 的三角波电压源 $v_1$ 与正弦波电压源 $v_2$ 串联。若可自由改变 $v_2$ 的振幅、周期和相位，写出使电阻 $R$ 消耗功率最小的 $v_2$，并说明理由。

## **Kai**

### 1)

対称性より $1/4$ 周期分を 4 倍すればよい。

$$
V_1^2=\frac4T\int_0^{T/4}\left(\frac{400t}T\right)^2dt=\frac{100^2}{3},\qquad V_1=\frac{100}{\sqrt3}\ \mathrm V.
$$

### 2)

後半の半周期は電流がゼロだから $I^2=10^2/(2\cdot3)$。よって $I=10/\sqrt6$ A。

### 3)

前半は $i=v_1/(10\ \Omega)$，後半は $i=0$ なので

$$
P=\frac1T\int_0^{T/2}\frac{v_1^2}{10}\,dt=\frac{V_1^2}{20}=\frac{500}3\ \mathrm W.
$$

### 4)

$\omega=2\pi/T$ とする。奇関数で半周期ずらすと符号が反転するので，奇数次の正弦項だけが残る。奇数 $n$ について

$$
b_n=\frac8T\int_0^{T/4}\frac{400t}{T}\sin(n\omega t)\,dt=\frac{800}{n^2\pi^2}\sin\frac{n\pi}2.
$$

したがって

$$
v_1(t)=\frac{800}{\pi^2}\sum_{k=0}^\infty\frac{(-1)^k}{(2k+1)^2}\sin((2k+1)\omega t).
$$

### 5)

同じ周波数，同じ位相なら振幅が $\sqrt2(V_2+V_3)$ となるので，実効値は $|V_2+V_3|$。周波数が違う場合は積和公式より積の時間平均 $\langle v_2v_3\rangle=0$。よって

$$
\sqrt{\langle(v_2+v_3)^2\rangle}=\sqrt{V_2^2+V_3^2}.
$$

### 6)

異なる周波数の電力は加算される。正弦波 1 本で消せるのは 1 成分だけなので，振幅が最大の基本波を逆位相で打ち消せばよい。よって

$$
v_2(t)=-\frac{800}{\pi^2}\sin\frac{2\pi t}{T}\ \mathrm V.
$$

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
