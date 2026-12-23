---
title: 교대 다이어그램의 괄호의 폭
title_en: The Span of the Bracket of an Alternating Diagram
aliases: [교대 다이어그램, 줄인 다이어그램, 적합한 다이어그램, 괄호의 폭, 괄호의 최고차항, alternating diagram, reduced diagram, adequate diagram, span of the Kauffman bracket, nugatory crossing]
kind: theorem
field: low-dimensional-topology
msc: ["57K14", "57K10"]
level: undergrad
summary: 카우프만 괄호의 폭은 교차점의 개수의 네 배에 떨어진 부분의 수로 정해지는 수를 더한 것을 넘지 못한다. 위 통과와 아래 통과가 번갈아 나오는 교대 다이어그램에서는 두 극단의 상태의 원이 면과 맞는다. 평면이고 줄인 교대 다이어그램에서는 폭이 이 한계와 같다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, orbits-of-a-permutation, transposition-changes-orbit-count, prime-number, well-ordering-principle, even-and-odd, ring-homomorphism, integral-domain, finite-products-in-a-commutative-ring, laurent-polynomial-ring, sum-over-a-finite-set-in-an-abelian-group, link-diagram, link-diagram-examples, unoriented-diagram-and-smoothing, kauffman-bracket, jones-polynomial-examples, faces-of-a-diagram, planar-diagram, dual-states]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, p. 40; p. 46 (적합한 다이어그램의 정의); Lemma V.3.9 와 증명, pp. 46–47"
    checked: original
    note: "출처는 떼어 낼 수 있는 교차점(nugatory crossing)이 없는 다이어그램을 'reduced' 라 하고 그런 교차점을 그림으로 그린다. 47쪽의 증명은 그런 교차점이 없으면 어느 영역도 교차점에서 자기 자신과 만나지 않는다고 적는데, 이 항목은 이 결론을 줄인 다이어그램의 정의로 삼는다. 출처의 +-adequate, −-adequate 는 이 항목의 A-적합, B-적합이고, 46쪽에 한 교차점에서만 다른 상태의 원의 개수로 적은 판정이 이 항목의 정의이다. Lemma V.3.9 (i)은 줄인 교대 다이어그램이 적합하다는 것이고, 증명은 영역을 두 색으로 칠해 두 상태의 원의 개수를 검은 영역과 흰 영역의 개수로 읽는다. (3)과 (4)는 색 대신 모서리의 번호의 짝홀로 같은 일을 한다. Lemma V.3.9 (ii)와 (iii)은 떼어 낼 수 있는 교차점의 부호가 모두 양일 때와 모두 음일 때를 각각 +-adequate, −-adequate 와 맞추는데, 반례 '교대이지만 줄인 것이 아닌 고리'는 양인 교차점 하나의 경우이다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Lemma V.3.10, pp. 47–48; Corollary V.3.11, p. 48"
    checked: original
    note: "Lemma V.3.10 은 적합한 다이어그램에서 괄호의 최고차항과 최저차항, 폭을 준다. (1)의 (ii)와, (2)에서 적합할 때의 등호이다. 상태를 한 교차점씩 바꾸어 가며 최고차수가 커지지 않음을 보이는 것도 같은 길이다. Corollary V.3.11 (ii)는 연결되고 줄인 교대 다이어그램에서 괄호의 폭이 4n 이라는 것이다. (5)에서 떨어진 부분의 수가 1 일 때이다. 이 항목은 조각이 여럿이거나 교차점 없는 원이 있는 경우까지 한꺼번에 적는다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "3절, p. 4 (Definition 1 과 다음 문단); Proposition 3 과 Corollary 5, pp. 5–6; 5절, pp. 10–11 (nugatory crossing, Theorem 12, Theorem 13); 7.3절, Lemma 26, p. 21"
    checked: original
    note: "출처는 곡면 위의 다이어그램에서, 곡면 안에서 줄어드는 원마다 δ 를 곱하고 나머지 원은 그대로 남기는 괄호로 같은 어림을 한다. 평면에서 읽으면 Proposition 3 은 (1), Corollary 5 는 (2)의 첫째 부등식에 해당한다. 출처의 괄호는 δ 의 지수가 원의 개수 그대로여서 끝 차수가 이 항목의 것보다 2 만큼 바깥에 있다. 4쪽은 고전적인 연환의 plus-adequate, minus-adequate 를 이웃한 상태의 원의 개수가 꼭 1 작다는 것으로 적는다. (A-적합, B-적합의 정의는 작다는 것만 요구한다.) Theorem 12 는 떼어 낼 수 있는 교차점이 없는 교대 다이어그램이 출처의 뜻으로 적합하다는 것이고, Theorem 13 은 span 이 4c(D) + 4|D| − 2r(D) 이하라는 것과, 그림의 여집합이 원판들로 되어 있고 줄인 'weakly alternating' 다이어그램에서 4c(D) + 4|D| − 4g(Σ) 와 같다는 것이다. 종수가 0 이면 (2)의 마지막 어림과 (5)에 해당한다. Lemma 26 의 증명은 번갈아 푼 상태와 그 쌍대 상태의 원이 각각 두 색의 면을 두르도록 색을 칠한다. (3)의 (ii)와 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
