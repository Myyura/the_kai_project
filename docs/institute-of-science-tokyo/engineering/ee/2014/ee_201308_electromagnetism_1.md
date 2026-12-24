---
sidebar_label: "2013年8月実施 電磁気学1"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Coaxial-Capacitor-and-Line
  - Physics.Electromagnetism.Capacitance-and-Electrostatic-Energy
  - Physics.Electromagnetism.Dielectrics-and-Boundary-Conditions
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
---

# 東京工業大学 電気電子工学専攻・電子物理工学専攻 2013年8月実施 電磁気学1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

半径 $a$ と半径 $b$（$a<b$）の，完全導体からなる厚さが無視できる同軸円筒について以下の問に答えよ。同軸円筒の長さは半径 $a,b$ と比較して十分に長く，端部効果は無視する。

(A) 図 1.1 のように，内部円筒と外部円筒の間を誘電率 $\varepsilon$ と導電率 $\sigma$ を持つ一様な媒質で満たす。外部円筒を接地してスイッチ S を閉じ，内部円筒に電圧 $V$ を印加した。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_201308_electromagnetism_1_fig1_1.png" width="605" alt="図1.1 同軸円筒の断面図とスイッチを通した電源の接続" />

1) 円筒の中心から距離 $r$ の点における電界強度を，$r<a$ の場合と $a<r<b$ の場合について，それぞれ求めよ。

2) 内部円筒と外部円筒間の単位長さあたりの静電容量を求めよ。また，内部円筒に電圧 $V$ を与えたとき，単位長さあたりに蓄えられるエネルギーを求めよ。

(B) 時刻 $t=0$ でスイッチ S を開くと，媒質は導電率 $\sigma$ を持つため，時間経過とともに内部円筒表面および外部円筒表面の電荷が徐々に減少する。

3) 時刻 $t$（$>0$）における内部円筒の単位長さあたりの電荷量 $\lambda(t)$ を求めよ。また，単位長さあたりに内部円筒から外部円筒に向かって流れる電流 $i(t)$ を求めよ。

4) 電流が媒質中を流れるとジュール熱が発生する。3) の結果を用いて，$t=0$ から十分に時間が経過（$t\to\infty$）するまでに，媒質中で発生する単位長さあたりの総熱量を求めよ。

5) 2) の蓄えられるエネルギーと 4) の総熱量の関係について説明せよ。

(C) 円筒間を満たしていた媒質を取り除き，図 1.2 の断面図に示すように，$r=c$ を境界として，2 種類の媒質で円筒間を満たす。このとき，内側層の誘電率と導電率をそれぞれ $\varepsilon_1,\sigma_1$，外側層の誘電率と導電率をそれぞれ $\varepsilon_2,\sigma_2$ とする。外部円筒を接地し，内部円筒に電圧 $V$ を印加する。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_201308_electromagnetism_1_fig1_2.png" width="275" alt="図1.2 半径 c で媒質が変わる同軸円筒の断面図" />

1) 十分に時間が経過すると，定常電流が内部円筒から外部円筒に向かって放射状に流れる。電流連続の条件より，円筒の中心から距離 $r$ の点における電界強度を，$a<r<c$ の場合と $c<r<b$ の場合について，それぞれ求めよ。

2) 電束に対する境界条件をもとに，2 つの媒質の境界に誘起される電荷密度を求めよ。

### 题目描述

有两个同轴圆筒，半径分别为 $a$ 和 $b$（$a<b$），由厚度可忽略的理想导体制成。圆筒的长度远大于半径 $a,b$，忽略端部效应。回答下列问题。

(A) 如图 1.1，在内、外圆筒之间填满介电常数为 $\varepsilon$、电导率为 $\sigma$ 的均匀介质。将外圆筒接地，闭合开关 S，给内圆筒施加电压 $V$。

1) 分别求 $r<a$ 和 $a<r<b$ 时，距圆筒中心轴 $r$ 处的电场强度。

2) 求内、外圆筒之间单位长度的电容。再求给内圆筒施加电压 $V$ 时单位长度储存的能量。

(B) 在 $t=0$ 时断开开关 S。由于介质具有电导率 $\sigma$，内、外圆筒表面的电荷量随时间逐渐减少。

3) 求时刻 $t>0$ 时内圆筒单位长度的电荷量 $\lambda(t)$，以及单位长度内从内圆筒流向外圆筒的电流 $i(t)$。

4) 电流流过介质时会产生焦耳热。利用 3) 的结果，求从 $t=0$ 到足够长时间后（$t\to\infty$）单位长度的介质所产生的总热量。

5) 说明 2) 中储存的能量与 4) 中总热量的关系。

