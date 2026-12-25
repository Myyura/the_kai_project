---
sidebar_label: '2024年2月実施 専門基礎 [A-3]'
tags:
  - Kyoto-University
  - Computer-Science.Information-Theory.Entropy
  - Computer-Science.Information-Theory.Huffman-Coding
  - Computer-Science.Information-Theory.Source-Extension
  - Computer-Science.Information-Theory.Binary-Symmetric-Channel
  - Computer-Science.Information-Theory.Mutual-Information
  - Computer-Science.Information-Theory.Channel-Capacity
---

# 京都大学 情報学研究科 通信情報システムコース 2024年2月実施 専門基礎 \[A-3\]

## **Author**

祭音Myyura (co-authored with GPT 6 Astra)

## **Description**

解答は日本語または英語で行うこと。

### (1)

記憶のない定常情報源 $S$ は、情報源記号 A、B、C を、それぞれ確率 $1/2$、$1/3$、$1/6$ で発生させる。以下の問に答えよ。ただし、$\log_2 3=1.6$ とせよ。

(a) $S$ のエントロピーを算出せよ。

(b) $S$ に 2 元ハフマン符号化を施せ。符号化の過程も示すこと。また、そのときの情報源記号 1 つあたりの平均符号長を算出せよ。

(c) $S$ の 2 次の拡大情報源に対し、2 元ハフマン符号化を施せ。符号化の過程も示すこと。また、そのときの情報源記号 1 つあたりの平均符号長を算出せよ。

(d) エルゴード情報源の性質について説明せよ。

### (2)

通信路に関する以下の問に答えよ。

(a) ビット誤り率 $p$ の 2 元対称通信路（BSC）の通信路行列を示せ。

(b) ビット誤り率 $p$ の BSC の通信路容量を求めよ。その過程も示せ。また、これを $p$ の関数として図示せよ。

(c) ビット誤り率 $p$ と $q$ の 2 つの BSC を縦続接続した通信路の通信路容量を求めよ。

### 题目描述

请用日语或英语作答。

#### (1)

无记忆平稳信源 $S$ 分别以 $1/2$、$1/3$、$1/6$ 的概率产生信源符号 A、B、C。回答下列问题。取 $\log_2 3=1.6$。

(a) 求 $S$ 的熵。

(b) 对 $S$ 进行二元哈夫曼编码，写出编码过程，并求每个信源符号的平均码长。

(c) 对 $S$ 的二阶扩展信源进行二元哈夫曼编码，写出编码过程，并求每个信源符号的平均码长。

(d) 说明遍历信源的性质。

#### (2)

回答下列有关信道的问题。

(a) 写出比特错误率为 $p$ 的二元对称信道（BSC）的信道矩阵。

(b) 求比特错误率为 $p$ 的 BSC 的信道容量，写出推导过程，并画出信道容量关于 $p$ 的函数图像。

(c) 将比特错误率分别为 $p$ 和 $q$ 的两个 BSC 级联，求所得信道的信道容量。

## **Kai**

### (1)

#### (a)

$\log_2 6=1+\log_2 3$ より、問題の近似値を使うと、

$$
\begin{aligned}
H(S)&=\frac12+\frac13\log_2 3+\frac16\log_2 6\\
&=\frac23+\frac12\log_2 3\\
&\simeq\frac23+0.8=\boxed{\frac{22}{15}\ \text{bit}}.
\end{aligned}
$$

#### (b)

確率の小さい B と C をまとめると、確率は $1/3+1/6=1/2$ となる。これと A をまとめ、根から順に枝に $0,1$ を割り当てる。一例は

$$
\mathrm A\to 0,\qquad \mathrm B\to 10,\qquad \mathrm C\to 11.
$$

1 記号あたりの平均符号長は

$$
\bar L_1=\frac12\cdot 1+\frac12\cdot 2
=\boxed{\frac32\ \text{bit}}.
$$

#### (c)

