---
written_by: Claude
status: reviewed
sources:
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, Additional Exercises 11번, source/exercises/counting-proofs.ptx:448–510"
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, Additional Exercises 8번, source/exercises/counting-proofs.ptx:353–377"
  - ref: levin-discrete-mathematics
    loc: "3.6 Combinatorial Proofs, Additional Exercises 9번, source/exercises/counting-proofs.ptx:381–393"
added: 2026-12-03
---

:::exercise[두 점에서 값이 같은 함수]
$k \ge 2$, $n \ge 0$인 정수에 대하여 $A$가 원소를 $k$개, $B$가 원소를 $n$개 갖는 집합이고, $a_1$, $a_2$가 $A$의 서로 다른 두 원소라 하자.

1. $f(a_1) = f(a_2)$인 $f \in B^A$가 정확히 $n^{k-1}$개임을 증명하라.
2. $f(a_1) \ne f(a_2)$인 $f \in B^A$는 몇 개인가?
3. $A = \{1, 2, 3, 4\}$, $B = \{1, 2, 3\}$, $a_1 = 1$, $a_2 = 2$일 때 두 개수를 구하라.
:::

:::solution
**(1)** $A' = A - \{a_2\}$로 둔다. $A$는 원소를 $(k - 1) + 1$개 갖고 $a_2 \in A$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A'$은 원소를 $k - 1$개 갖는다. $a_2 \notin A'$이고 $A' \cup \{a_2\} = A$이다. 또 $a_1 \ne a_2$이므로 $a_1 \in A'$이다.

