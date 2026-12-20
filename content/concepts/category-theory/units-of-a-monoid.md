---
title: "모노이드의 가역원 군: 망각의 오른쪽 수반"
title_en: "The Group of Units of a Monoid: Right Adjoint to the Forgetful Functor"
aliases: [가역원 군 함자, 군의 범주는 모노이드의 범주의 쌍대반사 부분범주, group of units functor, Grp is coreflective in Mon]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 모노이드에 그 가역원 전체가 이루는 군을 대응시키는 함자 R 은 군을 모노이드로 보는 포함 함자 J 의 오른쪽 수반 함자이다. 군에서 모노이드로 가는 준동형은 모두 가역원 군을 거쳐 정확히 한 가지 방법으로 나오고, 단위의 성분은 항등사상, 쌍대단위의 성분은 가역원 군의 포함이다. 그래서 군의 범주는 모노이드의 범주의 쌍대반사 부분범주이고, 쌍대단위가 동형사상인 것은 정확히 모노이드가 군일 때이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, adding-or-removing-an-element, cartesian-product, power-set, binary-operation, group, group-homomorphism, monoid, symmetric-group, category, isomorphism-in-a-category, categories-of-structures, isomorphisms-of-structures, functor, examples-of-functors, subcategory, faithful-and-full-functor, cone-and-limit, colimits-coequalizers-pushouts, adjunction, unit-counit-and-triangle-identities, reflective-subcategory, adjoints-preserve-limits]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Example 1.1.8(d), p.15 (bct.txt:776–788). 2.1절 Definition and examples, Example 2.1.3(d), pp.45–46 (bct.txt:2168–2188). 6.3절 Interactions between adjoint functors and limits, Example 6.3.12, p.163 (bct.txt:7504–7509)
    checked: original
    note: "출처 Example 2.1.3(d)는 Grp 과 Mon 사이의 수반 F ⊣ U ⊣ R 을 적고, 가운데 U 는 포함(inclusion)이며 R(M) 은 'the submonoid of M consisting of all the invertible elements' 라고 한다. 같은 자리에서 이 예를 'forgetful functors do not usually have right adjoints' 의 드문 경우로 들고, Grp 이 Mon 의 반사 부분범주이자 쌍대반사 부분범주라고 적는다. 출처는 R 이 오른쪽 수반 함자라는 것을 확인하지 않으며, 'invertible', 'R(M)', 'coreflective' 로 책 전체를 찾아도 다른 곳에 확인이 없다. 이 항목은 짝 θ 를 적어 자연성을 확인하고 단위와 쌍대단위를 계산했다. 출처의 U 를 이 항목은 J 로 쓰고(이 강의에서 망각 함자는 바탕 집합으로 가는 함자이다), 제목의 '망각'은 출처가 이 예를 망각 함자가 오른쪽 수반 함자를 갖는 드문 경우로 드는 것을 따른 것이다. 왼쪽 수반 F 는 출처가 일반 수반 함자 정리로 존재를 보장한다고 하는 것이고(Example 2.1.3(d)는 Theorem 6.3.10 을 가리키고, Example 6.3.12 는 Grp → Mon 을 그 정리가 왼쪽 수반을 주는 망각 함자의 예로 든다), 이 항목은 싣지 않는다. 예시 '함수의 모노이드와 대칭군'의 두 대상, 곧 함수 X → X 전체의 모노이드와 전단사 X → X 전체의 군은 출처 Example 1.1.8(d)(p.15)에 'there is a group consisting of all bijections X → X, and there is a monoid consisting of all functions X → X' 로 나란히 나온다. 출처의 Grp, Mon 은 𝐆𝐫𝐩_𝔘, 𝐌𝐨𝐧_𝔘 로 바꿨다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 항등 함자, 함자의 합성은 [[functor|함자]]의 것이고, 충실한 함자는 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이며, 충만 부분범주와 포함 함자 $I_{\mathscr{S}}$는 [[subcategory|부분범주]]의 것이다. 세쌍 $(S, T, f)$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 모노이드, 모노이드 준동형, 항등원 $e_M$, 가역원 전체의 집합 $M^{\times}$는 [[monoid|모노이드]]의 것이고, 군과 군 준동형은 [[group|군]]과 [[group-homomorphism|군 준동형]]의 것이다. 도식, 극한, 쌍대극한, $Gp$는 [[cone-and-limit|도식·뿔·극한]]과 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 것이고, 수반과 $F \dashv G$는 [[adjunction|수반 함자]]의 것, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것, 쌍대반사 부분범주는 [[reflective-subcategory|반사 부분범주]]의 것이다.