(C) 移除原先填充的介质。如图 1.2 的截面图所示，以 $r=c$ 为分界面，在两圆筒之间填满两种介质。内层的介电常数和电导率分别为 $\varepsilon_1,\sigma_1$，外层的分别为 $\varepsilon_2,\sigma_2$。将外圆筒接地，给内圆筒施加电压 $V$。

1) 经过足够长的时间后，稳恒电流从内圆筒沿径向流向外圆筒。根据电流连续条件，分别求 $a<r<c$ 和 $c<r<b$ 时，距圆筒中心轴 $r$ 处的电场强度。

2) 根据电通量的边界条件，求两种介质的分界面上感应出的电荷密度。

## **Kai**

### (A)

#### 1)

半径方向の外向きを正とする。$r<a$ では同軸のガウス面内に電荷がないので，対称性より $E=0$。

長さ $\ell$ の部分をとる。半径 $r$ で電流が通る面積は $2\pi r\ell$ だから，円筒間の抵抗は

$$
R_\ell=\int_a^b\frac{dr}{2\pi r\ell\sigma}
=\frac{\log(b/a)}{2\pi\ell\sigma}.
$$

よって $a<r<b$ では

$$
E=\frac{J}{\sigma}
=\frac{V/R_\ell}{2\pi r\ell\sigma}
=\frac{V}{r\log(b/a)}.
$$

#### 2)

単位長さあたりの電荷を $\lambda$ とすると，ガウスの法則より $\lambda=2\pi r\varepsilon E$。したがって

$$
\begin{aligned}
C'&=\frac{\lambda}{V}=\frac{2\pi\varepsilon}{\log(b/a)},\\
W'&=\frac12 C'V^2=\frac{\pi\varepsilon V^2}{\log(b/a)}.
\end{aligned}
$$

### (B)

#### 3)

スイッチを開くと，初期電圧 $V$ のコンデンサが媒質の抵抗を通して放電する。$R=\ell R_\ell$ とおくと，時定数は $R_\ell(C'\ell)=RC'=\varepsilon/\sigma$ となる。単位長さあたりの電流をラプラス変換すると

$$
I(s)=\frac{V/s}{R+1/(sC')}=\frac{V/R}{s+\sigma/\varepsilon}.
$$

よって $i(t)=-d\lambda/dt$ と $\lambda(0)=C'V$ より

$$
\begin{aligned}
i(t)&=\frac{2\pi\sigma V}{\log(b/a)}e^{-\sigma t/\varepsilon},\\
\lambda(t)&=\frac{2\pi\varepsilon V}{\log(b/a)}e^{-\sigma t/\varepsilon}.
\end{aligned}
$$

#### 4)

$$
\begin{aligned}
Q'&=\int_0^\infty Ri(t)^2\,dt\\
&=\frac{V^2}{R}\int_0^\infty e^{-2\sigma t/\varepsilon}\,dt\\
&=\frac{\pi\varepsilon V^2}{\log(b/a)}.
\end{aligned}
$$

#### 5)

$Q'=W'$ である。スイッチを開くと電源からの供給がなくなり，初めに電界に蓄えられていたエネルギーがすべてジュール熱に変わる。

### (C)

#### 1)

単位長さあたりの電流を $i$ とすると，電流の連続性よりどちらの層でも $2\pi r\sigma_kE_k=i$ となる。両層の電圧降下を足すと

$$
V=\frac{i}{2\pi}K,\qquad
K=\frac{\log(c/a)}{\sigma_1}+\frac{\log(b/c)}{\sigma_2}.
$$

よって

$$
E(r)=
\begin{cases}
\dfrac{V}{r\sigma_1 K} & (a<r<c),\\[6pt]
\dfrac{V}{r\sigma_2 K} & (c<r<b).
\end{cases}
$$

#### 2)

内側から外側へ法線をとる。境界をまたぐ薄い円柱にガウスの法則を使うと，自由電荷の面密度は

$$
\begin{aligned}
\rho_s&=D_{2r}-D_{1r}\\
&=\varepsilon_2 E_2(c)-\varepsilon_1 E_1(c)\\
&=\frac{V}{cK}\left(\frac{\varepsilon_2}{\sigma_2}
-\frac{\varepsilon_1}{\sigma_1}\right).
\end{aligned}
$$

定常状態で連続するのは電流密度の法線成分で，電束密度の法線成分は一般には連続しない。

なお，分極電荷の面密度は両層の分極の差なので

$$
\rho_{\rm p}=(\varepsilon_1-\varepsilon_0)E_1(c)
-(\varepsilon_2-\varepsilon_0)E_2(c).
$$

## **Reference**

- 東京工業大学 電気電子工学専攻・電子物理工学専攻 大学院修士課程入試問題（2013年8月21日実施）電磁気学（午後2）第1問（PDF 2–3ページ）
