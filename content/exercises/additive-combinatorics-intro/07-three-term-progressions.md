---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[길이 9와 11의 구간]
$\mathrm{r}_{\mathrm{AP}}(9) = 5$이고 $\mathrm{r}_{\mathrm{AP}}(11) = 6$임을 보여라. [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (7)의 표를 써도 된다.
:::

:::solution
*위에서 누르기.* 세 항 등차수열이 없는 집합의 (3)의 (i)과 (ii), 그리고 (7)의 표에 의해
$$
\begin{aligned}
\mathrm{r}_{\mathrm{AP}}(9) &\le \mathrm{r}_{\mathrm{AP}}(8) + 1 = 5, \\
\mathrm{r}_{\mathrm{AP}}(11) &\le \mathrm{r}_{\mathrm{AP}}(8) + \mathrm{r}_{\mathrm{AP}}(3) = 6
\end{aligned}
$$
이다.

*집합 찾기.* $A = \{1, 2, 4, 8, 9, 11\} \subseteq \{1, \dots, 11\}$에 세 항 등차수열이 없음을 보이자. 서로 다른 두 원소의 합이 짝수이려면 두 원소가 모두 짝수이거나 모두 홀수여야 한다. 그런 쌍과 가운데 수는 다음과 같다.

| 쌍 | 가운데 | 쌍 | 가운데 |
|---|---|---|---|
| $2, 4$ | $3$ | $1, 9$ | $5$ |
| $2, 8$ | $5$ | $1, 11$ | $6$ |
| $4, 8$ | $6$ | $9, 11$ | $10$ |

가운데 수 $3, 5, 6, 10$은 모두 $A$에 없다. 따라서 $A$ 안의 $x + y = 2z$의 해는 $x = y$인 것뿐이고, 이때 $x = y = z$이다. $|A| = 6$이므로 $\mathrm{r}_{\mathrm{AP}}(11) \ge 6$이다. 부분집합 $\{1, 2, 4, 8, 9\} \subseteq \{1, \dots, 9\}$에도 세 항 등차수열이 없으므로((2)의 (i)) $\mathrm{r}_{\mathrm{AP}}(9) \ge 5$이다.
:::

:::exercise[두 벌 늘어놓기]
$N$이 자연수라 하자.

1. $A \subseteq \{1, \dots, N\}$에 세 항 등차수열이 없으면 $A \cup \bigl((2N - 1) + A\bigr)$에도 없음을 보여라. 이것으로 $\mathrm{r}_{\mathrm{AP}}(3N - 1) \ge 2\,\mathrm{r}_{\mathrm{AP}}(N)$임을 보여라.
2. $0$ 이상인 모든 정수 $j$에서 $\mathrm{r}_{\mathrm{AP}}\bigl(\frac{3^j + 1}{2}\bigr) \ge 2^j$임을 보여라.
3. $\mathrm{r}_{\mathrm{AP}}(14) = \mathrm{r}_{\mathrm{AP}}(15) = \mathrm{r}_{\mathrm{AP}}(16) = 8$임을 보여라.
:::

:::solution
**1.** $B = (2N - 1) + A$로 두면 $B \subseteq \{2N, \dots, 3N - 1\}$이고 $A \cap B = \emptyset$이다. $x, y, z \in A \cup B$이고 $x + y = 2z$라 하자.

- $x, y \in A$이면 $z = \frac{x + y}{2} \le N$이므로 $z \in A$이고, $A$에 세 항 등차수열이 없으므로 $x = y = z$이다.
- $x, y \in B$이면 $z \ge 2N$이므로 $z \in B$이다. $B$는 $A$의 평행이동이므로 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (2)의 (ii)에 의해 $x = y = z$이다.
- 하나가 $A$, 다른 하나가 $B$에 있으면 $1 + 2N \le x + y \le N + (3N - 1)$이므로 $N < z < 2N$이다. 이런 $z$는 $A \cup B$에 없으므로 이 경우는 생기지 않는다.

$|A| = \mathrm{r}_{\mathrm{AP}}(N)$인 $A$를 잡으면 $A \cup B \subseteq \{1, \dots, 3N - 1\}$이고 원소는 $2|A|$개이다.

**2.** $N_j = \frac{3^j + 1}{2}$로 두면 $3^j$이 홀수이므로 $N_j$는 자연수이다. $N_0 = 1$이고 $\mathrm{r}_{\mathrm{AP}}(1) = 1$이다. 또
$$
3N_j - 1 = \frac{3^{j+1} + 3 - 2}{2} = N_{j+1}
$$
이므로 1에 의해 $\mathrm{r}_{\mathrm{AP}}(N_{j+1}) \ge 2\,\mathrm{r}_{\mathrm{AP}}(N_j)$이고, $j$에 대한 귀납법으로 결론이 나온다.

**3.** $N_3 = 14$이므로 $\mathrm{r}_{\mathrm{AP}}(14) \ge 8$이다. 세 항 등차수열이 없는 집합의 (3)의 (i)에 의해 $\mathrm{r}_{\mathrm{AP}}(14) \le \mathrm{r}_{\mathrm{AP}}(15) \le \mathrm{r}_{\mathrm{AP}}(16)$이고, (3)의 (ii)와 (7)에 의해 $\mathrm{r}_{\mathrm{AP}}(16) \le 2\,\mathrm{r}_{\mathrm{AP}}(8) = 8$이다.
:::

:::exercise[직곱과 포물선]
1. $G$, $H$가 덧셈 표기로 쓰는 유한 아벨군이면 $\mathrm{r}_{\mathrm{AP}}(G \times H) \ge \mathrm{r}_{\mathrm{AP}}(G)\,\mathrm{r}_{\mathrm{AP}}(H)$임을 보여라.
2. $p$가 홀수인 소수이면 $\{(t, t^2) : t \in \mathbb{Z}_p\} \subseteq \mathbb{Z}_p \times \mathbb{Z}_p$에 세 항 등차수열이 없음을 보여라.
3. $\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5) = 2$임을 보이고, 1의 부등식에서 등호가 성립하지 않는 $G$, $H$가 있음을 보여라.
:::

