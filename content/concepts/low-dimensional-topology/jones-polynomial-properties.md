---
title: "존스 다항식의 성질: 거울상, 뒤집기, 합"
title_en: "Properties of the Jones Polynomial: Mirror Images, Reversal, Sums"
aliases: [존스 다항식과 거울상, 존스 다항식과 연결합, 존스 다항식의 곱셈성, Jones polynomial of a mirror image, Jones polynomial of a connected sum]
kind: theorem
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 거울상의 존스 다항식은 부정원을 그 역원으로 바꾼 것이고, 방향을 모두 뒤집으면 변하지 않는다. 연결합에서는 곱이 되고, 서로소인 합에서는 곱에 인자가 하나 더 붙는다. 계수의 합은 성분의 수로 정해진다.
requires: [set, set-operations, function, injective-surjective-bijective, cartesian-product, number-of-elements-is-unique, equivalence-class, integral-domain, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, laurent-polynomial-ring, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams, writhe, linking-number, disjoint-union-of-diagrams, connected-sum-of-diagrams, unoriented-diagram-and-smoothing, kauffman-bracket, jones-polynomial]
proof: full
sources:
  - ref: kauffman-knot-diagrammatics
    loc: "9절, pp. 87–89"
    checked: original
    note: "출처는 세잎매듭의 존스 다항식이 A 와 A⁻¹ 을 맞바꾸면 달라진다는 것에서 거울상과 같지 않다고 결론짓는다. (1)의 (iii)은 이 논법이고, 예시 '두 세잎매듭은 동치가 아니다'는 같은 대상이다. 88–89쪽은 매듭 9₄₂ 의 값이 A 와 A⁻¹ 을 맞바꾸어도 그대로인데 거울상과는 다른 매듭이라고 적는다. 반례 '존스 다항식은 대칭인데 거울상과 동치가 아닌 다이어그램'은 성분이 넷인 다이어그램으로 같은 일을 보인다."
  - ref: przytycki-trieste-look
    loc: "1.6절, Exercise 1.15 (i), (iv), p. 17; 각주 9, p. 18; 1.5절, Exercise 1.6, p. 10"
    checked: original
    note: "출처는 V_L − V_T(T 는 성분의 수가 같은 교차점 없는 연환)가 t³ − 1 로 나누어떨어진다는 것을 연습으로 둔다. 거기에 t 의 1/2제곱을 1 로 두면 (4)와 같은 값이 나온다. 이 항목은 (4)를 카우프만 괄호의 계수의 합에서 얻는다. 각주 9는 성분 하나의 방향을 뒤집을 때의 인자를 적는다. Exercise 1.6 은 오른손과 왼손 세잎매듭의 연결합을 세 색 칠하기의 수로 세잎매듭, 8자 매듭과 가른다. 예시 '세잎매듭 둘을 잇기'의 첫 연결합이 그 매듭이다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Corollary V.3.7, p. 45"
    checked: original
    note: "출처는 성분 하나의 방향만 바꾸었을 때 존스 다항식이 t 의 거듭제곱 하나만큼 달라진다는 것을 보인다. 이 항목은 모든 성분의 방향을 한꺼번에 바꾸는 경우만 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램과 변의 집합 $E_D$는 [[link-diagram|연환 다이어그램]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D \sqcup D'$은 [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]], $D \#_{p,q} D'$은 [[connected-sum-of-diagrams|연결합]], $\mathsf{Jo}_D$는 [[jones-polynomial|존스 다항식]], 괄호와 $\delta = -A^2 - A^{-2}$는 [[kauffman-bracket|카우프만 괄호]]의 것이다. 로랑 다항식에 $A^{-1}$을 대입한 것은 [[laurent-polynomial-ring|로랑 다항식환]]의 6의 것이다.

다음이 성립한다. $D$와 $D'$은 교차점의 집합이 서로소인 다이어그램이다.