[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)를 $A'$과 $x = a_2$에 쓰면, $f \in B^A$에 $(f|_{A'}, f(a_2))$를 대응시키는 함수 $\Phi : B^A \to B^{A'} \times B$는 전단사이다. 구하는 집합을 $S = \{f \in B^A : f(a_1) = f(a_2)\}$로, 곱집합의 부분집합을
$$
R = \{(g, b) \in B^{A'} \times B : b = g(a_1)\}
$$
로 둔다. $\Phi$를 $S$로 제한한 것이 $S$에서 $R$로의 전단사임을 보인다.

- $f \in S$이면 $f|_{A'}(a_1) = f(a_1) = f(a_2)$이므로 $\Phi(f) \in R$이다.
- $\Phi$가 단사이므로 그 제한도 단사이다.
- $(g, b) \in R$이면 같은 항목의 (2)에 의해 $f = g \cup \{(a_2, b)\}$는 $B^A$의 원소이고 $\Phi(f) = (g, b)$, 곧 $f|_{A'} = g$이고 $f(a_2) = b$이다. 그러면 $f(a_1) = g(a_1) = b = f(a_2)$이므로 $f \in S$이다. 따라서 제한은 $R$로의 전사이다.

그러므로 [[finite-set|유한집합과 원소의 개수]]의 (F4)에 의해 $S$와 $R$는 원소의 개수가 같다.

$R$를 첫째 성분으로 묶어 센다. $g \in B^{A'}$이면 $R_g = \{y \in B : (g, y) \in R\} = \{g(a_1)\}$이고 이 집합은 원소를 $1$개 갖는다. 함수의 개수와 멱집합의 원소의 개수의 (3)에 의해 $B^{A'}$은 원소를 $n^{k-1}$개 갖는 유한집합이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $|R| = n^{k-1} \cdot 1 = n^{k-1}$이고, 따라서 $|S| = n^{k-1}$이다.

**(2)** 구하는 집합은 $B^A - S$이다. 함수의 개수와 멱집합의 원소의 개수의 (3)에 의해 $|B^A| = n^k$이고 $S \subseteq B^A$이므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|B^A - S| = n^k - n^{k-1}$이다.

**(3)** $k = 4$, $n = 3$이므로 $f(1) = f(2)$인 함수는 $3^3 = 27$개이고, $f(1) \ne f(2)$인 함수는 $3^4 - 27 = 81 - 27 = 54$개이다.

$n = 0$이면 $k \ge 2$에서 두 개수가 모두 $0$이고, 이것은 $A \ne \emptyset$일 때 $\emptyset^A = \emptyset$이라는 같은 항목의 (1)과 맞는다.
:::

:::exercise[부분집합과 그것을 품는 부분집합의 쌍]
$A$가 원소를 $n$개 갖는 집합이라 하자($n \ge 0$인 정수).
$$
Q = \{(S, T) \in \mathscr{P}(A) \times \mathscr{P}(A) : S \subseteq T\}
$$
가 원소를 $3^n$개 갖는다는 것을, $Q$에서 $\{0, 1, 2\}^A$로의 전단사를 만들어 증명하라.
:::

:::solution
$(S, T) \in Q$이면 $S \subseteq T \subseteq A$이므로 $A$의 원소 $x$마다 "$x \in S$", "$x \in T - S$", "$x \in A - T$" 가운데 정확히 하나가 성립한다. 따라서 $x \in S$에서 값이 $2$, $x \in T - S$에서 값이 $1$, $x \in A - T$에서 값이 $0$인 함수 $\psi_{S,T} : A \to \{0, 1, 2\}$가 정해진다. $(S, T)$에 $\psi_{S,T}$를 대응시키는 함수를 $\Psi : Q \to \{0, 1, 2\}^A$로 둔다.

거꾸로 $g \in \{0, 1, 2\}^A$에 대하여 $\Lambda(g) = \bigl(g^{-1}(\{2\}),\ g^{-1}(\{1, 2\})\bigr)$로 둔다. $g^{-1}(\{2\}) \subseteq g^{-1}(\{1, 2\}) \subseteq A$이므로 $\Lambda(g) \in Q$이고, $\Lambda : \{0, 1, 2\}^A \to Q$는 함수이다([[image-and-preimage|상과 역상]]).

- $(S, T) \in Q$이면 $\psi_{S,T}$의 값이 $2$인 점은 정확히 $S$의 원소이고, 값이 $1$이나 $2$인 점은 정확히 $S \cup (T - S) = T$의 원소이다. 따라서 $\Lambda(\Psi(S, T)) = (S, T)$이다.
- $g \in \{0, 1, 2\}^A$이고 $(S, T) = \Lambda(g)$라 하자. $x \in A$에서 $\psi_{S,T}(x) = 2$인 것은 $x \in S$, 곧 $g(x) = 2$일 때이고, $\psi_{S,T}(x) = 1$인 것은 $x \in T - S$, 곧 $g(x) \in \{1, 2\}$이고 $g(x) \ne 2$일 때, 곧 $g(x) = 1$일 때이다. 나머지 점에서는 둘 다 값이 $0$이다. 따라서 [[function|함수]]의 같음에 의해 $\Psi(\Lambda(g)) = g$이다.

두 합성이 모두 항등함수이므로 $\Psi$는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 뜻에서 전단사이다($\Psi(p) = \Psi(p')$이면 $p = \Lambda(\Psi(p)) = \Lambda(\Psi(p')) = p'$이고, $g = \Psi(\Lambda(g))$이다).

$\{0, 1, 2\}$는 원소를 $3$개 갖는다($1, 2, 3$을 차례로 $0, 1, 2$로 보내는 함수가 $\{1, 2, 3\}$에서의 전단사이다). [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{0, 1, 2\}^A$는 원소를 $3^n$개 갖고, [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 $Q$도 원소를 $3^n$개 갖는다.

$n = 0$이면 $A = \emptyset$이고 $Q = \{(\emptyset, \emptyset)\}$은 원소를 $3^0 = 1$개 갖는다.
:::

:::exercise[부분집합의 원소의 개수를 모두 더하기]
$A$가 원소를 $n$개 갖는 집합이고 $n \ge 1$이라 하자. $(\mathbb{R}, +)$에서
$$
\sum_{S \in \mathscr{P}(A)} |S| = n \cdot 2^{n-1}
$$
임을 증명하라. 곱집합의 부분집합 $R = \{(S, x) \in \mathscr{P}(A) \times A : x \in S\}$를 두 가지로 세어라. $n = 0$이면 무엇이 달라지는가?
:::

:::solution
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(A)$는 유한집합이다. [[double-counting|두 가지로 세기]]의 기호로 $S \in \mathscr{P}(A)$와 $x \in A$에 대하여
$$
\begin{aligned}
R_S &= \{y \in A : y \in S\} = S, \\
R^x &= \{S \in \mathscr{P}(A) : x \in S\}
\end{aligned}
$$
이다. 두 가지로 세기의 (3)에 의해
$$
\sum_{S \in \mathscr{P}(A)} |S| = |R| = \sum_{x \in A} |R^x|
$$
이다.

$x \in A$를 고정하고 $|R^x|$를 센다. $S \in R^x$에 $S - \{x\}$를 대응시키면 $S - \{x\} \subseteq A - \{x\}$이므로 함수 $\alpha : R^x \to \mathscr{P}(A - \{x\})$가 생긴다. $U \in \mathscr{P}(A - \{x\})$에 $U \cup \{x\}$를 대응시키면 $x \in U \cup \{x\} \subseteq A$이므로 함수 $\beta : \mathscr{P}(A - \{x\}) \to R^x$가 생긴다. $S \in R^x$이면 $x \in S$이므로 $(S - \{x\}) \cup \{x\} = S$이고, $U \subseteq A - \{x\}$이면 $x \notin U$이므로 $(U \cup \{x\}) - \{x\} = U$이다. 두 합성이 항등함수이므로 $\alpha$는 전단사이다.

$A$는 원소를 $(n - 1) + 1$개 갖고 $x \in A$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A - \{x\}$는 원소를 $n - 1$개 갖는다. 함수의 개수와 멱집합의 원소의 개수의 (5)의 (ii)에 의해 $\mathscr{P}(A - \{x\})$는 원소를 $2^{n-1}$개 갖고, [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 $|R^x| = 2^{n-1}$이다.

따라서 $x \in A$에서의 값이 모두 $2^{n-1}$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해
$$
\sum_{S \in \mathscr{P}(A)} |S| = \sum_{x \in A} 2^{n-1} = n \cdot 2^{n-1}
$$
이다. 예를 들어 $A = \{1, 2\}$이면 부분집합 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$의 원소의 개수의 합은 $0 + 1 + 1 + 2 = 4 = 2 \cdot 2^1$이다.

$n = 0$이면 $\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 왼쪽은 $|\emptyset| = 0$이다. 이때 지수 $n - 1 = -1$이 $0$ 이상이 아니어서 정수의 거듭제곱 $2^{n-1}$이 정해지지 않으므로 등식을 $n \ge 1$에서 진술했다. 증명에서 $n \ge 1$은 $A - \{x\}$의 원소의 개수 $n - 1$이 $0$ 이상이라는 곳에 쓰였다. ($n = 0$이면 $A$에 원소가 없어 $\sum_{x \in A}$는 빈 합 $0$이 되고, 왼쪽과 맞는다.)
:::

:::exercise[앞의 수가 더 작은 순서쌍]
$n \ge 0$인 정수에 대하여 $X = \{1, \dots, n\}$이고
$$
R = \{(a, b) \in X \times X : a < b\}
$$
라 하자.

1. 순서쌍의 두 성분을 맞바꾸는 함수를 써서 $2 \cdot |R| = n(n - 1)$임을 증명하라.
2. $R$를 둘째 성분으로 묶어 세어 $(\mathbb{R}, +)$에서 $2 \sum_{b=1}^{n} (b - 1) = n(n - 1)$임을 증명하라.
:::

:::solution
**(1)** $R' = \{(a, b) \in X \times X : a > b\}$, $\Delta = \{(a, a) : a \in X\}$로 둔다. [[well-ordering-principle|정렬 원리]]의 진술의 (Z5)에 의해 $X \times X$의 원소 $(a, b)$마다 $a < b$, $a = b$, $a > b$ 가운데 정확히 하나가 성립하므로, $X \times X = (R \cup R') \cup \Delta$이고 $R \cap R' = \emptyset$, $(R \cup R') \cap \Delta = \emptyset$이다.

$(a, b) \in R$에 $(b, a)$를 대응시키면, $a < b$는 $b > a$이므로 함수 $\sigma : R \to R'$이 생긴다. $\sigma(a, b) = \sigma(a', b')$이면 $(b, a) = (b', a')$이므로 $(a, b) = (a', b')$이고, $(c, d) \in R'$이면 $(d, c) \in R$이고 $\sigma(d, c) = (c, d)$이다. 따라서 $\sigma$는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 뜻에서 전단사이고 $|R'| = |R|$이다. 또 $a$에 $(a, a)$를 대응시키는 함수 $X \to \Delta$도 같은 방법으로 전단사이므로 [[finite-set|유한집합과 원소의 개수]]의 (F2), (F4)에 의해 $|\Delta| = n$이다.

[[double-counting|두 가지로 세기]]의 (4)에 의해 $|X \times X| = n \cdot n$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)을 두 번 쓰면
$$
n \cdot n = |R| + |R'| + |\Delta| = 2 \cdot |R| + n
$$
이고, 양변에서 $n$을 빼면 $2 \cdot |R| = n \cdot n - n = n(n - 1)$이다.

**(2)** 두 가지로 세기의 기호로 $b \in X$에 대하여 $R^b = \{a \in X : a < b\}$이다. 정수 $a$에 대하여 $a < b$이면 [[prime-number|소수]]의 진술의 (Z1)에 의해 $a + 1 \le b$, 곧 $a \le b - 1$이다. 거꾸로 $a \le b - 1$이면 정렬 원리의 진술의 (L3)과 (Z6)에 의해 $a < b$이다. 또 $a \le b - 1$이면 $b \le n$에서 $a \le n$이다. 따라서
$$
\begin{aligned}
R^b &= \{a \in \mathbb{Z} : 1 \le a \le b - 1\} \\
&= \{1, \dots, b - 1\}
\end{aligned}
$$
이고, $b \ge 1$에서 $b - 1 \ge 0$이므로 유한집합과 원소의 개수의 (F2)에 의해 이 집합은 원소를 $b - 1$개 갖는다.

두 가지로 세기의 (2)에 의해 $|R| = \sum_{b \in X} (b - 1)$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 이것은 $\sum_{b=1}^{n} (b - 1)$과 같다. (1)과 함께 쓰면
$$
2 \sum_{b=1}^{n} (b - 1) = n(n - 1)
$$
이다. 곧 $0 + 1 + \cdots + (n - 1)$의 두 배가 $n(n - 1)$이다. $n = 4$이면 $2(0 + 1 + 2 + 3) = 12 = 4 \cdot 3$이다.
:::

:::exercise[한 부분집합 위에서만 단사인 함수]
$k$, $e$, $n$이 $0$ 이상인 정수이고, $A$가 원소를 $k$개 갖는 집합, $E \subseteq A$가 원소를 $e$개 갖는 부분집합, $B$가 원소를 $n$개 갖는 집합이라 하자.

1. $f|_E$가 단사인 $f \in B^A$가 정확히 $P(n, e) \cdot n^{k-e}$개임을 증명하라.
2. $k = 5$, $e = 2$, $n = 4$일 때 그 개수를 구하라.
:::

:::solution
**(1)** $D = A - E$로 둔다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $D$는 원소를 $k - e$개 갖는다. 구하는 집합을 $S$라 하고, [[number-of-injections|단사의 개수와 순열의 수]]의 기호로 $f \in S$에 $(f|_E, f|_D)$를 대응시키는 함수
$$
\Theta : S \to \operatorname{Inj}(E, B) \times B^D
$$
를 둔다. $f \in S$이면 $f|_E$는 단사이고 $f|_D$는 $D$에서 $B$로의 함수([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 제한)이므로 $\Theta$는 함수이다.

- (단사) $\Theta(f) = \Theta(f')$이라 하자. $x \in A$이면 $x \in E$이거나 $x \in D$이고, 앞의 경우 $f(x) = f|_E(x) = f'|_E(x) = f'(x)$, 뒤의 경우도 같다. [[function|함수]]의 같음에 의해 $f = f'$이다.
- (전사) $(g, h) \in \operatorname{Inj}(E, B) \times B^D$이면 $f = g \cup h$로 둔다. $g \subseteq E \times B$, $h \subseteq D \times B$이고 $E \cap D = \emptyset$, $E \cup D = A$이다. $x \in E$이면 $f$에서 첫째 성분이 $x$인 순서쌍은 $g$의 것 하나뿐이고, $x \in D$이면 $h$의 것 하나뿐이다. 따라서 $f$는 $A$에서 $B$로의 함수이고, 첫째 성분이 $E$에 속하는 $f$의 순서쌍 전체는 $g$이므로 $f|_E = g$, 같은 이유로 $f|_D = h$이다. $f|_E = g$가 단사이므로 $f \in S$이고 $\Theta(f) = (g, h)$이다.

따라서 $\Theta$는 전단사이다. 단사의 개수와 순열의 수의 (7)에 의해 $\operatorname{Inj}(E, B)$는 원소를 $P(n, e)$개 갖고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $B^D$는 원소를 $n^{k-e}$개 갖는다. [[double-counting|두 가지로 세기]]의 (4)에 의해 곱집합은 원소를 $P(n, e) \cdot n^{k-e}$개 갖고, [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 $S$도 그렇다.

**(2)** 단사의 개수와 순열의 수의 (2)에 의해 $P(4, 2) = 4 \cdot 3 = 12$이고 $4^{5-2} = 64$이므로 개수는 $12 \cdot 64 = 768$이다.

양 끝의 경우를 보면, $E = \emptyset$이면 $P(n, 0) = 1$이어서 개수는 함수 전체의 개수 $n^k$이고, $E = A$이면 $n^0 = 1$이어서 개수는 단사의 개수 $P(n, k)$이다. $e > n$이면 단사의 개수와 순열의 수의 (3)에 의해 $P(n, e) = 0$이므로 그런 함수가 없다.
:::

:::exercise[더할 원소가 이미 정의역에 있을 때]
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)는 $x \notin A$를 가정한다. $A = \{1\}$, $x = 1$, $B = \{0, 1\}$로 두자.

1. $f \in B^{A \cup \{x\}}$에 $(f|_A, f(x))$를 대응시키는 함수 $B^{A \cup \{x\}} \to B^A \times B$가 전단사가 아님을 보여라.
2. $g \cup \{(x, b)\}$가 $A \cup \{x\}$에서 $B$로의 함수가 아닌 $g \in B^A$와 $b \in B$를 찾아라.
:::

:::solution
**(1)** $x = 1 \in A$이므로 $A \cup \{x\} = A = \{1\}$이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $B^{A \cup \{x\}} = B^A$는 원소를 $2^1 = 2$개 갖고, [[double-counting|두 가지로 세기]]의 (4)에 의해 $B^A \times B$는 원소를 $2 \cdot 2 = 4$개 갖는다. $2 \ne 4$이므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 2에 의해 둘 사이에 전단사가 없다. 실제로 $B^A$의 원소는 $\{(1, 0)\}$과 $\{(1, 1)\}$이고, 이 대응은 둘을 각각 $(\{(1, 0)\}, 0)$과 $(\{(1, 1)\}, 1)$로 보내므로 $(\{(1, 0)\}, 1)$ 같은 순서쌍은 값으로 갖지 않는다.

**(2)** $g = \{(1, 0)\}$, $b = 1$이면 $g \cup \{(x, b)\} = \{(1, 0), (1, 1)\}$이다. 첫째 성분이 $1$인 순서쌍이 둘이고 $0 \ne 1$이므로 이것은 $\{1\}$에서 $B$로의 [[function|함수]]가 아니다.

가정 $x \notin A$가 없으면 새 원소의 값이 이미 $f|_A$에 정해져 있어서 순서쌍의 둘째 성분을 마음대로 고를 수 없다. 그래서 개수의 등식 $|B^{A \cup \{x\}}| = |B^A| \cdot |B|$도 이 예에서 $2 \ne 4$로 깨진다.
:::