:::solution
**1.** $A \subseteq G$와 $B \subseteq H$를 세 항 등차수열이 없고 원소의 개수가 가장 큰 것으로 잡는다. $(x, x'), (y, y'), (z, z') \in A \times B$이고 $(x, x') + (y, y') = 2 \cdot (z, z')$이면 성분마다 $x + y = 2 \cdot z$, $x' + y' = 2 \cdot z'$이다. 따라서 $x = y = z$이고 $x' = y' = z'$이다. 곧 $A \times B$에 세 항 등차수열이 없고, 원소는 $|A|\,|B|$개이다.

**2.** $s, t, u \in \mathbb{Z}_p$이고 $(s, s^2) + (t, t^2) = 2 \cdot (u, u^2)$이라 하자. $s + t = 2u$이고 $s^2 + t^2 = 2u^2$이므로 체 $\mathbb{Z}_p$에서
$$
\begin{aligned}
(s - t)^2 &= 2(s^2 + t^2) - (s + t)^2 \\
&= 4u^2 - 4u^2 = 0
\end{aligned}
$$
이다. 따라서 $s = t$이고 $2s = 2u$이다. $p$가 홀수이므로 $2$로 나눌 수 있고 $s = t = u$이다.

**3.** $\{[0], [1]\}$에서 $x \ne y$이면 $x + y = [1] = 2 \cdot [3]$이고, $\mathbb{Z}_5$는 원소의 개수가 홀수이므로 $2 \cdot z = [1]$인 $z$는 $[3]$뿐이다. $[3]$은 이 집합에 없으므로 $\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5) \ge 2$이다.