記憶がないので、2 記号の組 $xy$ の確率は $P(x)P(y)$ である。これを $36$ 倍した重みを使い、毎回、最小の二つをまとめる。同じ重みのときはどちらを選んでもよい。

左の枝を $0$、右の枝を $1$ として、次の順にまとめる。括弧内は重みを表す。

| 左 | 右 | 結合後 |
|:---|:---|:---|
| CC (1) | BC (2) | $U$ (3) |
| CB (2) | AC (3) | $V$ (5) |
| CA (3) | $U$ (3) | $W$ (6) |
| BB (4) | $V$ (5) | $X$ (9) |
| AB (6) | BA (6) | $Y$ (12) |
| $W$ (6) | AA (9) | $Z$ (15) |
| $X$ (9) | $Y$ (12) | $T$ (21) |
| $Z$ (15) | $T$ (21) | 根 (36) |

根から各記号まで枝をたどると、次の符号を得る。

| 記号対 | 重み | 符号語 |
|:---|---:|:---|
| AA | 9 | 01 |
| AB | 6 | 110 |
| AC | 3 | 1011 |
| BA | 6 | 111 |
| BB | 4 | 100 |
| BC | 2 | 0011 |
| CA | 3 | 000 |
| CB | 2 | 1010 |
| CC | 1 | 0010 |

符号長が $2,3,4$ の組の重みの合計はそれぞれ $9,19,8$ である。よって 1 組あたりの平均符号長は

$$
\begin{aligned}
\bar L_2&=\frac{2\cdot9+3\cdot19+4\cdot8}{36}\\
&=\frac{107}{36}\ \text{bit}.
\end{aligned}
$$

1 組は元の 2 記号なので、1 記号あたりでは

$$
\boxed{\frac{\bar L_2}{2}=\frac{107}{72}\ \text{bit}}.
$$

#### (d)

エルゴード情報源では、時間平均が確率 1 で集合平均に収束する。例えば、一つの出力系列の中で、ある有限の記号列が現れる相対頻度は、観測時間を長くするとその記号列の生起確率に収束する。

### (2)

#### (a)

行を入力 $X$、列を出力 $Y$ とし、ともに $0,1$ の順に並べる。確率 $p$ で入力ビットが反転するので、

$$
W_p=\begin{pmatrix}
1-p & p\\
p & 1-p
\end{pmatrix}.
$$

#### (b)

2 元エントロピー関数を

$$
\begin{aligned}
h(t)={}&-t\log_2 t\\
&-(1-t)\log_2(1-t)
\end{aligned}
$$

とする。ただし $0\log_2 0=0$ とする。

入力が $0,1$ のどちらでも誤り率は $p$ なので $H(Y\mid X)=h(p)$。出力は 2 値だから、

$$
\begin{aligned}
I(X;Y)&=H(Y)-H(Y\mid X)\\
&=H(Y)-h(p)\le 1-h(p).
\end{aligned}
$$

入力を等確率にすると、$P(Y=1)=(p+1-p)/2=1/2$ となり、$H(Y)=1$ で等号が成り立つ。したがって、通信路を 1 回使うあたりの容量は

$$
\boxed{C(p)=1-h(p)\ \text{bit}}.
$$

$p=1/2$ では入力によらず出力が等確率になり、容量は $0$ である。$p=0,1$ では出力から入力を必ず復元でき、容量は $1$ である。

![BSC の通信路容量。p が 0 から 1/2 まで増えると 1 から 0 に減少し、そこから 1 まで増えると再び 1 になる。](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyoto-university/informatics/cce/2023/kyoto-cce-202208-bsc-capacity.svg)

#### (c)

2 段のうち片方だけでビットが反転すると誤りになる。したがって縦続接続した通信路は、誤り率

$$
\begin{aligned}
r&=p(1-q)+(1-p)q\\
&=p+q-2pq
\end{aligned}
$$

の BSC である。(b) より、通信路容量は

$$
\boxed{1-h(p+q-2pq)\ \text{bit}}.
$$
