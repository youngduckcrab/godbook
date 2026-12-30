---
written_by: Claude
status: reviewed
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec06, SVP 를 CVP 로 환원하는 정리, lec06 - Algorithms for SVP, CVP.tex:49–70 — 문제 '가장 짧은 벡터를 가장 가까운 벡터로'와 같은 내용(기저의 벡터 하나를 두 배 한 격자와 그 벡터까지의 거리를 본다)"
added: 2026-12-29
---

:::exercise[부분집합의 합을 격자로 옮기기]
수 $s$, $a_1, \dots, a_r$에 대하여 [[closest-vector-problem-is-np-complete|가장 가까운 벡터 문제는 NP 완전이다]]라는 항목에서 정한 $K$, $B$, $t$를 생각한다.

1. $(a_1, a_2, a_3) = (4, 6, 9)$이고 $s = 13$일 때 $K$, $B$, $t$를 적고, $\lVert x - t \rVert^2 \le 3$인 $x \in \mathfrak{L}(B)$를 하나 구하라.
2. 1에서 $s$만 $12$로 바꾸면 $\operatorname{dist}(t, \mathfrak{L}(B))^2 = 4$임을 보여라.
3. 일반으로 $\lVert x - t \rVert^2 \le r$인 $x \in \mathfrak{L}(B)$의 개수는 $\sum_{i \in I} a_i = s$인 $I \subseteq \{1, \dots, r\}$의 개수와 같음을 보여라.
4. $r = 2$, $a_1 = a_2 = 0$, $s = 0$이면 3의 개수는 얼마인가?
:::

:::solution
**1.** $K = 4 + 6 + 9 + 13 + 1 = 33$이고
$$
\begin{aligned}
B &= \begin{pmatrix} 33 & 4 & 6 & 9 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{pmatrix}, \\
t &= (13, 1, 1, 1)
\end{aligned}
$$
이다. $4 + 9 = 13$이므로 $z = (0, 1, 0, 1)$로 두면 $x = Bz = (13, 2, 0, 2)$이고 $x - t = (0, 1, -1, 1)$, $\lVert x - t \rVert^2 = 3$이다.

**2.** $4$, $6$, $9$의 부분집합의 합은 $0, 4, 6, 9, 10, 13, 15, 19$이고 $12$는 없다. [[closest-vector-problem-is-np-complete|가장 가까운 벡터 문제는 NP 완전이다]]의 (1)에 의해 $\langle B, t, 3 \rangle \notin \mathrm{CVP}$이고, [[shortest-and-closest-vector-problems|가장 짧은 벡터 문제와 가장 가까운 벡터 문제]]의 (3)에 의해 거리의 제곱은 $3$보다 큰 수, 곧 $4$ 이상이다. 1과 같은 $z$에서 $x = (13, 2, 0, 2)$이고 $t = (12, 1, 1, 1)$이므로 $\lVert x - t \rVert^2 = 1 + 3 = 4$이다.

**3.** $z = (y, x_1, \dots, x_r) \in \mathbb{Z}^{r+1}$이고 $g = Ky + a_1x_1 + \cdots + a_rx_r - s$이면
$$
\begin{aligned}
\lVert Bz - t \rVert^2 = g^2 &+ (2x_1 - 1)^2 + \cdots \\
&+ (2x_r - 1)^2
\end{aligned}
$$
이다. $2x_i - 1$은 홀수이므로 제곱이 $1$ 이상이다. 따라서 이 값이 $r$ 이하인 것은 정확히 $g = 0$이고 모든 $x_i$가 $0$이거나 $1$일 때이다. 이때 $a_1x_1 + \cdots + a_rx_r - s = -Ky$의 절댓값은 $K$보다 작으므로 $y = 0$이고, $I = \{i : x_i = 1\}$에서 $\sum_{i \in I} a_i = s$이다. 거꾸로 이런 $I$마다 $y = 0$과 $x_i$가 하나로 정해지고 위의 조건이 성립한다. $\det B \ne 0$이므로 서로 다른 $z$는 서로 다른 $Bz$를 주고, 두 개수는 같다.

