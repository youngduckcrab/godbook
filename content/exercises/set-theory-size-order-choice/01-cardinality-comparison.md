---
written_by: Claude
status: reviewed
sources:
  - ref: hammack-book-of-proof
    loc: "14.4절, Exercises 2, p.290"
    note: "문제 '실수열 전체의 집합의 크기'의 1은 출처 14.4절 연습문제 2(|ℝ²| = |ℝ| 를 보이라. (0, 1) × (0, 1) 과 (0, 1) 의 크기가 같음부터 보이라고 제안한다)와 같은 종류의 문제로, 곱하는 실수의 개수를 둘에서 자연수 개수로 늘린 것이다."
added: 2026-12-15
---

:::exercise[두 배로 가는 두 단사에서 만든 전단사]
$A = B = \mathbb{N}$이고 $f : A \to B$와 $g : B \to A$를 모두 $f(n) = g(n) = 2n$으로 정한다. 두 함수는 단사이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]의 (2)의 집합 $G$와 전단사 $h : A \to B$를 생각한다.

1. $G$가 정확히 $2^{2k} m$($k$는 $0$ 이상인 정수, $m$은 홀수인 자연수) 꼴인 자연수 전체의 집합임을 보여라.
2. $h(1), h(2), \dots, h(8)$을 구하라.
3. $h(x) = 12$인 자연수 $x$를 구하라.
:::

:::solution
$O$를 홀수인 자연수 전체의 집합이라 한다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다.

**(1)** 먼저 $A - g(B) = O$이다. $x \in g(B)$인 것은 [[image-and-preimage|상과 역상]]의 (1)에 의해 정확히 $x = 2y$인 $y \in \mathbb{N}$이 있을 때이다. 자연수 $x$가 짝수이면 $x = 2y$인 정수 $y$가 있고 $x \ge 1$이므로 $y \ge 1$, 곧 $y \in \mathbb{N}$이다. 따라서 $g(B)$는 짝수인 자연수 전체이고, [[even-and-odd|짝수와 홀수]]에서 받아들인 사실(모든 정수는 짝수이거나 홀수이고 둘 다는 아니다)에 의해 $A - g(B) = O$이다.

$g \circ f$는 $n$을 $4n$으로 보낸다. [[closure-under-a-function|함수에 대한 닫힘]]의 (6)을 $X = \mathbb{N}$, 함수 $g \circ f$, $B_1 = O$에 쓰고, 모든 자연수 $n$에서
$$B_n = \{2^{2(n-1)} m : m \in O\}$$
임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 1$이면 $2^0 = 1$이므로 오른쪽은 $O$이다. $B_n$이 위와 같으면 $B_{n+1} = (g \circ f)(B_n) = \{4x : x \in B_n\} = \{4 \cdot 2^{2(n-1)} m : m \in O\}$이고, 실수의 거듭제곱의 (2)(i)에 의해 $4 \cdot 2^{2(n-1)} = 2^2 \cdot 2^{2(n-1)} = 2^{2n}$이다. 따라서 닫힘의 (6)에 의해 $G = \bigcup \{B_n : n \in \mathbb{N}\}$은 $2^{2k} m$($k \ge 0$, $m \in O$) 꼴인 자연수 전체이다($k = n - 1$).

**(2)** [[pairing-of-natural-numbers|짝짓기 함수]]의 (5)에 의해 자연수 $x$는 $0$ 이상인 정수 $r$과 $o \in O$로 $x = 2^r o$라 하나로 쓰인다. 이 $r$이 짝수이면 $r = 2k$로 놓아 $x \in G$이고, 거꾸로 $x \in G$이면 $x = 2^{2k} m$이 그 표시이므로 유일성에 의해 $r = 2k$가 짝수이다. 곧 $x \in G$인 것은 정확히 $r$이 짝수일 때이다.

