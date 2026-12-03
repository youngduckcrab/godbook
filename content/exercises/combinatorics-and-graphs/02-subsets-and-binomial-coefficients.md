---
written_by: Claude
status: reviewed
sources:
  - ref: levin-discrete-mathematics
    loc: "3.1 Pascal's Arithmetical Triangle, Practice Problems 의 ww-pascal-sets, source/practice/counting-pascal.ptx:288–315"
  - ref: levin-discrete-mathematics
    loc: "3.8 Advanced Counting Using PIE, Section Preview 의 Preview Activity pa-advpie2, source/sec_counting-advPIE.ptx:114–180"
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, Additional Exercises 7번, source/exercises/counting-proofs.ptx:305–351"
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, Additional Exercises 12번, source/exercises/counting-proofs.ptx:512–521"
added: 2026-12-03
---

:::exercise[원소 셋인 부분집합을 1 과 2 로 나누기]
$X = \{1, \dots, 7\}$이라 하자. $\mathscr{P}_3(X)$의 원소 가운데

1. $1$과 $2$를 모두 포함하는 것,
2. $1$과 $2$ 가운데 정확히 하나를 포함하는 것,
3. $1$과 $2$를 모두 포함하지 않는 것

은 각각 몇 개인가? 세 개수의 합이 $C(7, 3)$과 같음을 확인하라.
:::

:::solution
$Y = X - \{1, 2\} = \{3, \dots, 7\}$로 둔다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $Y$는 원소를 $7 - 2 = 5$개 갖는다.

**(1)** $Q = \{S \in \mathscr{P}_3(X) : 1 \in S,\ 2 \in S\}$로 둔다. $S \in Q$이면 $\{1, 2\} \subseteq S$이므로 같은 항목의 (2)에 의해 $S - \{1, 2\}$는 원소를 $1$개 갖는 $Y$의 부분집합이다. 거꾸로 $U \in \mathscr{P}_1(Y)$이면 $U \cap \{1, 2\} = \emptyset$이므로 같은 항목의 (1)에 의해 $U \cup \{1, 2\}$는 원소를 $3$개 갖고 $1$, $2$를 포함한다. $\{1, 2\} \subseteq S$이면 $(S - \{1, 2\}) \cup \{1, 2\} = S$이고, $U \cap \{1, 2\} = \emptyset$이면 $(U \cup \{1, 2\}) - \{1, 2\} = U$이므로, $S$에 $S - \{1, 2\}$를 대응시키는 함수는 $Q$에서 $\mathscr{P}_1(Y)$로의 전단사이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 [[binomial-coefficient|이항계수]]의 (2)에 의해 $|Q| = C(5, 1) = 5$이다.

**(2)** $1 \in S$, $2 \notin S$인 $S \in \mathscr{P}_3(X)$에 $S - \{1\}$을 대응시키면, 같은 방법으로(이번에는 $U$에 $U \cup \{1\}$을 대응시키는 것이 역이다) $\mathscr{P}_2(Y)$로의 전단사가 된다. $2 \in S$, $1 \notin S$인 것도 같다. 이 두 집합은 서로소이므로 정확히 하나를 포함하는 것은 $2 \cdot C(5, 2)$개이다.

$C(5, 2)$를 구한다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에 의해 $C(5, 2) \cdot P(2, 2) = P(5, 2)$이고, [[number-of-injections|단사의 개수와 순열의 수]]의 (2)에 의해 $P(2, 2) = 2$, $P(5, 2) = 20$이다. $2 \cdot C(5, 2) = 20$이므로 $C(5, 2) = 10$이고, 정확히 하나를 포함하는 것은 $20$개이다.

**(3)** $S \subseteq X$가 $1$도 $2$도 포함하지 않는 것은 정확히 $S \subseteq Y$일 때이므로 구하는 집합은 $\mathscr{P}_3(Y)$와 같다. 그 원소의 개수는 $C(5, 3)$이고, 이항계수의 (3)에 의해 $C(5, 3) = C(5, 2) = 10$이다.