아래에서 $\mathfrak{U}$는 집합이다. [[subcategory|부분범주]]의 (8)의 (ii)에 의해 $\mathbf{Grp}_{\mathfrak{U}}$는 $\mathbf{Mon}_{\mathfrak{U}}$의 충만 부분범주이고, 그 포함 함자 $I_{\mathbf{Grp}_{\mathfrak{U}}}$를 이 항목에서 $J : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$로 쓴다. 곧 $J$는 군과 군 사이의 사상을 그대로 모노이드와 모노이드 사이의 사상으로 본다. 제목의 "망각"은 군이라는 성질을 잊는 이 함자 $J$를 가리키고, [[examples-of-functors|함자의 예]]의 (2)의 망각 함자(바탕 집합으로 가는 함자)와는 다른 함자이다.

**가역원 군 함자.** $(M, \ast)$가 $\mathbf{Mon}_{\mathfrak{U}}$의 대상이면 $\ast$를 $M^{\times}$로 제한한 연산을 $\ast_{\times}$로 쓰고 $R((M, \ast)) = (M^{\times}, \ast_{\times})$로 둔다. $\mathbf{Mon}_{\mathfrak{U}}$의 사상 $(M, N, \varphi)$에 대하여, $a \in M^{\times}$에서의 값이 $\varphi(a)$인 함수 $M^{\times} \to N^{\times}$를 $\varphi^{\times}$로 쓰고 $R((M, N, \varphi)) = (R(M), R(N), \varphi^{\times})$로 둔다. 또 $a \in M^{\times}$에서의 값이 $a$인 함수 $M^{\times} \to M$, 곧 포함 함수를 $\kappa_M$으로 쓴다.

다음이 성립한다.

1. (함자) $R(M)$은 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고 $\varphi^{\times}$는 군 준동형이며, $R$은 함자 $\mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$이다. $R \circ J$는 항등 함자 $1_{\mathbf{Grp}_{\mathfrak{U}}}$이다.
2. ($J \dashv R$) $G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고 $M$이 $\mathbf{Mon}_{\mathfrak{U}}$의 대상이라 하자. $(G, M, \varphi) \in \mathbf{Mon}_{\mathfrak{U}}(J(G), M)$이면 $\varphi$의 치역은 $M^{\times}$에 포함된다. $x \in G$에서의 값이 $\varphi(x)$인 함수 $G \to M^{\times}$를 $\varphi'$으로 쓸 때, $(G, M, \varphi)$에서의 값이 $(G, R(M), \varphi')$인 함수
   $$
   \begin{aligned}
   \theta_{G, M} :\ &\mathbf{Mon}_{\mathfrak{U}}(J(G), M) \\
   &\to \mathbf{Grp}_{\mathfrak{U}}(G, R(M))
   \end{aligned}
   $$
   는 전단사이고, 이렇게 정한 $\theta$는 $J$와 $R$ 사이의 수반이다. 따라서 $J \dashv R$이다. 이 수반의 단위의 성분은 $\eta_G = 1_G$이고, 쌍대단위의 성분은 $\varepsilon_M = (J(R(M)), M, \kappa_M)$이다.
3. (쌍대반사 부분범주)
   - (i) $\mathbf{Grp}_{\mathfrak{U}}$는 $\mathbf{Mon}_{\mathfrak{U}}$의 쌍대반사 부분범주이다.
   - (ii) $G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고 $M$이 $\mathbf{Mon}_{\mathfrak{U}}$의 대상이며 $\varphi : G \to M$이 모노이드 준동형이면, $\kappa_M \circ \chi = \varphi$인 군 준동형 $\chi : G \to M^{\times}$가 정확히 하나 있고, 그것은 $\varphi'$이다.
   - (iii) $\varepsilon_M$이 동형사상인 것은 정확히 $M$이 군일 때이다.
