---
written_by: Claude
status: reviewed
sources:
  - ref: sanders-structure-of-set-addition
    loc: "5절 (Relative polynomial growth), Proposition 5.1 앞의 논증, p. 12 — 문제 '대칭인 집합의 느린 성장'과 겹친다(덮기 보조정리를 되풀이해 kA 의 크기를 k 의 다항식으로 누른다. 문제는 A = −A 인 경우만 다룬다)"
added: 2026-12-29
---

:::exercise[네 정수의 합과 차]
$\mathbb{Z}$에서 $A = \{0, 1, 4, 6\}$이라 하자.

1. $A + A$와 $A + (-A)$를 구하라.
2. [[ruzsa-distance|루자 거리]] $d(A, A)$와 $d(A, -A)$를 구하고, $d(A, A) \le 2\,d(A, -A)$와 $d(A, -A) \le 2\,d(A, A)$를 정수의 부등식으로 바꾸어 확인하라.
:::

:::solution
**1.** 두 원소의 합과 차를 모두 적으면
$$
\begin{aligned}
A + A = \{&0, 1, 2, 4, 5, \\
&6, 7, 8, 10, 12\}
\end{aligned}
$$
이고, $A$의 서로 다른 두 원소의 차 가운데 양수는 $1, 4, 6, 3, 5, 2$이므로
$$
A + (-A) = \{-6, -5, \dots, 5, 6\}
$$
이다. 따라서 $|A + A| = 10$이고 $|A + (-A)| = 13$이다.

**2.** 루자 거리의 (4)의 (i)에 의해
$$
\begin{aligned}
d(A, A) &= \ln\frac{13}{4}, \\
d(A, -A) &= \ln\frac{10}{4} = \ln\frac{5}{2}
\end{aligned}
$$
이다. 자연로그는 순증가이고 $2\ln x = \ln x^2$이므로, 첫째 부등식은 $\frac{13}{4} \le \frac{100}{16}$, 곧 $4 \cdot 13 = 52 \le 100$이다. 이것은 [[ruzsa-triangle-inequality|루자 삼각부등식]]의 (3)의 (i)의 $|A|\,|A + (-A)| \le |A + A|^2$이다. 둘째 부등식은 $\frac{10}{4} \le \frac{169}{16}$, 곧 $4 \cdot 10 = 40 \le 169$이다. 이것은 [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]의 (3)의 (ii)의 $|A|\,|A + A| \le |A + (-A)|^2$이다.
:::

:::exercise[가까운 두 집합은 크기도 비슷하다]
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$, $B$가 $G$의 공집합이 아닌 유한 부분집합이며 $|A| \ge |B|$라 하자. $d$는 [[ruzsa-distance|루자 거리]]이다.

1. $d(A, B) \ge \dfrac{1}{2} \ln \dfrac{|A|}{|B|}$임을 보여라. 따라서 $K \ge 1$이고 $d(A, B) \le \ln K$이면 $|A| \le K^2|B|$임을 보여라.
2. 1의 첫 부등식에서 등호가 성립하는 것은 정확히 $B + (-B) \subseteq \operatorname{Stab}(A)$일 때임을 보여라.
:::

:::solution
**1.** [[sumset|덧셈집합]]의 (4)와 (3)의 (iii)에 의해 $|A + (-B)| \ge \max\{|A|, |-B|\} = |A|$이다. 자연로그는 순증가이므로 [[laws-of-logarithm|로그의 성질]]의 (2)와 (4)에 의해
$$
\begin{aligned}
d(A, B) &= \ln\frac{|A + (-B)|}{\sqrt{|A|\,|B|}} \\
&\ge \ln\frac{|A|}{\sqrt{|A|\,|B|}} \\
&= \ln\sqrt{\frac{|A|}{|B|}} = \frac{1}{2}\ln\frac{|A|}{|B|}
\end{aligned}
$$
이다. $d(A, B) \le \ln K$이면 $\ln\sqrt{|A|/|B|} \le \ln K$이고, 순증가이므로 $\sqrt{|A|/|B|} \le K$이다. 양변이 $0$ 이상이므로 제곱하면 $|A| \le K^2|B|$이다.

**2.** 위의 계산에서 부등호는 한 번만 쓰였고 자연로그는 단사이므로, 등호가 성립하는 것은 정확히 $|A + (-B)| = |A|$일 때이다. [[stabilizer-of-a-set|집합의 안정자]]의 (3)의 (i)을 $A$와 $-B$에 쓰면 이것은 $(-B) + (-(-B)) \subseteq \operatorname{Stab}(A)$와 동치이다. $-(-B) = B$이고 덧셈집합은 차례를 바꾸어도 같으므로 왼쪽은 $B + (-B)$이다.