칸토어–베른슈타인 정리의 (2)에 의해 $x \in G$이면 $h(x) = f(x) = 2x$이고, $x \notin G$이면 $h(x)$는 $g(y) = 2y = x$인 $y$, 곧 $x = 2y$의 $y$이다. $1 = 2^0 \cdot 1$, $3 = 2^0 \cdot 3$, $4 = 2^2 \cdot 1$, $5 = 2^0 \cdot 5$, $7 = 2^0 \cdot 7$은 지수가 짝수이고, $2 = 2^1 \cdot 1$, $6 = 2^1 \cdot 3$, $8 = 2^3 \cdot 1$은 지수가 홀수이다. 따라서
$$
\begin{gathered}
h(1) = 2,\ h(2) = 1,\ h(3) = 6, \\
h(4) = 8,\ h(5) = 10,\ h(6) = 3, \\
h(7) = 14,\ h(8) = 4
\end{gathered}
$$
이다.

**(3)** $h(x) = 12$라 하자. $x \in G$이면 $2x = 12$, 곧 $x = 6$인데 $6 = 2^1 \cdot 3$은 지수가 홀수여서 $6 \notin G$이므로 어긋난다. 따라서 $x \notin G$이고 $x = 2 \cdot 12 = 24$이다. $24 = 2^3 \cdot 3$은 지수가 홀수이므로 실제로 $24 \notin G$이고 $h(24) = 12$이다. 답은 $x = 24$ 하나이다.

곧 $h$는 $2$의 지수가 짝수인 수를 두 배로, 홀수인 수를 반으로 보낸다. 두 배로 하면 지수가 하나 늘고 반으로 하면 하나 줄어서, 지수가 짝수인 수와 홀수인 수가 서로 맞바뀐다.
:::

:::exercise[두 집합의 합집합의 닫힘]
$X$가 집합이고 $f : X \to X$가 함수이며 $B$, $B'$가 $X$의 부분집합이다. 닫힘은 [[closure-under-a-function|함수에 대한 닫힘]]의 것이다.

1. $\operatorname{Clo}_f(B \cup B') = \operatorname{Clo}_f(B) \cup \operatorname{Clo}_f(B')$임을 증명하라.
2. 교집합에서는 $\operatorname{Clo}_f(B \cap B') = \operatorname{Clo}_f(B) \cap \operatorname{Clo}_f(B')$가 성립하지 않는 예를 들어라.
:::

:::solution
**(1)** $U = \operatorname{Clo}_f(B) \cup \operatorname{Clo}_f(B')$라 한다.

($\supseteq$) $B \subseteq B \cup B'$이므로 닫힘의 (5)(i)에 의해 $\operatorname{Clo}_f(B) \subseteq \operatorname{Clo}_f(B \cup B')$이고, 같은 까닭으로 $\operatorname{Clo}_f(B') \subseteq \operatorname{Clo}_f(B \cup B')$이다. 따라서 $U \subseteq \operatorname{Clo}_f(B \cup B')$이다.

($\subseteq$) 닫힘의 (1)에 의해 $B \subseteq \operatorname{Clo}_f(B) \subseteq U$이고 $B' \subseteq \operatorname{Clo}_f(B') \subseteq U$이므로 $B \cup B' \subseteq U$이고, $U \subseteq X$이다. $U$가 $f$에 대해 닫혀 있음을 보이자. $x \in U$이면 $x \in \operatorname{Clo}_f(B)$이거나 $x \in \operatorname{Clo}_f(B')$이다. 앞의 경우 닫힘의 (2)에 의해 $f(x) \in \operatorname{Clo}_f(B) \subseteq U$이고, 뒤의 경우도 같은 까닭으로 $f(x) \in U$이다. 그러므로 닫힘의 (3)을 $T = U$와 $B \cup B'$에 쓰면 $\operatorname{Clo}_f(B \cup B') \subseteq U$이다.

두 포함에 의해 등식이 성립한다.

**(2)** $X = \{1, 2, 3\}$이고 $f(1) = f(2) = f(3) = 3$, $B = \{1\}$, $B' = \{2\}$라 하자.

$\operatorname{Clo}_f(\{1\}) = \{1, 3\}$이다. $\{1, 3\}$은 $\{1\}$을 포함하고 $f(1) = f(3) = 3 \in \{1, 3\}$이므로 $f$에 대해 닫혀 있어서, 닫힘의 (3)에 의해 $\operatorname{Clo}_f(\{1\}) \subseteq \{1, 3\}$이다. 거꾸로 닫힘의 (1)에 의해 $1 \in \operatorname{Clo}_f(\{1\})$이고, (2)에 의해 $3 = f(1) \in \operatorname{Clo}_f(\{1\})$이다. 같은 방법으로 $\operatorname{Clo}_f(\{2\}) = \{2, 3\}$이다.