4. (극한과 쌍대극한) $\mathscr{I}$가 범주라 하자. $E : \mathscr{I} \to \mathbf{Mon}_{\mathfrak{U}}$가 도식이고 $(L, p)$가 $E$의 극한이면 $(R(L), Rp)$는 $R \circ E$의 극한이다. $E' : \mathscr{I} \to \mathbf{Grp}_{\mathfrak{U}}$가 도식이고 $(C, c)$가 $E'$의 쌍대극한이면 $(J(C), Jc)$는 $J \circ E'$의 쌍대극한이다. 여기서 $Jc$는 $i$에서의 값이 $J(c_i)$인 함수이다.
:::

:::english
Let $\mathfrak{U}$ be a set and $J : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$ the inclusion functor of the full subcategory $\mathbf{Grp}_{\mathfrak{U}}$; the word "forgetful" in the title refers to this functor, which forgets that a group is a group, and not to the forgetful functor to $\mathbf{Set}_{\mathfrak{U}}$. For a monoid $(M, \ast)$ let $R((M, \ast)) = (M^{\times}, \ast_{\times})$, where $\ast_{\times}$ is the restriction of $\ast$ to $M^{\times}$; for a map $(M, N, \varphi)$ let $\varphi^{\times} : M^{\times} \to N^{\times}$ have value $\varphi(a)$ at $a$ and put $R((M, N, \varphi)) = (R(M), R(N), \varphi^{\times})$; let $\kappa_M : M^{\times} \to M$ be the inclusion function. Then: (1) $R(M)$ is an object of $\mathbf{Grp}_{\mathfrak{U}}$, $\varphi^{\times}$ is a group homomorphism, $R$ is a functor $\mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$, and $R \circ J = 1_{\mathbf{Grp}_{\mathfrak{U}}}$. (2) For a group $G$ and a monoid $M$, if $(G, M, \varphi) \in \mathbf{Mon}_{\mathfrak{U}}(J(G), M)$ then the range of $\varphi$ lies in $M^{\times}$; writing $\varphi' : G \to M^{\times}$ for the function with value $\varphi(x)$, the function $\theta_{G,M}$ sending $(G, M, \varphi)$ to $(G, R(M), \varphi')$ is a bijection $\mathbf{Mon}_{\mathfrak{U}}(J(G), M) \to \mathbf{Grp}_{\mathfrak{U}}(G, R(M))$, and $\theta$ is an adjunction between $J$ and $R$, so $J \dashv R$; its unit has components $\eta_G = 1_G$ and its counit has components $\varepsilon_M = (J(R(M)), M, \kappa_M)$. (3) (i) $\mathbf{Grp}_{\mathfrak{U}}$ is a coreflective subcategory of $\mathbf{Mon}_{\mathfrak{U}}$. (ii) If $\varphi : G \to M$ is a monoid homomorphism from a group, there is exactly one group homomorphism $\chi : G \to M^{\times}$ with $\kappa_M \circ \chi = \varphi$, namely $\varphi'$. (iii) $\varepsilon_M$ is an isomorphism exactly when $M$ is a group. (4) For a category $\mathscr{I}$: if $(L, p)$ is a limit of a diagram $E : \mathscr{I} \to \mathbf{Mon}_{\mathfrak{U}}$ then $(R(L), Rp)$ is a limit of $R \circ E$, and if $(C, c)$ is a colimit of a diagram $E' : \mathscr{I} \to \mathbf{Grp}_{\mathfrak{U}}$ then $(J(C), Jc)$ is a colimit of $J \circ E'$, where $Jc$ has value $J(c_i)$ at $i$.
:::

## 직관