1. (세 조작) $f(A) = \mathsf{Jo}_D$로 쓰자.
   - (i) $\mathsf{Jo}_{D^{\mathsf r}} = \mathsf{Jo}_D$이다.
   - (ii) $\mathsf{Jo}_{D^-}$와 $\mathsf{Jo}_{D^{\times}}$는 둘 다 $f(A^{-1})$이다.
   - (iii) $f(A^{-1}) \ne f(A)$이면 $D$는 $D^-$와도 $D^{\times}$와도 동치가 아니다.
2. (서로소인 합)
   $$
   \begin{aligned}
   \langle D \sqcup D' \rangle_{\mathrm K} &= \delta\, \langle D \rangle_{\mathrm K} \langle D' \rangle_{\mathrm K}, \\
   \mathsf{Jo}_{D \sqcup D'} &= \delta\, \mathsf{Jo}_D\, \mathsf{Jo}_{D'}
   \end{aligned}
   $$
   이다.
3. (연결합) 모든 $p \in E_D$, $q \in E_{D'}$에서
   $$
   \begin{aligned}
   \langle D \#_{p,q} D' \rangle_{\mathrm K} &= \langle D \rangle_{\mathrm K} \langle D' \rangle_{\mathrm K}, \\
   \mathsf{Jo}_{D \#_{p,q} D'} &= \mathsf{Jo}_D\, \mathsf{Jo}_{D'}
   \end{aligned}
   $$
   이다. 오른쪽은 $p$, $q$에 상관없다.
4. (계수의 합) $D$의 성분의 수를 $n$이라 하면 $\mathsf{Jo}_D$에서 $A$에 $1$을 대입한 값은 $(-2)^{n - 1}$이다. 특히 매듭 다이어그램의 존스 다항식의 계수의 합은 $1$이다.

증명에서 정수의 계산은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 짝수와 홀수는 [[even-and-odd]]를 쓴다.
:::

:::english
Let $D$ and $D'$ be diagrams with disjoint sets of crossings, and let $\delta = -A^2 - A^{-2}$.

1. (Three operations) Write $f(A) = \mathsf{Jo}_D$.
   - (i) $\mathsf{Jo}_{D^{\mathsf r}} = \mathsf{Jo}_D$.
   - (ii) $\mathsf{Jo}_{D^-}$ and $\mathsf{Jo}_{D^\times}$ are both $f(A^{-1})$.
   - (iii) If $f(A^{-1}) \ne f(A)$, then $D$ is equivalent neither to $D^-$ nor to $D^\times$.
2. (Disjoint union) $\langle D \sqcup D' \rangle_{\mathrm K} = \delta \langle D \rangle_{\mathrm K} \langle D' \rangle_{\mathrm K}$ and $\mathsf{Jo}_{D \sqcup D'} = \delta\, \mathsf{Jo}_D\, \mathsf{Jo}_{D'}$.
3. (Connected sum) For all $p \in E_D$ and $q \in E_{D'}$ we have $\langle D \#_{p,q} D' \rangle_{\mathrm K} = \langle D \rangle_{\mathrm K} \langle D' \rangle_{\mathrm K}$ and $\mathsf{Jo}_{D \#_{p,q} D'} = \mathsf{Jo}_D\, \mathsf{Jo}_{D'}$. The right-hand sides do not depend on $p$ and $q$.
4. (Sum of the coefficients) If $D$ has $n$ components, then substituting $1$ for $A$ in $\mathsf{Jo}_D$ gives $(-2)^{n-1}$. In particular the coefficients of the Jones polynomial of a knot diagram add up to $1$.
:::

## 직관

목걸이 둘을 하나로 잇는 방법을 생각해 봅시다. 둘을 상자에 나란히 넣어 두면 목걸이는 여전히 둘입니다. 고리를 하나씩 끊어 서로 이으면 하나가 됩니다. 풀기를 다 끝낸 상태에서도 같은 일이 일어납니다. 나란히 두면 원의 개수가 그냥 더해지고, 한 곳을 이으면 두 원이 합쳐져 더한 것보다 하나 적습니다. 괄호의 항에는 $\delta$가 원의 개수보다 하나 적게 곱해지므로, 이은 쪽이 정확히 곱이 되고 나란히 둔 쪽에는 $\delta$가 하나 남습니다.

어디를 끊어 이었는지가 (3)의 오른쪽에 나오지 않는다는 점을 눈여겨봅시다. 성분이 여럿이면 어느 성분을 잇는지에 따라 동치가 아닌 다이어그램이 나올 수 있는데, 존스 다항식은 그것을 가르지 못합니다. 곱하기 쉬운 불변량이 치르는 값입니다.

거울상에서는 A-풀기와 B-풀기의 이름이 서로 바뀝니다. 그래서 $A$와 $A^{-1}$이 자리를 바꿉니다. 존스 다항식의 계수가 지수 $0$을 가운데 두고 좌우로 같지 않으면, 그 다이어그램은 거울상과 동치가 아닙니다.

## 증명

:::idea
상태의 원의 개수를 센다. 연결합에서는 자른 변의 두 끝이, 그 변을 빼도 상태의 원을 따라 여전히 이어져 있다는 것이 필요하다. 이것은 짝짓기의 짝홀로 보인다.
:::

:::hint
끝의 유한집합 $M$에서 고정점이 없고 두 번 하면 제자리인 함수가 있으면 $M$의 원소의 개수는 짝수입니다. $M$을 "변 하나를 뺀 뒤 $x$와 이어진 끝 전체"로 두어 보세요.
:::

:::proof
**(1)** 카우프만 괄호의 6과 [[writhe|꼬임수]]의 4에 의해 $D^{\mathsf r}$의 괄호와 꼬임수는 $D$의 것과 같으므로 (i)이다. $g(A) = \langle D \rangle_{\mathrm K}$, $w = \operatorname{wr}(D)$로 두면 $D^-$와 $D^{\times}$의 괄호는 $g(A^{-1})$이고 꼬임수는 $-w$이다. $A$를 $A^{-1}$로 보내는 환 동형사상은 $(-A^3)^{-w}$를 $(-A^{-3})^{-w} = (-A^3)^{w}$로 보내므로
$$
\begin{aligned}
f(A^{-1}) &= (-A^3)^{w} g(A^{-1})
\end{aligned}
$$
이고, 이것이 $\mathsf{Jo}_{D^-}$이며 $\mathsf{Jo}_{D^{\times}}$이다. (iii)은 존스 다항식의 1에서 나온다.

**(2)** $D = (C, \varepsilon, \nu, k)$, $D' = (C', \varepsilon', \nu', k')$이라 하자. $D \sqcup D'$의 상태는 $D$의 상태 $s$와 $D'$의 상태 $s'$의 쌍과 하나씩 대응하고 지수는 $e(s) + e(s')$이다. [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 4로 변의 집합에서 원의 개수를 세면, 이음은 $D$의 변끼리와 $D'$의 변끼리만 있다. $D'$의 변은 $D \sqcup D'$의 변으로 읽는다. $D$의 변에서 출발해 이음을 따라가면 $D$의 변에만 이르므로, 류는 $D$에서의 류와 $D'$에서의 류를 모은 것이다. 따라서 원의 개수는 $|sD| + |s'D'|$이고 그 상태의 항은
$$
\begin{aligned}
&A^{e(s) + e(s')} \delta^{|sD| + |s'D'| - 1} \\
&\ = \delta \cdot A^{e(s)} \delta^{|sD| - 1} \cdot A^{e(s')} \delta^{|s'D'| - 1}
\end{aligned}
$$
이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 3, 10과 6의 (i)에 의해 첫 식을 얻는다. [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]]의 4에 의해 꼬임수는 더해지므로 둘째 식을 얻는다.

**(3)** $E = D \#_{p,q} D'$이라 하자. [[connected-sum-of-diagrams|연결합]]의 3에 의해 $\operatorname{wr}(E) = \operatorname{wr}(D) + \operatorname{wr}(D')$이므로 괄호의 식만 보이면 된다.

*$p$와 $q$ 가운데 하나가 교차점 없는 원인 경우.* $D \sqcup D'$은 $E$에 교차점 없는 원을 하나 더한 것이므로, 카우프만 괄호의 1과 (2)에 의해 $\delta \langle E \rangle_{\mathrm K} = \delta \langle D \rangle_{\mathrm K} \langle D' \rangle_{\mathrm K}$이다. $\mathbb{Z}[A^{\pm 1}]$은 정역이고(로랑 다항식환의 8의 (i)) $\delta \ne 0$이므로 $\delta$를 지운다.

*$p$와 $q$가 모두 통과인 경우.* 먼저 다음을 보인다.

(가) $U = (B, \alpha, l)$이 방향을 잊은 다이어그램이고 $s$가 그 상태이며 $x \in K_B$라 하자. $J_{U, s}$에서 두 쌍 $(x, \alpha(x))$, $(\alpha(x), x)$를 뺀 집합을 $J$라 하면, $x$와 $\alpha(x)$는 $J$로 이어져 있다.

$M$을 $J$로 $x$와 이어진 끝 전체의 집합이라 하고 $\alpha(x) \notin M$이라 가정하자. $\lambda(c, i) = \lambda_{s(c)}(c, i)$로 정한 $\lambda : K_B \to K_B$는 두 번 하면 제자리이고 고정점이 없으며, $J$에 $(y, \lambda(y))$가 모두 있으므로 $M$을 $M$으로 보낸다. 따라서 $M$은 원소 둘씩의 쌍으로 나뉘고 $|M|$은 짝수이다. $y \in M$이고 $y \ne x$이면, $\alpha(x) \notin M$에서 $y \ne \alpha(x)$이므로 $(y, \alpha(y)) \in J$이고 $\alpha(y) \in M$이다. 또 $\alpha(y) \ne x$이다. 그렇지 않으면 $y = \alpha(x)$이기 때문이다. 그러므로 $\alpha$는 $M - \{x\}$를 자기 자신으로 보내고 고정점이 없어 $|M| - 1$도 짝수이다. 모순이다.

이제 $D$의 상태 $s$와 $D'$의 상태 $s'$을 잡고, 합쳐서 얻은 $E$의 상태를 $s''$이라 하자. 끝의 집합 $K = K_C \cup K_{C'}$에서 원의 개수를 센다. $\operatorname{out}(p)$, $\operatorname{in}(\nu(p))$, $\operatorname{out}(q)$, $\operatorname{in}(\nu'(q))$를 차례로 $x_1$, $y_1$, $x_2$, $y_2$로 쓰자. $D \sqcup D'$에서는 $x_1$과 $y_1$, $x_2$와 $y_2$가 짝이고, $E$에서는 $\nu^{\#}(p) = \nu'(q)$, $\nu^{\#}(q) = \nu(p)$이므로 $x_1$과 $y_2$, $x_2$와 $y_1$이 짝이다. 나머지 끝의 짝과 풀기의 짝은 같다. 공통인 쌍 전체의 집합을 $J_0$이라 하자.

(가)를 $D^{\flat}$과 $D'^{\flat}$에 쓰면 $x_1$과 $y_1$이, 또 $x_2$와 $y_2$가 $J_0$으로 이어져 있다. 따라서 방향을 잊은 다이어그램과 풀기의 1의 (iii)에 의해 $\operatorname{nc}(K; J_0)$은 $D \sqcup D'$에서 센 류의 개수와 같고, (2)에서 본 대로 그 개수에 $k + k'$을 더한 것이 $|sD| + |s'D'|$이다. $J_0$의 쌍은 $K_C$의 원소끼리이거나 $K_{C'}$의 원소끼리이므로 $x_1$과 $y_2$는 $J_0$으로 이어져 있지 않다. 이 쌍을 더하면 류가 하나 준다. 그러면 $x_1, y_1, x_2, y_2$가 모두 이어지므로 $x_2$와 $y_1$의 쌍을 더해도 류의 개수는 그대로이다. 그러므로
$$
|s''E| = |sD| + |s'D'| - 1
$$
이고, 그 상태의 항은 $A^{e(s)}\delta^{|sD| - 1} \cdot A^{e(s')} \delta^{|s'D'| - 1}$이다. (2)에서와 같이 더하면 된다.

**(4)** $w = \operatorname{wr}(D)$라 하자. $-A^3$에 $A = 1$을 대입하면 $-1$이므로, 카우프만 괄호의 5에 의해 구하는 값은 $(-1)^{-w} (-1)^{|C|} (-2)^{n - 1}$이다. 꼬임수의 1에 의해 $w \equiv |C| \pmod 2$이므로 앞의 두 인자의 곱은 $1$이다.
:::

## 예시와 반례

:::example[두 세잎매듭은 동치가 아니다]
[[link-diagram-examples|오른손 세잎매듭]] $D$의 존스 다항식은 $A^{-4} + A^{-12} - A^{-16}$이고, 교차점을 모두 바꾼 왼손 세잎매듭의 것은 $A^{4} + A^{12} - A^{16}$입니다. 두 식이 다르므로 오른손 세잎매듭과 왼손 세잎매듭은 동치가 아닙니다.
:::

:::example[세잎매듭 둘을 잇기]
오른손 세잎매듭과 왼손 세잎매듭의 연결합에서는 존스 다항식이 두 식의 곱이고, 이 곱은 $A$를 $A^{-1}$로 바꾸어도 그대로입니다. 오른손 세잎매듭 둘의 연결합에서는 최고차수가 $-8$, 최저차수가 $-32$입니다. 앞의 것은 최고차수와 최저차수가 $12$와 $-12$이므로 두 연결합은 동치가 아닙니다.
:::

:::counterexample[이은 성분이 다른데 존스 다항식이 같은 경우]
$D$를 (O1+ U2+)(O2+ U1+)$\bigcirc$, $D'$을 (O3+ U4+)(O4+ U3+)이라 합시다. $D$의 변 $1_o$에서 잇는 것과 교차점 없는 원에서 잇는 것은 [[connected-sum-of-diagrams|연결합]]의 7에 의해 동치가 아닙니다. 그런데 (3)에 의해 두 연결합의 존스 다항식은 같습니다.
:::

:::counterexample[존스 다항식은 대칭인데 거울상과 동치가 아닌 다이어그램]
$L$을 (O1+ O2+)(U1+ U2+), $H'$을 (O3− U4−)(O4− U3−)이라 하고 $D = L \sqcup H'$로 둡시다. $H'$은 호프 연환의 거울상과 동형입니다. $L$과 호프 연환의 존스 다항식은 둘 다 $h(A) = -A^{-2} - A^{-10}$이므로([[jones-polynomial|존스 다항식]]의 반례), (1)과 (2)에 의해 $\mathsf{Jo}_D = \delta\, h(A) h(A^{-1})$이고 $A$를 $A^{-1}$로 바꾸어도 그대로입니다. 그런데 $D$에는 값이 $2$인 연결수가 있고, $D^-$와 $D^{\times}$의 연결수는 $-2$, $1$, $0$뿐입니다. [[linking-number|두 성분의 연결수]]의 3의 (i)에 의해 $D$는 $D^-$와도 $D^{\times}$와도 동치가 아닙니다. (1)의 (iii)의 역은 거짓입니다.
:::

## 확인 질문

:::check[계수의 합으로 하는 검산]
어떤 사람이 성분이 둘인 다이어그램의 존스 다항식으로 $-A^{-2} + A^{-6} - A^{-10}$을 얻었습니다. 맞을 수 있나요?

**답.** 없습니다. 계수의 합이 $-1$인데 (4)에 의해 $(-2)^{1} = -2$여야 합니다.
:::

:::check[거울상과 이은 매듭]
매듭 다이어그램 $D$와 $D^{\times}$의 연결합의 존스 다항식은 $D$의 존스 다항식이 무엇이든 $A$를 $A^{-1}$로 바꾸어도 그대로인가요?

**답.** 그렇습니다. (1)과 (3)에 의해 $f(A) f(A^{-1})$이고, $A$를 $A^{-1}$로 바꾸면 두 인자의 자리만 바뀝니다.
:::