한편 $B \cap B' = \emptyset$이고 닫힘의 (5)(ii)에 의해 $\operatorname{Clo}_f(\emptyset) = \emptyset$이다. 그런데 $\operatorname{Clo}_f(B) \cap \operatorname{Clo}_f(B') = \{3\} \ne \emptyset$이다.

포함 $\operatorname{Clo}_f(B \cap B') \subseteq \operatorname{Clo}_f(B) \cap \operatorname{Clo}_f(B')$는 언제나 성립한다. $B \cap B'$가 $B$와 $B'$에 모두 포함되므로 닫힘의 (5)(i)를 두 번 쓰면 된다. 이 예에서는 서로 다른 출발점 $1$과 $2$가 같은 값 $3$으로 모여서 반대 포함이 깨진다.
:::

:::exercise[단사를 되풀이해 적용한 집합들이 겹치지 않음]
$X$가 집합이고 $f : X \to X$가 함수이며 $B \subseteq X$라 하자. [[closure-under-a-function|함수에 대한 닫힘]]의 (6)처럼 $B_1 = B$, $B_{n+1} = f(B_n)$으로 정한다.

1. $f$가 단사이고 $B \cap f(X) = \emptyset$이면, 서로 다른 자연수 $m$, $n$에서 $B_m \cap B_n = \emptyset$임을 증명하라.
2. 1에서 "$f$가 단사"를 빼면 결론이 성립하지 않는 예를 들어라.
3. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]의 (1)의 $C$, $A$, $B$, $\varphi$에서, $\varphi$와 $C - B$로 정한 $B_n$들이 서로 겹치지 않음을 보여라.
:::

:::solution
**(1)** $m < n$인 자연수 $m$, $n$에서 $B_m \cap B_n = \emptyset$임을 보이면 충분하다. $m > n$이면 두 자연수의 자리를 바꾸면 된다. 자연수 $m$에 대한 명제 "$n > m$인 모든 자연수 $n$에서 $B_m \cap B_n = \emptyset$"을 [[mathematical-induction|수학적 귀납법]]으로 보인다.

먼저 모든 자연수 $k$에서 $B_k \subseteq X$이다($B_1 = B \subseteq X$이고, $B_k \subseteq X$이면 [[image-and-preimage|상과 역상]]의 (1)에 의해 $B_{k+1} = f(B_k) \subseteq X$이다).

기초 단계: $n > 1$이면 $B_n = f(B_{n-1})$이고 $B_{n-1} \subseteq X$이므로 $B_n \subseteq f(X)$이다. $B_1 = B$이고 $B \cap f(X) = \emptyset$이므로 $B_1 \cap B_n = \emptyset$이다.

귀납 단계: $m$에서 명제가 참이라 하고 $n > m + 1$이라 하자. $x \in B_{m+1} \cap B_n$이 있다고 하면, 상의 정의에 의해 $x = f(y)$인 $y \in B_m$과 $x = f(z)$인 $z \in B_{n-1}$이 있다. $f(y) = f(z)$이고 $f$가 단사이므로 $y = z$이고, 그러면 $y \in B_m \cap B_{n-1}$이다. 그런데 $n - 1 > m$이므로 귀납 가정에 의해 $B_m \cap B_{n-1} = \emptyset$이어서 모순이다. 따라서 $B_{m+1} \cap B_n = \emptyset$이다.

**(2)** $X = \{1, 2, 3\}$, $f(1) = 3$, $f(2) = 1$, $f(3) = 1$, $B = \{2\}$라 하자. $f(X) = \{1, 3\}$이므로 $B \cap f(X) = \emptyset$이다. 그러나 $B_1 = \{2\}$, $B_2 = \{f(2)\} = \{1\}$, $B_3 = \{f(1)\} = \{3\}$, $B_4 = \{f(3)\} = \{1\}$이어서 $B_2 \cap B_4 = \{1\} \ne \emptyset$이다. 이 $f$는 $f(2) = f(3)$이므로 단사가 아니다.