예컨대 $B$의 원소가 하나이면 $B + (-B) = \{0\}$이므로 언제나 등호이다.
:::

:::exercise[두 배한 원소를 더하기]
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$가 $G$의 공집합이 아닌 유한 부분집합이며, $K$가 $|A + A| \le K|A|$인 실수라 하자. $D = \{a + a : a \in A\}$로 둔다.

1. $|A + D| \le K^3|A|$이고 $|A + (-D)| \le K^3|A|$임을 보여라.
2. $n$이 자연수이고 $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$이면 $|A + D| = 3n - 2$임을 보여라.
:::

:::solution
**1.** $D \subseteq A + A = A^{+2}$이다. [[sumset|덧셈집합]]의 (2)의 (i)에 의해
$$
\begin{aligned}
A + D &\subseteq A + A^{+2} = A^{+3}, \\
A + (-D) &\subseteq A + \bigl(-A^{+2}\bigr) = A^{+1,-2}
\end{aligned}
$$
이다. [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]의 (2)에 의해 $|A^{+3}| = |A^{+3,-0}| \le K^3|A|$이고 $|A^{+1,-2}| \le K^3|A|$이다. 부분집합의 원소는 더 많지 않으므로 두 부등식이 나온다.

**2.** $D = \{2, 4, \dots, 2n\}$이고
$$
\begin{aligned}
A + D = \bigcup_{j=1}^{n} \{&2j + 1, 2j + 2, \\
&\dots, 2j + n\}
\end{aligned}
$$
이다. 가장 작은 원소는 $3$, 가장 큰 원소는 $3n$이다. $n = 1$이면 $A + D = \{3\}$이고 $3n - 2 = 1$이다. $n \ge 2$라 하자. $j$번째 구간은 $2j + n$에서 끝나고 다음 구간은 $2j + 3$에서 시작하며 $2j + 3 \le 2j + n + 1$이므로, 이웃한 두 구간 사이에 빠지는 정수가 없다. 따라서 $A + D = \{3, 4, \dots, 3n\}$이고 원소는 $3n - 2$개이다.
:::

:::exercise[대칭인 집합의 느린 성장]
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$가 $G$의 공집합이 아닌 유한 부분집합이며 $-A = A$라 하자. $K$는 $|A + A| \le K|A|$인 실수이다.

1. $|T| \le K^4$이고 $A^{+3} \subseteq T + A^{+2}$인 $T \subseteq A^{+3}$이 있음을 보여라.
2. 1의 $T$에 대하여, $2$ 이상인 모든 정수 $k$에서 $A^{+k} \subseteq T^{+(k-2)} + A^{+2}$임을 보여라.
3. $t = |T|$라 하자. $2$ 이상인 모든 정수 $k$에서
   $$
   |A^{+k}| \le (k - 1)^{t-1}\,K\,|A|
   $$
   임을 보여라. $k$가 커질 때 이 어림과 [[plunnecke-inequality|플뤼네케 부등식]]의 $|A^{+k}| \le K^k|A|$를 비교하라.
:::

:::solution
**1.** 플뤼네케 부등식의 (2)의 (iii)에 의해 $|A^{+3} + A| = |A^{+4}| \le K^4|A|$이다. [[ruzsa-covering-lemma|루자의 덮기 보조정리]]의 (1)을 $A^{+3}$과 $S = A$에 쓰면 $|T| \le K^4$이고 $A^{+3} \subseteq T + A + (-A)$인 $T \subseteq A^{+3}$이 있다. $-A = A$이므로 $A + (-A) = A^{+2}$이다.

**2.** $k$에 대한 귀납법으로 보인다. $k = 2$이면 $T^{+0} = \{0\}$이므로 양쪽이 모두 $A^{+2}$이다. $k$에서 성립하면
$$
\begin{aligned}
A^{+(k+1)} &= A^{+k} + A \\
&\subseteq T^{+(k-2)} + A^{+2} + A \\
&= T^{+(k-2)} + A^{+3} \\
&\subseteq T^{+(k-2)} + T + A^{+2} \\
&= T^{+(k-1)} + A^{+2}
\end{aligned}
$$
이다. 등호는 [[iterated-sumset|여러 겹 덧셈집합]]의 (1)과 (2)이고, 포함은 귀납 가정과 1이다.