방향을 잊은 다이어그램 $U = (C, \alpha, k)$, 상태 $s$와 원의 개수 $|sU|$, 끝의 집합 $K_C$, 다이어그램 $D = (C, \varepsilon, \nu, k)$의 $\alpha_D$와 $D^{\flat}$, $|sD|$는 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 것이고, 괄호 $\langle U \rangle_{\mathrm K}$는 [[kauffman-bracket|카우프만 괄호]]의 것이다. $\operatorname{coef}_n$, $\operatorname{maxdeg}$, $\operatorname{mindeg}$, $\operatorname{width}$는 [[laurent-polynomial-ring|로랑 다항식환]], 떨어진 부분의 수 $\operatorname{sp}(U)$는 [[dual-states|쌍대 상태의 원의 개수]], 모서리 $(c, i)$, 면 치환 $\varphi_D$, 모서리가 든 면 $\operatorname{fa}(c, i)$는 [[faces-of-a-diagram|다이어그램의 면]], 평면은 [[planar-diagram|평면 다이어그램]]의 것이다.

**두 극단의 상태.** 모든 값이 $1$인 상태를 $s_A$, 모든 값이 $-1$인 상태를 $s_B$로 쓴다. 상태 $s$와 교차점 $c$에 대하여, $s$에서 $c$의 값만 바꾼 상태를 $s^{(c)}$로 쓴다.

**적합한 다이어그램.** 모든 $c \in C$에서 $|s_A^{(c)}U| < |s_AU|$이면 $U$가 **A-적합**하다고 하고, 모든 $c \in C$에서 $|s_B^{(c)}U| < |s_BU|$이면 **B-적합**하다고 한다. 둘 다이면 **적합**(adequate)하다고 한다. $D$에 대해서는 $D^{\flat}$으로 말한다.

**교대 다이어그램.** 다이어그램 $D$에서 모든 $p \in P_C$에 대하여 $p$와 $\nu(p)$ 가운데 하나는 위 통과이고 다른 하나는 아래 통과이면, $D$를 **교대 다이어그램**(alternating diagram)이라 한다.

**줄인 다이어그램.** 다이어그램 $D$에서 모든 $c \in C$에 대하여
$$
\begin{aligned}
\operatorname{fa}(c, 0) &\ne \operatorname{fa}(c, 2), \\
\operatorname{fa}(c, 1) &\ne \operatorname{fa}(c, 3)
\end{aligned}
$$
이면, 곧 어느 교차점에서도 마주 보는 두 모서리가 같은 면에 들지 않으면, $D$를 **줄인 다이어그램**(reduced diagram)이라 한다. $C = \emptyset$인 다이어그램은 교대이고 줄인 것이고 적합하다.

다음이 성립한다.

1. (끝 차수의 어림)
   - (i) $n > |C| + 2|s_AU| - 2$이거나 $n < -|C| - 2|s_BU| + 2$이면 $\operatorname{coef}_n(\langle U \rangle_{\mathrm K}) = 0$이다.
   - (ii) $U$가 A-적합하면 $\operatorname{maxdeg} \langle U \rangle_{\mathrm K} = |C| + 2|s_AU| - 2$이고 그 계수는 $(-1)^{|s_AU| - 1}$이다. $U$가 B-적합하면 $\operatorname{mindeg} \langle U \rangle_{\mathrm K} = -|C| - 2|s_BU| + 2$이고 그 계수는 $(-1)^{|s_BU| - 1}$이다.
2. (폭의 위 한계)
   $$
   \begin{aligned}
   &\operatorname{width} \langle U \rangle_{\mathrm K} \\
   &\ \le 2|C| - 4 \\
   &\quad + 2\bigl(|s_AU| + |s_BU|\bigr) \\
   &\ \le 4|C| + 4\bigl(\operatorname{sp}(U) - 1\bigr)
   \end{aligned}
   $$
   이다. $U$가 적합하면 첫째 부등식은 등호이다. $\operatorname{sp}(U) = 1$이면 $\operatorname{width} \langle U \rangle_{\mathrm K} \le 4|C|$이다.