**(3)** 칸토어–베른슈타인 정리의 (1)에서 $\varphi : C \to A$는 전단사이고, 같은 집합 $\varphi$를 $C$에서 $C$로의 함수로 본다. 이 함수는 단사이고 $\varphi(C) = A$이다. $A \subseteq B$이므로 $(C - B) \cap \varphi(C) = (C - B) \cap A = \emptyset$이다. 따라서 (1)을 $X = C$, 함수 $\varphi$, 집합 $C - B$에 쓰면 $B_n$들은 서로 겹치지 않는다. 정리의 증명이 만드는 $F = \operatorname{Clo}_\varphi(C - B)$는 닫힘의 (6)에 의해 이 $B_n$들의 합집합이므로, $F$는 서로 겹치지 않는 조각 $B_1, B_2, \dots$로 나뉘고 $\varphi$가 각 조각을 다음 조각으로 보낸다.
:::

:::exercise[단사인 자연수열 전체의 크기]
$\mathbb{N}^{\mathbb{N}}$은 [[number-of-functions|함수의 개수]]의 함수 전체의 집합이고, 그 가운데 단사인 것 전체의 집합을 $I$라 하자.

1. $I \ne \mathbb{N}^{\mathbb{N}}$임을 보여라.
2. $u \in \mathbb{N}^{\mathbb{N}}$에 대하여 $n \in \mathbb{N}$에서의 값이 $\pi(n, u(n))$인 함수를 $\Phi(u) : \mathbb{N} \to \mathbb{N}$이라 하자. $\pi$는 [[pairing-of-natural-numbers|짝짓기 함수]]이다. $\Phi(u) \in I$이고 $\Phi : \mathbb{N}^{\mathbb{N}} \to I$가 단사임을 보여라.
3. $|I| = |\mathscr{P}(\mathbb{N})|$임을 증명하라.
:::

:::solution
**(1)** 모든 $n$에서 값이 $1$인 함수 $c : \mathbb{N} \to \mathbb{N}$은 $\mathbb{N}^{\mathbb{N}}$의 원소이지만, $1 \ne 2$인데 $c(1) = c(2)$이므로 [[injective-surjective-bijective|단사, 전사, 전단사]]의 뜻으로 단사가 아니다. 따라서 $c \notin I$이다.

**(2)** 각 $n \in \mathbb{N}$마다 자연수 $\pi(n, u(n))$이 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\Phi(u)$는 $\mathbb{N}$에서 $\mathbb{N}$으로의 함수이다. 짝짓기 함수의 (1)의 $\kappa_1$을 쓴다. $\Phi(u)(n) = \Phi(u)(m)$이면
$$
\begin{aligned}
n &= \kappa_1(\pi(n, u(n))) \\
&= \kappa_1(\pi(m, u(m))) = m
\end{aligned}
$$
이므로 $\Phi(u)$는 단사이고 $\Phi(u) \in I$이다. 각 $u$마다 $\Phi(u) \in I$가 하나로 정해지므로 재귀 정리의 (1)에 의해 $\Phi : \mathbb{N}^{\mathbb{N}} \to I$는 함수이다.

$\Phi(u) = \Phi(v)$라 하자. 모든 $n \in \mathbb{N}$에서 $\pi(n, u(n)) = \pi(n, v(n))$이므로 짝짓기 함수의 (1)의 $\kappa_2$에 의해
$$
\begin{aligned}
u(n) &= \kappa_2(\pi(n, u(n))) \\
&= \kappa_2(\pi(n, v(n))) = v(n)
\end{aligned}
$$
이다. [[function|함수]]의 같음에 의해 $u = v$이고, $\Phi$는 단사이다.

