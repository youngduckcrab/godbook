---
title: 줄인 교대 다이어그램의 교차수
title_en: The Crossing Number of a Reduced Alternating Diagram
aliases: [교차수, 다이어그램의 교차수, 테이트의 첫째 추측, crossing number, first Tait conjecture, minimal diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K14"]
level: undergrad
summary: 한 다이어그램과 동치인 모든 다이어그램의 교차점의 개수 가운데 가장 작은 것을 교차수라 한다. 평면이고 줄인 교대 다이어그램은 교차점의 개수가 교차수와 같다. 견주는 상대에는 평면이 아닌 다이어그램도 들어간다. 세잎매듭의 교차수는 3이고 8자 매듭의 교차수는 4이다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, orbits-of-a-permutation, prime-number, well-ordering-principle, even-and-odd, integral-domain, finite-products-in-a-commutative-ring, laurent-polynomial-ring, sum-over-a-finite-set-in-an-abelian-group, link-diagram, link-diagram-examples, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, unoriented-diagram-and-smoothing, kauffman-bracket, jones-polynomial, jones-polynomial-examples, faces-of-a-diagram, planar-diagram, dual-states, span-of-alternating-diagrams]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, pp. 40–41; Corollary V.3.11 (ii), p. 48"
    checked: original
    note: "출처는 40쪽에 테이트가 표를 만들 때 쓴 가정들을 적는다. 첫째가 줄인 교대 다이어그램은 그 연환을 나타내는 모든 다이어그램 가운데 교차점의 개수가 가장 작고, 같은 연환의 줄인 교대 다이어그램 둘은 교차점의 개수가 같다는 것이다. 41쪽은 첫째 추측과 둘째 추측이 Murasugi, Thistlethwaite, Kauffman 에 의해 증명되었다고 적는다. Corollary V.3.11 (ii)는 연결되고 줄인 교대 다이어그램의 괄호의 폭이 4n 이라는 것이고, 48쪽은 앞의 따름정리들에서 첫째 추측이 나온다고 적는다. (3)은 평면이 아닌 다이어그램까지 견주고, 조각이 여럿이거나 교차점 없는 원이 있는 경우도 함께 다룬다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "5절, pp. 8–12 (Theorem 9, Corollary 10, p. 10 의 nugatory crossing, Corollary 14); 7.1절, pp. 16–17"
    checked: original
    note: "출처는 곡면 안의 연환의 교차수를 그 연환을 나타내는 다이어그램의 교차점의 개수의 최솟값으로 정하고, 곡면 위의 적합한 다이어그램의 교차점의 개수가 교차수라는 것을 다이어그램을 여러 겹으로 만드는 논법으로 증명한다. 곡면을 정해 두고 견준다는 점이 이 항목과 다르다. 이 항목은 괄호의 폭과 떨어진 부분의 수를 견준다. 출처도 Corollary 14 에서는, 여집합이 원판들로 된 줄인 'weakly alternating' 다이어그램의 교차점의 개수가 가장 작다는 것을 연결된 다이어그램끼리 괄호의 폭을 견주어 얻는다. 10쪽은 평면에서는 떼어 낼 수 있는 교차점을 한쪽을 반 바퀴 돌려 언제나 없앨 수 있다고 적는데, 반례 '줄인 것이 아닌 교대 다이어그램'은 R1 하나로 없어지는 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$와 매듭 다이어그램, $\bigcirc$는 [[link-diagram|연환 다이어그램]]의 것이다. $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 평면은 [[planar-diagram|평면 다이어그램]], 교대와 줄인 다이어그램은 [[span-of-alternating-diagrams|교대 다이어그램의 괄호의 폭]], 떨어진 부분의 수 $\operatorname{sp}(D)$는 [[dual-states|쌍대 상태의 원의 개수]]의 뜻이다. 다이어그램 $D$의 교차점의 개수를 $|C_D|$로 쓴다.

**교차수.** 다이어그램 $D$에 대하여, 정수 $n \ge 0$ 가운데 $E \sim D$이고 $|C_E| = n$인 다이어그램 $E$가 있는 것 전체의 집합을 생각한다. $D$ 자신이 $|C_D|$를 주므로 이 집합은 공집합이 아니고, 원소가 모두 $0$ 이상이다. [[well-ordering-principle|정렬 원리]]의 (가)에 의해 최소 원소가 있다. 그것을 $D$의 **교차수**(crossing number)라 하고 $\operatorname{cr}(D)$로 쓴다. 여기서 $E$는 평면이 아니어도 되고 줄인 것이 아니어도 된다.