**합.** $\mathscr{P}_3(X)$의 원소마다 $1$을 포함하는지와 $2$를 포함하는지에 따라 위의 세 부류 가운데 정확히 하나에 들므로, 세 개수의 합 $5 + 20 + 10 = 35$는 $|\mathscr{P}_3(X)| = C(7, 3)$이어야 한다. 실제로 조합의 수와 순열의 수의 (1)의 (ii)에서 $C(7, 3) \cdot P(3, 3) = P(7, 3)$이고 $P(3, 3) = 6$, $P(7, 3) = 7 \cdot 6 \cdot 5 = 210$이므로 $C(7, 3) = 35$이다.
:::

:::exercise[첫째 미지수가 2 이하인 정수해]
$0$ 이상인 정수 $x_1$, $x_2$, $x_3$, $x_4$로서 $x_1 + x_2 + x_3 + x_4 = 10$이고 $x_1 \le 2$인 것은 몇 개인가? 곧 $\mathcal{X}(4, 10)$의 원소 $x$ 가운데 $x_1 \le 2$인 것의 개수를 구하라.
:::

:::solution
[[number-of-multisets|중복집합의 개수]]의 (1)에 의해 $\mathcal{X}(4, 10)$은 원소를 $C(10 + 3, 3) = C(13, 3)$개 갖는다.

$M = \{x \in \mathcal{X}(4, 10) : x_1 \ge 3\}$으로 둔다. $M$은 정수의 길이 $4$인 열 $x$ 가운데 $x_1 \ge 3$, $x_2 \ge 0$, $x_3 \ge 0$, $x_4 \ge 0$이고 합이 $10$인 것 전체의 집합과 같다($x_1 \ge 3$이면 $x_1 \ge 0$이다). 같은 항목의 (4)를 $c_1 = 3$, $c_2 = c_3 = c_4 = 0$, $c = 3$, $n = 10 \ge c$에 쓰면 $M$은 원소를 $C(10 - 3 + 3, 3) = C(10, 3)$개 갖는다.

정수 $x_1$에 대하여 $x_1 \le 2$인 것은 정확히 $x_1 \ge 3$이 아닐 때이다([[prime-number|소수]]의 진술의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술의 (L1)에 의해, $x_1 < 3$은 $x_1 \le 2$와 같고 $3 \le x_1$과 함께 성립하지 않는다). 따라서 구하는 집합은 $\mathcal{X}(4, 10) - M$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 그 원소의 개수는 $C(13, 3) - C(10, 3)$이다.