3. (교대 다이어그램의 두 상태) $D$가 교대인 것은 정확히 모든 $(c, i) \in K_C$에서 $\alpha_D(c, i)$의 번호와 $i$의 짝홀이 다를 때이다. $D$가 교대이면
   - (i) 한 면에 든 모서리의 번호는 모두 짝수이거나 모두 홀수이다.
   - (ii) $|s_AD|$는 번호가 짝수인 모서리로 된 면의 개수에 $k$를 더한 것이고, $|s_BD|$는 번호가 홀수인 모서리로 된 면의 개수에 $k$를 더한 것이다. 따라서 $|s_AD| + |s_BD| = |\operatorname{Orb}(\varphi_D)| + 2k$이다.
   - (iii) $D$가 평면인 것은 정확히 $|s_AD| + |s_BD| = |C| + 2\operatorname{sp}(D)$일 때이다.
4. (줄인 것과 적합한 것) $D$가 교대이면, $D$가 줄인 것과 $D$가 적합한 것은 같은 조건이다. 이때 $\operatorname{width} \langle D \rangle_{\mathrm K} = 2|C| + 2|\operatorname{Orb}(\varphi_D)| + 4k - 4$이다.
5. (평면인 줄인 교대 다이어그램) $D$가 평면이고 줄인 교대 다이어그램이면
   $$
   \begin{aligned}
   &\operatorname{width} \langle D \rangle_{\mathrm K} \\
   &\ = 4|C| + 4\bigl(\operatorname{sp}(D) - 1\bigr)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{sp}(D) = 1$이면 폭은 $4|C|$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 짝수와 홀수, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]를 쓴다.
:::

:::english
Let $U = (C, \alpha, k)$ be an unoriented diagram and $D = (C, \varepsilon, \nu, k)$ a link diagram. The bracket, the numbers of circles, the number $\operatorname{sp}$ of split parts and the faces are as in the earlier entries.

**Extreme states.** Let $s_A$ be the state with all values $1$ and $s_B$ the state with all values $-1$. For a state $s$ and a crossing $c$, let $s^{(c)}$ be the state obtained from $s$ by changing the value at $c$ only.

**Adequate diagrams.** $U$ is *A-adequate* if $|s_A^{(c)}U| < |s_AU|$ for all $c \in C$, and *B-adequate* if $|s_B^{(c)}U| < |s_BU|$ for all $c \in C$. It is *adequate* if it is both. For $D$ these words refer to $D^\flat$.

**Alternating diagrams.** $D$ is *alternating* if, for every $p \in P_C$, one of $p$, $\nu(p)$ is an over-pass and the other an under-pass.

**Reduced diagrams.** $D$ is *reduced* if $\operatorname{fa}(c,0) \ne \operatorname{fa}(c,2)$ and $\operatorname{fa}(c,1) \ne \operatorname{fa}(c,3)$ for every $c \in C$, that is, if no two opposite corners of a crossing lie in the same face. A diagram with $C = \emptyset$ is alternating, reduced and adequate.

1. (i) $\operatorname{coef}_n(\langle U \rangle_{\mathrm K}) = 0$ if $n > |C| + 2|s_AU| - 2$ or $n < -|C| - 2|s_BU| + 2$. (ii) If $U$ is A-adequate, then $\operatorname{maxdeg} \langle U \rangle_{\mathrm K} = |C| + 2|s_AU| - 2$ with coefficient $(-1)^{|s_AU| - 1}$. If $U$ is B-adequate, then $\operatorname{mindeg} \langle U \rangle_{\mathrm K} = -|C| - 2|s_BU| + 2$ with coefficient $(-1)^{|s_BU| - 1}$.
2. $\operatorname{width} \langle U \rangle_{\mathrm K} \le 2|C| + 2(|s_AU| + |s_BU|) - 4 \le 4|C| + 4(\operatorname{sp}(U) - 1)$. The first inequality is an equality if $U$ is adequate. If $\operatorname{sp}(U) = 1$, then $\operatorname{width} \langle U \rangle_{\mathrm K} \le 4|C|$.
3. $D$ is alternating exactly when, for every $(c,i) \in K_C$, the index of $\alpha_D(c,i)$ and $i$ have different parity. Let $D$ be alternating. (i) The indices of the corners of a face are all even or all odd. (ii) $|s_AD|$ is $k$ plus the number of faces with even corners, and $|s_BD|$ is $k$ plus the number of faces with odd corners. Hence $|s_AD| + |s_BD| = |\operatorname{Orb}(\varphi_D)| + 2k$. (iii) $D$ is planar exactly when $|s_AD| + |s_BD| = |C| + 2\operatorname{sp}(D)$.
4. If $D$ is alternating, then $D$ is reduced exactly when it is adequate, and in that case $\operatorname{width} \langle D \rangle_{\mathrm K} = 2|C| + 2|\operatorname{Orb}(\varphi_D)| + 4k - 4$.
5. If $D$ is planar, reduced and alternating, then $\operatorname{width} \langle D \rangle_{\mathrm K} = 4|C| + 4(\operatorname{sp}(D) - 1)$. In particular the width is $4|C|$ if $\operatorname{sp}(D) = 1$.
:::