다음이 성립한다. $D$, $E$는 다이어그램이다.

1. (기본)
   - (i) $\operatorname{cr}(D) \le |C_D|$이고, $D \sim E$이면 $\operatorname{cr}(D) = \operatorname{cr}(E)$이다.
   - (ii) $\operatorname{cr}(D) = 0$인 것은 정확히 $D$가 교차점 없는 다이어그램과 동치일 때이다. 매듭 다이어그램 $D$에서 $\operatorname{cr}(D) = 0$인 것은 정확히 $D$가 자명한 매듭 다이어그램일 때이고, $\operatorname{cr}(D) = 1$인 매듭 다이어그램은 없다.
2. (더 많이 떨어지지 않는다) $D$가 평면 교대 다이어그램이고 $E \sim D$이면 $\operatorname{sp}(E) \le \operatorname{sp}(D)$이다. $D$가 줄인 것이 아니어도 되고, $E$는 평면이 아니어도 된다.
3. (교차수) $D$가 평면이고 줄인 교대 다이어그램이고 $E \sim D$이면
   $$
   \begin{aligned}
   |C_E| &\ge |C_D| + \operatorname{sp}(D) - \operatorname{sp}(E) \\
   &\ge |C_D|
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{cr}(D) = |C_D|$이다. $D$ 자신이 평면이므로, $D$와 동치인 평면 다이어그램만 견주어도 교차점의 개수의 최솟값은 $|C_D|$이다.
4. (따름) $D$와 $E$가 평면이고 줄인 교대 다이어그램이고 $D \sim E$이면 $|C_D| = |C_E|$이고 $\operatorname{sp}(D) = \operatorname{sp}(E)$이다. 교차점이 하나 이상인 평면이고 줄인 교대 다이어그램은 교차점 없는 다이어그램과 동치가 아니다.
5. (예) $T_n$, $F$, $W$, $B$는 [[jones-polynomial-examples|존스 다항식의 계산]]의 다이어그램이다.
   - (i) $n \ge 2$이면 $T_n$은 평면이고 줄인 교대 다이어그램이며 $\operatorname{cr}(T_n) = n$이다. 특히 호프 연환의 교차수는 $2$, 오른손 세잎매듭의 교차수는 $3$이다. $T_1$은 평면 교대 다이어그램이지만 줄인 것이 아니고 $\operatorname{cr}(T_1) = 0$이다.
   - (ii) 8자 매듭의 다이어그램 $F$, 화이트헤드 연환의 다이어그램 $W$, 보로메오 연환의 다이어그램 $B$는 평면이고 줄인 교대 다이어그램이며, 교차수는 차례로 $4$, $5$, $6$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 정렬 원리의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Equivalence, planarity, alternating and reduced diagrams and the number $\operatorname{sp}(D)$ of split parts are as in the earlier entries. The number of crossings of a diagram $D$ is written $|C_D|$.

**Crossing number.** Consider the set of integers $n \ge 0$ for which there is a diagram $E \sim D$ with $|C_E| = n$. It contains $|C_D|$ and all its elements are non-negative, so by the well-ordering principle it has a least element, the *crossing number* $\operatorname{cr}(D)$ of $D$. Here $E$ need not be planar or reduced.

1. (i) $\operatorname{cr}(D) \le |C_D|$, and $\operatorname{cr}(D) = \operatorname{cr}(E)$ if $D \sim E$. (ii) $\operatorname{cr}(D) = 0$ exactly when $D$ is equivalent to a diagram without crossings. A knot diagram $D$ has $\operatorname{cr}(D) = 0$ exactly when it is a diagram of the trivial knot, and no knot diagram has $\operatorname{cr}(D) = 1$.
2. If $D$ is a planar alternating diagram and $E \sim D$, then $\operatorname{sp}(E) \le \operatorname{sp}(D)$. Here $D$ need not be reduced and $E$ need not be planar.
3. If $D$ is a planar reduced alternating diagram and $E \sim D$, then $|C_E| \ge |C_D| + \operatorname{sp}(D) - \operatorname{sp}(E) \ge |C_D|$. Hence $\operatorname{cr}(D) = |C_D|$. Since $D$ itself is planar, $|C_D|$ is also the minimum over the planar diagrams equivalent to $D$.
4. If $D$ and $E$ are planar reduced alternating diagrams and $D \sim E$, then $|C_D| = |C_E|$ and $\operatorname{sp}(D) = \operatorname{sp}(E)$. A planar reduced alternating diagram with at least one crossing is not equivalent to a diagram without crossings.
5. Let $T_n$, $F$, $W$, $B$ be the diagrams of the entry on computing Jones polynomials. (i) For $n \ge 2$ the diagram $T_n$ is planar, reduced and alternating, and $\operatorname{cr}(T_n) = n$. In particular the Hopf link has crossing number $2$ and the right-handed trefoil has crossing number $3$. The diagram $T_1$ is planar and alternating but not reduced, and $\operatorname{cr}(T_1) = 0$. (ii) The diagrams $F$ of the figure-eight knot, $W$ of the Whitehead link and $B$ of the Borromean rings are planar, reduced and alternating, with crossing numbers $4$, $5$, $6$.
:::

