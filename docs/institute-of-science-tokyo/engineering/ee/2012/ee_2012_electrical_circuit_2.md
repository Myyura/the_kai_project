---
sidebar_label: "平成24年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Three-Phase-Circuit
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---
# 東京工業大学 電気電子系 平成24年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

線間電圧実効値 $200$ V，角周波数 $\omega$ の三相対称電源がある。以下の問に答えよ。

図 2.1 に示すように三相対称 $RL$ 直列回路が Y 結線されている。3 つの端子をそれぞれ U，V，W，中性点を N とする。なお，$R=30\ \Omega,\ \omega L=40\ \Omega$ である。以下の問に計算過程を示して，有効数字 2 桁で答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_2_fig2_1.png" width="199" alt="図2.1 Y結線の三相対称負荷" />

1) 中性点 N から見込んだ端子 U の電圧 $V_{UN}$ の振幅を求めよ。

2) $RL$ 直列回路の電流 $I_U$ を求めよ。

3) 回路全体の消費電力を求めよ。

4) 力率を求めよ。

図 2.2 に示すように $R$ と $L$ と $C$ が $\Delta$ 結線された負荷が三相対称電源に接続されている。電源から流入する各相の電流の大きさが等しく，各相の電流は 120 度ずつの位相差がある。$\Delta$ 結線負荷の力率は 1 である。以下の問に過程を示して答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_2_fig2_2.png" width="188" alt="図2.2 Δ結線と端子Xの電流" />

5) 端子 X に流入する電流 $I_C,I_R,I_X$ のフェーザ（ベクトル図）を示し，$1/(\omega C)$ を $R$ を用いて表せ。

6) 前問と同様に，$\omega L$ を $R$ を用いて表せ。

7) さらに，等価な Y 結線三相対称回路を示せ。

### 题目描述

有一个线电压有效值为 $200$ V、角频率为 $\omega$ 的三相对称电源。回答下列问题。

如图 2.1，三相对称 $RL$ 串联电路采用 Y 形连接，三个端子为 U、V、W，中性点为 N。已知 $R=30\ \Omega,\ \omega L=40\ \Omega$。写出计算过程，保留两位有效数字。

1) 求端子 U 相对于中性点 N 的电压 $V_{UN}$ 的振幅。

2) 求 $RL$ 串联电路的电流 $I_U$。

3) 求整个电路消耗的功率。

4) 求功率因数。

如图 2.2，以 $\Delta$ 形连接 $R,L,C$ 构成的负载接到三相对称电源。电源流入各相的电流等大，相位依次相差 $120^\circ$。该 $\Delta$ 形负载的功率因数为 1。写出过程并回答下列问题。

5) 画出流入端子 X 的电流 $I_C,I_R,I_X$ 的相量图，用 $R$ 表示 $1/(\omega C)$。

6) 同样用 $R$ 表示 $\omega L$。

7) 进一步给出等效的 Y 形连接三相对称电路。

## **Kai**

### 1)

相電圧の実効値は $200/\sqrt3$ V。振幅はその $\sqrt2$ 倍で $200\sqrt{2/3}\simeq1.6\times10^2$ V。

### 2)

$V_{UN}$ を位相の基準とし，振幅で表すと，

$$
I_U=\frac{200\sqrt{2/3}}{30+j40}\simeq(2.0-j2.6)\ \mathrm A.
$$

振幅は $3.3$ A，実効値は $2.3$ A である。

### 3)

$$
P=3R\left(\frac{200}{\sqrt3\cdot50}\right)^2=4.8\times10^2\ \mathrm W.
$$

### 4)

力率は $30/50=0.60$（遅れ）。

### 5)

ここからは実効値で表す。上，左下，X の相電圧の偏角をそれぞれ $0^\circ,-120^\circ,120^\circ$ とする。線間電圧の差から $I_R$ は $-90^\circ$，$I_C$ は $-30^\circ+90^\circ=60^\circ$。平衡かつ力率 1 なので $I_X$ は $120^\circ$ である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_2_answer.svg" width="540" alt="端子Xに流入する電流のフェーザ" />

$I_C+I_R+I_X=0$ の実部から $|I_C|=|I_X|$，虚部から $|I_R|=\sqrt3|I_C|$。両枝の電圧は等しいので $1/(\omega C)=\sqrt3 R$。

### 6)

無効電力の和はゼロだから $200^2/(\omega L)=200^2\omega C$。よって $\omega L=\sqrt3R$。

### 7)

相電圧の実効値は $200/\sqrt3$ V，線電流は $200/(\sqrt3R)$ A。したがってこの相順の対称電源に対しては，抵抗 $R$ を各相と中性点の間に 1 個ずつ接続した Y 結線と等価である。

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