## 직관

카우프만 괄호는 $2^{|C|}$개의 항을 더한 것이라 서로 지워지는 것이 많습니다. 그런데 맨 끝의 차수에서는 지워질 상대가 없을 수 있습니다. 모든 교차점을 A로 푼 상태 $s_A$에서 출발해 교차점을 하나씩 B로 바꾸어 봅시다. 바꿀 때마다 지수 $e(s)$는 $2$씩 줄고, 원은 많아야 하나 늘어납니다. 원 하나는 $\delta$ 하나, 곧 차수 $2$를 벌어 주므로 손해를 메울 수는 있어도 이익을 남기지는 못합니다. 그래서 가장 높은 차수는 $s_A$의 항이 정합니다. 낮은 쪽은 $s_B$에서 같은 일을 합니다.

$s_A$의 최고차항이 정말로 남으려면 첫걸음에서 손해를 보아야 합니다. 어느 교차점을 처음 바꾸어도 원이 줄어든다면 그 뒤로는 $s_A$를 따라잡지 못합니다. 이것이 A-적합이라는 조건입니다.

교대 다이어그램에서는 상태의 원이 보입니다. 끈을 따라가며 위, 아래, 위, 아래로 지나면, 면을 바둑판처럼 두 색으로 칠할 수 있습니다. 교차점마다 A-풀기로 생기는 두 토막은 마주 보는 두 모서리에 하나씩 놓이고, 이 두 모서리는 언제나 같은 색입니다. 그래서 그 색의 면마다 안쪽 둘레를 따라 원이 하나씩 생깁니다. B-풀기를 하면 다른 색의 면이 원이 됩니다. 세잎매듭에서 A로 모두 풀면 가운데의 세모와 바깥, B로 모두 풀면 꽃잎 셋이 원이 됩니다.

그러니 교차점 없는 원을 빼면 두 상태의 원의 개수의 합은 면의 개수이고, 조각이 하나인 평면 다이어그램이면 $|C| + 2$입니다. 이것은 [[dual-states|쌍대 상태의 부등식]]이 허락하는 가장 큰 값입니다. 줄였다는 가정은 한 교차점에서 마주 보는 두 모서리가 서로 다른 원에 있다는 말이고, 그 교차점의 풀기를 바꾸면 두 원이 하나로 합쳐집니다. 두 가정이 모두 있으면 부등식이 양 끝에서 등호가 됩니다.

## 증명

:::idea
(1)은 상태마다 항의 최고차수를 $s_A$에서의 것과 견준다. (2)는 (1)의 두 끝을 빼고 쌍대 상태의 부등식을 넣은 것이다. (3)은 모서리의 번호의 짝홀을 보고, 상태의 원을 면 치환의 궤도로 바꾸어 센다. (4)는 줄인다는 조건을 원의 개수로 옮긴다.
:::

:::hint
$\delta^m$의 최고차수와 그 계수, 최저차수와 그 계수를 먼저 구해 보세요.
:::

:::hint
(3)의 (ii)에서는 끝 $(c, i)$를, 그 끝을 사이에 둔 두 모서리 가운데 번호가 짝수인 것으로 보내는 함수를 생각합니다.
:::