## 직관

얽힌 끈을 책상 위에서 정리한다고 합시다. 끈을 이리저리 옮겨 교차점을 줄여 갑니다. 어느 순간 더 줄이는 방법이 떠오르지 않습니다. 정말 더 줄일 수 없는 걸까요, 아니면 한참 늘렸다가 줄여야 하는 길을 못 찾은 걸까요? 움직임을 하나씩 살펴보아서는 답할 수 없습니다.

(3)은 그림이 교대이고 줄인 것이면 이미 끝났다고 말해 줍니다. 까닭은 짧습니다. 괄호의 폭은 움직임에서 변하지 않습니다. 떨어진 부분의 수가 $1$인 다이어그램에서 폭은 교차점의 개수의 네 배를 넘지 못합니다. 그런데 평면이고 줄인 교대 다이어그램은 이 한계를 꽉 채웁니다. 교차점이 더 적은 다이어그램은 이만한 폭을 담을 수 없습니다.

견주는 상대가 여러 부분으로 떨어져 있으면 이야기가 하나 더 필요합니다. 떨어진 부분이 하나 늘 때마다 폭의 한계가 $4$씩 커지므로, 교차점이 적은 대신 여러 부분으로 떨어진 다이어그램이 있을지도 모르기 때문입니다. 그런 일은 없다는 것이 (2)입니다. 떨어진 부분이 많으면 괄호는 $\delta$로 여러 번 나누어떨어집니다. 교대 다이어그램의 괄호에서는 원이 가장 적은 상태들이 모두 같은 지수를 가져서, 이들의 항이 서로 지워지지 않고 $A$의 거듭제곱의 자연수배로 쌓입니다. 이것이 $\delta$로 한 번 더 나누어떨어지는 것을 막습니다.

평면이라는 가정은 $D$에만 있습니다. 상대 $E$는 종이에 그릴 수 없는 자료여도 됩니다. 폭의 한계와 떨어진 부분의 수에 관한 사실이 모든 다이어그램에서 성립하기 때문입니다. 그래서 (3)은 종이에 그릴 수 없는 자료까지 거쳐 가도 교차점을 줄일 수 없다는 말입니다.

## 증명

:::idea
동치인 두 다이어그램의 괄호는 가역원만큼만 다르다. (2)에서는 $\delta$로 몇 번 나누어떨어지는지를, (3)에서는 폭을 견준다. (2)의 핵심은 평면 교대 다이어그램에서 원의 개수가 가장 적은 상태들의 지수가 모두 같다는 것이다.
:::

:::hint
평면 교대 다이어그램에서 상태 $s_A$는 [[dual-states|쌍대 상태의 원의 개수]]의 (3)에서 등호를 줍니다. 그 항목의 (5)를 쓰면 원이 가장 적은 상태의 지수를 구할 수 있습니다.
:::

:::hint
$NA^e = \delta h$라면 두 쪽의 폭은 얼마일까요?
:::

:::proof
[[dual-states|쌍대 상태의 원의 개수]]를 "쌍대 상태 항목", [[span-of-alternating-diagrams|교대 다이어그램의 괄호의 폭]]을 "폭 항목"으로 줄여 쓴다.

**(1)** (i) 첫 말은 $D \sim D$에서 나온다. $D \sim E$이면 [[equivalence-of-link-diagrams|다이어그램의 동치]]의 (1)에 의해 $D$와 동치인 것과 $E$와 동치인 것이 같으므로 두 집합이 같다. (ii) 첫 말은 정의이다. $D$가 매듭 다이어그램이고 $E \sim D$이면 같은 항목의 (2)에 의해 $E$도 매듭 다이어그램이다. $|C_E| = 0$이면 $E$는 교차점 없는 원 하나로 된 $\bigcirc$이므로 $D$는 자명한 매듭 다이어그램이고, 거꾸로 $D \sim \bigcirc$이면 $\operatorname{cr}(D) = 0$이다. $|C_E| = 1$이면 같은 항목의 (4)에 의해 $E \sim \bigcirc$이므로 $\operatorname{cr}(D) = 0$이다. 따라서 $\operatorname{cr}(D) = 1$일 수 없다.