**3.** $A^{+3} \ne \emptyset$이므로 1의 포함에 의해 $T \ne \emptyset$이고 $t \ge 1$이다. $j = k - 2$로 두자. 여러 겹 덧셈집합의 (6)에 의해 $|T^{+j}| \le C(t + j - 1, j)$이다. [[binomial-coefficient|이항계수]]의 (3)과 (6)으로 이 수는
$$
\begin{aligned}
C(t + j - 1, t - 1) &= \prod_{i=1}^{t-1} \frac{j + i}{i} \\
&\le (j + 1)^{t-1}
\end{aligned}
$$
이다. 부등식은 $i \ge 1$이면 $\frac{j + i}{i} = \frac{j}{i} + 1 \le j + 1$이기 때문이다. $t = 1$이면 곱하는 인수가 없고 양쪽이 $1$이다. 2와 [[sumset|덧셈집합]]의 (4)에 의해
$$
\begin{aligned}
|A^{+k}| &\le |T^{+(k-2)}|\,|A^{+2}| \\
&\le (k - 1)^{t-1}\,K\,|A|
\end{aligned}
$$
이다.

$t \le K^4$이므로 지수 $t - 1$은 $k$와 상관없는 수로 눌린다. 곧 오른쪽은 $k$의 다항식처럼 커진다. 플뤼네케 부등식의 $K^k$은 $K > 1$이면 $k$의 지수함수로 커지므로, $A$와 $K$를 고정하고 $k$를 키우면 이 문제의 어림이 결국 더 작다. $k$가 작을 때는 지수 $t - 1$이 클 수 있어서 플뤼네케 부등식이 더 나을 수 있다.
:::

:::exercise[최소 비율을 이루는 부분집합들]
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$, $B$가 $G$의 유한 부분집합이며 $A \ne \emptyset$이라 하자. $A$의 공집합이 아닌 부분집합 $Z$에 대한 비율 $\dfrac{|Z + B|}{|Z|}$ 가운데 가장 작은 값을 $\kappa$라 하고, 비율이 $\kappa$인 $Z$ 전체의 집합을 $\mathcal{M}$이라 하자.

1. $X, Y \in \mathcal{M}$이면 $X \cup Y \in \mathcal{M}$이고, $X \cap Y$는 공집합이거나 $\mathcal{M}$의 원소임을 보여라.
2. $\mathcal{M}$에는 다른 모든 원소를 포함하는 원소가 하나 있음을 보여라.
3. $\mathbb{Z}$에서 $A = \{0, 1, 2, 3, 9\}$, $B = \{0, 2\}$일 때 $\kappa$와 $\mathcal{M}$을 구하라.
:::

:::solution
$\kappa$의 정의에 의해 $A$의 모든 부분집합 $Z$에서 $|Z + B| \ge \kappa|Z|$이다. $Z = \emptyset$이면 양쪽이 $0$이다.

**1.** [[sumset|덧셈집합]]의 (2)의 (ii), (iii)에 의해 $(X \cup Y) + B = (X + B) \cup (Y + B)$이고 $(X \cap Y) + B \subseteq (X + B) \cap (Y + B)$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)을 두 번 쓰면
$$
\begin{aligned}
&|(X \cup Y) + B| + |(X \cap Y) + B| \\
&\quad \le |X + B| + |Y + B| \\
&\quad = \kappa|X| + \kappa|Y| \\
&\quad = \kappa|X \cup Y| + \kappa|X \cap Y|
\end{aligned}
$$
이다. 그런데 $|(X \cup Y) + B| \ge \kappa|X \cup Y|$이고 $|(X \cap Y) + B| \ge \kappa|X \cap Y|$이다. 두 부등식을 더한 것이 위의 부등식과 함께 성립하므로 두 부등식은 모두 등호이다. $X \cup Y \ne \emptyset$이므로 $X \cup Y \in \mathcal{M}$이고, $X \cap Y \ne \emptyset$이면 $X \cap Y \in \mathcal{M}$이다.

**2.** $A$의 부분집합은 유한 개이므로 $\mathcal{M}$은 공집합이 아닌 유한집합이다. 원소의 개수가 가장 많은 $X \in \mathcal{M}$을 고른다. $Y \in \mathcal{M}$이면 1에 의해 $X \cup Y \in \mathcal{M}$이므로 $|X \cup Y| \le |X|$이다. $X \subseteq X \cup Y$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $X \cup Y = X$, 곧 $Y \subseteq X$이다. 이런 성질을 가진 두 원소는 서로를 포함하므로 같다.