군에서 모노이드로 가는 준동형 $\varphi$는 군의 원소를 모두 모노이드의 가역원으로 보냅니다. 군의 원소 $x$에는 역원 $x^{-1}$이 있고, 준동형은 $x \ast x^{-1} = e$를 $\varphi(x)\varphi(x^{-1}) = e$로 옮기기 때문입니다. 그래서 $\varphi$는 처음부터 모노이드 안의 "군인 부분" $M^{\times}$으로 가는 군 준동형이라고 보아도 잃는 것이 없습니다. 이것이 $J \dashv R$의 짝 $\theta$입니다. 큰 건물에서 출입증이 있는 사람만 다니는 구역을 떠올리면, 출입증이 있는 사람이 갈 수 있는 곳은 처음부터 그 구역 안이라는 것과 같습니다.

군을 모노이드로 보았다가 다시 가역원을 모으면 원래 군이 그대로 돌아오므로 단위는 항등사상입니다($R \circ J = 1$). 거꾸로 모노이드에서 가역원만 남겼다가 모노이드로 보면 부분집합 $M^{\times}$만 남으므로, 쌍대단위는 포함 $\kappa_M$이고, 이것은 $M^{\times} = M$일 때, 곧 $M$이 군일 때만 동형사상입니다. 출처는 포함 함자 $J$에 왼쪽 수반 함자도 있다고 적지만, 그것은 원소마다 역원을 덧붙이는 구성이어서 이 항목에서는 다루지 않습니다.

## 증명

:::idea
(1)은 모노이드 항목의 가역원에 관한 (5)를 그대로 씁니다. (2)는 짝을 적어 전단사와 두 자연성을 확인하고, 정의대로 단위와 쌍대단위를 계산합니다. 함수는 순서쌍의 집합이므로 $\varphi$와 $\varphi'$은 같은 집합이고 선언한 공역만 다르다는 것이 계산의 핵심입니다. (3)과 (4)는 7단원의 반사 부분범주 항목과 보존 정리를 이 수반에 씁니다.
:::