**(2)** $m = \operatorname{sp}(D)$, $m' = \operatorname{sp}(E)$라 하자. 쌍대 상태 항목의 (1)과 (2)에 의해 $m \ge 1$, $m' \ge 1$이고, $D$의 모든 상태의 원은 $m$개 이상, $E$의 모든 상태의 원은 $m'$개 이상이다.

*$D$의 괄호.* $D$가 평면 교대 다이어그램이므로 폭 항목의 (3)의 (iii)에 의해 $|s_AD| + |s_BD| = |C_D| + 2m$이다. $s_B = -s_A$이므로 쌍대 상태 항목의 (3)에서 $s = s_A$일 때 등호가 성립한다. 같은 항목의 (5)에 의해, $|tD| = m$인 상태 $t$는 모두 $s_A$와 꼭 $|s_AD| - m$개의 교차점에서 다르다. 곧 $t$에서 값이 $-1$인 교차점의 개수가 모두 같고, 따라서 지수 $e(t)$가 모두 같은 수
$$
e = |C_D| - 2\bigl(|s_AD| - m\bigr)
$$
이다. 이런 상태 $t$의 개수를 $N$이라 하면, 같은 항목의 (2)에 의해 $N \ge 1$이다. 나머지 상태의 원은 $m + 1$개 이상이므로 그 항은 $\delta^{m}$의 배수이다. 그러므로 어떤 $h \in \mathbb{Z}[A^{\pm 1}]$에 대하여
$$
\langle D \rangle_{\mathrm K} = \delta^{m - 1}\bigl(NA^{e} + \delta h\bigr)
$$
이다.

*$E$의 괄호.* $E$의 모든 항은 $\delta^{m' - 1}$의 배수이므로 $\langle E \rangle_{\mathrm K} = \delta^{m' - 1}h'$인 $h'$이 있다.