**4.** 네 부분집합의 합이 모두 $0$이므로 $4$이다. $K = 1$이고, 네 원소는 $(0, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$, $(0, 2, 2)$이다.
:::

:::exercise[가장 짧은 벡터를 가장 가까운 벡터로]
$B$는 $\det B \ne 0$인 $N \times N$ 정수행렬이고 $b_1, \dots, b_N$은 그 열이다. $B$의 $i$번째 열만 $2b_i$로 바꾼 행렬을 $B_i$라 하자.

1. $\operatorname{dist}(b_i, \mathfrak{L}(B_i))$는 $b_i$의 계수가 홀수인 $\mathfrak{L}(B)$의 원소의 노름의 최솟값임을 보여라.
2. $\lambda_1(\mathfrak{L}(B))$는 $\operatorname{dist}(b_i, \mathfrak{L}(B_i))$($1 \le i \le N$) 가운데 가장 작은 것과 같음을 보여라.
3. 수 $d$에 대하여, $\langle B, 0, d \rangle \in \mathrm{SVP}$인 것은 정확히 $\langle B_i, b_i, d \rangle \in \mathrm{CVP}$인 $i$가 있을 때임을 보여라.
4. $b_1 = (5, 1)$, $b_2 = (4, 3)$에서 2의 두 거리를 구하라.
:::

:::solution
**1.** $\mathfrak{L}(B_i)$는 $\mathfrak{L}(B)$의 원소 $m_1b_1 + \cdots + m_Nb_N$ 가운데 $m_i$가 짝수인 것 전체이다. $x \in \mathfrak{L}(B_i)$이면 $b_i - x$는 $b_i$의 계수가 홀수인 원소이고, 거꾸로 $b_i$의 계수가 홀수인 $w \in \mathfrak{L}(B)$는 $x = b_i - w \in \mathfrak{L}(B_i)$로 $b_i - x$와 같다. $\lVert x - b_i \rVert = \lVert w \rVert$이므로 두 최솟값은 같다.

**2.** 계수가 홀수인 원소는 $0$이 아니므로 1의 최솟값은 모두 $\lambda_1(\mathfrak{L}(B))$ 이상이다. $v = m_1b_1 + \cdots + m_Nb_N$을 $\mathfrak{L}(B)$의 가장 짧은 벡터라 하자([[shortest-and-closest-vector-problems|가장 짧은 벡터 문제와 가장 가까운 벡터 문제]]의 (2)). $m_1, \dots, m_N$이 모두 짝수이면 $\frac{1}{2}v$가 $\mathfrak{L}(B)$의 $0$이 아닌 더 짧은 원소가 되어 어긋난다. 따라서 $m_i$가 홀수인 $i$가 있고, 그 $i$에서 $\operatorname{dist}(b_i, \mathfrak{L}(B_i)) \le \lVert v \rVert = \lambda_1(\mathfrak{L}(B))$이다.

**3.** $\det B_i = 2\det B \ne 0$이다. 같은 항목의 (3)에 의해 $\langle B, 0, d \rangle \in \mathrm{SVP}$인 것은 정확히 $\lambda_1(\mathfrak{L}(B))^2 \le d$일 때이고, $\langle B_i, b_i, d \rangle \in \mathrm{CVP}$인 것은 정확히 $\operatorname{dist}(b_i, \mathfrak{L}(B_i))^2 \le d$일 때이다. 2에 의해 앞의 조건은 뒤의 조건이 어느 $i$에서 성립하는 것과 같다.

**4.** $w = b_1 - b_2 = (1, -2)$는 노름의 제곱이 $5$이고, $w$와 $b_2$도 $\mathfrak{L}(B)$의 $\mathbb{Z}$-기저이다. $\lVert w \rVert^2 = 5$, $\langle w, b_2 \rangle = -2$, $\lVert b_2 \rVert^2 = 25$이므로
$$
\begin{aligned}
&\lVert m_1w + m_2b_2 \rVert^2 \\
&\quad = 5m_1^2 - 4m_1m_2 + 25m_2^2 \\
&\quad = 5\Bigl(m_1 - \frac{2m_2}{5}\Bigr)^2 + \frac{121}{5}m_2^2
\end{aligned}
$$
이다. $m_2 \ne 0$이면 $24$보다 크고 $m_2 = 0$이면 $5m_1^2$이므로 $\lambda_1(\mathfrak{L}(B))^2 = 5$이다. $w = b_1 - b_2$는 두 계수가 모두 홀수이므로 1에 의해 두 거리는 모두 $\sqrt{5}$이다.
:::

:::exercise[법 4의 두 합동식]
$q = 4$이고 $A = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 2 \end{pmatrix}$라 하자.

1. $f_A(z)$로 나타나는 벡터를 모두 구하고 $\operatorname{covol}(\mathfrak{L}_4^{\perp}(A))$와 $\operatorname{covol}(\mathfrak{L}_4(A))$를 구하라.
2. $\mathfrak{L}_4^{\perp}(A)$의 가장 짧은 벡터의 노름을 구하라.
3. $\mathfrak{L}_4(A)$의 가장 짧은 벡터의 노름을 구하라.
:::

:::solution
**1.** $d = z_2 + z_3$으로 두면 $Az = (2z_1 + d, 2d)$이다. $d$가 짝수이면 둘째 성분은 $4$의 배수이고 첫째 성분은 짝수이다. $d$가 홀수이면 둘째 성분의 나머지는 $2$이고 첫째 성분은 홀수이다. $z_1$이 $2z_1$의 나머지를 $0$과 $2$로 고르므로 나타나는 벡터는
$$
(0, 0), \quad (2, 0), \quad (1, 2), \quad (3, 2)
$$
의 네 개이다. $h = 4$이므로 [[lattices-from-linear-congruences|연립 합동식이 정하는 격자]]의 (1), (2)에 의해 여부피는 차례로 $4$와 $\frac{4^3}{4} = 16$이다. $h$는 한계 $q^n = 16$보다 작다.

**2.** $z \in \mathfrak{L}_4^{\perp}(A)$이면 $d$는 짝수이고 $2z_1 + d$는 $4$의 배수이다. 노름이 $1$인 정수점은 $\pm e_i$이다. $\pm e_1$에서는 $2z_1 + d = \pm 2$이고, $\pm e_2$와 $\pm e_3$에서는 $d = \pm 1$이므로 모두 이 격자에 들지 않는다. $(0, 1, -1)$은 $d = 0$이므로 이 격자에 든다. 가장 짧은 벡터의 노름은 $\sqrt{2}$이다.

**3.** $s = (s_1, s_2)$이면 $A^Ts = (2s_1, s_1 + 2s_2, s_1 + 2s_2)$이다. $c = s_1 + 2s_2$는 $s_1$이 짝수이면 짝수, 홀수이면 홀수이다. $y \equiv A^Ts \pmod 4$라 하자.

- $s_1$이 홀수이면 $y_1 \equiv 2 \pmod 4$이므로 $|y_1| \ge 2$이고, $y_2$와 $y_3$은 홀수이다. 따라서 $\lVert y \rVert^2 \ge 4 + 1 + 1 = 6$이다.
- $s_1$이 짝수이면 $y_1$은 $4$의 배수이고, $y_2$와 $y_3$은 둘 다 $4$의 배수이거나 둘 다 $4$로 나눈 나머지가 $2$이다. $y \ne 0$이면 앞의 경우 $\lVert y \rVert^2 \ge 16$이고 뒤의 경우 $\lVert y \rVert^2 \ge 4 + 4 = 8$이다.

$s = (1, 0)$에서 $(2, 1, 1)$의 노름의 제곱이 $6$이므로 답은 $\sqrt{6}$이다.
:::

:::exercise[충돌이 없는 경우와 짧은 해]
$q = 101$이고 $A = (1\ \ 10\ \ 37)$이라 하자.

1. $f_A$는 $\{0, 1\}^3$에서 충돌을 갖지 않음을 보여라. 짧은 정수해와 해시 함수의 (2)의 (iii)에 어긋나는가?
2. 짧은 정수해와 해시 함수의 (1)을 써서, $0$이 아니고 모든 성분의 절댓값이 $4$ 이하인 $z \in \mathfrak{L}_{101}^{\perp}(A)$가 있음을 보여라. (1)은 같은 말을 $3$에 대해서도 보장하는가?
3. $\mathfrak{L}_{101}^{\perp}(A)$의 모든 LLL 축소 기저에서 첫 벡터의 노름의 제곱은 $43$ 이하임을 보여라.
4. 노름의 제곱이 $10$인 $\mathfrak{L}_{101}^{\perp}(A)$의 원소를 하나 찾아라.
:::

:::solution
**1.** $x \in \{0, 1\}^3$에서 $x_1 + 10x_2 + 37x_3$의 값은
$$
0, 1, 10, 11, 37, 38, 47, 48
$$
이다. 모두 다르고 $101$보다 작으므로 나머지도 모두 다르다. 충돌은 없다. $2^3 = 8$은 $101$보다 크지 않으므로 [[short-integer-solutions-and-hashing|짧은 정수해와 해시 함수]]의 (2)의 (iii)의 가정이 성립하지 않고, 어긋나는 것이 없다.

**2.** $m = 3$, $n = 1$이다. $b = 4$이면 $(4 + 1)^3 = 125 > 101$이므로 (1)에 의해 그런 $z$가 있다. $b = 3$이면 $4^3 = 64$는 $101$보다 크지 않으므로 (1)은 아무것도 보장하지 않는다.

**3.** 같은 항목의 (3)에 의해 $\lVert b_1 \rVert^6 \le 2^3 \cdot 101^2 = 81608$이다. $b_1$의 성분은 정수이므로 $\lVert b_1 \rVert^2$은 자연수이고, $44^3 = 85184 > 81608$이므로 $\lVert b_1 \rVert^2 \le 43$이다.

**4.** $10 \cdot 1 + 37 \cdot (-3) = -101$이므로 $(0, 1, -3)$이 그렇다. 성분의 절댓값이 $3$ 이하이므로 2의 $b = 3$에서도 해는 있다. (1)은 해가 있기에 충분한 조건이고 필요한 조건은 아니다.
:::

:::exercise[배낭 암호 한 벌]
$b = (2, 5, 9, 20, 40)$, $m = 83$, $w = 31$로 머클–헬먼 암호를 만든다.

1. $b$, $m$, $w$가 조건을 만족하는지 확인하고 공개하는 수열 $a$를 구하라.
2. $x = (1, 0, 1, 1, 0)$의 암호문 $s$를 구하라.
3. $31 \cdot 75 \equiv 1 \pmod{83}$임을 확인하고, $s$에서 $x$를 되찾아라.
4. $b = (1, 2, 4, 8)$, $m = 16$은 초증가 수열과 $m$의 조건을 만족한다. $w = 4$로 두면 서로 다른 두 $x \in \{0, 1\}^4$의 암호문이 같아지는 예를 들어라. 어떤 조건이 깨졌는가?
:::

:::solution
**1.** $5 > 2$, $9 > 7$, $20 > 16$, $40 > 36$이므로 $b$는 초증가이고, 합은 $76 < 83$이다. $83 = 2 \cdot 31 + 21$, $31 = 21 + 10$, $21 = 2 \cdot 10 + 1$이므로 $31$과 $83$은 서로소이다. $31b_i$는 $62$, $155$, $279$, $620$, $1240$이고 $83$으로 나눈 나머지는
$$
a = (62, 72, 30, 39, 78)
$$
이다.

**2.** $s = 62 + 30 + 39 = 131$이다.

**3.** $31 \cdot 75 = 2325 = 28 \cdot 83 + 1$이다. $75 \cdot 131 = 9825 = 118 \cdot 83 + 31$이므로 [[knapsack-cryptosystem-and-lll|배낭 암호와 LLL]]의 (2)에 의해 $\langle b, x \rangle = 31$이다. 같은 항목의 (1)을 쓴다. $31 < 40$이므로 $x_5 = 0$, $31 \ge 20$이므로 $x_4 = 1$이고 $11$이 남는다. $11 \ge 9$이므로 $x_3 = 1$이고 $2$가 남는다. $2 < 5$이므로 $x_2 = 0$, $2 \ge 2$이므로 $x_1 = 1$이고 $0$이 남는다. $x = (1, 0, 1, 1, 0)$이다.

**4.** $4b_i$를 $16$으로 나눈 나머지는 $a = (4, 8, 0, 0)$이다. $(1, 0, 0, 0)$과 $(1, 0, 1, 0)$의 암호문은 모두 $4$이므로 암호문만으로는 어느 쪽인지 알 수 없다. $w$와 $m$이 서로소라는 조건이 깨졌다. $4w' \equiv 1 \pmod{16}$인 $w'$이 없으므로 (2)의 방법을 시작할 수 없다.
:::

:::exercise[암호문 두 개를 더하면]
오차가 있는 연립 합동식과 암호의 기호를 쓰고 $h = \bigl\lfloor \frac{q}{2} \bigr\rfloor$로 둔다. 같은 공개 열쇠 $(A, y)$로 비트 $\mu$, $\mu'$을 각각 $x, x' \in \{0, 1\}^m$으로 감춘 암호문을 $(u, v)$, $(u', v')$이라 하자. $(u + u', v + v')$에 복호화를 그대로 쓴다.

1. $c = (v + v') - \langle s, u + u' \rangle$이면 $c \equiv \delta + (\mu + \mu')h \pmod q$이고 $|\delta| \le 2E$인 정수 $\delta$가 있음을 보여라.
2. $4E + 2 < h$이면 복호화의 결과는 $\mu = \mu'$일 때 $0$, $\mu \ne \mu'$일 때 $1$임을 보여라.
3. $q = 13$, $n = m = 1$, $A = (1)$, $s = 3$, $e = (-1)$, $x = x' = (1)$, $\mu = \mu' = 1$에서 계산하라. 암호문 하나는 바르게 풀리는데 합은 $1$로 읽힌다는 것을 보이고, 2의 조건을 확인하라.
:::

:::solution
**1.** [[learning-with-errors-encryption|오차가 있는 연립 합동식과 암호]]의 (1)을 두 암호문에 쓰면 $v - \langle s, u \rangle \equiv \langle e, x \rangle + \mu h$이고 $v' - \langle s, u' \rangle \equiv \langle e, x' \rangle + \mu'h \pmod q$이다. 더하고 $\delta = \langle e, x \rangle + \langle e, x' \rangle$로 두면 된다. 두 항의 절댓값은 각각 $E$ 이하이다.

**2.** $\lVert c \rVert_q$는 $c$와 법 $q$로 합동인 수로 바꾸어도 같다. $q$가 짝수이면 $2h = q$이고, 홀수이면 $2h = q - 1$이다.

- $\mu = \mu' = 0$이면 $c \equiv \delta$이므로 $\lVert c \rVert_q \le 2E$이고 $4E < h$이다. 결과는 $0$이다.
- $\mu = \mu' = 1$이면 $c \equiv \delta + 2h$이고 이것은 $\delta$나 $\delta - 1$과 합동이다. $\lVert c \rVert_q \le 2E + 1$이고 $2(2E + 1) < h$이므로 결과는 $0$이다.
- $\mu \ne \mu'$이면 $c \equiv \delta + h$이다. 정수 $j$가 $0$ 이하이면 $h + \delta - jq \ge h - 2E$이고, $j$가 $1$ 이상이면 $jq - h - \delta \ge q - h - 2E \ge h - 2E$이다. 따라서 $\lVert c \rVert_q \ge h - 2E$이고 $2(h - 2E) = h + (h - 4E) > h$이므로 결과는 $1$이다.

**3.** $h = 6$, $E = 1$이다. $y = 3 - 1 = 2$로 잡으면 암호문은 $u = 1$, $v = 2 + 6 = 8$이다. $c = 8 - 3 = 5$에서 가장 가까운 $13$의 배수까지의 거리는 $5$이고 $2 \cdot 5 \ge 6$이므로 $1$로 바르게 읽는다. $2E = 2 < 6$이므로 오차가 있는 연립 합동식과 암호의 (2)가 말하는 대로이다.

합은 $(2, 16)$이고 $c = 16 - 6 = 10$이다. $13$까지의 거리는 $3$이고 $2 \cdot 3 = 6$은 $6$보다 작지 않으므로 $1$로 읽는다. $\mu = \mu'$인데 $0$이 아니다. 2의 조건은 $4E + 2 = 6 < 6$이 되어 성립하지 않는다. 등호만 되어도 결론이 깨지는 예이다.
:::

:::exercise[오차가 짧으면 가장 가까운 점이 답이다]
$A$는 $n \times m$ 정수행렬이고 $s \in \mathbb{Z}^n$, $e, y \in \mathbb{Z}^m$이며 $y \equiv A^Ts + e \pmod q$라 하자.

1. $\lVert e \rVert < \frac{1}{2}\lambda_1(\mathfrak{L}_q(A))$이면 $y - e$는 $y$에 가장 가까운 $\mathfrak{L}_q(A)$의 원소이고, 그런 원소는 하나뿐임을 보여라.
2. $q = 13$, $A = (1\ \ 5)$이면 $(3, 2)$, $(-2, 3)$이 $\mathfrak{L}_{13}(A)$의 $\mathbb{Z}$-기저임을 보이고 $\lambda_1(\mathfrak{L}_{13}(A))$를 구하라.
3. 2의 $A$에서 $y = (5, 6)$이고 $\lVert e \rVert^2 \le 3$임을 알 때 $e$와, $0 \le s \le 12$인 $s$를 구하라.
4. 2의 $A$에서 $s = 0$, $e = (-2, -1)$이고 $y = e$이면 $y$에 가장 가까운 $\mathfrak{L}_{13}(A)$의 원소는 $y - e$가 아님을 보여라.
:::

:::solution
**1.** [[learning-with-errors-encryption|오차가 있는 연립 합동식과 암호]]의 (3)에 의해 $y - e \in \mathfrak{L}_q(A)$이고 $y$와의 거리는 $\lVert e \rVert$이다. $z \in \mathfrak{L}_q(A)$가 $y - e$와 다르면 $\lVert z - (y - e) \rVert \ge \lambda_1(\mathfrak{L}_q(A)) > 2\lVert e \rVert$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)에 의해
$$
\begin{aligned}
\lVert z - y \rVert &\ge \lVert z - (y - e) \rVert - \lVert e \rVert \\
&> \lVert e \rVert
\end{aligned}
$$
이다.

**2.** $\mathfrak{L}_{13}(A)$는 $y_2 \equiv 5y_1 \pmod{13}$인 정수점 전체이다. $15 \equiv 2$이고 $-10 \equiv 3$이므로 두 벡터는 이 격자에 든다. $f_A(z)$는 $z_1 + 5z_2$의 나머지이고 $0, \dots, 12$가 모두 나타나므로 $h = 13$이고, [[lattices-from-linear-congruences|연립 합동식이 정하는 격자]]의 (2)에 의해 여부피는 $\frac{13^2}{13} = 13$이다. 두 벡터가 정하는 격자의 여부피는 $|3 \cdot 3 - (-2) \cdot 2| = 13$으로 같으므로 [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (ii)에 의해 둘은 $\mathfrak{L}_{13}(A)$의 $\mathbb{Z}$-기저이다. 두 벡터는 직교하고 노름의 제곱이 모두 $13$이므로 $a(3, 2) + b(-2, 3)$의 노름의 제곱은 $13(a^2 + b^2)$이다. 따라서 $\lambda_1(\mathfrak{L}_{13}(A)) = \sqrt{13}$이다.

**3.** $3 < \frac{13}{4}$이므로 1에 의해 $y - e$는 $y$에 가장 가까운 원소이다. $y = \alpha(3, 2) + \beta(-2, 3)$으로 쓰면
$$
\begin{aligned}
\alpha &= \frac{15 + 12}{13} = \frac{27}{13}, \\
\beta &= \frac{-10 + 18}{13} = \frac{8}{13}
\end{aligned}
$$
이다. $a$, $b$가 정수일 때 거리의 제곱은 $13\bigl((\alpha - a)^2 + (\beta - b)^2\bigr)$이므로 $a = 2$, $b = 1$에서 가장 작다. 가장 가까운 원소는 $2(3, 2) + (-2, 3) = (4, 7)$이고 $e = (5, 6) - (4, 7) = (1, -1)$이다. $\lVert e \rVert^2 = 2$로 조건에 맞는다. $s \equiv 4$이고 $5s \equiv 7 \pmod{13}$이므로 $s = 4$이고, $5 \cdot 4 = 20 \equiv 7$로 맞는다.

**4.** $y - e = 0$과의 거리의 제곱은 $5$이다. $-(3, 2) = (-3, -2)$도 $\mathfrak{L}_{13}(A)$의 원소이고 $y = (-2, -1)$과의 거리의 제곱은 $2$이다. $5 > \frac{13}{4}$이므로 1의 가정이 성립하지 않는다.
:::
