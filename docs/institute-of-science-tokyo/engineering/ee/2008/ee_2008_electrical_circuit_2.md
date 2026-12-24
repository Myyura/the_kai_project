---
sidebar_label: "平成20年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---
# 東京工業大学 電気電子系 平成20年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

長さ $l$ [m]，単位長当りのインダクタンス $L$ [H/m]，線間の静電容量 $C$ [F/m] の無損失線路がある。以下の問に答えよ。

1) 線路の特性インピーダンス $Z_0$ を求めよ。（導出過程は不要，答だけでよい。）

2) 伝播速度 $w$ を求めよ。（導出過程は不要，答だけでよい。）

次に図 2 に示すように，上記の無損失線路の受端 $(x=l)$ を開放し，さらに振幅が $E$ で内部インピーダンスが線路の特性インピーダンス $Z_0$ に等しい直流電圧源を送端 $(x=0)$ に接続し，$t=0$ でスイッチ S を閉じた。ただし，線路の電圧波 $v(t,x)$ と電流波 $i(t,x)$ は，$t<0$ で $v(0-,x)=i(0-,x)=0$ であったものとする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_2_fig2.png" width="398" alt="図2 受端を開放した線路" />

3) スイッチ S を閉じた直後の送端の電圧 $v(0+,0)$ と電流 $i(0+,0)$ を求めよ。

4) $x=0$ から $x=l$ の範囲の電圧波 $v(t,x)$ と電流波 $i(t,x)$ が，$t=0$ から安定するまでの間にどのように変化するかを説明し，それらの特徴的な状態を時系列的に図示（縦軸 1：電圧，縦軸 2：電流，横軸：送端からの距離 $x$）せよ。なお，各図には該当する時間 $t$ を記すこと。

5) 送端からの距離 $x=l/2$ における電圧波 $v(t,l/2)$ と電流波 $i(t,l/2)$ の時間応答波形（縦軸 1：電圧，縦軸 2：電流，横軸：時間 $t$）を図示せよ。

### 题目描述

一条无损传输线的长度为 $l$ [m]，单位长度电感和线间电容分别为 $L$ [H/m]、$C$ [F/m]。回答下列问题。

1) 求传输线的特性阻抗 $Z_0$。（只写答案即可。）

2) 求传播速度 $w$。（只写答案即可。）

如图 2，无损线的接收端 $(x=l)$ 开路，发送端 $(x=0)$ 接电压为 $E$、内阻等于 $Z_0$ 的直流电压源。在 $t=0$ 时闭合开关 S。设 $t<0$ 时线上电压波 $v(t,x)$ 和电流波 $i(t,x)$ 均为零，即 $v(0-,x)=i(0-,x)=0$。

3) 求刚闭合开关 S 时发送端的电压 $v(0+,0)$ 和电流 $i(0+,0)$。

4) 说明 $x=0$ 到 $x=l$ 范围内的电压波 $v(t,x)$ 和电流波 $i(t,x)$ 从 $t=0$ 开始到稳定时的变化。按时间顺序画出典型状态，两个纵轴分别为电压和电流，横轴为离发送端的距离 $x$，标出各图对应的时刻 $t$。

5) 画出距离发送端 $x=l/2$ 处的电压波 $v(t,l/2)$ 和电流波 $i(t,l/2)$ 的时间响应波形，两个纵轴分别为电压和电流，横轴为时间 $t$。

## **Kai**

### 1)

$$
Z_0=\sqrt{L/C}.
$$

### 2)

$$
w=1/\sqrt{LC}.
$$

### 3)

反射波がまだ戻っていないので，送端から見たインピーダンスは $Z_0$ である。分圧より

$$
v(0+,0)=E/2,\qquad i(0+,0)=E/(2Z_0).
$$

### 4)

$T=l/w$ とする。$0<t<T$ では，$x=wt$ まで進行波が届く。受端は開放だから，電圧は同符号，電流は逆符号で全反射する。$T<t<2T$ では $x>2l-wt$ の部分で $v=E,\ i=0$ になる。送端は整合しているので再反射はなく，$t\ge 2T$ で線路全体がこの状態になる。

単位ステップ関数を $u$ とすると

$$
\begin{aligned}f&=u(t-x/w),\qquad g=u(t-(2l-x)/w),\\ v(t,x)&=\frac E2(f+g),\qquad i(t,x)=\frac E{2Z_0}(f-g).\end{aligned}
$$

### 5)

中点では $T/2$ に進行波，$3T/2$ に反射波が来る。下図の上 3 段が 4) の分布，最後の段が中点の波形である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_2_answer.svg" width="540" alt="進行波と反射波の分布および線路中央の応答" />

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