$A \subseteq \mathbb{Z}_5$에 서로 다른 세 원소 $a$, $a + d$, $c$가 있다고 하자. $d \ne [0]$이므로 $\mathbb{Z}_5$의 원소는 모두 $a + k \cdot d$($0 \le k \le 4$)의 꼴이고, $c$에서는 $k$가 $2, 3, 4$ 가운데 하나이다. $5 \cdot d = 0$이므로 다음이 성립한다.
$$
\begin{aligned}
k = 2:\quad & a + c = 2 \cdot (a + d), \\
k = 3:\quad & a + (a + d) = 2 \cdot c, \\
k = 4:\quad & (a + d) + c = 2 \cdot a
\end{aligned}
$$
어느 경우에나 $A$ 안에 자명하지 않은 해가 있다. 따라서 $\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5) = 2$이다.

2에 의해 $\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5 \times \mathbb{Z}_5) \ge 5 > 4 = \mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5)^2$이므로 $G = H = \mathbb{Z}_5$에서 등호가 성립하지 않는다.
:::

:::exercise[법 N의 정수와 구간]
$N$이 자연수이고 $m$이 $2m - 1 \le N$인 자연수라 하자.

1. $\mathrm{r}_{\mathrm{AP}}(m) \le \mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_N) \le \mathrm{r}_{\mathrm{AP}}(N)$임을 보여라.
2. $N = 5$, $m = 3$일 때 세 수를 구하라. 두 부등호 가운데 어느 것이 $<$인가?
3. $N$번째 항이 $\frac{\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_N)}{N}$인 수열이 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** *왼쪽.* $A \subseteq \{1, \dots, m\}$에 세 항 등차수열이 없고 $|A| = \mathrm{r}_{\mathrm{AP}}(m)$이라 하자. $m \le N$이므로 $\{[a] : a \in A\}$의 원소는 $|A|$개이다. $a, b, c \in A$이고 $[a] + [b] = 2 \cdot [c]$이면 $N \mid a + b - 2c$이다. 그런데
$$
|a + b - 2c| \le 2(m - 1) \le N - 1
$$
이므로 $a + b = 2c$이고, 따라서 $a = b = c$이다. 곧 $\{[a] : a \in A\}$에 세 항 등차수열이 없다.

*오른쪽.* $C \subseteq \mathbb{Z}_N$에 세 항 등차수열이 없고 $|C| = \mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_N)$이라 하자. $A = \{a \in \{1, \dots, N\} : [a] \in C\}$로 두면 $|A| = |C|$이다. $a, b, c \in A$이고 $a + b = 2c$이면 $[a] + [b] = 2 \cdot [c]$이므로 $[a] = [b] = [c]$이고, 셋이 모두 $\{1, \dots, N\}$에 있으므로 $a = b = c$이다. 따라서 $|C| = |A| \le \mathrm{r}_{\mathrm{AP}}(N)$이다.

**2.** [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (7)에 의해 $\mathrm{r}_{\mathrm{AP}}(3) = 2$, $\mathrm{r}_{\mathrm{AP}}(5) = 4$이고, 앞 문제의 3에 의해 $\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_5) = 2$이다. 왼쪽은 등호이고 오른쪽이 $<$이다. $\mathbb{Z}_5$에서는 한 바퀴를 돌아 만나는 해가 더 생기므로 집합이 더 작아야 한다.

**3.** 1에 의해 모든 $N$에서
$$
0 \le \frac{\mathrm{r}_{\mathrm{AP}}(\mathbb{Z}_N)}{N} \le \frac{\mathrm{r}_{\mathrm{AP}}(N)}{N}
$$
이다. [[roth-theorem|로스 정리]]의 (3)에 의해 오른쪽은 $0$으로 수렴한다. $\varepsilon > 0$이면 어떤 $M$이 있어 $N \ge M$에서 오른쪽이 $\varepsilon$보다 작고, 그때 가운데도 $\varepsilon$보다 작다.
:::

:::exercise[ℤ₃ⁿ의 색칠]
$n$, $k$가 자연수이고 $(\mathbb{Z}_3)^n$의 원소마다 $k$가지 색 가운데 하나를 칠한다고 하자. $g \ne 0$이고 $x$, $x + g$, $x + 2 \cdot g$의 색이 모두 같은 $x, g \in (\mathbb{Z}_3)^n$이 있으면 "한 색의 직선이 있다"고 하자.

