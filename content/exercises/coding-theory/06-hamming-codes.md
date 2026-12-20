---
written_by: Claude
status: reviewed
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs, Example 1.12, p.14 — 문제 '이진 해밍 부호의 해밍 무게가 3인 부호어'와 같은 사실(출처는 이진 [2^m − 1, 2^m − 1 − m, 3] 해밍 부호에서 해밍 무게가 3인 부호어의 받침이 슈타이너 삼중계 STS(2^m − 1)을 이룬다고 적는다. 곧 서로 다른 두 자리를 품는 받침이 꼭 하나이다. 이 문제는 그것을 검사 행렬의 열로 직접 보이고 개수를 센다)"
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercise 26(d), p.112–113 — 문제 '열 하나를 뺀 길이 6인 이진 선형 부호'와 같은 발상(출처는 해밍 행렬에서 열을 뺀 shortened 부호에서 어떤 증후는 여러 오류를 나타낼 수 있다는 예를 들게 한다)"
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercise 26(b), p.112 — 문제 '길이 15인 이진 해밍 부호의 복호'와 같은 발상(출처는 열이 이진수 1, …, 6 인 3 × 6 행렬에서 받은 단어의 증후가 오류의 자리를 이진수로 알려 준다는 것을 쓰게 한다. 이 문제는 B_4 로 길이 15에서 한다)"
added: 2026-12-20
---

:::exercise[길이 15인 이진 해밍 부호의 복호]
$B_4 \in M_{4 \times 15}(\mathbb{Z}_2)$를 [[hamming-code|해밍 부호]]의 (4)의 (ii)의 행렬, $C = \operatorname{Ker} T_{B_4}$를 그 해밍 부호라 하자. $\mathbb{Z}_2$의 원소를 $0$, $1$로 줄여 쓰고 단어를 $a_1 a_2 \cdots a_{15}$로 쓴다.

1. 받은 단어 $r = 011001001011101$을 $B_4$에 의한 해밍 복호로 되돌려라.
2. 받은 단어 $r' = 110100010000001$을 같은 방법으로 되돌려라.
:::

:::solution
[[hamming-code|해밍 부호]]의 (4)의 (ii)에 의해 $B_4$의 $l$번째 열 $\mathbf{h}_l$은 $l$을 네 자리 이진수로 적은 것이다. [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열로 본 최소 거리]]의 (1)의 (i)에 의해 $B_4 y = \sum_{l=1}^{15} y_l \mathbf{h}_l$이므로, $B_4 y$는 $y_l = 1$인 자리 $l$의 이진 표기를 모두 더한 것이다.

**1.** $r$에서 $1$인 자리는 $2, 3, 6, 9, 11, 12, 13, 15$이고, 그 이진 표기는 차례로
$$
\begin{aligned}
&0010,\ 0011,\ 0110,\ 1001, \\
&1011,\ 1100,\ 1101,\ 1111
\end{aligned}
$$
이다. 좌표마다 $1$의 개수를 세면 첫째 좌표 $5$개, 둘째 $4$개, 셋째 $5$개, 넷째 $5$개이므로 $\mathbb{Z}_2$에서 $B_4 r = 1011 \ne 0$이다. [[hamming-code-decoding|해밍 부호의 복호]]의 (4)에 의해 $l = \operatorname{bin}(1011) = 8 + 2 + 1 = 11$이고, $\operatorname{dec}_{B_4}(r)$는 $r$의 $11$번째 좌표를 바꾼
$$
c = 011001001001101
$$
이다. 같은 항목의 (1)에 의해 $c \in C$이고, $c$는 $r$에서 거리가 $1$인 하나뿐인 부호어이다. 실제로 $c = r - e_{11}$이므로 $B_4 c = B_4 r - \mathbf{h}_{11} = 1011 - 1011 = 0000$이다.

