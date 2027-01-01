---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[세 칸을 잇는 길의 행렬]
$$
A = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 하자. 세 칸이 한 줄로 이어져 있고 이웃한 칸으로만 옮겨 가는 상황으로 읽을 수 있다.

1. $A$가 기약이지만 원시는 아님을 보여라.
2. $\operatorname{spr}(A)$와 페론 벡터 하나를 구하여라.
3. $t$가 양수일 때 $(1, 1)$ 성분에만 $t$를 더한 행렬을 $B$라 하자. $B$가 원시임을 보이고, $B^k > O$인 가장 작은 자연수 $k$를 구하여라.
4. $\operatorname{spr}(B) > \operatorname{spr}(A)$임을 보여라.
:::

:::solution
**1.** $1, 2, 3, 2, 1$을 차례로 지나는 $4$단계 경로는 모든 번호를 지나고 처음으로 돌아오며, 지나는 성분이 모두 $1$이다. [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (5)에 의해 $A$는 기약이다. 또
$$
A^2 = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 1 \end{pmatrix}, \qquad A^3 = 2A
$$
이다. 따라서 $A$의 홀수 제곱은 $A$의 양수배이고 짝수 제곱($A^2$부터)은 $A^2$의 양수배이다. 둘 다 $0$인 성분이 있으므로 $A^k > O$인 $k$는 없고, $A$는 원시가 아니다.

**2.** $v = (1, \sqrt2, 1)$이라 하면 $Av = (\sqrt2, 2, \sqrt2) = \sqrt2\,v$이고 $v > 0$이다. [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (4)에 의해 $\operatorname{spr}(A) = \sqrt2$이고 $v$는 페론 벡터이다.

**3.** $A \le B$이므로 기약 비음행렬과 원시 비음행렬의 (4)의 (iii)에 의해 $B$는 기약이다. 대각성분 $t$가 양수이므로 그 항목의 (6)의 (ii)에 의해 $B$는 원시이고, $2(3 - 1) = 4$이므로 $B^4 > O$이다.

$3$보다 작거나 같은 $k$로는 안 된다. $(B^3)_{3,3}$을 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (ii)로 보자. $B$의 성분이 양수인 걸음만으로 $3$에서 나가거나 $3$으로 들어오는 걸음은 상대가 $2$인 것뿐이다. 그래서 $3$에서 세 걸음에 $3$으로 돌아오려면 $3, 2, 2, 3$을 지나야 하는데 $b_{2,2} = 0$이다. 따라서 $(B^3)_{3,3} = 0$이다. $k \le 3$이고 $B^k > O$라면 기약 비음행렬과 원시 비음행렬의 (6)의 (i)에 의해 $B^3 > O$여야 하므로 모순이다. 가장 작은 $k$는 $4$이다.

**4.** $B$는 기약이고 $A \le B$, $A \ne B$이므로 [[comparison-of-perron-roots|페론 근의 비교]]의 (2)의 (iii)에 의해 $\operatorname{spr}(A) < \operatorname{spr}(B)$이다.
:::

:::exercise[돌아오는 길의 곱으로 아래에서 어림하기]
$A$는 $n \times n$ 비음행렬이다.

1. $k$가 자연수이고 $i_1, \dots, i_k$가 $1$부터 $n$까지의 번호일 때(같은 번호가 있어도 된다)
   $$
   \begin{aligned}
   &a_{i_1, i_2}\,a_{i_2, i_3} \cdots a_{i_k, i_1} \\
   &\quad \le \operatorname{spr}(A)^k
   \end{aligned}
   $$
   임을 보여라.
2. $A$가 기약이고 $n \ge 2$이면 $\operatorname{spr}(A)$는 모든 대각성분보다 큼을 보여라. $n = 1$이면 어떻게 되는가?
3. 다음 행렬에서 1로 얻는 아래쪽 어림 가운데 $k = 1$인 것과 $k = 3$인 것을 구하고, $\operatorname{spr}(C)$와 견주어라.
   $$
   C = \begin{pmatrix} 1 & 8 & 0 \\ 0 & 1 & 1 \\ 8 & 0 & 1 \end{pmatrix}
   $$
:::

:::solution
**1.** 왼쪽은 $i_1, i_2, \dots, i_k, i_1$을 차례로 지나는 $k$단계 경로를 따른 $A$의 곱이다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (i)에 의해 이것은 $(A^k)_{i_1, i_1}$ 이하이고, [[comparison-of-perron-roots|페론 근의 비교]]의 (4)에 의해 $(A^k)_{i_1, i_1} \le \operatorname{spr}(A)^k$이다.

**2.** $i$를 정하고, $(i, i)$ 성분만 $a_{i,i}$이고 나머지가 $0$인 행렬을 $B$라 하자. $O \le B \le A$이다. $A$가 기약이므로 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (4)의 (i)에 의해 $i$번째가 아닌 행에도 양수인 성분이 있고, $n \ge 2$이므로 그런 행이 있다. 따라서 $B \ne A$이고, 페론 근의 비교의 (2)의 (iii)에 의해 $\operatorname{spr}(B) < \operatorname{spr}(A)$이다. $B$는 대각행렬이므로 [[spectral-radius|스펙트럼 반지름]]의 (3)에 의해 $\operatorname{spr}(B) = a_{i,i}$이다.

$n = 1$이면 $A = \begin{pmatrix} a \end{pmatrix}$이고 $\operatorname{spr}(A) = a$이므로 대각성분과 같다.

**3.** $k = 1$이면 대각성분에서 $1 \le \operatorname{spr}(C)$이다. $k = 3$이고 번호가 $1, 2, 3$이면 $8 \cdot 1 \cdot 8 = 64 \le \operatorname{spr}(C)^3$이므로 $4 \le \operatorname{spr}(C)$이다. 다른 번호로는 더 큰 값이 나오지 않는다. $C$의 양수인 성분으로 세 걸음에 돌아오는 길은 한 자리에 머무는 것과 $1, 2, 3$을 한 바퀴 도는 것뿐이기 때문이다.

$v = (2, 1, 4)$이면 $Cv = (10, 5, 20) = 5v$이다. $C$는 $1, 2, 3, 1$을 지나는 경로가 있어 기약이므로 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (4)에 의해 $\operatorname{spr}(C) = 5$이다. 대각성분 $1$과 한 바퀴의 값 $4$를 더한 것과 같고, 두 어림보다 크다.
:::

:::exercise[나이가 셋인 레슬리 행렬]
레슬리 행렬 $L$의 번식률이 $b_1 = 1$, $b_2 = 2$, $b_3 = 8$이고 생존율이 $s_1 = s_2 = \frac12$이다. 수는 만든 것이다.

1. 오일러–로트카 방정식을 쓰고, 페론 근 $r$와 $R_0$를 구하여라.
2. 안정 나이 분포와 번식가를 구하여라.
3. $x(0) = (21, 0, 0)$일 때와 $x(0) = (0, 0, 21)$일 때 $\dfrac{N(x(t))}{2^t}$의 극한을 각각 구하여라. $N(y)$는 $y$의 성분의 합이다.
:::

:::solution
**1.** $l_1 = 1$, $l_2 = \frac12$, $l_3 = \frac14$이므로 [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 식은
$$
\varphi(\lambda) = \frac1\lambda + \frac{1}{\lambda^2} + \frac{2}{\lambda^3} = 1
$$
이다. $\varphi(2) = \frac12 + \frac14 + \frac14 = 1$이므로 그 항목의 (3)에 의해 $r = 2$이다. $R_0 = \varphi(1) = 4$이다.

**2.** 같은 (3)에 의해 $w = \left(1, \frac14, \frac1{16}\right)$은 페론 벡터이다. 성분의 합이 $\frac{21}{16}$이므로 안정 나이 분포는 $\left(\frac{16}{21}, \frac{4}{21}, \frac{1}{21}\right)$이다.

번식가는 [[stable-age-distribution|안정 나이 분포와 번식가]]의 (1)로 구한다.
$$
\begin{aligned}
u_3 &= \frac{b_3}{r} = 4, \\
u_2 &= \frac{b_2}{r} + b_3\,\frac{l_3}{l_2}\,\frac{1}{r^2} \\
&= 1 + 8 \cdot \frac12 \cdot \frac14 = 2
\end{aligned}
$$
이고 $u_1 = 1$이다. 확인하면 $L^T(1, 2, 4) = (1 + 1,\ 2 + 2,\ 8) = 2\,(1, 2, 4)$이다.

**3.** $b_1 > 0$이므로 레슬리 행렬과 오일러–로트카 방정식의 (5)에 의해 $L$은 원시이다. 안정 나이 분포와 번식가의 (4)의 첫째 극한을 모든 $i$에 대하여 더하면
$$
\frac{N(x(t))}{2^t} \to \frac{\langle u, x(0) \rangle}{\langle u, w \rangle}\,N(w)
$$
이다. $\langle u, w \rangle = 1 + \frac12 + \frac14 = \frac74$이고 $N(w) = \frac{21}{16}$이므로 오른쪽은 $\frac34\langle u, x(0) \rangle$이다.

- $x(0) = (21, 0, 0)$이면 극한은 $\frac34 \cdot 21 = \frac{63}{4}$이다.
- $x(0) = (0, 0, 21)$이면 극한은 $\frac34 \cdot 84 = 63$이다.

처음 수는 같지만 오랜 뒤의 수의 비는 $4$로 다가간다. 나이 $3$의 번식가가 나이 $1$의 네 배이기 때문이다.
:::

:::exercise[번식을 한 걸음 늦추기]
$L$은 번식률 $b_1, \dots, b_n$과 생존율 $s_1, \dots, s_{n-1}$의 레슬리 행렬이고 $r$는 그 페론 근, $R_0$는 오일러–로트카 식의 $1$에서의 값이다. $s$가 양수일 때, 맨 앞에 번식하지 않는 나이를 하나 더해 번식률이 $0, b_1, \dots, b_n$이고 생존율이 $s, s_1, \dots, s_{n-1}$인 $(n + 1) \times (n + 1)$ 레슬리 행렬을 $\tilde L$이라 하자. $\tilde L$의 페론 근을 $\tilde r$, $1$에서의 값을 $\tilde R_0$로 쓴다.

1. $\tilde L$의 오일러–로트카 식을 $L$의 것으로 나타내고, $\tilde R_0 = sR_0$임을 보여라.
2. $s = 1$이라 하자. $r > 1$, $r = 1$, $r < 1$인 경우에 $\tilde r$를 $r$, $1$과 견주어라.
3. $R_0 > 1$일 때 $\tilde r \le 1$인 것은 정확히 $s \le 1/R_0$일 때임을 보여라.
4. $n = 1$이고 $s = 1$일 때 $\tilde r$를 구하여 2를 확인하여라.
:::

:::solution
**1.** $\tilde L$의 살아남는 비율을 $\tilde l_k$라 하면 $\tilde l_1 = 1$이고 $1 \le k \le n$에서 $\tilde l_{k+1} = s\,l_k$이다. 양수 $\lambda$에서
$$
\begin{aligned}
\tilde\varphi(\lambda) &= \sum_{k=1}^{n} b_k\,s\,l_k\,\lambda^{-(k+1)} \\
&= \frac s\lambda\,\varphi(\lambda)
\end{aligned}
$$
이다. $\lambda = 1$을 넣으면 $\tilde R_0 = sR_0$이다.

**2.** [[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 (3)을 $\tilde L$에 쓴다. 양수 $\lambda$에서 $\tilde\varphi(\lambda)$가 $1$보다 크면 $\lambda < \tilde r$이고, $1$이면 $\lambda = \tilde r$, $1$보다 작으면 $\tilde r < \lambda$이다. $s = 1$이고 $\varphi(r) = 1$이므로 $\tilde\varphi(r) = \frac1r$이고 $\tilde\varphi(1) = R_0$이다. 같은 항목의 (4)에 의해 $R_0$와 $1$의 크기는 $r$와 $1$의 크기와 같은 방향이다.

- $r > 1$이면 $\tilde\varphi(r) < 1 < \tilde\varphi(1)$이므로 $1 < \tilde r < r$이다.
- $r = 1$이면 $\tilde\varphi(1) = 1$이므로 $\tilde r = 1$이다.
- $r < 1$이면 $\tilde\varphi(1) < 1 < \tilde\varphi(r)$이므로 $r < \tilde r < 1$이다.

늦추면 늘어나는 것도 줄어드는 것도 느려지고, $1$의 어느 쪽인지는 바뀌지 않는다.

**3.** 레슬리 행렬과 오일러–로트카 방정식의 (4)를 $\tilde L$에 쓰면 $\tilde r \le 1$인 것은 정확히 $\tilde R_0 = sR_0 \le 1$일 때이다.

**4.** $L = \begin{pmatrix} b_1 \end{pmatrix}$이고 $r = b_1$이다. $\tilde\varphi(\lambda) = b_1\lambda^{-2}$이므로 $\tilde r = \sqrt{b_1}$이다. $b_1 > 1$이면 $1 < \sqrt{b_1} < b_1$, $b_1 = 1$이면 $1$, $0 < b_1 < 1$이면 $b_1 < \sqrt{b_1} < 1$이어서 2와 맞다.
:::

:::exercise[단계에 머무를 수 있는 모형]
어린 단계와 다 자란 단계가 있다. 한 걸음 동안 어린 개체는 비율 $a$로 그대로 남고 비율 $g$로 자라며, 다 자란 개체는 비율 $d$로 살아남고 하나마다 어린 개체를 $f$만큼 낳는다. $0 \le a < 1$, $0 \le d < 1$이고 $f$, $g$는 양수이다.
$$
T = \begin{pmatrix} a & 0 \\ g & d \end{pmatrix}, \qquad F = \begin{pmatrix} 0 & f \\ 0 & 0 \end{pmatrix}
$$
라 하자.

1. $T$와 $F$가 순재생산수의 세 조건을 만족함을 보이고 $R_0$를 구하여라.
2. 성장률이 $1$이 되는 $f$를 구하여라.
3. $a = d = \frac12$, $g = \frac14$일 때 성장률 $r$와 $R_0$를 $f$의 식으로 나타내고, $f = 4$, $f = 1$, $f = \frac14$에서 두 수를 견주어라. 수는 만든 것이다.
:::

:::solution
**1.** $T + F$에서 $1, 2, 1$을 지나는 경로의 두 성분은 $f$와 $g$로 양수이므로 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (5)에 의해 $T + F$는 기약이다. $T$는 삼각행렬이므로 [[spectral-radius|스펙트럼 반지름]]의 (3)에 의해 $\operatorname{spr}(T)$는 $a$와 $d$ 가운데 큰 수이고 $1$보다 작다. $f > 0$이므로 $F \ne O$이다. 이제
$$
(I_2 - T)^{-1} = \begin{pmatrix} \frac{1}{1 - a} & 0 \\ \frac{g}{(1 - a)(1 - d)} & \frac{1}{1 - d} \end{pmatrix}
$$
이고
$$
F(I_2 - T)^{-1} = \begin{pmatrix} \frac{fg}{(1 - a)(1 - d)} & \frac{f}{1 - d} \\ 0 & 0 \end{pmatrix}
$$
이다. 이것도 삼각행렬이므로
$$
R_0 = \frac{fg}{(1 - a)(1 - d)}
$$
이다. 어린 개체 하나가 자라서 어른이 되는 몫 $\frac{g}{1 - a}$와 어른 하나가 평생 낳는 수 $\frac{f}{1 - d}$의 곱이다.

**2.** [[net-reproduction-number|순재생산수와 성장률]]의 (3)에 의해 성장률이 $1$인 것은 정확히 $R_0 = 1$일 때이므로 $f = \dfrac{(1 - a)(1 - d)}{g}$이다.

**3.** $R_0 = \dfrac{f/4}{1/4} = f$이다. $v = (2\sqrt f, 1)$이라 하면
$$
\begin{aligned}
(T + F)v &= \Bigl(\sqrt f + f,\ \frac{\sqrt f}{2} + \frac12\Bigr) \\
&= \frac{1 + \sqrt f}{2}\,v
\end{aligned}
$$
이고 $v > 0$이므로 [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (4)에 의해 $r = \dfrac{1 + \sqrt f}{2}$이다.

- $f = 4$이면 $r = \frac32 < 4 = R_0$이다.
- $f = 1$이면 $r = 1 = R_0$이다.
- $f = \frac14$이면 $R_0 = \frac14 < \frac34 = r$이다.

순재생산수와 성장률의 (4)가 말하는 대로 $r$는 $1$과 $R_0$ 사이에 있다. $R_0$는 한 세대에 몇 배가 되는지를, $r$는 한 걸음에 몇 배가 되는지를 재는 수이다.
:::

:::exercise[모든 나이의 번식률과 생존율이 같을 때]
$b$와 $s$는 양수이고, 모든 번식률이 $b$, 모든 생존율이 $s$인 $n \times n$ 레슬리 행렬을 $L_n$, 그 페론 근을 $r_n$이라 하자.

1. $r_1 = b$이고, $n \ge 2$이면 $b < r_n < b + s$임을 보여라.
2. $r_n < r_{n+1}$임을 보여라.
3. $r_n$은 $n$이 커질 때 $b + s$로 수렴함을 보여라.
4. $b = \frac12$, $s = \frac34$일 때 $r_n > 1$인 가장 작은 $n$을 구하여라. 수는 만든 것이다.
:::

:::solution
$L_n$에서 살아남는 비율은 $l_k = s^{k-1}$이므로 양수 $\lambda$에서
$$
\varphi_n(\lambda) = \sum_{k=1}^{n} b\,s^{k-1}\lambda^{-k}
$$
이다.

**1.** $L_1 = \begin{pmatrix} b \end{pmatrix}$이므로 $r_1 = b$이다. $n \ge 2$라 하자. $L_n$의 열 합은 마지막 열만 $b$이고 나머지 열은 $b + s$이다. $L_n$은 기약이고([[leslie-matrix|레슬리 행렬과 오일러–로트카 방정식]]의 (1)) 열 합이 모두 같지 않으므로 [[comparison-of-perron-roots|페론 근의 비교]]의 (3)에 의해 $b < r_n < b + s$이다.

**2.** $\varphi_{n+1}(\lambda) = \varphi_n(\lambda) + b\,s^n\lambda^{-(n+1)}$이므로 $\varphi_{n+1}(r_n) = 1 + b\,s^n r_n^{-(n+1)} > 1$이다. 레슬리 행렬과 오일러–로트카 방정식의 (3)에 의해 $r_n < r_{n+1}$이다.

**3.** $s < \lambda < b + s$인 $\lambda$를 아무것이나 잡자. $\varphi_n(\lambda)$는 첫째 항이 $\frac b\lambda$이고 공비가 $\frac s\lambda$인 등비급수의 부분합이고 $0 < \frac s\lambda < 1$이므로, [[geometric-series|등비급수]]의 (2)에 의해 $n$이 커질 때
$$
\frac{b/\lambda}{1 - s/\lambda} = \frac{b}{\lambda - s} > 1
$$
로 수렴한다. 따라서 어떤 번호부터는 $\varphi_n(\lambda) > 1$이고, 레슬리 행렬과 오일러–로트카 방정식의 (3)에 의해 $\lambda < r_n$이다. 1에 의해 $r_n < b + s$이고 $\lambda$는 $b + s$에 얼마든지 가깝게 잡을 수 있으므로 $r_n$은 $b + s$로 수렴한다.

**4.** $\varphi_n(1)$을 $1$과 견주면 된다(레슬리 행렬과 오일러–로트카 방정식의 (4)). $\varphi_1(1) = \frac12$, $\varphi_2(1) = \frac12 + \frac38 = \frac78$이고
$$
\varphi_3(1) = \frac78 + \frac{9}{32} = \frac{37}{32}
$$
이다. 2에 의해 $r_n$은 $n$에 대하여 커지므로 답은 $n = 3$이다. $n$이 아무리 커도 $r_n < \frac54$이다.
:::

:::exercise[줄어드는 두 환경을 번갈아 겪으면]
$$
A = \begin{pmatrix} 0 & \frac43 \\ \frac13 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & \frac13 \\ \frac43 & 0 \end{pmatrix}
$$
이라 하자. 수는 만든 것이다.

1. $\operatorname{spr}(A)$와 $\operatorname{spr}(B)$를 구하고, 한 행렬만 되풀이해 곱하면 어떤 $x$에서 출발해도 $0$으로 가는 것을 보여라.
2. $A$와 $B$를 번갈아 곱한다. $x = (0, 1)$과 $x = (1, 0)$에서 출발할 때 $(BA)^kx$를 구하여라.
3. $\operatorname{spr}(BA) \le \operatorname{spr}(B)\operatorname{spr}(A)$와 $\operatorname{spr}(A + B) \le \operatorname{spr}(A) + \operatorname{spr}(B)$가 이 두 행렬에서 성립하는가?
4. $BA$는 기약인가? 2에서 처음 벡터에 따라 결과가 갈린 것과 어떤 관계가 있는가?
:::

:::solution
**1.** $A(2, 1) = \left(\frac43, \frac23\right) = \frac23(2, 1)$이다. $A$는 $1, 2, 1$을 지나는 경로가 있어 기약이므로([[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 (5)) [[perron-frobenius-theorem|페론–프로베니우스 정리]]의 (4)에 의해 $\operatorname{spr}(A) = \frac23$이다. $B = A^T$이므로 [[spectral-radius|스펙트럼 반지름]]의 (1)의 (i)에 의해 $\operatorname{spr}(B) = \frac23$이다. 둘 다 $1$보다 작으므로 [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 모든 $x$에서 $A^kx$와 $B^kx$의 성분은 $0$으로 수렴한다.

**2.** 먼저 $A$, 다음에 $B$를 곱하는 두 걸음은
$$
BA = \begin{pmatrix} \frac19 & 0 \\ 0 & \frac{16}{9} \end{pmatrix}
$$
이다. 따라서 $(BA)^k(0, 1) = \left(0, \left(\frac{16}{9}\right)^k\right)$은 한없이 커지고, $(BA)^k(1, 0) = \left(\left(\frac19\right)^k, 0\right)$은 $0$으로 간다.

**3.** 둘 다 성립하지 않는다. $\operatorname{spr}(BA) = \frac{16}{9}$이고 $\operatorname{spr}(B)\operatorname{spr}(A) = \frac49$이다. 또
$$
A + B = \begin{pmatrix} 0 & \frac53 \\ \frac53 & 0 \end{pmatrix}
$$
은 $(1, 1)$을 $\frac53$배로 보내는 기약 비음행렬이므로 $\operatorname{spr}(A + B) = \frac53$이고, 이것은 $\frac23 + \frac23 = \frac43$보다 크다.

**4.** $BA$의 $(1, 2)$ 성분과 $(2, 1)$ 성분은 모든 거듭제곱에서 $0$이므로 $BA$는 기약이 아니다. $A$와 $B$가 모두 기약이어도 곱은 기약이 아닐 수 있다. 기약이라면 $0$ 이상인 고유벡터의 고윳값은 페론 근 하나뿐이지만(페론–프로베니우스 정리의 (4)), 여기서는 $(1, 0)$과 $(0, 1)$이 서로 다른 고윳값 $\frac19$과 $\frac{16}{9}$을 갖는다. 그래서 어느 쪽에서 출발했는지에 따라 결과가 갈렸다.
:::