$D \sim E$이므로 [[jones-polynomial|존스 다항식]]의 (1)에 의해 $\mathsf{Jo}_D = \mathsf{Jo}_E$이고, 정의에 의해 $\langle D \rangle_{\mathrm K} = u \langle E \rangle_{\mathrm K}$인 가역원 $u$가 있다($u$는 $-A^3$의 거듭제곱이다). $m' \ge m + 1$이라고 하자. 그러면
$$
\begin{aligned}
&\delta^{m - 1}\bigl(NA^{e} + \delta h\bigr) \\
&\quad = \delta^{m - 1} \cdot \delta \cdot \delta^{m' - m - 1} u h'
\end{aligned}
$$
이다. [[laurent-polynomial-ring|로랑 다항식환]]의 8의 (i)에 의해 $\mathbb{Z}[A^{\pm 1}]$은 [[integral-domain|정역]]이고 $\delta^{m - 1} \ne 0$이므로 양변에서 $\delta^{m - 1}$을 지울 수 있다. 따라서 어떤 $h''$에 대하여 $NA^{e} = \delta h''$이다. $N \ne 0$이므로 $h'' \ne 0$이고, 같은 곳에 의해 오른쪽의 폭은 $\operatorname{width} \delta + \operatorname{width} h'' \ge 4$이다. 왼쪽의 폭은 $0$이다. 이것은 모순이므로 $m' \le m$이다.

**(3)** 폭 항목의 (5)에 의해 $\operatorname{width} \langle D \rangle_{\mathrm K} = 4|C_D| + 4(\operatorname{sp}(D) - 1)$이고, (2)에 의해 $\operatorname{width} \langle E \rangle_{\mathrm K} \le 4|C_E| + 4(\operatorname{sp}(E) - 1)$이다. 존스 다항식의 (4)에 의해 두 폭은 같다. 따라서
$$
|C_D| + \operatorname{sp}(D) \le |C_E| + \operatorname{sp}(E)
$$
이고, 이것이 첫째 부등식이다. 둘째 부등식은 이 항목의 (2)이다. $E$는 $D$와 동치인 아무 다이어그램이므로 $\operatorname{cr}(D) \ge |C_D|$이고, (1)의 (i)과 합치면 등호이다. 마지막 말은 $D$와 동치인 평면 다이어그램에서도 같은 부등식이 성립하고 $D$가 그 가운데 하나이기 때문이다.

**(4)** (3)과 (1)의 (i)에 의해 $|C_D| = \operatorname{cr}(D) = \operatorname{cr}(E) = |C_E|$이다. (2)를 $D$와 $E$에, 또 $E$와 $D$에 쓰면 $\operatorname{sp}(D) = \operatorname{sp}(E)$이다. 교차점이 하나 이상이면 (3)에 의해 $\operatorname{cr}(D) \ge 1$이므로 (1)의 (ii)에 의해 교차점 없는 다이어그램과 동치가 아니다.

**(5)** 끝과 모서리 $(c, i)$를 $c$와 $i$를 이어 쓴 $ci$로도 줄여 쓴다.

(i) $T_n$의 교차점의 이름에서 $n + 1$은 $1$로, $0$은 $n$으로 읽는다. 그러면 모든 $i$에서 $\nu(i_o) = (i + 1)_u$이고 $\nu(i_u) = (i + 1)_o$이므로 $T_n$은 교대이다. 부호가 모두 $1$이므로 $\alpha$는 $(i, 1)$과 $(i + 1, 0)$을, $(i, 2)$와 $(i + 1, 3)$을 맞바꾼다. $\varphi(c, j) = \alpha(c, j + 1)$에 넣으면
$$
\begin{aligned}
\varphi(i, 0) &= (i + 1, 0), \\
\varphi(i, 1) &= (i + 1, 3), \\
\varphi(i, 2) &= (i - 1, 2), \\
\varphi(i, 3) &= (i - 1, 1)
\end{aligned}
$$
이다. 따라서 면은 $\{(i, 0) : 1 \le i \le n\}$과 $\{(i, 2) : 1 \le i \le n\}$, 그리고 $i$마다 $\{(i, 1), (i + 1, 3)\}$으로 모두 $n + 2$개이다. $\nu(i_o) = (i + 1)_u$이므로 모든 교차점이 한 조각에 있고 $\operatorname{pc}(T_n) = 1$이다. 그러므로 $T_n$은 평면이다. $(i, 0)$과 $(i, 2)$는 언제나 다른 면에 있다. $(i, 1)$이 든 면은 $\{(i, 1), (i + 1, 3)\}$이므로 여기에 $(i, 3)$이 드는 것은 정확히 $i + 1$과 $i$가 같은 교차점일 때, 곧 $n = 1$일 때이다. 따라서 $n \ge 2$이면 $T_n$은 줄인 것이고 (3)에 의해 $\operatorname{cr}(T_n) = n$이다. $T_1$은 줄인 것이 아니고, 교차점이 하나인 매듭 다이어그램이므로 (1)의 (ii)의 증명에서 본 대로 $\operatorname{cr}(T_1) = 0$이다.

(ii) 세 코드 모두 괄호마다 O와 U가 번갈아 나오고 처음과 끝도 다르므로 교대이다. 면은 [[faces-of-a-diagram|다이어그램의 면]]의 정의대로 끝의 짝을 적고 $\varphi$를 되풀이해 구한다.

| 다이어그램 | 번호가 짝수인 모서리의 면 | 번호가 홀수인 모서리의 면 |
|---|---|---|
| $F$ | $\{10, 32, 22\}$, $\{12, 20, 42\}$, $\{30, 40\}$ | $\{11, 43, 31\}$, $\{21, 33, 41\}$, $\{13, 23\}$ |
| $W$ | $\{10, 20, 52\}$, $\{22, 30, 40\}$, $\{12, 32\}$, $\{42, 50\}$ | $\{13, 53, 43, 31\}$, $\{11, 33, 23\}$, $\{21, 41, 51\}$ |
| $B$ | $\{10, 20, 62\}$, $\{12, 52, 32\}$, $\{22, 30, 40\}$, $\{42, 50, 60\}$ | $\{11, 33, 23\}$, $\{13, 63, 51\}$, $\{21, 41, 61\}$, $\{31, 53, 43\}$ |

면의 개수는 $6$, $7$, $8$이고 교차점의 개수는 $4$, $5$, $6$이다. $F$는 매듭 다이어그램이므로 조각이 하나이다. $W$에서는 첫째 성분의 코드에, $B$에서도 첫째와 둘째 성분의 코드에 모든 교차점이 나오고 두 코드에 함께 나오는 교차점이 있으므로 조각이 하나이다. 따라서 셋 모두 면의 개수가 $|C| + 2$이고 평면이다. 표의 어느 면에도 $c0$과 $c2$, 또는 $c1$과 $c3$이 함께 들어 있지 않으므로 셋 모두 줄인 것이다. (3)에 의해 교차수는 $4$, $5$, $6$이다.
:::

## 예시와 반례

:::example[끝없이 많은 매듭]
$T_3, T_5, T_7, \dots$은 매듭 다이어그램이고 교차수가 차례로 $3, 5, 7, \dots$입니다. 교차수는 동치인 다이어그램에서 같으므로 이 가운데 어느 둘도 동치가 아닙니다. 존스 다항식을 끝까지 계산하지 않고, 면을 세는 것만으로 [[jones-polynomial-examples|존스 다항식의 계산]]의 (2)의 마지막 말을 다시 얻었습니다.
:::

:::counterexample[교대가 아니면 교차점을 더 줄일 수도 있다]
(O1+ O2−)(U1+ U2−)는 평면이고 마주 보는 모서리가 같은 면에 있는 교차점이 없습니다. 교대는 아닙니다. R2로 두 교차점을 지우면 $\bigcirc\bigcirc$이므로 교차수는 $0$입니다. 떨어진 부분의 수도 $1$에서 $2$로 늘어나므로 (2)의 결론도 성립하지 않습니다.
:::

:::counterexample[줄인 것이 아닌 교대 다이어그램]
O1+ U2+ O3+ U1+ O2+ U3+ O4+ U4+는 오른손 세잎매듭의 다이어그램에 고리를 하나 붙인 것입니다. 평면이고 교대이지만 $\operatorname{fa}(4, 1) = \operatorname{fa}(4, 3)$이므로 줄인 것이 아닙니다. 교차점은 $4$개이고, R1로 교차점 4를 지우면 세잎매듭의 다이어그램이므로 교차수는 $3$입니다.
:::

:::example[떨어진 세잎매듭과 원]
(O1+ U2+ O3+ U1+ O2+ U3+)$\bigcirc$는 평면이고 줄인 교대 다이어그램이며 떨어진 부분의 수가 $2$입니다. (3)에 의해 교차수는 $3$입니다. 원을 세잎매듭과 얽히게 놓아 떨어진 부분의 수를 $1$로 만들 수는 있습니다. 그때는 (3)의 첫째 부등식에 의해 교차점이 $3 + 2 - 1 = 4$개 이상 필요합니다.
:::

## 확인 질문

:::check[교차점이 넷인 두 매듭]
$F$는 교차점이 $4$개인 다이어그램이고, 오른손 세잎매듭과 동치인 다이어그램 가운데에도 교차점이 $4$개인 것이 있습니다. 교차수만으로 이 둘을 가를 수 있나요?

**답.** 가를 수 있습니다. 교차수는 다이어그램 하나의 교차점의 개수가 아니라 동치인 다이어그램 전체에서의 최솟값입니다. 세잎매듭과 동치인 다이어그램의 교차수는 모두 $3$이고 $F$의 교차수는 $4$이므로 둘은 동치가 아닙니다.
:::

:::check[교차수가 같으면 동치인가]
$T_4$와 $F$는 교차수가 모두 $4$입니다. 둘은 동치인가요? 오른손 세잎매듭 $T_3$과 그 거울상은요?

**답.** 둘 다 동치가 아닙니다. $T_4$는 성분이 둘이고 $F$는 하나입니다. [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 (3)에 의해 $D$와 동치인 것의 거울상은 $D$의 거울상과 동치이고 교차점의 개수도 같으므로, $T_3$의 거울상의 교차수도 $3$입니다. 그런데 존스 다항식의 계산의 (2)에 의해 거울상은 $T_3$과 동치가 아닙니다. 교차수가 다르면 동치가 아니라고 말할 수 있고, 같으면 아무것도 말할 수 없습니다.
:::

:::check[줄인 교대 다이어그램을 풀 수 있을까]
교차점이 $20$개인 매듭 다이어그램이 있는데 평면이고 줄인 교대 다이어그램입니다. 이것이 자명한 매듭 다이어그램일 수 있나요?

**답.** 없습니다. (3)에 의해 교차수가 $20$이고, 자명한 매듭 다이어그램의 교차수는 $0$입니다. 상태가 $2^{20}$개인 괄호를 계산할 필요가 없습니다.
:::