**2.** $r'$에서 $1$인 자리는 $1, 2, 4, 8, 15$이고 이진 표기는 $0001$, $0010$, $0100$, $1000$, $1111$이다. 좌표마다 $1$이 두 개씩이므로 $B_4 r' = 0000$이다. 해밍 복호의 정의에 의해 $\operatorname{dec}_{B_4}(r') = r'$이고, $r'$은 부호어이다.
:::

:::exercise[원소가 셋인 체 위의 길이 13인 해밍 부호의 복호]
$F = \mathbb{Z}_3$이고 $\mathbb{Z}_3$의 원소를 $0$, $1$, $2$로 줄여 쓴다.
$H \in M_{3 \times 13}(F)$를 $l$번째 열이 아래 목록의 $l$번째 단어인 행렬이라 하자(단어 $abc$는 위에서부터 성분이 $a$, $b$, $c$인 열이다).
$$
\begin{aligned}
&001,\ 010,\ 011,\ 012,\ 100,\ 101,\ 102, \\
&110,\ 111,\ 112,\ 120,\ 121,\ 122
\end{aligned}
$$
곧 $H$의 세 행은 $0000111111111$, $0111000111222$, $1012012012012$이다. $C = \operatorname{Ker} T_H$라 하자.

1. $H$는 $F$ 위의 행이 $3$개인 해밍 행렬이고, $C$는 길이 $13$, 차원 $10$인 해밍 부호임을 보여라.
2. 받은 단어 $r = 0201012122210$을 $H$에 의한 해밍 복호로 되돌려라.
3. 2의 $r$이 어떤 부호어 $c'$에 오류가 정확히 두 개 나서 받은 것이라면 $c'$은 2의 답과 다름을 보여라.
:::

:::solution
**1.** $H$의 열은 위 목록의 단어이고, 열마다 처음으로 $0$이 아닌 성분이 $1$이므로 모두 $\mathcal{L}_3(F)$에 속한다. 거꾸로 $v \in \mathcal{L}_3(F)$에서 처음으로 $0$이 아닌 자리의 성분은 $1$이므로, 그 자리가 첫째 자리이면 $v = 1ab$($a, b \in F$, $9$가지), 둘째 자리이면 $v = 01b$($3$가지), 셋째 자리이면 $v = 001$이고, 이 $13$개는 모두 위 목록에 꼭 한 번씩 나온다. 따라서 $l$에 $l$번째 열을 대응시키는 함수 $\{1, \dots, 13\} \to \mathcal{L}_3(F)$는 전단사이고, $H$는 해밍 행렬이며 $C$는 해밍 부호이다. [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (2)에 의해 차원은 $13 - 3 = 10$이다.

**2.** $H$의 세 행을 $\mathbf{r}_1$, $\mathbf{r}_2$, $\mathbf{r}_3$이라 하면 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (3)의 (i)에 의해 $Hr$의 $j$번째 좌표는 $\mathbf{r}_j \cdot r$이다. $r = (0, 2, 0, 1, 0, 1, 2, 1, 2, 2, 2, 1, 0)$이므로 정수로 계산한 뒤 $3$으로 나눈 나머지를 보면
$$
\begin{aligned}
\mathbf{r}_1 \cdot r &= 0 + 1 + 2 + 1 + 2 \\
&\quad + 2 + 2 + 1 + 0 = 11, \\
\mathbf{r}_2 \cdot r &= (2 + 0 + 1) + (1 + 2 + 2) \\
&\quad + 2(2 + 1 + 0) = 14, \\
\mathbf{r}_3 \cdot r &= 0 + 0 + 2 + 1 + 4 \\
&\quad + 2 + 4 + 1 + 0 = 14
\end{aligned}
$$
이고, $\mathbb{Z}_3$에서 $Hr = 222 \ne 0$이다(첫째 줄은 $5$번째부터 $13$번째 좌표의 합이고, 셋째 줄은 $\mathbf{r}_3$의 $0$이 아닌 성분과 곱한 것만 적었다). $s = Hr$의 선두 자리는 $1$이고 선두 성분은 $a = 2$이므로, [[hamming-code-decoding|해밍 부호의 복호]]의 정의와 해밍 부호의 (3)의 (ii)에 의해 $s = a\,\mathbf{h}_l$인 열은 $\mathbf{h}_l = a^{-1} s = 2 \cdot 222 = 111$, 곧 $l = 9$이다($\mathbb{Z}_3$에서 $2 \cdot 2 = 1$이다). 따라서
$$
\begin{aligned}
\operatorname{dec}_H(r) &= r - 2e_9 \\
&= 0201012102210
\end{aligned}
$$
이다($r$의 $9$번째 좌표 $2$에서 $2$를 뺐다). 해밍 복호의 (1)에 의해 이것을 $c$라 하면 $c \in C$이고 $d_{\mathrm{H}}(r, c) = 1$이다.

**3.** $z = r - c'$이라 하면 $r = c' + z$이고 $\operatorname{wt}(z) = d_{\mathrm{H}}(r, c') = 2$이다([[hamming-weight|해밍 무게]]의 (1)). 해밍 복호의 (3)의 (ii)에 의해 $\operatorname{dec}_H(r)$는 $c'$과 다른 부호어이다. 곧 $c' \ne c$이다. 오류가 하나 이하였다면 (3)의 (i)에 의해 보낸 부호어는 $c$이다. 받은 단어만으로는 이 두 경우를 가릴 수 없다.
:::

:::exercise[이진 해밍 부호의 해밍 무게가 3인 부호어]
$m \ge 2$이고 $H \in M_{m \times n}(\mathbb{Z}_2)$가 $\mathbb{Z}_2$ 위의 행이 $m$개인 해밍 행렬, $C = \operatorname{Ker} T_H$라 하자. $\{1, \dots, n\}$의 원소가 $2$개인 부분집합 전체를 $P$, 해밍 무게가 $3$인 부호어 전체를 $W$라 하자.

1. $\{i, j\} \in P$이면 $c_i = c_j = 1$인 $c \in W$가 꼭 하나 있음을 보여라.
2. $3|W| = C(n, 2)$임을 보이고, $m = 4$일 때 $|W|$를 구하라.
:::

:::solution
$\mathbb{Z}_2$의 원소를 $0$, $1$로 줄여 쓴다. [[hamming-code|해밍 부호]]의 (2)에 의해 $\mathcal{L}_m(\mathbb{Z}_2) = \mathbb{Z}_2^m - \{0\}$이므로, 해밍 행렬의 정의에 의해 $H$의 열 $\mathbf{h}_1, \dots, \mathbf{h}_n$은 $0$이 아닌 원소를 저마다 꼭 한 번씩 지난다. 또 [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열로 본 최소 거리]]의 (1)의 (i)에 의해 $Hx = \sum_l x_l \mathbf{h}_l$이다. 해밍 무게가 $3$인 이진 단어는 세 자리 $a$, $b$, $l$(서로 다름)에서만 $1$인 $e_a + e_b + e_l$이므로, 그것이 $C$에 속하는 것은 정확히 $\mathbf{h}_a + \mathbf{h}_b + \mathbf{h}_l = 0$, 곧 $\mathbf{h}_l = \mathbf{h}_a + \mathbf{h}_b$일 때이다($\mathbb{Z}_2^m$에서 $-v = v$).

**1.** *있다.* $i \ne j$이므로 $\mathbf{h}_i \ne \mathbf{h}_j$이고, 따라서 $v = \mathbf{h}_i + \mathbf{h}_j \ne 0$이다($v = 0$이면 $\mathbf{h}_i = -\mathbf{h}_j = \mathbf{h}_j$). $\mathbf{h}_l = v$인 $l$이 꼭 하나 있다. $l = i$이면 $\mathbf{h}_j = 0$이 되어 어긋나므로 $l \ne i$이고, 같은 까닭으로 $l \ne j$이다. 따라서 $c = e_i + e_j + e_l$은 해밍 무게가 $3$이고 $C$에 속하며 $c_i = c_j = 1$이다.

*하나뿐이다.* $c \in W$이고 $c_i = c_j = 1$이면 $c = e_i + e_j + e_{l'}$인 셋째 자리 $l'$이 있고, 위에서 본 것처럼 $\mathbf{h}_{l'} = \mathbf{h}_i + \mathbf{h}_j = \mathbf{h}_l$이다. 열은 서로 다르므로 $l' = l$이다.

**2.** 1에 의해 $\{i, j\} \in P$에 $c_i = c_j = 1$인 하나뿐인 $c \in W$를 대응시키는 함수 $p : P \to W$가 있다. $c \in W$이고 $c$가 $1$인 세 자리가 $a$, $b$, $l$이면, $p(\{i, j\}) = c$인 것은 정확히 $\{i, j\}$가 $\{a, b, l\}$의 원소가 $2$개인 부분집합일 때이므로, $c$ 위의 섬유는 $\{a, b\}$, $\{a, l\}$, $\{b, l\}$의 $3$개의 원소를 갖는다. $W \subseteq \mathbb{Z}_2^n$은 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|P| = 3|W|$이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|P| = C(n, 2)$이다.

$m = 4$이면 해밍 부호의 (2)에 의해 $n = 2^4 - 1 = 15$이고 $C(15, 2) = 105$이므로 $|W| = 35$이다. ($m = 3$이면 $C(7, 2)/3 = 7$로, [[binary-hamming-code-examples|이진 해밍 부호의 예]]의 (2)의 (iii)의 일곱 개와 맞는다.)
:::

:::exercise[행이 둘인 해밍 행렬이 정하는 해밍 부호]
$F$가 유한체, $q = |F|$이고 $H \in M_{2 \times n}(F)$가 $F$ 위의 행이 $2$개인 해밍 행렬, $C = \operatorname{Ker} T_H$라 하자.

1. $n = q + 1$이고 $C$의 차원은 $q - 1$이며, $C$는 MDS 부호임을 보여라.
2. $C^{\perp}$는 MDS 부호이고 $d_{\min}(C^{\perp}) = q$임을 보여라. $F = \mathbb{Z}_5$이면 $C$와 $C^{\perp}$의 길이, 차원, 최소 거리는 무엇인가?
3. $m \ge 3$이면 $F$ 위의 행이 $m$개인 해밍 행렬이 정하는 해밍 부호는 MDS 부호가 아님을 보여라.
:::

:::solution
**1.** [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (2)에 의해 $(q - 1)n = q^2 - 1 = (q - 1)(q + 1)$이고, [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (1)에 의해 $q - 1 \ge 1$이므로 $n = q + 1$이다. 같은 (2)에 의해 $C$의 차원은 $k = n - 2 = q - 1 \ge 1$이고, (4)에 의해 $d_{\min}(C) = 3$이다. $n - k + 1 = (q + 1) - (q - 1) + 1 = 3$이므로 $C$는 [[mds-code|MDS 부호]]이다.

**2.** $k = q - 1 \le n - 1$이므로 MDS 부호의 (4)에 의해 $C^{\perp}$는 차원이 $n - k = 2$인 MDS 부호이고, $d_{\min}(C^{\perp}) = n - 2 + 1 = q$이다.

$F = \mathbb{Z}_5$이면 $C$는 길이 $6$, 차원 $4$, 최소 거리 $3$이고 $C^{\perp}$는 길이 $6$, 차원 $2$, 최소 거리 $5$이다.

**3.** $m \ge 3$이고 $H'$이 행이 $m$개인 해밍 행렬, $C' = \operatorname{Ker} T_{H'}$의 길이가 $n'$이라 하자. 해밍 부호의 길이, 차원, 최소 거리의 (2)와 (4)에 의해 $C'$의 차원은 $n' - m \ge 1$이고 $d_{\min}(C') = 3$이다. 그런데 $n' - (n' - m) + 1 = m + 1 \ge 4 > 3$이므로 $C'$은 MDS 부호가 아니다.
:::

:::exercise[해밍 부호의 쌍대 부호의 해밍 무게]
$F$가 유한체, $q = |F|$, $m \ge 2$이고 $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬이며 $l$번째 열이 $\mathbf{h}_l$, $C = \operatorname{Ker} T_H$라 하자. $u \in F^m$에 대하여 $x_u = (u \cdot \mathbf{h}_1, \dots, u \cdot \mathbf{h}_n) \in F^n$으로 쓴다.

1. $C^{\perp} = \{x_u : u \in F^m\}$이고, $u \ne 0$이면 $x_u \ne 0$임을 보여라.
2. $u \ne 0$이면 $\operatorname{wt}(x_u) = q^{m-1}$임을 보여라.
3. $C^{\perp}$의 서로 다른 두 부호어 사이의 해밍 거리는 언제나 $q^{m-1}$임을 보여라. $F = \mathbb{Z}_3$, $m = 3$이면 $C^{\perp}$의 부호어는 몇 개이고 그 거리는 얼마인가?
:::

:::solution
**1.** [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (1)에 의해 $H$는 $C$의 검사 행렬이므로, [[parity-check-matrix|검사 행렬]]의 (2)의 (i)에 의해 $H$의 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$은 $C^{\perp}$의 기저이다. 따라서 $C^{\perp}$는 일차결합 $\sum_{j=1}^{m} u_j \mathbf{r}_j$ ($u \in F^m$) 전체이고, 그 $l$번째 좌표는
$$
\sum_{j=1}^{m} u_j H_{jl} = u \cdot \mathbf{h}_l
$$
이므로 $\sum_j u_j \mathbf{r}_j = x_u$이다. 행이 일차독립이므로 $u \ne 0$이면 $x_u \ne 0$이다.

**2.** $u \ne 0$이므로 $u_i \ne 0$인 $i$가 있다. $\beta \in F$마다 $\{v \in F^m : u \cdot v = \beta\}$의 원소에 $i$번째 좌표를 지운 $F^{m-1}$의 원소를 대응시키는 함수는 전단사이다. 역함수가 $i$번째 좌표를 $v_i = u_i^{-1}\bigl(\beta - \sum_{j \ne i} u_j v_j\bigr)$로 채우는 것이기 때문이다. 따라서 $u \cdot v = 0$인 $v$는 $q^{m-1}$개이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $Z = \{v \in F^m : u \cdot v \ne 0\}$은 원소가 $q^m - q^{m-1}$개이다. $u \cdot 0 = 0$이므로 $0 \notin Z$이다.

$L = \{l : u \cdot \mathbf{h}_l \ne 0\}$이라 하면 $\operatorname{wt}(x_u) = |L|$이다. $(a, l) \in (F - \{0\}) \times L$에 $a\,\mathbf{h}_l$을 대응시키는 함수 $\phi$를 보자. [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)의 (iii)에 의해 $u \cdot (a\mathbf{h}_l) = a(u \cdot \mathbf{h}_l) \ne 0$이므로 $\phi$의 값은 $Z$에 속한다. $v \in Z$이면 $v \ne 0$이므로 [[hamming-code|해밍 부호]]의 (3)의 (ii)에 의해 $v = a\,\mathbf{h}_l$인 쌍 $(a, l)$이 꼭 하나 있고 $a \ne 0$이며, $a(u \cdot \mathbf{h}_l) = u \cdot v \ne 0$이므로 $l \in L$이다. 따라서 $\phi$는 $Z$로의 전단사이다. 정의역의 원소를 둘째 성분으로 나누면 $l \in L$ 위의 섬유가 $(F - \{0\}) \times \{l\}$로 $q - 1$개씩이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해
$$
\begin{aligned}
(q - 1)\,|L| &= q^m - q^{m-1} \\
&= (q - 1)\,q^{m-1}
\end{aligned}
$$
이다. $q - 1 \ge 1$이므로 $\operatorname{wt}(x_u) = |L| = q^{m-1}$이다.

**3.** $x, y \in C^{\perp}$이고 $x \ne y$이면 [[dual-code|쌍대 부호]]의 (1)에 의해 $x - y \in C^{\perp}$이고 $x - y \ne 0$이므로, 1에 의해 $x - y = x_u$인 $u \ne 0$이 있다. [[hamming-weight|해밍 무게]]의 (1)과 2에 의해 $d_{\mathrm{H}}(x, y) = \operatorname{wt}(x - y) = q^{m-1}$이다.

$F = \mathbb{Z}_3$, $m = 3$이면 $n = 13$이고, 1에 의해 $u$에 $x_u$를 대응시키는 함수가 단사이므로 $C^{\perp}$의 부호어는 $3^3 = 27$개이며, 서로 다른 두 부호어 사이의 거리는 모두 $3^2 = 9$이다. ($m = 2$이면 거리는 $q$로, 앞 문제의 2와 맞는다.)
:::

:::exercise[열 하나를 뺀 길이 6인 이진 선형 부호]
$\mathbb{Z}_2$의 원소를 $0$, $1$로 줄여 쓴다. $B_3$의 처음 여섯 열로 된 행렬
$$
H = \begin{pmatrix}
0 & 0 & 0 & 1 & 1 & 1 \\
0 & 1 & 1 & 0 & 0 & 1 \\
1 & 0 & 1 & 0 & 1 & 0
\end{pmatrix}
$$
에 대하여 $D = \operatorname{Ker} T_H \subseteq \mathbb{Z}_2^6$이라 하자.

1. $D$는 차원이 $3$인 선형 부호이고 $1$개 이하의 오류를 정정하지만 완전 부호가 아님을 보여라.
2. $y = 100001$에 대하여, $d_{\mathrm{H}}(y, c) \le 1$인 $c \in D$는 없고, $d_{\mathrm{H}}(y, c) = 2$인 $c \in D$는 셋임을 보여라.
:::

:::solution
$H$의 $l$번째 열 $\mathbf{h}_l$은 $l$을 세 자리 이진수로 적은 것이다: $001$, $010$, $011$, $100$, $101$, $110$.

**1.** 세 행을 $\mathbf{r}_1$, $\mathbf{r}_2$, $\mathbf{r}_3$이라 하고 $a\mathbf{r}_1 + b\mathbf{r}_2 + c\mathbf{r}_3 = 0$이라 하면, 넷째, 둘째, 첫째 좌표에서 차례로 $a = 0$, $b = 0$, $c = 0$이다. 행이 일차독립이고 $He_1 \ne 0$이어서 $D \ne \mathbb{Z}_2^6$이므로 $H$는 $D$의 검사 행렬이고, [[parity-check-matrix|검사 행렬]]의 (1)에 의해 $D$의 차원은 $6 - 3 = 3$이다.

여섯 열은 모두 $0$이 아니고 서로 다르므로 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (2)와 (1)에 의해 $D$는 $1$개 이하의 오류를 정정한다. $\mathbf{h}_1 + \mathbf{h}_2 + \mathbf{h}_3 = 0$이므로 $111000 \in D$이고, 같은 판정의 (1)에 의해 $0$이 아닌 부호어의 해밍 무게는 $3$ 이상이므로 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d_{\min}(D) = 3$이다. [[perfect-code|완전 부호]]의 (4)의 (iii)에 의해 $D$가 완전 부호라면 $t = 1$에서여야 하는데, $1 + 6 = 7 \ne 8 = 2^{6-3}$이므로 (5)에 의해 그렇지 않다. 따라서 $D$는 완전 부호가 아니다.

**2.** [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열로 본 최소 거리]]의 (1)의 (i)에 의해 $Hy = \mathbf{h}_1 + \mathbf{h}_6 = 001 + 110 = 111$이다.

*거리 $1$ 이하인 부호어는 없다.* $c \in D$이고 $d_{\mathrm{H}}(y, c) \le 1$이면 $y - c$는 $0$이거나 어떤 $e_l$이므로 $Hy = H(y - c)$는 $0$이거나 어떤 열 $\mathbf{h}_l$이다. 그러나 $111$은 $0$도 아니고 $H$의 열도 아니다.

*거리 $2$인 부호어는 셋이다.* $d_{\mathrm{H}}(y, c) = 2$인 것은 $y - c = e_i + e_j$($i < j$)일 때이고, 이때 $c \in D$인 것은 정확히 $\mathbf{h}_i + \mathbf{h}_j = Hy = 111$일 때이다. 열 가운데 더해서 $111$이 되는 쌍은 $(1, 6)$, $(2, 5)$, $(3, 4)$뿐이다($001 + 110$, $010 + 101$, $011 + 100$). 따라서 그런 $c$는
$$
\begin{aligned}
y + e_1 + e_6 &= 000000, \\
y + e_2 + e_5 &= 110011, \\
y + e_3 + e_4 &= 101101
\end{aligned}
$$
의 셋이다.

이 $y$는 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]에서 가장 가까운 부호어가 하나로 정해지지 않는다. $B_3$에서 열 $111$을 빼서, 해밍 부호에서는 모든 $0$이 아닌 증후가 어떤 열이던 성질([[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (3))이 깨졌기 때문이다.
:::