1. $n \ge 2k + 1$이면 어떻게 칠해도 한 색의 직선이 있음을 [[meshulam-theorem|메슐럼의 정리]]로 보여라.
2. $\bigl(\frac{3}{2.756}\bigr)^n > 3k$이면 어떻게 칠해도 한 색의 직선이 있음을 [[cap-set-theorem|캡 집합 정리]]로 보여라.
3. $k = 10$과 $k = 1000$에서 1과 2가 요구하는 가장 작은 $n$을 각각 구해 견주어라.
:::

:::solution
**1.** $(\mathbb{Z}_3)^n$의 원소는 $3^n$개이므로, $k$가지 색 가운데 어떤 색을 칠한 원소 전체의 집합 $A$에서 $|A| \ge \frac{3^n}{k}$이다. $n > 2k$이므로
$$
|A| \ge \frac{3^n}{k} > \frac{2 \cdot 3^n}{n}
$$
이고, 메슐럼의 정리의 (2)에 의해 $A$에 세 항 등차수열이 있다. 곧 $x, y, z \in A$이고 $x + y = 2 \cdot z$이며 $x = y = z$는 아닌 것이 있다. $0$이 아닌 모든 원소 $h$에서 $2 \cdot h \ne 0$이므로 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (1)에 의해 $g = z - x \ne 0$이고 $z = x + g$, $y = x + 2 \cdot g$이다.

**2.** 1과 같은 색의 집합 $A$에서
$$
|A| \ge \frac{3^n}{k} > 3 \cdot 2.756^n
$$
이므로 캡 집합 정리의 (2)에 의해 $A$에 세 항 등차수열이 있다. 나머지는 1과 같다.

**3.** 1이 요구하는 가장 작은 $n$은 $2k + 1$이다. 2에서 $\frac{3}{2.756} > 1$이므로 왼쪽은 $n$이 커질수록 커진다. 계산하면

| $n$ | $40$ | $41$ | $94$ | $95$ |
|---|---|---|---|---|
| $\bigl(\frac{3}{2.756}\bigr)^n$의 어림값 | $29.8$ | $32.4$ | $2905$ | $3162$ |

이다. $k = 10$이면 1은 $n = 21$, 2는 $3k = 30$을 넘는 $n = 41$을 준다. $k = 1000$이면 1은 $n = 2001$, 2는 $3k = 3000$을 넘는 $n = 95$를 준다. 색이 적을 때에는 메슐럼의 정리가 낫고, 색이 많아지면 필요한 $n$이 $k$의 로그의 크기로만 커지는 캡 집합 정리가 낫다.
:::

:::exercise[베렌트의 구성에서 차원 고르기]
$N = 10^6$이라 하자.

1. $(2M)^d \le N$인 자연수 $d$, $M$을 모두 생각할 때, [[behrend-construction|베렌트의 구성]]의 (1)이 주는 하한 $\frac{M^d}{dM^2}$의 최댓값을 구하라.
2. 앞의 문제 "두 벌 늘어놓기"의 2는 $\mathrm{r}_{\mathrm{AP}}(10^6)$의 하한으로 무엇을 주는가?
3. 베렌트의 구성의 (2)가 주는 하한은 $1$보다 작음을 보여라. 그런데도 $N$이 커지면 베렌트의 구성의 (2)가 "두 벌 늘어놓기"의 하한보다 결국 커지는 까닭을 설명하라.
:::

:::solution
**1.** $M \ge 1$이므로 $2^d \le 10^6 < 2^{20}$이고 $d \le 19$이다. $d = 1$이면 하한은 $\frac{1}{M} \le 1$이고, $d = 2$이면 $M$에 관계없이 $\frac{1}{2}$이다. $d \ge 3$이면 $\frac{M^{d-2}}{d}$은 $M$이 클수록 크므로 $(2M)^d \le 10^6$인 가장 큰 $M$만 보면 된다.