:::proof
[[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Mon}_{\mathfrak{U}}(M, N)$은 $\varphi : M \to N$이 모노이드 준동형인 세쌍 $(M, N, \varphi)$ 전체이고, $\mathbf{Grp}_{\mathfrak{U}}(G, G')$은 $f : G \to G'$이 군 준동형인 세쌍 전체이다. 합성은 함수의 합성, 항등사상은 항등함수로 주어진다. 함수는 순서쌍의 집합이므로, 정의역이 같고 모든 점에서 값이 같은 두 함수는 공역을 달리 선언해도 같은 집합이다. 아래에서 이것을 "값이 같다"로 줄여 쓴다.

**(1)** $(M, \ast)$가 모노이드이면 [[monoid|모노이드]]의 (5)의 (ii)에 의해 $M^{\times}$는 $\ast$에 대해 닫혀 있고 $(M^{\times}, \ast_{\times})$는 항등원이 $e_M$인 군이다. $M^{\times} \subseteq M \subseteq \mathfrak{U}$이므로 $R(M)$은 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. $(M, N, \varphi)$가 사상이면 같은 항목의 (5)의 (iv)에 의해 $a \in M^{\times}$에서 $\varphi(a) \in N^{\times}$이므로 $\varphi^{\times}$는 $M^{\times}$에서 $N^{\times}$로의 함수이다. $a, b \in M^{\times}$이면 $\varphi^{\times}(a \ast_{\times} b) = \varphi(a \ast b) = \varphi(a) \star \varphi(b) = \varphi^{\times}(a) \star_{\times} \varphi^{\times}(b)$이고($\star$는 $N$의 연산), $\varphi^{\times}(e_M) = e_N$이다. 따라서 $\varphi^{\times}$는 두 군 사이의 모노이드 준동형이고, 모노이드의 (1)에 의해 군 준동형이다.

$i_M$의 값은 모든 점에서 그 점이므로 $(i_M)^{\times}$는 항등함수 $i_{M^{\times}}$이고, $R(1_M) = 1_{R(M)}$이다. $(M, N, \varphi)$와 $(N, P, \psi)$가 사상이면 $(\psi \circ \varphi)^{\times}$와 $\psi^{\times} \circ \varphi^{\times}$는 둘 다 $M^{\times}$에서 $P^{\times}$로의 함수이고 $a$에서의 값이 $\psi(\varphi(a))$이므로 같다. 곧 $R((N, P, \psi) \circ (M, N, \varphi)) = R((N, P, \psi)) \circ R((M, N, \varphi))$이다. $R$은 정의역과 공역도 지키므로 함자이다.

$(G, \ast)$가 군이면 모노이드의 (5)의 (iii)에 의해 $G^{\times} = G$이고, $\ast$를 $G$로 제한한 연산은 $\ast$ 자신이므로 $R(J(G)) = (G, \ast)$이다. $(G, G', f)$가 군 준동형이면 $f^{\times}$는 $G$에서 $G'$으로의 함수이고 값이 $f$와 같으므로 $f^{\times} = f$, 곧 $R(J((G, G', f))) = (G, G', f)$이다. 따라서 $R \circ J = 1_{\mathbf{Grp}_{\mathfrak{U}}}$이다.

**(2)** 치역: $(G, M, \varphi)$가 $\mathbf{Mon}_{\mathfrak{U}}(J(G), M)$의 원소이면 $\varphi$는 모노이드 $G$에서 $M$으로의 모노이드 준동형이고, 모노이드의 (5)의 (iii)에 의해 $G^{\times} = G$이므로 (5)의 (iv)에 의해 모든 $x \in G$에서 $\varphi(x) \in M^{\times}$이다.

전단사: $\varphi'$은 $G$에서 $M^{\times}$로의 함수이고, (1)의 계산과 같이 연산과 항등원을 지키므로 두 군 사이의 모노이드 준동형, 곧 모노이드의 (1)에 의해 군 준동형이다. 따라서 $(G, R(M), \varphi') \in \mathbf{Grp}_{\mathfrak{U}}(G, R(M))$이다. 거꾸로 $(G, R(M), \chi)$가 $\mathbf{Grp}_{\mathfrak{U}}(G, R(M))$의 원소이면 $\kappa_M \circ \chi$는 $G$에서 $M$으로의 함수이고 값이 $\chi$와 같다. $R(M)$의 연산은 $\ast$의 제한이고 항등원은 $e_M$이므로 $\kappa_M \circ \chi$는 모노이드 준동형이다. $(G, R(M), \chi)$를 $(G, M, \kappa_M \circ \chi)$로 보내는 함수와 $\theta_{G,M}$은 값이 같은 함수를 서로 바꾸어 적을 뿐이므로 서로의 역함수이다. 따라서 $\theta_{G,M}$은 전단사이다.

$B$에 대한 자연성: $g = (G, M, \varphi)$이고 $q = (M, M', \psi)$가 $\mathbf{Mon}_{\mathfrak{U}}$의 사상이면 $q \circ g = (G, M', \psi \circ \varphi)$이고
$$
\begin{aligned}
&\theta_{G,M'}(q \circ g) \\
&\quad = (G, R(M'), (\psi \circ \varphi)'), \\
&R(q) \circ \theta_{G,M}(g) \\
&\quad = (G, R(M'), \psi^{\times} \circ \varphi')
\end{aligned}
$$
이다. $(\psi \circ \varphi)'$과 $\psi^{\times} \circ \varphi'$은 둘 다 $G$에서 $M'^{\times}$로의 함수이고 $x$에서의 값이 $\psi(\varphi(x))$이므로 같다.

$A$에 대한 자연성: $p = (G', G, k)$가 $\mathbf{Grp}_{\mathfrak{U}}$의 사상이면 $J(p) = (G', G, k)$이고 $g \circ J(p) = (G', M, \varphi \circ k)$이므로
$$
\begin{aligned}
&\theta_{G',M}(g \circ J(p)) \\
&\quad = (G', R(M), (\varphi \circ k)'), \\
&\theta_{G,M}(g) \circ p \\
&\quad = (G', R(M), \varphi' \circ k)
\end{aligned}
$$
이다. 두 함수는 $G'$에서 $M^{\times}$로의 함수이고 $x$에서의 값이 $\varphi(k(x))$이므로 같다. 따라서 $\theta$는 $J$와 $R$ 사이의 수반이다.

단위와 쌍대단위: (1)에서 $R(J(G)) = G$이므로 $\eta_G = \theta_{G,J(G)}(1_{J(G)}) = \theta_{G,J(G)}((G, G, i_G)) = (G, G, (i_G)')$이고, $(i_G)'$은 $G$에서 $G^{\times} = G$로의 함수로 값이 $i_G$와 같으므로 $\eta_G = 1_G$이다. $1_{R(M)} = (R(M), R(M), i_{M^{\times}})$이므로 $\varepsilon_M = \theta_{R(M),M}^{-1}(1_{R(M)}) = (J(R(M)), M, \kappa_M \circ i_{M^{\times}}) = (J(R(M)), M, \kappa_M)$이다.

**(3)** (i) $\mathbf{Grp}_{\mathfrak{U}}$는 $\mathbf{Mon}_{\mathfrak{U}}$의 충만 부분범주이고 그 포함 함자 $J$는 (2)에 의해 오른쪽 수반 함자 $R$을 가지므로, [[reflective-subcategory|반사 부분범주]]의 정의에 의해 쌍대반사 부분범주이다.

(ii) 반사 부분범주 항목의 (5)의 (ii)를 이 수반에 쓰면, $\varepsilon_M \circ p = (G, M, \varphi)$인 $p \in \mathbf{Grp}_{\mathfrak{U}}(G, R(M))$이 정확히 하나 있다. $p = (G, R(M), \chi)$이면 $\varepsilon_M \circ p = (G, M, \kappa_M \circ \chi)$이므로, 이것은 $\kappa_M \circ \chi = \varphi$인 군 준동형 $\chi : G \to M^{\times}$가 정확히 하나 있다는 말이다. $\kappa_M \circ \varphi'$은 값이 $\varphi$와 같으므로 그 $\chi$는 $\varphi'$이다.

(iii) [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (3)의 (i)에 의해 $\varepsilon_M$이 동형사상인 것은 정확히 $\kappa_M : M^{\times} \to M$이 모노이드 동형사상, 곧 전단사인 모노이드 준동형일 때이다. $\kappa_M$은 (2)에서 본 대로 모노이드 준동형이고 단사이므로, 이것은 정확히 $\kappa_M$이 전사일 때, 곧 $M^{\times} = M$일 때이고, 모노이드의 (5)의 (iii)에 의해 그것은 정확히 $M$이 군일 때이다.

**(4)** $R$은 오른쪽 수반 함자이므로 [[adjoints-preserve-limits|오른쪽 수반 함자는 극한을 지킨다]]의 (2)에서 앞 문장이, $J$는 왼쪽 수반 함자이므로 같은 항목의 (4)에서 뒤 문장이 나온다.
:::

## 예시와 반례

:::example[함수의 모노이드와 대칭군]
$A$가 집합이고 $\mathcal{F}$가 $A$에서 $A$로의 함수 전체의 집합이라 합시다. [[monoid|모노이드]]의 (2)의 (iii)에 의해 $(\mathcal{F}, \circ)$는 항등원이 $i_A$인 모노이드이고, $\mathcal{F} \subseteq \mathscr{P}(A \times A)$이므로 $\mathfrak{U} = \mathscr{P}(A \times A)$로 두면 $\mathbf{Mon}_{\mathfrak{U}}$의 대상입니다. 그 가역원 군은 [[symmetric-group|대칭군]] $S_A$입니다.

$f \in S_A$이면 대칭군의 (1)에 의해 $f^{-1} \in S_A \subseteq \mathcal{F}$이고 $f \circ f^{-1} = f^{-1} \circ f = i_A$이므로 $f \in \mathcal{F}^{\times}$입니다. 거꾸로 $f \in \mathcal{F}^{\times}$이고 $g$가 그 역원이면 $g \circ f = i_A$이므로 $f(x) = f(y)$에서 $x = g(f(x)) = g(f(y)) = y$가 나와 $f$는 단사이고, $f \circ g = i_A$이므로 모든 $y \in A$가 $f(g(y))$로 $f$의 값이어서 $f$는 전사입니다. 따라서 $\mathcal{F}^{\times} = S_A$이고, $R((\mathcal{F}, \circ))$는 합성을 연산으로 하는 군 $S_A$입니다. (2)의 쌍대단위의 성분은 전단사 함수를 함수로 보는 포함 $S_A \to \mathcal{F}$이고, $A$에 서로 다른 두 원소가 있으면 상수함수가 전단사가 아니므로 동형사상이 아닙니다. $A = \emptyset$이면 $\mathcal{F} = \{\emptyset\} = S_\emptyset$이어서 동형사상입니다.
:::

:::counterexample[두 준동형이 같은 가역원 사상을 주는 모노이드]
$R$은 충실하지 않을 수 있습니다. $0$과 $1$이 $\mathfrak{U}$의 서로 다른 원소이고 $N = \{0, 1\}$이라 합시다. $a, b \in N$에서 $a \ast b$를 $a = b = 1$일 때 $1$, 아니면 $0$으로 정하면, $(a \ast b) \ast c$와 $a \ast (b \ast c)$는 둘 다 정확히 $a = b = c = 1$일 때 $1$이고 아니면 $0$이므로 결합법칙이 성립하고, $1 \ast b = b \ast 1 = b$이므로 $(N, \ast)$는 항등원이 $1$인 모노이드입니다. $0 \ast b = 0 \ne 1$이므로 $0$은 가역원이 아니고 $N^{\times} = \{1\}$입니다.

항등함수 $i_N$과, $N$ 전체를 $1$로 보내는 함수 $c$는 둘 다 모노이드 준동형입니다($c(a \ast b) = 1 = 1 \ast 1 = c(a) \ast c(b)$이고 $c(1) = 1$). $c(0) = 1 \ne 0 = i_N(0)$이므로 $(N, N, i_N) \ne (N, N, c)$이지만, $(i_N)^{\times}$와 $c^{\times}$는 둘 다 $\{1\}$에서 $\{1\}$로의 함수이므로 같고, $R$은 이 두 사상을 같은 사상으로 보냅니다. 그래서 $J \dashv R$에서 쌍대단위가 동형사상이 아니면 오른쪽 수반 함자가 충실하지 않을 수 있다는 것을 이 모노이드가 보여 줍니다. (3)의 (iii)대로 $N$은 군이 아니고 $\varepsilon_N$은 동형사상이 아닙니다.
:::

## 확인 질문

:::check[𝔘 = ∅ 이면 J ⊣ R 은 무엇인가?]
[[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Mon}_{\emptyset}$과 $\mathbf{Grp}_{\emptyset}$은 둘 다 빈 범주입니다. 그래서 $J$와 $R$은 둘 다 빈 함수 두 개의 순서쌍이고, $\theta$는 정의역 $\operatorname{Ob}\mathbf{Grp}_{\emptyset} \times \operatorname{Ob}\mathbf{Mon}_{\emptyset} = \emptyset$ 위의 빈 함수입니다. 수반의 세 조건은 "모든 대상에서"로 시작하므로 모두 성립하고, (2)는 이 경우에도 맞습니다.
:::

:::check[모노이드 M 에서 R(ε_M) 은 어떤 사상인가?]
항등사상 $1_{R(M)}$입니다. $J(R(M))$은 군이므로 (1)에 의해 $R(J(R(M))) = R(M)$이고, $R(\varepsilon_M) = (R(M), R(M), \kappa_M^{\times})$입니다. $\kappa_M^{\times}$는 $M^{\times}$에서 $M^{\times}$로의 함수이고 $a$에서의 값이 $\kappa_M(a) = a$이므로 $i_{M^{\times}}$입니다. 단위가 항등사상이므로 이것은 삼각 항등식 $R(\varepsilon_M) \circ \eta_{R(M)} = 1_{R(M)}$을 성분으로 적은 것과 같습니다.
:::