**(3)** (2)에 의해 $|\mathbb{N}^{\mathbb{N}}| \le |I|$이고, $I \subseteq \mathbb{N}^{\mathbb{N}}$이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)에 의해 $|I| \le |\mathbb{N}^{\mathbb{N}}|$이다. [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (1)에 의해 $|I| = |\mathbb{N}^{\mathbb{N}}|$이다. [[cantor-bernstein-examples|칸토어–베른슈타인 정리의 예]]의 (2)에 의해 $|\mathbb{N}^{\mathbb{N}}| = |\mathscr{P}(\mathbb{N})|$이므로, [[equal-cardinality-is-an-equivalence|크기가 같다는 관계의 세 성질]]의 3(추이)에 의해 $|I| = |\mathscr{P}(\mathbb{N})|$이다.

(1)에서 보듯 $I$는 $\mathbb{N}^{\mathbb{N}}$의 진부분집합이지만 크기로는 줄어들지 않는다. $\Phi(u)$는 $u$의 값을 짝짓기 함수의 둘째 자리에 담고, 첫째 자리의 $n$으로 단사가 되게 한다.
:::

:::exercise[실수열 전체의 집합의 크기]
$\mathbb{R}^{\mathbb{N}}$은 [[number-of-functions|함수의 개수]]의 뜻으로 $\mathbb{N}$에서 $\mathbb{R}$로의 함수 전체의 집합이다.

1. $|\mathbb{R}^{\mathbb{N}}| = |\mathbb{R}|$임을 증명하라.
2. $\mathscr{P}(\mathbb{R})$에서 $\mathbb{R}^{\mathbb{N}}$으로의 단사가 없음을 보여라.
:::

:::solution
크기의 표기와 성질은 [[comparing-cardinalities|크기의 비교]], [[equal-cardinality|크기가 같다는 정의]], [[equal-cardinality-is-an-equivalence|크기가 같다는 관계의 세 성질]]의 것이다. 아래에서 함수 집합의 성질의 번호는 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 것이다.

**(1)** [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$이다. 다음 세 등식을 차례로 얻는다.

- 함수 집합의 (3)을 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$과 정의역 $\mathbb{N}$에 쓰면 $|\mathbb{R}^{\mathbb{N}}| = |(\{0, 1\}^{\mathbb{N}})^{\mathbb{N}}|$이다.
- 함수 집합의 (5)를 $A = B = \mathbb{N}$, $C = \{0, 1\}$에 쓰면 $|\{0, 1\}^{\mathbb{N} \times \mathbb{N}}| = |(\{0, 1\}^{\mathbb{N}})^{\mathbb{N}}|$이다.
- [[pairing-of-natural-numbers|짝짓기 함수]]의 (1)에 의해 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$은 전단사이므로, 함수 집합의 (4)(i)을 $A' = \mathbb{N} \times \mathbb{N}$, $A = \mathbb{N}$, 집합 $\{0, 1\}$에 쓰면 $|\{0, 1\}^{\mathbb{N}}| = |\{0, 1\}^{\mathbb{N} \times \mathbb{N}}|$이다.

크기가 같다는 관계의 대칭과 추이로 이 등식들을 이으면
$$
\begin{aligned}
|\mathbb{R}^{\mathbb{N}}| &= |(\{0, 1\}^{\mathbb{N}})^{\mathbb{N}}| = |\{0, 1\}^{\mathbb{N} \times \mathbb{N}}| \\
&= |\{0, 1\}^{\mathbb{N}}| = |\mathbb{R}|
\end{aligned}
$$
이다.

**(2)** [[cantors-theorem|칸토어 정리]]에 의해 $|\mathbb{R}| < |\mathscr{P}(\mathbb{R})|$이다. (1)에서 $|\mathbb{R}^{\mathbb{N}}| = |\mathbb{R}|$이고 반사에 의해 $|\mathscr{P}(\mathbb{R})| = |\mathscr{P}(\mathbb{R})|$이므로, [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (7)(iii)에 의해 $|\mathbb{R}^{\mathbb{N}}| < |\mathscr{P}(\mathbb{R})|$이다. [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (2)에 의해 $\mathscr{P}(\mathbb{R})$에서 $\mathbb{R}^{\mathbb{N}}$으로의 단사는 없다.
:::

:::exercise[곱하면 사라지는 엄격한 비교]
1. $|\mathbb{N}| < |\mathscr{P}(\mathbb{N})|$이지만 $|\mathbb{N} \times \mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})|$임을 보여라. 곧 "$|A| < |B|$이고 $C \ne \emptyset$이면 $|A \times C| < |B \times C|$"는 거짓이다.
2. 그러나 집합 $A$, $B$에서 $|A| < |B|$이면 $|A \times \{1\}| < |B \times \{1\}|$임을 보여라.
:::

:::solution
아래에서 곱집합과 멱집합의 성질의 번호는 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 것이고, 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다.

**(1)** $|\mathbb{N}| < |\mathscr{P}(\mathbb{N})|$은 [[cantors-theorem|칸토어 정리]]이다.

먼저 $|\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N})|$을 보인다. $E$, $O$를 짝수인 자연수 전체와 홀수인 자연수 전체의 집합이라 하면, [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $E \cap O = \emptyset$이고 $E \cup O = \mathbb{N}$이다. 멱집합의 (7)(iv)에 의해 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(E) \times \mathscr{P}(O)|$이다. 자연수 $n$을 $2n$으로 보내는 함수는 $\mathbb{N}$에서 $E$로의 전단사이고(자연수인 짝수 $2k$에서 $k \ge 1$이다), $2n - 1$로 보내는 함수는 $\mathbb{N}$에서 $O$로의 전단사이다(자연수인 홀수 $2k + 1$에서 $k \ge 0$이고 $2k + 1 = 2(k + 1) - 1$이다). 두 함수 모두 $2n = 2n'$이나 $2n - 1 = 2n' - 1$에서 $n = n'$이므로 단사이다. 그러므로 멱집합의 (7)(iii)에 의해 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(E)|$이고 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(O)|$이며, 곱집합의 (1)에 의해 $|\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})| = |\mathscr{P}(E) \times \mathscr{P}(O)|$이다. [[equal-cardinality-is-an-equivalence|크기가 같다는 관계의 세 성질]]의 대칭과 추이로 $|\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N})|$이다.

이제 두 방향의 단사를 만든다.

- 칸토어 정리의 1에 의해 단사 $\mathbb{N} \to \mathscr{P}(\mathbb{N})$가 있고, $\mathscr{P}(\mathbb{N})$ 위의 항등함수는 단사이므로, 곱집합의 (1)에 의해 $|\mathbb{N} \times \mathscr{P}(\mathbb{N})| \le |\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})|$이다.
- $S \in \mathscr{P}(\mathbb{N})$을 $(1, S)$로 보내는 함수 $\mathscr{P}(\mathbb{N}) \to \mathbb{N} \times \mathscr{P}(\mathbb{N})$은 순서쌍의 같음에 의해 단사이므로 $|\mathscr{P}(\mathbb{N})| \le |\mathbb{N} \times \mathscr{P}(\mathbb{N})|$이다. 위의 등식과 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (7)(i)에 의해 $|\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})| \le |\mathbb{N} \times \mathscr{P}(\mathbb{N})|$이다.

[[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (1)에 의해 $|\mathbb{N} \times \mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})|$이다. $A = \mathbb{N}$, $B = C = \mathscr{P}(\mathbb{N})$이고 $C \ne \emptyset$($\emptyset \in C$)이므로 따옴표 안의 문장은 거짓이다.

**(2)** 집합 $A$에서 $a$를 $(a, 1)$로 보내는 함수 $A \to A \times \{1\}$은 단사이고, $A \times \{1\}$의 원소는 모두 $(a, 1)$ 꼴이므로 전사이다. 따라서 $|A| = |A \times \{1\}|$이고 같은 까닭으로 $|B| = |B \times \{1\}|$이다. 크기 비교의 성질의 (7)(iii)에 의해 $|A| < |B|$인 것은 정확히 $|A \times \{1\}| < |B \times \{1\}|$일 때이다.

(1)에서는 곱한 인자 $\mathscr{P}(\mathbb{N})$ 자신이 $\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})$과 크기가 같아서, 앞 인자가 $\mathbb{N}$이든 $\mathscr{P}(\mathbb{N})$이든 곱의 크기가 같아진다. 원소 하나인 집합을 곱하면 크기가 바뀌지 않으므로 이런 일이 생기지 않는다.
:::