[[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)와 $P(3, 3) = 6$에서 $6 \cdot C(13, 3) = P(13, 3) = 13 \cdot 12 \cdot 11 = 1716$이므로 $C(13, 3) = 286$이고, $6 \cdot C(10, 3) = P(10, 3) = 10 \cdot 9 \cdot 8 = 720$이므로 $C(10, 3) = 120$이다. 답은 $286 - 120 = 166$개이다.
:::

:::exercise[부분집합 안의 부분집합 쌍]
$0 \le j \le k \le n$인 정수에 대하여
$$
\begin{aligned}
&C(n, k)\, C(k, j) \\
&\quad = C(n, j)\, C(n - j, k - j)
\end{aligned}
$$
임을 조합적 증명으로 보여라. $n = 7$, $k = 4$, $j = 1$에서 양변을 계산하라.
:::

:::solution
$A$를 원소를 $n$개 갖는 집합(예를 들어 $\{1, \dots, n\}$)이라 하고
$$
\begin{aligned}
R = \{(S, T) \in {}&\mathscr{P}_k(A) \times \mathscr{P}_j(A) : \\
&T \subseteq S\}
\end{aligned}
$$
로 둔다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $\mathscr{P}_k(A)$와 $\mathscr{P}_j(A)$는 원소를 각각 $C(n, k)$개, $C(n, j)$개 갖는다. [[double-counting|두 가지로 세기]]의 기호를 쓴다.

**첫째 성분으로.** $S \in \mathscr{P}_k(A)$이면 $R_S = \{T \in \mathscr{P}_j(A) : T \subseteq S\}$이다. $T \subseteq S$이면 $T \subseteq A$이므로 이 집합은 $\mathscr{P}_j(S)$와 같다. $S$는 원소를 $k$개 가지므로 $|R_S| = C(k, j)$이다.

**둘째 성분으로.** $T \in \mathscr{P}_j(A)$이면 $R^T = \{S \in \mathscr{P}_k(A) : T \subseteq S\}$이다. $S \in R^T$이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $S - T$는 원소를 $k - j$개 갖는 $A - T$의 부분집합이다. 거꾸로 $U \in \mathscr{P}_{k-j}(A - T)$이면 $U \cap T = \emptyset$이므로 같은 항목의 (1)에 의해 $U \cup T$는 원소를 $(k - j) + j = k$개 갖고 $T$를 포함한다. $T \subseteq S$이면 $(S - T) \cup T = S$이고, $U \cap T = \emptyset$이면 $(U \cup T) - T = U$이므로, $S$에 $S - T$를 대응시키는 함수는 $R^T$에서 $\mathscr{P}_{k-j}(A - T)$로의 전단사이다. $A - T$는 원소를 $n - j$개 가지므로 $|R^T| = C(n - j, k - j)$이다.

두 가지로 세기의 (5)를 $m = C(k, j)$, $l = C(n - j, k - j)$로 쓰면
$$
\begin{aligned}
&C(n, k) \cdot C(k, j) \\
&\quad = C(n, j) \cdot C(n - j, k - j)
\end{aligned}
$$
이다.

$n = 7$, $k = 4$, $j = 1$이면 [[binomial-coefficient|이항계수]]의 (2), (3)과 문제 1에 의해 $C(7, 4) = C(7, 3) = 35$, $C(4, 1) = 4$, $C(7, 1) = 7$이다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에서 $6 \cdot C(6, 3) = P(6, 3) = 6 \cdot 5 \cdot 4 = 120$이므로 $C(6, 3) = 20$이다. 왼쪽은 $35 \cdot 4 = 140$, 오른쪽은 $7 \cdot 20 = 140$이다.
:::

:::exercise[두 글자를 맞바꾼 단어]
$a$, $b$, $c$가 $0$ 이상인 정수일 때 [[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]]의 $W(a, b, c)$와 $W(a, c, b)$ 사이의 전단사를 만들어
$$
\begin{aligned}
&C(a + b, b)\, C(a + b + c, c) \\
&\quad = C(a + c, c)\, C(a + b + c, b)
\end{aligned}
$$
임을 증명하라. $a = 1$, $b = 2$, $c = 3$에서 양변을 계산하라.
:::

:::solution
[[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]]의 (3)을 $r = 3$에 쓴다. $W(a, b, c)$에서 $s_1 = a$, $s_2 = a + b$, $s_3 = a + b + c$이고 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(a, a) = 1$이므로
$$
|W(a, b, c)| = C(a + b, b)\, C(a + b + c, c)
$$
이다. 같은 방법으로 $|W(a, c, b)| = C(a + c, c)\, C(a + c + b, b)$이고 $a + c + b = a + b + c$이다.

$\tau : \{1, 2, 3\} \to \{1, 2, 3\}$을 $\tau(1) = 1$, $\tau(2) = 3$, $\tau(3) = 2$인 함수로 둔다. 세 값을 확인하면 $\tau(\tau(i)) = i$이다. $n = a + b + c$이고 $w$가 길이 $n$인 단어이면 합성 $\tau \circ w$도 길이 $n$인 단어이다([[function-composition|함수의 합성]]). $1 \le j \le n$인 $j$와 글자 $i$에 대하여 $\tau(w(j)) = i$이면 양변에 $\tau$를 쓰면 $w(j) = \tau(i)$이고, 거꾸로 $w(j) = \tau(i)$이면 $\tau(w(j)) = \tau(\tau(i)) = i$이다. 따라서
$$
(\tau \circ w)^{-1}(\{i\}) = w^{-1}(\{\tau(i)\})
$$
이다. $w \in W(a, b, c)$이면 $\tau \circ w$에서 글자 $1$, $2$, $3$이 나오는 횟수는 $w$에서 글자 $1$, $3$, $2$가 나오는 횟수인 $a$, $c$, $b$이므로 $\tau \circ w \in W(a, c, b)$이다. 같은 이유로 $v \in W(a, c, b)$이면 $\tau \circ v \in W(a, b, c)$이다.

$w$에 $\tau \circ w$를 대응시키는 함수 $W(a, b, c) \to W(a, c, b)$와 $v$에 $\tau \circ v$를 대응시키는 함수 $W(a, c, b) \to W(a, b, c)$는 $\tau \circ (\tau \circ w) = w$이므로 서로의 역이고, 따라서 둘 다 전단사이다. [[finite-set|유한집합과 원소의 개수]]의 (F4)와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 1에 의해 두 집합의 원소의 개수가 같고, 위의 두 식에서 등식이 나온다.

$a = 1$, $b = 2$, $c = 3$이면 왼쪽은 $C(3, 2)\, C(6, 3) = 3 \cdot 20 = 60$, 오른쪽은 $C(4, 3)\, C(6, 2) = 4 \cdot 15 = 60$이다. 여기서 이항계수의 (2), (3)에 의해 $C(3, 2) = C(3, 1) = 3$, $C(4, 3) = C(4, 1) = 4$이고, [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에 의해 $6 \cdot C(6, 3) = P(6, 3) = 120$, $2 \cdot C(6, 2) = P(6, 2) = 30$이다.
:::

:::exercise[합이 n 이하인 세 정수]
$n \ge 0$인 정수에 대하여
$$
L_n = \{x \in \mathbb{Z}_{\ge 0}^{\{1, 2, 3\}} : x_1 + x_2 + x_3 \le n\}
$$
으로 두자.

1. $L_n$에서 $\mathcal{X}(4, n)$으로의 전단사를 만들어 $|L_n| = C(n + 3, 3)$임을 보여라.
2. $L_n$의 원소를 세 항의 합으로 묶어 세어, $(\mathbb{Z}, +)$에서
   $$
   \sum_{m=0}^{n} C(m + 2, 2) = C(n + 3, 3)
   $$
   임을 증명하라.
:::

:::solution
아래에서 $\mathbb{Z}_{\ge 0}$, 중복집합의 열과 $\mathcal{X}(k, n)$은 [[multiset|중복집합]]과 [[number-of-multisets|중복집합의 개수]]의 것이고, 합은 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

**(1)** $x \in L_n$이면 $s = x_1 + x_2 + x_3 \le n$이므로 [[well-ordering-principle|정렬 원리]]의 진술의 (Z7)에 의해 $n - s \ge 0$이다. $y_i = x_i$($i = 1, 2, 3$), $y_4 = n - s$인 열 $y : \{1, \dots, 4\} \to \mathbb{Z}_{\ge 0}$을 $\beta(x)$로 둔다. 환의 유한 합의 (2)에 의해 $\sum_{i=1}^{4} y_i = s + (n - s) = n$이므로 $\beta(x) \in \mathcal{X}(4, n)$이다.

거꾸로 $y \in \mathcal{X}(4, n)$이면 같은 (2)에 의해 $y_1 + y_2 + y_3 = n - y_4 \le n$이므로($y_4 \ge 0$) 제한 $y|_{\{1, 2, 3\}}$은 $L_n$의 원소이다. $\beta(x)$를 $\{1, 2, 3\}$으로 제한하면 $x$이고, $y \in \mathcal{X}(4, n)$이면 $\beta(y|_{\{1, 2, 3\}})$의 넷째 항은 $n - (y_1 + y_2 + y_3) = y_4$이므로 $\beta(y|_{\{1, 2, 3\}}) = y$이다. 두 합성이 항등함수이므로 $\beta : L_n \to \mathcal{X}(4, n)$은 전단사이고, 중복집합의 개수의 (1)에 의해
$$
|L_n| = |\mathcal{X}(4, n)| = C(n + 3, 3)
$$
이다.

**(2)** $x \in L_n$에 $x_1 + x_2 + x_3$을 대응시키면, 세 항이 $0$ 이상이고 합이 $n$ 이하이므로 함수 $p : L_n \to \{0, \dots, n\}$이 생긴다(정수 구간 $\{0, \dots, n\}$은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다). $m \in \{0, \dots, n\}$이면 $p$의 $m$ 위의 섬유는 합이 $m$인 $0$ 이상의 정수의 길이 $3$인 열 전체, 곧 $\mathcal{X}(3, m)$과 같은 집합이다($m \le n$이므로 그런 열은 모두 $L_n$에 속한다). 중복집합의 개수의 (1)에 의해 그 원소의 개수는 $C(m + 2, 2)$이다.

[[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|L_n| = \sum_{m \in \{0, \dots, n\}} C(m + 2, 2)$이고, 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 이것은 $(\mathbb{Z}, +)$에서의 $\sum_{m=0}^{n} C(m + 2, 2)$와 같다. (1)과 함께 쓰면 등식이 나온다. $n = 2$이면 $C(2, 2) + C(3, 2) + C(4, 2) = 1 + 3 + 6 = 10 = C(5, 3)$이다.

이 등식은 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)를 $k = 2$에 쓴 것과 같은 내용이다. 그 합의 $j = 0, 1$인 항은 이항계수의 (2)에 의해 $0$이고, 나머지를 $j = m + 2$로 다시 번호 매기면 위의 합이 된다.
:::

:::exercise[아래 숫자를 바꾼 별과 막대 공식]
원소가 $k$개인 집합 위의 크기 $n$인 중복집합의 개수를 $C(n + k - 1, k)$로 잘못 기억했다고 하자. $k = 3$, $n = 2$에서 이 수가 틀렸음을, $\{1, 2, 3\}$ 위의 크기 $2$인 중복집합을 모두 적어 보여라. 바른 개수 $C(n + k - 1, k - 1)$을 아래 숫자 $n$으로 쓴 꼴은 무엇인가?
:::

:::solution
$\{1, 2, 3\}$ 위의 중복집합은 함수 $m : \{1, 2, 3\} \to \mathbb{Z}_{\ge 0}$이고 그 크기는 $\sum_{a \in \{1, 2, 3\}} m(a)$이며, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 이것은 $m(1) + m(2) + m(3)$이다([[multiset|중복집합]]). 아래에서 $m$을 값의 셋 $(m(1), m(2), m(3))$으로 적는다.

크기가 $2$이면 값이 모두 $0$ 이상이므로 각 값은 $2$ 이하이다. 값이 $2$인 점이 있으면 나머지 두 값의 합이 $0$이어서 둘 다 $0$이고, 이런 것은 $(2, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$의 셋이다. 값이 $2$인 점이 없으면 값은 모두 $0$이나 $1$이고 합이 $2$이므로 값이 $0$인 점이 정확히 하나이며, 이런 것은 $(0, 1, 1)$, $(1, 0, 1)$, $(1, 1, 0)$의 셋이다. 따라서 크기 $2$인 중복집합은 정확히 $6$개이다.

[[number-of-multisets|중복집합의 개수]]의 (3)이 주는 수는 $C(2 + 3 - 1, 3 - 1) = C(4, 2)$이고, [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에서 $2 \cdot C(4, 2) = P(4, 2) = 12$이므로 $C(4, 2) = 6$이다. 잘못 기억한 수는 [[binomial-coefficient|이항계수]]의 (3), (2)에 의해 $C(4, 3) = C(4, 1) = 4 \ne 6$이다.

바른 개수는 이항계수의 (3)에 의해
$$
C(n + k - 1, k - 1) = C(n + k - 1, n)
$$
이다($(n + k - 1) - (k - 1) = n$). 곧 아래 숫자는 $k$가 아니라 $k - 1$이거나 $n$이다. 이 예에서 두 꼴은 $C(4, 2)$로 같다.
:::
