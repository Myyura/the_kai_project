---
sidebar_label: "2023年7月実施 回路理論 問題2"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2023年7月実施 回路理論 問題2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 1

図 1 の回路 (circuit) において，スイッチ (switch) $S_1$ を閉じ (close)，$S_2$ を開いた (open) 状態（状態 1）(status 1) と，$S_2$ を閉じ (close)，$S_1$ を開いた状態（状態 2）(status 2) を，時間 (time) $T$ 毎に繰り返す。十分時間が経ったとき，以下の問いに答えよ。

(1) $t=0$ で状態 2 から状態 1 に変化 (change) した。$0\le t\le T$ での電流 (current) $i_L(t)$ に関する回路方程式を示せ。

(2) (1) で $i_L(0)=-I_0\ (0<I_0)$ のとき，$i_L(t)=-I_0+i_{L1}(t)$ の $i_{L1}(t)$ を求めよ。

(3) $t=T$ で状態 1 から状態 2 に変化した。$t'=t-T$ と定義する。$0\le t'\le T\ (T\le t\le 2T)$ での $i_L(t')$ に関する回路方程式を示せ。

(4) (3) で $i_L(0)=I_0$ のとき，$i_L(t')=I_0+i_{L2}(t')$ の $i_{L2}(t')$ を求めよ。

(5) $0\le t\le 2T$ での電圧 (voltage) $v_{RL}(t)$ の時間 (time) 波形 (waveform) を描け (draw)。

(6) $E=1,\ R=1,\ L=1,\ T=1$ のとき $I_0$ を求めよ。解答には自然対数の底 (Napier's constant) $e$ を含んで良い。(can include)

![図1](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_2_1.png)

### 2

図 2 の回路で $e(t)=\sqrt2 E_1\sin(\omega t)+\sqrt2 E_3\sin(3\omega t)$ であった。$\tan^{-1}(\omega CR)=\theta_1,\ \tan^{-1}(3\omega CR)=\theta_3$ とするとき以下の問いに答えよ。

(1) $e(t)=\sqrt2 E_1\sin(\omega t)+\sqrt2 E_3\sin(3\omega t)$ とする。$e(t)$ の実効値 $E_{\rm rms}$ を求めよ。

(2) $E_1=0,\ E_3\ne0$ としたとき，定常状態における電流 $i(t)$ を求めよ。

(3) $E_1\ne0,\ E_3\ne0$ としたとき，定常状態における電流 $i(t)$ を求めよ。

![図2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_2_2.png)

### 题目描述

#### 1

图 1 每隔 $T$ 在状态 1（闭合 $S_1$、断开 $S_2$）与状态 2（闭合 $S_2$、断开 $S_1$）之间切换。经过足够长时间后回答以下问题。

(1) $t=0$ 从状态 2 切到状态 1。写出 $0\le t\le T$ 时 $i_L(t)$ 的电路方程。

(2) 当 $i_L(0)=-I_0\ (I_0>0)$ 时，求 $i_L(t)=-I_0+i_{L1}(t)$ 中的 $i_{L1}(t)$。

(3) $t=T$ 从状态 1 切到状态 2。令 $t'=t-T$。写出 $0\le t'\le T\ (T\le t\le2T)$ 时 $i_L(t')$ 的电路方程。

(4) 当 $i_L(0)=I_0$ 时，求 $i_L(t')=I_0+i_{L2}(t')$ 中的 $i_{L2}(t')$。

(5) 画出 $0\le t\le2T$ 时电压 $v_{RL}(t)$ 的波形。

(6) 当 $E=R=L=T=1$ 时求 $I_0$，答案可以含自然对数的底 $e$。

#### 2

图 2 中 $e(t)=\sqrt2 E_1\sin(\omega t)+\sqrt2 E_3\sin(3\omega t)$。记 $\tan^{-1}(\omega CR)=\theta_1,\ \tan^{-1}(3\omega CR)=\theta_3$。

(1) 求上述电压 $e(t)$ 的有效值 $E_{\rm rms}$。

(2) 当 $E_1=0,\ E_3\ne0$ 时，求稳态电流 $i(t)$。

(3) 当 $E_1\ne0,\ E_3\ne0$ 时，求稳态电流 $i(t)$。

## **Kai**

### 1

(1) 上側が正なので $L\,di_L/dt+Ri_L=E$。

(2) 初期値を入れてラプラス変換すると $(Ls+R)I_L(s)=E/s-LI_0$。逆変換して初期値を引けば

$$
i_{L1}(t)=(E/R+I_0)(1-e^{-Rt/L}).
$$

(3) 電源の向きが逆になるので $L\,di_L/dt'+Ri_L=-E$。

(4) 同様に初期値 $I_0$ を使うと $i_{L2}(t')=-(E/R+I_0)(1-e^{-Rt'/L})$。

(5) 直列部分全体の電圧は電源電圧に等しい。前半は $E$、後半は $-E$ となる。

![RL 直列部分の電圧](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2024/eb_202307_circuit_2_3.svg)

(6) コイルの電流は連続なので $-I_0+i_{L1}(T)=I_0$。よって

$$
I_0=\frac ER\frac{1-e^{-RT/L}}{1+e^{-RT/L}}=\frac{e-1}{e+1}\,\mathrm A.
$$

### 2

(1) 1 周期の平均をとると二つの正弦波の積は消える。よって $E_{\rm rms}=\sqrt{E_1^2+E_3^2}$。

(2) $n$ 次の成分のアドミタンスは $Y_n=jn\omega C/(1+jn\omega CR)$。したがって

$$
i(t)=i_3(t)=\frac{3\sqrt2\omega CE_3}{\sqrt{1+(3\omega CR)^2}}\cos(3\omega t-\theta_3).
$$

(3) 基本波の分を加えればよい。

$$
i(t)=\frac{\sqrt2\omega CE_1}{\sqrt{1+(\omega CR)^2}}\cos(\omega t-\theta_1)+i_3(t).
$$

## **Reference**

- [早稲田大学 入試問題（PDF 7 ページ）](https://www.waseda.jp/inst/admission/assets/uploads/2023/11/53_M_denki_2023_September2024_April_ippan_senmon.pdf#page=7)