| $d$ | 가장 큰 $M$ | 하한 | 어림값 |
|---|---|---|---|
| $3$ | $50$ | $\frac{50}{3}$ | $16.7$ |
| $4$ | $15$ | $\frac{225}{4}$ | $56.3$ |
| $5$ | $7$ | $\frac{343}{5}$ | $68.6$ |
| $6$ | $5$ | $\frac{625}{6}$ | $104.2$ |
| $7$ | $3$ | $\frac{243}{7}$ | $34.7$ |
| $8$ | $2$ | $\frac{64}{8}$ | $8$ |
| $9$ | $2$ | $\frac{128}{9}$ | $14.2$ |

$d = 6$에서는 $10^6 = (2 \cdot 5)^6$이다. $4^{10} = 1048576 > 10^6$이므로 $10 \le d \le 19$이면 $M = 1$이고 하한은 $\frac{1}{d}$이다. 최댓값은 $d = 6$, $M = 5$에서 $\frac{625}{6}$이고, $\mathrm{r}_{\mathrm{AP}}(10^6) \ge 105$를 준다.

**2.** $\frac{3^{13} + 1}{2} = 797162 \le 10^6$이므로 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (3)의 (i)에 의해 $\mathrm{r}_{\mathrm{AP}}(10^6) \ge 2^{13} = 8192$이다. $\frac{3^{14} + 1}{2} = 2391485$이므로 이 방법으로 바로 얻는 것은 여기까지이다.

**3.** $L = \log_2 N$으로 쓰면 하한은 $2^{L - 5\sqrt{L}}$이고, $0 < L < 25$이면 $L < 5\sqrt{L}$이므로 $1$보다 작다. $10^6 < 2^{20}$이므로 $L < 20$이다.

$\frac{3^j + 1}{2} \le N$이면 $3^j < 2N$이다. $3^2 > 2^3$이므로 $3^j \ge 2^{3j/2}$이고, $2^j \le (3^j)^{2/3} < (2N)^{2/3}$이다. 곧 "두 벌 늘어놓기"의 하한은 $2^{(2L + 2)/3}$보다 작다. 한편
$$
\begin{aligned}
&\bigl(L - 5\sqrt{L}\bigr) - \frac{2L + 2}{3} \\
&\quad = \frac{L - 15\sqrt{L} - 2}{3}
\end{aligned}
$$
이고, $\sqrt{L} \ge 16$이면 $L - 15\sqrt{L} \ge \sqrt{L} \ge 16$이므로 이 값은 양수이다. 따라서 $N \ge 2^{256}$이면 베렌트의 구성의 (2)가 더 크다. "두 벌 늘어놓기"는 $N$의 $1$보다 작은 정해진 거듭제곱을 넘지 못하지만, 베렌트의 하한은 $c < 1$인 실수 $c$를 어떻게 정해도 결국 $N^c$을 넘는다.
:::

:::exercise[원소가 많은 집합의 등차수열은 많다]
$N$이 자연수이고 $A \subseteq \{1, \dots, N\}$이라 하자. $e \ge 1$이고 $x, x + e, x + 2e \in A$인 정수의 쌍 $(x, e)$의 개수를 $T(A)$로 쓰자.

1. $T(A) \ge |A| - \mathrm{r}_{\mathrm{AP}}(N)$임을 보여라. $P$가 항이 $m$개인 등차수열의 항 전체의 집합이면 $T(A \cap P) \ge |A \cap P| - \mathrm{r}_{\mathrm{AP}}(m)$임도 보여라.
2. $0 < \delta \le 1$이고 $|A| \ge \delta N$이며, $m$이 $\mathrm{r}_{\mathrm{AP}}(m) \le \frac{\delta m}{4}$인 자연수이고 $N \ge \frac{4m}{\delta}$이라 하자.
   $$
   T(A) \ge \frac{\delta^2 N^2}{32\,m^2}
   $$
   임을 보여라.
3. $\delta$마다 양의 실수 $c$와 자연수 $N_0$이 있어, $N \ge N_0$이고 $|A| \ge \delta N$인 모든 $A \subseteq \{1, \dots, N\}$에서 $T(A) \ge c N^2$임을 보여라.
:::