:::proof
[[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]를 "풀기 항목", [[dual-states|쌍대 상태의 원의 개수]]를 "쌍대 상태 항목"으로 줄여 쓴다.

**$\delta$의 거듭제곱.** $\mathbb{Z}$는 [[integral-domain|정역]]이다. $\delta = -A^2 - A^{-2}$는 최고차수가 $2$, 최저차수가 $-2$이고 두 계수가 모두 $-1$이다. [[laurent-polynomial-ring|로랑 다항식환]]의 7의 (iv)와 8의 (i)을 써서 $m \ge 0$에 대한 귀납법을 하면, $\delta^m$의 최고차수는 $2m$, 최저차수는 $-2m$이고 두 계수는 모두 $(-1)^m$이다. $m = 0$이면 $\delta^0 = 1$이다.

상태 $s$의 항을 $g_s = A^{e(s)}\delta^{|sU| - 1}$로 쓴다. 같은 항목의 7의 (ii)와 3에 의해 $g_s$의 최고차수는 $e(s) + 2|sU| - 2$, 최저차수는 $e(s) - 2|sU| + 2$이고, 두 계수는 모두 $(-1)^{|sU| - 1}$이다. $n$차 계수를 취하는 것은 덧셈군의 준동형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 5의 (i)에 의해
$$
\operatorname{coef}_n(\langle U \rangle_{\mathrm K}) = \sum_{s} \operatorname{coef}_n(g_s)
$$
이다. 합은 $U$의 상태 전체에 걸친 것이다.

**(1)** $M = |C| + 2|s_AU| - 2$로 둔다. 상태 $s$에서 값이 $-1$인 교차점이 $b$개이면 $e(s) = |C| - 2b$이고, $s$와 $s_A$는 꼭 $b$개의 교차점에서 다르다. 쌍대 상태 항목의 (4)에 의해 $|sU| \le |s_AU| + b$이다. 따라서 $g_s$의 최고차수는
$$
\begin{aligned}
&|C| - 2b + 2|sU| - 2 \\
&\ \le |C| - 2b \\
&\qquad + 2|s_AU| + 2b - 2 \\
&\ = M
\end{aligned}
$$
이다. 그러므로 $n > M$이면 모든 $s$에서 $\operatorname{coef}_n(g_s) = 0$이고 괄호의 $n$차 계수도 $0$이다.

$U$가 A-적합하고 $s \ne s_A$라 하자. $s(c) = -1$인 $c$를 잡으면 $|s_A^{(c)}U| \le |s_AU| - 1$이고, $s$와 $s_A^{(c)}$는 꼭 $b - 1$개의 교차점에서 다르다. 쌍대 상태 항목의 (4)에 의해 $|sU| \le |s_AU| - 1 + (b - 1)$이므로 $g_s$의 최고차수는 $M - 4$ 이하이다. 따라서 $M$차 계수가 $0$이 아닌 항은 $s_A$의 것뿐이다. $e(s_A) = |C|$이므로 $g_{s_A}$의 최고차수는 $M$이고 그 계수는 $(-1)^{|s_AU| - 1}$이다. 이것이 괄호의 $M$차 계수이고, 더 높은 차수의 계수는 (i)에 의해 모두 $0$이다.

최저차수의 쪽은 $1$과 $-1$의 구실을 바꾸어 센다. 상태 $s$에서 값이 $1$인 교차점이 $a$개이면 $e(s) = 2a - |C|$이고 $|sU| \le |s_BU| + a$이므로, $g_s$의 최저차수는
$$
\begin{aligned}
&2a - |C| - 2|sU| + 2 \\
&\ \ge -|C| - 2|s_BU| + 2
\end{aligned}
$$
이다. $U$가 B-적합하고 $s \ne s_B$이면 $|sU| \le |s_BU| + a - 2$이므로 $g_s$의 최저차수는 오른쪽의 수보다 $4$ 이상 크다. $s_B$의 항에서는 등호가 성립하고 계수는 $(-1)^{|s_BU| - 1}$이다.

**(2)** 카우프만 괄호의 5에 의해 $\langle U \rangle_{\mathrm K} \ne 0$이므로 폭이 있다. (1)의 (i)에 의해 최고차수는 $|C| + 2|s_AU| - 2$ 이하이고 최저차수는 $-|C| - 2|s_BU| + 2$ 이상이다. 두 수의 차가 첫째 한계이다. $U$가 적합하면 (1)의 (ii)에 의해 둘 다 등호이다. $s_B = -s_A$이므로 쌍대 상태 항목의 (3)에 의해 $|s_AU| + |s_BU| \le |C| + 2\operatorname{sp}(U)$이고, 이것을 넣으면 $2|C| + 2|C| + 4\operatorname{sp}(U) - 4$, 곧 둘째 한계를 얻는다.

**(3)** 풀기 항목의 표에서 아래 통과의 두 끝의 번호는 $0$, $2$이고 위 통과의 두 끝의 번호는 $1$, $3$이다. $\alpha_D$는 $p \in P_C$마다 $p$의 끝 $\operatorname{out}(p)$와 $\nu(p)$의 끝 $\operatorname{in}(\nu(p))$를 맞바꾸므로, 두 끝의 번호의 짝홀이 다른 것은 정확히 $p$와 $\nu(p)$ 가운데 하나가 위 통과이고 다른 하나가 아래 통과일 때이다. $K_C$의 모든 끝은 이런 쌍에 들어 있으므로 첫 주장이 나온다. 아래에서 $D$를 교대라 하자. $C = \emptyset$이면 면이 없고 두 상태의 원의 개수는 $k$, $\operatorname{sp}(D) = k$이므로 나머지가 모두 성립한다. $C \ne \emptyset$이라 하자.

(i) $\varphi_D(c, i) = \alpha_D(c, i + 1)$이다. $i$와 $i + 1$의 짝홀이 다르고(번호를 $4$로 나눈 나머지로 읽어도 짝홀은 그대로이다) $\alpha_D$가 짝홀을 바꾸므로, $\varphi_D(c, i)$의 번호와 $i$의 짝홀은 같다. 면은 $\varphi_D$의 궤도이므로 한 면에 든 모서리의 번호는 짝홀이 모두 같다.

(ii) $E$를 번호가 짝수인 $K_C$의 원소 전체라 하자. (i)에 의해 $\varphi_D$는 $E$를 $E$로 보내고, $E$에 든 궤도가 번호가 짝수인 모서리로 된 면이다. 함수 $f : K_C \to E$를 $i$가 짝수이면 $f(c, i) = (c, i)$, 홀수이면 $f(c, i) = (c, i - 1)$로 정한다. $f$는 전사이다. $\lambda_1$은 $0$과 $1$, $2$와 $3$을 맞바꾸므로, $f$의 값이 같은 서로 다른 두 끝은 $\lambda_1$로 이어져 있다. 풀기 항목의 1의 (ii)에 의해
$$
\begin{aligned}
&|s_AD| - k \\
&\ = \operatorname{nc}(K_C; J_{D^{\flat}, s_A}) = \operatorname{nc}(E; J')
\end{aligned}
$$
이다. 여기서 $J'$은 $J_{D^{\flat}, s_A}$의 쌍을 $f$로 옮긴 것이다. $\lambda_1$의 쌍은 $(x, x)$ 꼴로 간다. $\alpha_D$의 쌍에서는 두 끝 가운데 하나의 번호가 홀수이다. 그것을 $(c, i)$라 하면 다른 끝 $\alpha_D(c, i)$의 번호는 짝수이므로
$$
\begin{aligned}
f(\alpha_D(c, i)) &= \alpha_D(c, i) \\
&= \varphi_D(c, i - 1) \\
&= \varphi_D(f(c, i))
\end{aligned}
$$
이다. $i$가 홀수인 $(c, i)$를 모두 움직이면 $f(c, i)$는 $E$의 모든 원소를 움직인다. 따라서 $J'$은 $(x, x)$ 꼴의 쌍과, 모든 $x \in E$에 대한 $(x, \varphi_D(x))$와 $(\varphi_D(x), x)$로 되어 있다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)에 의해 $J'$으로 이어져 있다는 것은 $\varphi_D$의 같은 궤도에 있다는 것이므로 $\operatorname{nc}(E; J')$은 $E$에 든 궤도의 개수이다.

$s_B$에서는 번호가 홀수인 원소 전체 $E'$과, $i$가 홀수이면 $(c, i)$, 짝수이면 $(c, i - 1)$을 값으로 하는 함수를 쓴다. $\lambda_{-1}$은 $1$과 $2$, $3$과 $0$을 맞바꾸므로 값이 같은 두 끝은 $\lambda_{-1}$로 이어져 있고, $i$가 짝수인 끝 $(c, i)$에서 $\alpha_D(c, i) = \varphi_D(c, i - 1)$의 번호는 홀수이다. 나머지는 같다. 두 개수를 더하면 모든 면을 한 번씩 센 것이다.

(iii) $\operatorname{sp}(D) = \operatorname{pc}(D) + k$이므로, (ii)에 의해 등식 $|s_AD| + |s_BD| = |C| + 2\operatorname{sp}(D)$는 $|\operatorname{Orb}(\varphi_D)| = |C| + 2\operatorname{pc}(D)$와 같다. 이것이 평면의 정의이다.

**(4)** $D$가 교대라 하자. $c \in C$에 대하여, 끝 $(c, 0)$과 $(c, 2)$가 $J_{D^{\flat}, s_A}$로 이어져 있는 것은 (3)의 (ii)의 증명에 의해 $f(c, 0) = (c, 0)$과 $f(c, 2) = (c, 2)$가 $\varphi_D$의 같은 궤도에 있는 것, 곧 $\operatorname{fa}(c, 0) = \operatorname{fa}(c, 2)$인 것과 같다. $J_{D^{\flat}, s_A}$에서 $c$에서의 $\lambda_1$의 쌍을 뺀 것을 $J_0$, 거기에 $\lambda_{-1}$의 쌍을 더한 것을 $J_1$이라 하자. $J_1 = J_{D^{\flat}, s}$이고 여기서 $s = s_A^{(c)}$이다. $J_{D^{\flat}, s_A}$와 $J_1$을 합친 집합을 $J_2$라 하자. $J_2$로는 $c$의 네 끝이 모두 이어져 있다.

- $\operatorname{fa}(c, 0) = \operatorname{fa}(c, 2)$라 하자. 네 끝이 $J_{D^{\flat}, s_A}$로 이미 모두 이어져 있으므로 $J_2$의 류는 $J_{D^{\flat}, s_A}$의 류와 같다. $J_1 \subseteq J_2$이므로 $J_1$의 류의 개수는 $J_2$의 류의 개수 이상이다. 따라서 $|s_A^{(c)}D| \ge |s_AD|$이고 $D$는 A-적합하지 않다.
- $\operatorname{fa}(c, 0) \ne \operatorname{fa}(c, 2)$라 하자. $J_{D^{\flat}, s_A}$로 $(c, 0)$과 $(c, 1)$이 든 류와 $(c, 2)$와 $(c, 3)$이 든 류는 다르다. 그 둘을 합치면 $J_2$의 류가 되므로 $J_2$의 류의 개수는 $J_{D^{\flat}, s_A}$의 것보다 $1$ 작다(풀기 항목의 1의 (iii)을 쌍 $((c, 1), (c, 2))$에 쓰고, 그다음 쌍 $((c, 3), (c, 0))$은 이미 이어져 있다). $J_1$의 류가 $J_2$의 류와 같음을 보이면 된다. $J_0$으로 이어진 것끼리의 류 $B$를 보자. $B$는 $\alpha_D$로, 또 $c$ 밖의 교차점에서 $\lambda_1$로 닫혀 있고, 두 함수는 모두 두 번 하면 제자리이며 움직이지 않는 끝이 없다. 따라서 $|B|$와, $c$ 밖의 끝에서 $B$에 든 것의 개수가 모두 짝수이고, $B$에 든 $c$의 끝은 짝수 개이다. $(c, 0)$이 든 $J_0$의 류는 $J_{D^{\flat}, s_A}$로 $(c, 0)$이 든 류에 포함되므로 $(c, 2)$도 $(c, 3)$도 갖지 않는다. 따라서 $(c, 1)$을 갖는다. 같은 까닭으로 $(c, 2)$와 $(c, 3)$도 $J_0$으로 이어져 있다. $J_1$에는 여기에 $(c, 1)$과 $(c, 2)$를 잇는 쌍이 있으므로 $c$의 네 끝이 $J_1$로 모두 이어져 있고, $J_1$의 류는 $J_2$의 류와 같다. 그러므로 $|s_A^{(c)}D| = |s_AD| - 1$이다.

모든 $c$에서 보면, $D$가 A-적합한 것은 정확히 모든 $c$에서 $\operatorname{fa}(c, 0) \ne \operatorname{fa}(c, 2)$일 때이다. $s_B$에서 $\lambda_1$과 $\lambda_{-1}$을 맞바꾸고, $(c, 1)$과 $(c, 2)$, $(c, 3)$과 $(c, 0)$을 각각 묶어 같은 논법을 쓰면, $D$가 B-적합한 것은 정확히 모든 $c$에서 $\operatorname{fa}(c, 1) \ne \operatorname{fa}(c, 3)$일 때이다. 이로써 첫 주장이 나온다. 폭은 (2)의 등호와 (3)의 (ii)에서 $2|C| + 2(|\operatorname{Orb}(\varphi_D)| + 2k) - 4$이다.

**(5)** (4)에 의해 $D$는 적합하고, (2)에 의해 폭은 $2|C| + 2(|s_AD| + |s_BD|) - 4$이다. $D$가 평면이므로 (3)의 (iii)에 의해 이것은 $2|C| + 2|C| + 4\operatorname{sp}(D) - 4$이다.
:::

## 예시와 반례

:::example[오른손 세잎매듭의 두 색의 면]
[[link-diagram-examples|오른손 세잎매듭]] O1+ U2+ O3+ U1+ O2+ U3+은 위와 아래가 번갈아 나오므로 교대입니다. 다섯 면 가운데 번호가 짝수인 모서리로 된 것은 $\{(1, 0), (2, 0), (3, 0)\}$과 $\{(1, 2), (2, 2), (3, 2)\}$이고, 홀수인 모서리로 된 것은 원소가 둘인 셋입니다. 따라서 $|s_AD| = 2$, $|s_BD| = 3$입니다. 마주 보는 모서리가 같은 면에 있는 교차점이 없으므로 줄인 다이어그램입니다. (1)에 의해 최고차수는 $3 + 4 - 2 = 5$, 최저차수는 $-3 - 6 + 2 = -7$이고 폭은 $12 = 4 \cdot 3$입니다. 실제로 괄호는 $-A^5 - A^{-3} + A^{-7}$입니다.
:::

:::counterexample[교대이지만 줄인 것이 아닌 고리]
O1+ U1+은 평면이고 교대입니다. 면은 $\{(1, 0)\}$, $\{(1, 2)\}$, $\{(1, 1), (1, 3)\}$이므로 $\operatorname{fa}(1, 1) = \operatorname{fa}(1, 3)$이고, 줄인 것이 아닙니다. 괄호는 $-A^3$이라 폭이 $0$이고, 한계 $4 \cdot 1$에 한참 못 미칩니다. $s_B$의 값 하나를 바꾸면 원이 $1$개에서 $2$개로 늘어나므로 B-적합하지 않습니다.
:::

:::counterexample[평면이고 줄인 것이지만 교대가 아닌 다이어그램]
(O1+ O2−)(U1+ U2−)는 면이 $4$개이므로 평면이고, 마주 보는 모서리가 같은 면에 있는 교차점이 없습니다. 첫째 성분이 두 교차점을 모두 위로 지나므로 교대가 아닙니다. R2로 두 교차점을 지우면 $\bigcirc\bigcirc$이므로 괄호는 $\delta$이고 폭은 $4$입니다. $4|C| = 8$보다 작습니다.
:::

:::counterexample[줄인 교대이지만 평면이 아닌 다이어그램]
(O1+ U3+)(O2+ U1+)(O3+ U4+)(O4+ U2+)는 교대이고, 면이 $4$개이며, 마주 보는 모서리가 같은 면에 있는 교차점이 없습니다. 조각은 하나이고 $4 \ne 4 + 2$이므로 평면이 아닙니다. (4)에 의해 폭은 $2 \cdot 4 + 2 \cdot 4 - 4 = 12$로, $4|C| = 16$보다 작습니다.
:::

:::example[떨어진 두 세잎매듭의 폭]
(O1+ U2+ O3+ U1+ O2+ U3+)(O4+ U5+ O6+ U4+ O5+ U6+)는 평면이고 줄인 교대 다이어그램이며 떨어진 부분의 수가 $2$입니다. (5)에 의해 폭은 $4 \cdot 6 + 4 = 28$입니다. 교차점의 개수의 네 배보다 $4$ 큰 것은, 떨어진 부분이 하나 늘 때마다 $\delta$가 하나 더 곱해지기 때문입니다.
:::

## 확인 질문

:::check[8자 매듭의 괄호의 끝 차수]
8자 매듭의 다이어그램 O1− U2− O3+ U4+ O2− U1− O4+ U3+은 평면이고 줄인 교대 다이어그램입니다. 번호가 짝수인 모서리로 된 면이 셋, 홀수인 모서리로 된 면이 셋입니다. 괄호의 최고차수와 최저차수, 그 계수를 상태를 모두 더하지 않고 구해 보세요.

**답.** $|s_AD| = |s_BD| = 3$이므로 (1)의 (ii)에 의해 최고차수는 $4 + 6 - 2 = 8$, 최저차수는 $-8$이고 두 계수는 모두 $(-1)^2 = 1$입니다. 꼬임수가 $0$이라 존스 다항식은 괄호와 같고, [[jones-polynomial-examples|존스 다항식의 계산]]의 (3)의 값과 맞습니다.
:::

:::check[한 교차점의 부호를 읽지 않아도 되는가]
다이어그램이 교대인지는 코드에서 O와 U만 보고 알 수 있습니다. 줄인 것인지도 O와 U와 이름만 보고 알 수 있나요?

**답.** 알 수 없습니다. 면은 부호를 써서 정하기 때문입니다. 예를 들어 (O1+ U2+)(O2+ U1+)은 면이 넷이고 줄인 것입니다. 교차점 1의 부호만 바꾼 (O1− U2+)(O2+ U1−)에서는 면이 둘이고, 하나는 번호가 짝수인 네 모서리, 다른 하나는 홀수인 네 모서리로 되어 있습니다. 마주 보는 모서리가 같은 면에 있으므로 줄인 것이 아닙니다.
:::
