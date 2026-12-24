---
sidebar_label: "平成17年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Mathematics.Differential-Equations.Laplace-Transform
---
# 東京工業大学 電気電子系 平成17年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 II.3.1 に示した回路において，入力信号電圧を $v_1$，出力電圧信号を $v_2$ とし，$R_1=R_2=R_0$ であるとき，以下の問に答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_3_figII_3_1.png" width="222" alt="図II.3.1 CR回路" />

1) 伝達関数 $H(s)=v_2(s)/v_1(s)$ を $R_0,R_3,C$ を用いて示せ。

2) 極（ポール）とゼロを $R_0,R_3,C$ を用いて表せ。

3) $R_0=2\ \mathrm{k\Omega},\ R_3=10\ \Omega,\ C=10\ \mathrm{pF}$ としたときに，$20\log_{10}|v_2/v_1|$ (dB) の周波数特性を $\omega$ を用いた式で示し，更に特性の概略を折れ線近似を用いて示せ。折れ曲がり点を与える角周波数 $\omega_1,\omega_2$ と，このときの利得を表示すること。なお $R_0/2+R_3\simeq R_0/2$ の近似を用い，$20\log_{10}2\simeq6$ とせよ。

### 题目描述

在图 II.3.1 所示电路中，设输入信号电压为 $v_1$，输出电压信号为 $v_2$，且 $R_1=R_2=R_0$，回答下列问题。

1) 用 $R_0,R_3,C$ 表示传递函数 $H(s)=v_2(s)/v_1(s)$。

2) 用 $R_0,R_3,C$ 表示极点和零点。

3) 设 $R_0=2\ \mathrm{k\Omega},\ R_3=10\ \Omega,\ C=10\ \mathrm{pF}$，用含 $\omega$ 的式子表示 $20\log_{10}|v_2/v_1|$ (dB) 的频率特性，再用折线近似画出概形。标出转折角频率 $\omega_1,\omega_2$ 和相应的增益。使用近似 $R_0/2+R_3\simeq R_0/2$ 和 $20\log_{10}2\simeq6$。

## **Kai**

### 1)

出力側の並列インピーダンスを $Z=R_0\parallel(R_3+1/(sC))$ とすると，分圧より

$$
H(s)=\frac Z{R_0+Z}=\frac{1+sR_3C}{2+s(2R_3+R_0)C}.
$$

### 2)

分母と分子をそれぞれ 0 とおく。

$$
s_p=-\frac{1}{(R_0/2+R_3)C},\qquad s_z=-\frac1{R_3C}.
$$

### 3)

$\omega_1=-s_p\simeq10^8\ \mathrm{rad/s},\ \omega_2=-s_z=10^{10}\ \mathrm{rad/s}$ だから

$$
20\log_{10}|H(j\omega)|\simeq-6+10\log_{10}\frac{1+(\omega/10^{10})^2}{1+(\omega/10^8)^2}.
$$

折れ線では $\omega_1$ までは $-6\ \mathrm{dB}$，そこから 1 桁ごとに 20 dB 下がり，$\omega_2$ 以降は $-46\ \mathrm{dB}$ になる。各折れ点での実際の値は約 $-9,\ -43\ \mathrm{dB}$ である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2005/ee_2005_electrical_circuit_3_answer.svg" width="540" alt="利得の折れ線近似" />

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