:::solution
**1.** $T(A)$에서 세는 쌍 $(x, e)$마다 $x$를 골라 $A$에서 뺀다. 빼는 원소는 $T(A)$개 이하이다. 남은 집합 $A'$에 $x$, $x + e$, $x + 2e$($e \ge 1$)가 모두 있을 수는 없으므로 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 (1)에 의해 $A'$에 세 항 등차수열이 없다. 따라서 $|A| - T(A) \le |A'| \le \mathrm{r}_{\mathrm{AP}}(N)$이다. $A \cap P$에서도 똑같이 하면 남은 집합은 $P$의 부분집합이므로 같은 항목의 (3)의 (iii)에 의해 원소가 $\mathrm{r}_{\mathrm{AP}}(m)$개 이하이다.

**2.** $D = \bigl\lfloor \frac{\delta N}{4m} \bigr\rfloor$로 두면 가정에 의해 $D \ge 1$이다. $1 \le d \le D$이고 $1 \le a \le N - (m - 1)d$인 정수 $a$, $d$마다
$$
\begin{aligned}
P_{a,d} = \{a + id : {}&i \in \mathbb{Z}, \\
&0 \le i \le m - 1\}
\end{aligned}
$$
로 둔다. $P_{a,d} \subseteq \{1, \dots, N\}$이다.

*$d$를 고정한다.* $(m - 1)d < x \le N - (m - 1)d$인 $x \in A$는 $a = x - id$($0 \le i \le m - 1$)인 $m$개의 $P_{a,d}$에 속한다. 이 범위 밖의 $x \in \{1, \dots, N\}$는 많아야
$$
2(m - 1)d \le 2mD \le \frac{\delta N}{2}
$$
개이다. 따라서
$$
\begin{aligned}
\sum_{a} |A \cap P_{a,d}| &\ge m\Bigl(|A| - \frac{\delta N}{2}\Bigr) \\
&\ge \frac{\delta m N}{2}
\end{aligned}
$$
이다. $a$는 $N$개 이하이므로 1에 의해
$$
\begin{aligned}
\sum_{a} T(A \cap P_{a,d}) &\ge \frac{\delta m N}{2} - N \cdot \frac{\delta m}{4} \\
&= \frac{\delta m N}{4}
\end{aligned}
$$
이다.

*$d$에 대해 더한다.* 모든 $a$, $d$에 대한 합은 $\frac{\delta m N D}{4}$ 이상이다. 한편 $T(A)$에서 세는 쌍 $(x, e)$ 하나가 $T(A \cap P_{a,d})$에서도 세어지면 $x = a + id$, $x + e = a + jd$인 $i, j \in \{0, \dots, m - 1\}$가 있고, $e \ne 0$이므로 $(i, j)$는 $d = \frac{e}{j - i}$와 $a = x - id$를 정한다. 따라서 쌍 하나는 $m^2$번 이하로 세어지고
$$
T(A) \ge \frac{\delta m N D}{4 m^2} = \frac{\delta N D}{4m}
$$
이다. $t \ge 1$이면 $\lfloor t \rfloor \ge \frac{t}{2}$이므로 $D \ge \frac{\delta N}{8m}$이다. 넣으면 $T(A) \ge \frac{\delta^2 N^2}{32\,m^2}$이다.

**3.** $\delta > 1$이면 그런 $A$가 없으므로 $c = N_0 = 1$로 둔다. $0 < \delta \le 1$이라 하자. [[roth-theorem|로스 정리]]의 (3)에 의해 $\frac{\mathrm{r}_{\mathrm{AP}}(m)}{m} \le \frac{\delta}{4}$인 자연수 $m$이 있고, $m$은 $\delta$만으로 고를 수 있다. $N_0$을 $\frac{4m}{\delta}$ 이상인 자연수로, $c = \frac{\delta^2}{32\,m^2}$으로 두고 2를 쓴다. 로스 정리는 등차수열이 하나 있다고만 말하지만, 그것을 짧은 등차수열마다 쓰면 전체 $N^2$개의 크기에서 정해진 비율만큼 있다는 결론이 나온다.
:::