**3.** $A$를 $A_1 = \{0, 2\}$, $A_2 = \{1, 3\}$, $A_3 = \{9\}$로 나눈다. $A_1 + B = \{0, 2, 4\}$, $A_2 + B = \{1, 3, 5\}$, $A_3 + B = \{9, 11\}$은 둘씩 서로소이다. $Z \subseteq A$이고 $Z \ne \emptyset$이라 하고 $Z_i = Z \cap A_i$로 두면 $|Z + B| = |Z_1 + B| + |Z_2 + B| + |Z_3 + B|$이다. $Z_i \ne \emptyset$이면 [[sumsets-of-integers|정수의 덧셈집합]]의 (1)에 의해 $|Z_i + B| \ge |Z_i| + 1$이고, $|Z_i| \le 2$이므로 $|Z_i| + 1 \ge \frac{3}{2}|Z_i|$이다. $Z_i = \emptyset$이면 $|Z_i + B| = 0 = \frac{3}{2}|Z_i|$이다. 모두 더하면 $|Z + B| \ge \frac{3}{2}|Z|$이다.

등호가 성립하려면 공집합이 아닌 $Z_i$마다 $|Z_i| = 2$여야 한다. 그러면 $Z_3 = \emptyset$이고 $Z$는 $A_1$, $A_2$, $A_1 \cup A_2$ 가운데 하나이다. 이 세 집합의 비율은 $\frac{3}{2}$, $\frac{3}{2}$, $\frac{6}{4} = \frac{3}{2}$이다. 따라서 $\kappa = \frac{3}{2}$이고
$$
\begin{aligned}
\mathcal{M} = \{&\{0, 2\},\ \{1, 3\}, \\
&\{0, 1, 2, 3\}\}
\end{aligned}
$$
이다. 2의 원소는 $\{0, 1, 2, 3\}$이다. $\mathcal{M}$의 원소는 모두 [[petridis-lemma|페트리디스 보조정리]]의 뜻으로 $B$에 대하여 최소 비율을 갖는다. $X \in \mathcal{M}$의 부분집합은 $A$의 부분집합이기 때문이다.
:::

:::exercise[커지지 않는 집합이 생성하는 부분군]
$G$가 덧셈 표기로 쓰는 아벨군이고 $r$이 자연수이며 $G$의 모든 원소 $g$에서 $r \cdot g = 0$이라 하자. $A$가 $G$의 공집합이 아닌 유한 부분집합이고 $|A + A| = |A|$라 하자.

1. $A = a + H$인 $a \in G$와 유한 부분군 $H$가 있음을 보이고, $s$를 [[quotient-group|몫군]] $G/H$에서 $a + H$의 위수라 하면 $|\langle A \rangle| = s|A|$임을 보여라.
2. $|\langle A \rangle| \le r|A|$이고, 등호가 성립하는 것은 정확히 $s = r$일 때임을 보여라.
3. $K = 1$일 때의 [[freiman-theorem-for-bounded-torsion|꼬임이 유계인 군의 프라이만 정리]]의 (2)의 (ii)와 비교하라.
:::

:::solution
**1.** [[stabilizer-of-a-set|집합의 안정자]]의 (3)의 (ii)를 $k = 2$에 쓰면 $A$는 $G$의 어떤 부분군 $H$의 잉여류이다. 곧 $A = a + H$이고, [[sumset|덧셈집합]]의 (3)의 (iii)에 의해 $H$는 유한집합이며 $|H| = |A|$이다.

$\pi : G \to G/H$를 표준 준동형이라 하자. 몫군의 (6)에 의해 $r \cdot \pi(a) = \pi(r \cdot a) = 0$이므로 $\pi(a)$의 위수 $s$는 유한하다. $G/H$에서 $\pi(a)$가 생성하는 순환 부분군을 $C$라 하면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|C| = s$이다. $U = \{g \in G : \pi(g) \in C\}$라 하자.

*$\langle A \rangle = U$이다.* $U$는 부분군 $C$의 원상이므로 $G$의 부분군이고, $A$의 원소는 모두 $\pi$에서의 값이 $\pi(a)$이므로 $A \subseteq U$이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle A \rangle \subseteq U$이다. 거꾸로 $a \in A$이고 $h \in H$이면 $a + h \in A$이므로 $h = (a + h) - a \in \langle A \rangle$이다. 따라서 $H \subseteq \langle A \rangle$이다. $g \in U$이면 $\pi(g) = i \cdot \pi(a)$인 정수 $i$가 있고 $g - i \cdot a \in H$이므로 $g \in \langle A \rangle$이다.

