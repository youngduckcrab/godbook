---
written_by: Claude
status: reviewed
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "14 Geometric Lattices, p. 23 의 연습문제 — 문제 '플랫을 품는 초평면'의 1과 같은 사실(기하 순서격자의 원소는 초평면들의 하한이다)"
added: 2026-12-29
---

:::exercise[약수의 순서격자]
$n$이 자연수일 때 $n$의 양의 약수 전체의 집합 $\operatorname{Div}(n)$에 "나눈다"로 순서를 준 순서격자를 $L$이라 하자.

1. $a, b \in L$에 대하여, $a \lessdot b$인 것은 정확히 $a \mid b$이고 $b/a$가 소수일 때임을 보여라.
2. $L$은 기하 순서격자의 조건 (ㄴ)을 언제나 만족함을 보여라.
3. $L$이 기하 순서격자인 것은 정확히 $n$이 제곱 인수가 없는 수일 때임을 보여라.
:::

:::solution
[[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (3)에 의해 $L$에서 $a \vee b = \operatorname{lcm}(a, b)$, $a \wedge b = \gcd(a, b)$이고 최소 원소는 $1$이다.

**1.** $a \mid b$이고 $b/a = p$가 소수라 하자. $a \ne b$이다. $a \mid c$이고 $c \mid b$이면 $c/a$는 $p$의 양의 약수이므로 $1$이거나 $p$이다. 곧 $c = a$이거나 $c = b$이므로 $a \lessdot b$이다. 거꾸로 $a \lessdot b$이면 $b/a \ge 2$이므로 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $b/a$의 소인수 $p$가 있다. $a \mid ap$이고 $ap \mid b$이며 $ap \ne a$이므로 $b = ap$이다.

**2.** $x, y \in L$이고 $x \wedge y \lessdot x$라 하자. 1에 의해 $x / \gcd(x, y)$는 소수이다. [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(x, y) \cdot \gcd(x, y) = xy$이므로
$$
\frac{\operatorname{lcm}(x, y)}{y} = \frac{x}{\gcd(x, y)}
$$
이고 이것은 소수이다. 다시 1에 의해 $y \lessdot x \vee y$이다.

**3.** 1에 의해 $L$의 원자는 $n$의 소인수이고, $d \in L$ 이하인 원자는 $d$의 소인수이다. 2에 의해 [[geometric-lattice|기하 순서격자]]의 조건 (ㄱ)만 보면 된다.

$n$이 제곱 인수가 없는 수라 하자. $d \in L$이고 $m = \sup \operatorname{At}_L(d)$라 하자. $d$는 $\operatorname{At}_L(d)$의 상계이므로 $m \mid d$이다. $d$와 $m$은 모두 $n$의 약수이므로 제곱 인수가 없는 수의 (1)의 (ii)에 의해 제곱 인수가 없는 수이다. $d$의 소인수는 모두 $m$을 나누고 $m$의 소인수는 $m \mid d$이므로 $d$를 나눈다. 두 수의 소인수의 집합이 같으므로 같은 항목의 (3)의 (i)에 의해 $m = d$이다. $n = 1$이면 $L = \{1\}$이고 $m = \sup \emptyset = 1$이다.

$n$이 제곱 인수가 없는 수가 아니라 하자. 그 항목의 (1)의 (i)에 의해 $p^2 \mid n$인 소수 $p$가 있다. $p^2 \in L$이고 $p^2$의 소인수는 $p$뿐이므로 $\sup \operatorname{At}_L(p^2) = p \ne p^2$이다. 조건 (ㄱ)이 성립하지 않으므로 $L$은 기하 순서격자가 아니다.
:::

:::exercise[플랫을 품는 초평면]
$M$은 바탕 집합이 $E$인 매트로이드이고 $F$는 $M$의 플랫이라 하자.

1. $e \in E - F$이면 $F \subseteq H$이고 $e \notin H$인 $M$의 초평면 $H$가 있음을 보여라. 따라서 $F \ne E$이면 $F$는 $F$를 품는 초평면 전체의 교집합이다.
2. $F$를 품는 초평면은 $r(M) - r_M(F)$개 이상임을 보여라.
:::

:::solution
$|I| = r_M(F)$인 독립집합 $I \subseteq F$를 잡는다. [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (3)의 (i)에 의해 $\operatorname{cl}_M(I) = \operatorname{cl}_M(F) = F$이다.

먼저 다음을 보인다. $B$가 $I$를 품는 기저이고 $f \in B - I$이면 $H_f = \operatorname{cl}_M(B - \{f\})$는 $F$를 품고 $f$를 포함하지 않는 초평면이다. $B - \{f\}$는 크기가 $r(M) - 1$인 독립집합이고, 같은 항목의 (1)의 (iv)와 (4)의 (iii)에 의해 $H_f$는 랭크가 $r(M) - 1$인 플랫이다. $I \subseteq B - \{f\}$이므로 $F = \operatorname{cl}_M(I) \subseteq H_f$이다. $(B - \{f\}) \cup \{f\} = B$가 독립이므로 (3)의 (ii)에 의해 $f \notin H_f$이다.

**1.** $e \notin F = \operatorname{cl}_M(I)$이므로 매트로이드의 폐포와 플랫의 (3)의 (ii)에 의해 $I \cup \{e\}$는 독립이다. [[bases-of-a-matroid|매트로이드의 기저]]의 (1)에 의해 이것을 품는 기저 $B$가 있고, $e \in B - I$이므로 $H = H_e$가 구하는 초평면이다.

$F \ne E$이면 위와 같은 $e$가 있으므로 $F$를 품는 초평면이 있다. $F$를 품는 초평면 전체의 교집합은 $F$를 품고, $E - F$의 원소 $e$마다 그것을 포함하지 않는 초평면이 있으므로 $F$와 같다.

**2.** $I$를 품는 기저 $B$를 하나 잡으면 $|B - I| = r(M) - r_M(F)$이다. $f \in B - I$마다 $H_f$는 $F$를 품는 초평면이다. $f, g \in B - I$이고 $f \ne g$이면 $f \in B - \{g\} \subseteq H_g$이지만 $f \notin H_f$이므로 $H_f \ne H_g$이다. 따라서 $F$를 품는 초평면이 $r(M) - r_M(F)$개 이상 있다.
:::

:::exercise[균등 매트로이드의 특성다항식]
$1 \le k \le n$이라 하자.

1. $\sum_{i=0}^{k-1} (-1)^i C(n, i) = (-1)^{k-1} C(n - 1, k - 1)$임을 보여라.
2. $U_{k,n}$의 특성다항식이
   $$
   \begin{aligned}
   &\sum_{i=0}^{k-1} (-1)^i C(n, i) X^{k-i} \\
   &\quad + (-1)^k C(n - 1, k - 1)
   \end{aligned}
   $$
   임을 보여라.
3. $n \ge 4$이면 $U_{3,n}$의 특성다항식의 실근은 $1$뿐임을 보여라.
:::

:::solution
**1.** $k$에 관한 귀납법을 쓴다. $k = 1$이면 양쪽이 모두 $1$이다. $2 \le k \le n$이고 $k - 1$에서 성립한다고 하면, [[binomial-coefficient|이항계수]]의 파스칼 규칙 $C(n, k - 1) = C(n - 1, k - 2) + C(n - 1, k - 1)$에 의해
$$
\begin{aligned}
&\sum_{i=0}^{k-1} (-1)^i C(n, i) \\
&\ = (-1)^{k-2} C(n - 1, k - 2) \\
&\quad\ + (-1)^{k-1} C(n, k - 1) \\
&\ = (-1)^{k-1} C(n - 1, k - 1)
\end{aligned}
$$
이다.

**2.** $U_{k,n}$에서 $A \subseteq \{1, \dots, n\}$의 랭크는 $|A| \le k$이면 $|A|$이고 $|A| \ge k$이면 $k$이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 크기가 $i$인 부분집합은 $C(n, i)$개이므로, [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 정의에서 크기가 같은 것끼리 모으면 특성다항식은
$$
\begin{aligned}
&\sum_{i=0}^{k-1} (-1)^i C(n, i) X^{k-i} \\
&\quad + \sum_{i=k}^{n} (-1)^i C(n, i)
\end{aligned}
$$
이다. $n \ge 1$이므로 [[binomial-coefficient-identities|이항계수의 항등식]]의 (1)에 의해 $\sum_{i=0}^{n} (-1)^i C(n, i) = 0$이고, 1에 의해 둘째 합은 $-(-1)^{k-1} C(n - 1, k - 1) = (-1)^k C(n - 1, k - 1)$이다.

**3.** $m = n - 1$이라 하자. $C(n, 1) = m + 1$이고 $C(n, 2) = C(m, 2) + m$이므로 2에 의해 특성다항식은
$$
\begin{aligned}
&X^3 - (m + 1) X^2 \\
&\quad + (C(m, 2) + m) X - C(m, 2) \\
&= (X - 1) \\
&\quad \cdot \bigl(X^2 - mX + C(m, 2)\bigr)
\end{aligned}
$$
이다. 이항계수의 (4)에 의해 $C(m, 2) = m(m - 1)/2$이므로 둘째 인수의 판별식은
$$
m^2 - 2m(m - 1) = m(2 - m)
$$
이고, $m \ge 3$이므로 음수이다. 따라서 둘째 인수는 실근을 갖지 않고 실근은 $1$뿐이다.
:::

:::exercise[특성다항식은 같고 순서격자는 다른 두 매트로이드]
$\mathbb{R}^3$의 두 벡터 열
$$
\begin{aligned}
v_1 &= (1, 0, 0), & w_1 &= (1, 0, 0), \\
v_2 &= (0, 1, 0), & w_2 &= (0, 1, 0), \\
v_3 &= (1, 1, 0), & w_3 &= (0, 0, 1), \\
v_4 &= (1, -1, 0), & w_4 &= (1, 1, 0), \\
v_5 &= (0, 0, 1), & w_5 &= (0, 1, 1), \\
v_6 &= (1, 2, 1), & w_6 &= (1, 0, 1)
\end{aligned}
$$
의 선형 매트로이드를 각각 $M = M(v)$, $N = M(w)$라 하자. 바탕 집합은 모두 $\{1, \dots, 6\}$이다. $M$과 $N$이 단순하고 랭크가 $3$이라는 것은 벡터를 보면 바로 알 수 있다.

1. $M$과 $N$의 랭크가 $2$인 플랫을 모두 구하라.
2. 두 특성다항식이 모두 $X^3 - 6X^2 + 12X - 7$임을 보여라.
3. $\mathscr{L}(M)$과 $\mathscr{L}(N)$은 순서동형이 아님을 보여라. 따라서 [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (2)의 (ii)의 역은 성립하지 않는다.
:::

:::solution
두 매트로이드 모두 단순하므로 $\emptyset$이 플랫이고, 랭크가 $1$인 플랫은 $\{1\}, \dots, \{6\}$이다. 서로 다른 두 원소 $i$, $j$는 독립이고, [[lattice-of-flats|플랫의 순서격자]]의 (3)에 의해 둘을 모두 포함하는 랭크 $2$의 플랫은 $\operatorname{cl}(\{i, j\})$ 하나뿐이다. [[vector-matroid|선형 매트로이드]]의 (3)에 의해 이것은 두 벡터가 생성하는 평면에 드는 벡터의 번호 전체이다.

**1.** $M$에서 $v_1$, $v_2$, $v_3$, $v_4$는 셋째 좌표가 $0$인 평면에 있고 $v_5$, $v_6$은 그렇지 않다. 따라서 $\{1, 2, 3, 4\}$가 플랫이다. 이 밖의 랭크 $2$인 플랫에는 $1$, $2$, $3$, $4$ 가운데 많아야 하나가 속한다. $v_5$와 $v_6$을 모두 포함하는 평면에 $v_i$($i \le 4$)가 들면, $v_6 - v_5 = (1, 2, 0)$도 그 평면에 들고, 그 평면에서 셋째 좌표가 $0$인 벡터는 $(1, 2, 0)$의 스칼라배뿐이다. $v_1, \dots, v_4$는 그런 벡터가 아니다. 따라서 $M$의 랭크 $2$인 플랫은
$$
\begin{gathered}
\{1, 2, 3, 4\}, \quad \{5, 6\}, \\
\{i, 5\}, \ \{i, 6\} \quad (1 \le i \le 4)
\end{gathered}
$$
의 $10$개이다.

$N$에서 $w_4 = w_1 + w_2$, $w_5 = w_2 + w_3$, $w_6 = w_1 + w_3$이므로 $\{1, 2, 4\}$, $\{2, 3, 5\}$, $\{1, 3, 6\}$은 랭크가 $2$이다. 세 평면은 각각 셋째, 첫째, 둘째 좌표가 $0$인 평면이고, 나머지 세 벡터는 그 평면에 들지 않으므로 이 셋은 플랫이다. 이 셋에 함께 들지 않는 두 원소의 쌍은
$$
\begin{gathered}
\{1, 5\}, \quad \{2, 6\}, \quad \{3, 4\}, \\
\{4, 5\}, \quad \{5, 6\}, \quad \{4, 6\}
\end{gathered}
$$
의 여섯이다. 이 가운데 한 쌍 $\{i, j\}$의 폐포에 다른 원소 $l$이 있다고 하자. $\{i, l\}$과 $\{j, l\}$의 폐포도 같은 플랫이고, 앞의 세 플랫 가운데 하나가 아니므로 $\{i, l\}$과 $\{j, l\}$도 위의 여섯 쌍에 든다. 여섯 쌍 가운데 셋으로 $\{i, j\}$, $\{i, l\}$, $\{j, l\}$을 이루는 것은 $\{4, 5\}$, $\{5, 6\}$, $\{4, 6\}$뿐이다. 그런데
$$
\begin{aligned}
&a w_4 + b w_5 + c w_6 \\
&\quad = (a + c,\ a + b,\ b + c)
\end{aligned}
$$
가 $0$이면 $c = -a$, $b = -a$이고 $b + c = -2a = 0$이므로 $a = b = c = 0$이다. 곧 $\{4, 5, 6\}$은 독립이고 랭크가 $2$인 플랫에 함께 들지 않는다. 따라서 여섯 쌍은 모두 플랫이고, $N$의 랭크 $2$인 플랫은 $3 + 6 = 9$개이다.

**2.** 매트로이드의 특성다항식의 (2)의 (i)에 의해 $\mu(\emptyset, F)$를 플랫의 랭크마다 더하면 된다. $\mu(\emptyset, \emptyset) = 1$이고, [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (2)에 의해 랭크가 $1$인 플랫에서 값은 $-1$, 원소가 $k$개인 랭크 $2$의 플랫에서 값은 $k - 1$이다. 랭크 $2$인 플랫의 값의 합은
$$
\begin{aligned}
M &: \ 3 + 9 \cdot 1 = 12, \\
N &: \ 3 \cdot 2 + 6 \cdot 1 = 12
\end{aligned}
$$
로 같다. 같은 항목의 (1)에 의해 $\mu(\emptyset, \{1, \dots, 6\})$은 둘 다 $-(1 - 6 + 12) = -7$이다. 따라서 두 특성다항식은 모두 $X^3 - 6X^2 + 12X - 7$이다.

**3.** 순서동형사상은 최소 원소를 최소 원소로 보내고 $\lessdot$를 지키므로 랭크를 지킨다. 그런데 랭크가 $2$인 원소가 $\mathscr{L}(M)$에는 $10$개, $\mathscr{L}(N)$에는 $9$개 있다. 따라서 두 순서격자는 순서동형이 아니다. 특성다항식은 층마다 뫼비우스 함수의 값의 합만 기억한다.
:::

:::exercise[평행한 원소를 하나씩만 남기기]
$M$은 바탕 집합이 $E$이고 고리가 없는 매트로이드라 하자. "$e = f$이거나 $e$와 $f$가 평행하다"는 $E$ 위의 동치관계이다. 동치류마다 원소를 하나씩 골라 모은 집합을 $R$이라 하자.

1. $M|_R$은 단순함을 보여라.
2. 플랫 $F$를 $F \cap R$로 보내는 함수는 $\mathscr{L}(M)$에서 $\mathscr{L}(M|_R)$로의 순서동형사상임을 보여라.
3. $M|_R$은 $\mathscr{L}(M)$에서 나오는 매트로이드 $M_{\mathscr{L}(M)}$과 동형임을 보여라. 따라서 $R$을 어떻게 골라도 $M|_R$은 동형을 빼면 같다. 또 $\operatorname{Ch}_M = \operatorname{Ch}_{M|_R}$임을 보여라.
:::

:::solution
**1.** $R$의 부분집합이 $M|_R$에서 독립인 것은 $M$에서 독립인 것과 같다. $M$에 고리가 없으므로 원소가 하나인 집합은 독립이다. $R$의 서로 다른 두 원소는 다른 동치류에 속하므로 평행하지 않고, 둘 다 고리가 아니므로 두 원소의 집합은 독립이다. $\emptyset$도 독립이므로 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (4)에 의해 $M|_R$은 단순하다.

**2.** $F$가 $M$의 플랫이면 $\operatorname{cl}_M(F \cap R) = F$임을 먼저 보인다. $\operatorname{cl}_M(F \cap R) \subseteq \operatorname{cl}_M(F) = F$이다. 거꾸로 $e \in F$이고 $e$의 동치류에서 고른 원소를 $e' \in R$이라 하자. 매트로이드의 고리와 평행한 원소의 (3)의 (i)에 의해 $e' \in \operatorname{cl}_M(\{e\}) \subseteq F$이고 $e \in \operatorname{cl}_M(\{e'\})$이다. 따라서 $e' \in F \cap R$이고 $e \in \operatorname{cl}_M(F \cap R)$이다.

[[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (1)의 (i)에 의해 $X \subseteq R$이면 $\operatorname{cl}_{M|_R}(X) = \operatorname{cl}_M(X) \cap R$이다. $F$가 $M$의 플랫이면
$$
\begin{aligned}
\operatorname{cl}_{M|_R}(F \cap R) &= \operatorname{cl}_M(F \cap R) \cap R \\
&= F \cap R
\end{aligned}
$$
이므로 $F \cap R$은 $M|_R$의 플랫이다. $G$가 $M|_R$의 플랫이면 $\operatorname{cl}_M(G)$는 $M$의 플랫이고 $\operatorname{cl}_M(G) \cap R = \operatorname{cl}_{M|_R}(G) = G$이다. 이것과 $\operatorname{cl}_M(F \cap R) = F$에 의해, $F$를 $F \cap R$로 보내는 함수와 $G$를 $\operatorname{cl}_M(G)$로 보내는 함수는 서로의 역함수이다. 두 함수가 모두 포함을 지키므로 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)에 의해 순서동형사상이다.

**3.** $L = \mathscr{L}(M)$이라 하자. [[geometric-lattices-and-simple-matroids|기하 순서격자와 단순 매트로이드]]의 (1)에 의해 $L$은 기하 순서격자이고, 그 (2)에 의해 $M_L$은 단순하며 $\mathscr{L}(M_L)$은 $L$과 순서동형이다. 2에 의해 $\mathscr{L}(M|_R)$도 $L$과 순서동형이다. 따라서 $M|_R$과 $M_L$은 플랫의 순서격자가 순서동형인 두 단순 매트로이드이고, 같은 항목의 (3)의 (ii)에 의해 동형이다. $M_L$은 $R$과 관계없이 정해지므로 다른 $R$에서 나온 매트로이드끼리도 동형이다.

$M$과 $M|_R$에 모두 고리가 없고 플랫의 순서격자가 순서동형이므로, [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (2)의 (ii)에 의해 두 특성다항식이 같다.
:::

:::exercise[특성다항식의 계수의 아래쪽 한계]
$M$은 바탕 집합이 $E$이고 고리가 없는 매트로이드이며 $r = r(M)$이라 하자. $0 \le k \le r$인 정수 $k$마다 $\operatorname{Ch}_M$의 $X^{r-k}$의 계수를 $c_k(M)$으로 쓴다.

1. 모든 $k$에서 $(-1)^k c_k(M) \ge C(r, k)$임을 보여라.
2. $M$이 단순하고 $r \ge 1$이며 $k = 1$에서 등호가 성립하면 $M$은 자유 매트로이드임을 보여라. 거꾸로 자유 매트로이드에서는 모든 $k$에서 등호가 성립함을 보여라.
:::

:::solution
**1.** $|E|$에 관한 귀납법을 쓴다. $E$의 원소가 모두 쌍대고리이면([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (2)에 의해 이것은 회로가 없다는 뜻이고, $E = \emptyset$일 때도 그렇다) $M$은 자유 매트로이드이고 $|E| = r$이다. [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (6)에 의해 $\operatorname{Ch}_M = (X - 1)^r$이고, [[binomial-theorem|이항정리]]에 의해 $(-1)^k c_k(M) = C(r, k)$이다.

쌍대고리가 아닌 $e \in E$가 있다고 하자. $e$는 고리도 아니므로 매트로이드의 특성다항식의 (3)의 (i)에 의해
$$
\operatorname{Ch}_M = \operatorname{Ch}_{M - \{e\}} - \operatorname{Ch}_{M/\{e\}}
$$
이다. $e$가 쌍대고리가 아니므로 $M - \{e\}$의 랭크는 $r$이고, $M - \{e\}$에는 고리가 없다. 귀납 가정에 의해 $(-1)^k c_k(M - \{e\}) \ge C(r, k)$이다. 이제 $\operatorname{Ch}_{M/\{e\}}$의 $X^{r-k}$의 계수를 $d$라 하면
$$
\begin{aligned}
(-1)^k c_k(M) &= (-1)^k c_k(M - \{e\}) \\
&\quad + (-1)^{k-1} d
\end{aligned}
$$
이므로 $(-1)^{k-1} d \ge 0$임을 보이면 된다.

$M/\{e\}$에 고리가 있으면 그 특성다항식은 $0$이므로 $d = 0$이다. 고리가 없다고 하자. [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (2)에 의해 $M/\{e\}$의 랭크는 $r - 1$이다. $k = 0$이면 $r$은 특성다항식의 차수 $r - 1$보다 크므로 $d = 0$이다. $k \ge 1$이면 $r - k = (r - 1) - (k - 1)$이므로 [[signs-of-the-mobius-function|기하 순서격자의 뫼비우스 함수의 부호]]의 (2)에 의해 $(-1)^{k-1} d > 0$이다.

**2.** 매트로이드의 특성다항식의 (2)의 (i)에서 $X^{r-1}$의 항은 랭크가 $1$인 플랫에서 나온다. 랭크가 $1$인 플랫 $F$에서는 $\emptyset \lessdot F$이므로 $\mu(\emptyset, F) = -1$이다. 따라서 $-c_1(M)$은 랭크가 $1$인 플랫의 개수이다. $M$이 단순하면 랭크가 $1$인 플랫은 $\{e\}$($e \in E$)이므로 $-c_1(M) = |E|$이다. 등호가 성립하면 $|E| = C(r, 1) = r$이고, 크기가 $r$인 독립집합은 $E$ 전체이므로 $M$은 자유 매트로이드이다. 거꾸로 자유 매트로이드에서 등호가 성립하는 것은 1의 첫 경우에서 보았다.
:::