$U$는 $\pi(g) \in C$인 $g$의 모임, 곧 $C$에 속하는 $H$의 잉여류 $s$개의 합집합이다. 서로 다른 잉여류는 서로소이고 원소가 $|H|$개씩이므로([[left-coset|잉여류]]의 (4), (6)) $|\langle A \rangle| = |U| = s|H| = s|A|$이다.

**2.** $r \cdot \pi(a) = 0$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $s$는 $r$을 나눈다. $r$은 자연수이므로 $s \le r$이고 $|\langle A \rangle| = s|A| \le r|A|$이다. $|A| \ge 1$이므로 등호가 성립하는 것은 정확히 $s = r$일 때이다.

**3.** $|A + A| = |A|$이므로 $K = 1$로 둘 수 있고, 꼬임이 유계인 군의 프라이만 정리의 (2)의 (ii)는 $|\langle A \rangle| \le 1^2 \cdot r^1 \cdot |A| = r|A|$이다. 2의 부등식과 같다. 따라서 $K = 1$일 때 그 어림은 줄일 수 없고, 등호가 되는 집합은 정확히 $G/H$에서의 위수가 $r$인 잉여류 $a + H$이다. $r = 1$이면 $G = \{0\}$이고 양쪽이 모두 $1$이다.
:::

:::exercise[두 겹에서 세 겹으로 한 번에 가는 상수는 없다]
[[plunnecke-inequality|플뤼네케 부등식]]의 (2)의 (iii)은 $|A + A| \le K|A|$이면 $|A^{+3}| \le K^3|A|$라고 말한다. $K$가 들어가지 않는 다음 문장은 거짓임을 보여라.

> 실수 $c$가 있어, 모든 아벨군 $G$와 $G$의 공집합이 아닌 모든 유한 부분집합 $A$에서 $|A^{+3}| \le c\,|A + A|$이다.

이를 위해, $m$이 자연수이고 $s$가 $2^s \ge m$인 자연수일 때 $\mathbb{Z}_2$를 $s + m$개 곱한 [[finite-direct-product|직곱]]에서, 처음 $s$개의 성분 밖이 모두 $[0]$인 원소 전체의 집합 $H$와, $s + i$번째 성분만 $[1]$인 원소 $e_i$($1 \le i \le m$)로 만든 $A = H \cup \{e_1, \dots, e_m\}$을 조사하라.
:::

:::solution
$H$는 부분군이고 $|H| = 2^s$이다. 모든 원소의 두 배는 $0$이다.

*$A + A$의 크기.* $H + H = H$이고 $H + e_i = e_i + H$이며 $e_i + e_i = 0 \in H$이다. 따라서
$$
\begin{aligned}
A + A = H &\cup \bigcup_{i=1}^{m} (e_i + H) \\
&\cup \{e_i + e_j : i < j\}
\end{aligned}
$$
이다. 뒤의 $m$개의 성분을 보면 $H$, $e_1 + H$, $\dots$, $e_m + H$와 $e_i + e_j$($i < j$)는 서로 겹치지 않는다. 그러므로
$$
|A + A| = 2^s(m + 1) + \frac{m(m - 1)}{2}
$$
이다. $m \le 2^s$이므로 $\frac{m(m - 1)}{2} \le 2^s \cdot \frac{m - 1}{2}$이고
$$
|A + A| \le 2^s \cdot \frac{3m + 1}{2} \le 2^s \cdot 2m
$$
이다. 마지막 부등식은 $m \ge 1$에서 나온다.

*$A^{+3}$의 크기.* $i < j$이면 $e_i + e_j + H \subseteq A^{+3}$이다. 뒤의 $m$개의 성분이 다르므로 이 $\frac{m(m - 1)}{2}$개의 잉여류는 서로소이다. 따라서
$$
|A^{+3}| \ge 2^s \cdot \frac{m(m - 1)}{2}
$$
이다.

*비교.* 두 어림에서
$$
\frac{|A^{+3}|}{|A + A|} \ge \frac{m(m - 1)}{2 \cdot 2m} = \frac{m - 1}{4}
$$
이다. 문장이 참이면 모든 자연수 $m$에서 $\frac{m - 1}{4} \le c$여야 하지만, $m > 4c + 1$인 자연수 $m$에서 깨진다. 따라서 문장은 거짓이다.

플뤼네케 부등식에는 어긋나지 않는다. $|A| = 2^s + m \le 2 \cdot 2^s$이므로 이 $A$에서는 $\dfrac{|A + A|}{|A|} \ge \dfrac{m + 1}{2}$이고, $m$과 함께 $K$도 커지기 때문이다.
:::
