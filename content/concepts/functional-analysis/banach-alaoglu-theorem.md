---
title: 바나흐–알라오글루 정리
title_en: Banach–Alaoglu Theorem
aliases: [알라오글루 정리, 쌍대 단위 공의 약*콤팩트성, 약*닫힌 유계집합의 콤팩트성, 정렬 가분 공간의 바나흐–알라오글루 정리, Alaoglu's theorem, Banach–Alaoglu theorem, weak-star compactness of the dual unit ball]
kind: theorem
field: functional-analysis
msc: ["46B10", "46A20", "03E25"]
level: grad
summary: 정렬 가분 노름공간의 쌍대공간의 닫힌 단위 공은 약*위상에서 콤팩트이고, 유계인 약*닫힌집합도 그렇다. 공집합이 아닌 이런 집합에서는 점을 하나씩 고르는 함수가 정해진다. 공간이 바나흐 공간이면 약*콤팩트라는 것과 유계인 약*닫힌집합이라는 것이 같다.
requires: [weak-and-weak-star-topology, locally-convex-topology, compactness-of-a-product-over-a-well-ordered-set, well-orderably-separable-space, norm-preserving-extension-theorem, normed-space, banach-space, three-principles-of-banach-spaces, extension-from-a-dense-subspace, sublinear-functional-and-seminorm, compact-space, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, homeomorphism, convex-set, space-of-bounded-operators, bounded-linear-operator, duals-of-lp-spaces, finitely-supported-and-null-functions, well-ordering-principle, hausdorff-space, closed-set, subspace-and-continuity]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.4.2.2 Banach-Alaoglu theorem: the topological form, Theorem 3.10 과 증명 (pp.68–69)"
    checked: original
    note: "쌍대공간의 닫힌 단위 공이 약*콤팩트라는 정리이다((1)). 출처는 모든 벡터에서의 값을 적어 원판의 곱에 넣고 티호노프 정리(같은 소절의 Theorem 3.9)를 쓴다. 이 항목은 정렬된 조밀한 집합의 벡터에서의 값만 적고 정렬된 첨자 위의 곱을 쓴다. 상이 닫힌집합이라는 것을 출처는 덧셈과 스칼라곱의 관계로, 이 항목은 일차결합의 부등식으로 보인다."
  - ref: ramesh-weak-topologies
    loc: "4절 Theorem 4.1 과 증명 (p.16)"
    checked: original
    note: "노름공간에 대한 (1)의 진술이고, 티호노프 정리로 증명한다."
  - ref: karagila-zornian-functional-analysis
    loc: "4.2절 Theorem 53과 각주 1 (p.24), Theorem 54 (p.25)"
    checked: original
    note: "출처는 선택 공리를 가정하고 정리를 적은 뒤, 가정 없는 일반 정리가 불 소 아이디얼 정리(BPI)와 동치임을 보인다. 각주 1 은 조밀한 부분집합처럼 생성하는 집합이 정렬될 수 있으면 선택 공리를 피할 수 있는 경우가 있다고 적는다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Normed/Module/WeakDual.lean:244 (isCompact_of_bounded_of_closed), 274 (isCompact_closedBall)"
    checked: original
    note: "유계인 약*닫힌집합이 약*콤팩트라는 것((3)의 (i))과 (1)의 형식 증명이다."
  - ref: acosta-babb-exploring-convexity
    loc: "Theorem 26 (p.10)"
    checked: original
    note: "(1)의 진술이 증명 없이 있다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 (2) (p.3)와 증명 (2) (p.4)"
    checked: original
    note: "가분 바나흐 공간에서의 (1)이다((5)). 범함수를 조밀한 열에서의 값으로 바꾸어 원판의 가산 곱에 넣고, 그 곱이 선택 없이 콤팩트라는 것을 쓴다. 조밀한 집합에서의 값만 적는 길이 이 항목과 같다."
  - ref: thill-normed-star-algebras
    loc: "§ 45. Reminder on Topology, (45.3), (45.4) Theorem (p.191)"
    checked: original
    note: "노름공간에 대한 (1)의 진술이 있고, 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 약\*위상과 약\*닫힌집합, 약\*콤팩트 집합은 [[weak-and-weak-star-topology|약위상과 약\*위상]], 정렬 가분과 정렬된 조밀한 집합은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $X$는 $\mathbb{K}$ 위의 정렬 가분 [[normed-space|노름공간]]이고
$$
B_{X'} = \{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le 1\}
$$
이다. 다음이 성립한다.

1. (닫힌 단위 공) $B_{X'}$은 약\*콤팩트이다.
2. (반노름에 눌린 범함수들) $p$가 $X$ 위의 [[sublinear-functional-and-seminorm|반노름]]이고 실수 $c \ge 0$이 모든 $x \in X$에서 $p(x) \le c\,\lVert x \rVert_X$를 만족하면, $\{\varphi \in X' : \text{모든 } x \in X \text{에서 } |\varphi(x)| \le p(x)\}$는 공집합이 아닌 약\*콤팩트 볼록집합이다.
3. (유계인 약\*닫힌집합)
   - (i) $X'$의 유계인 약\*닫힌집합은 모두 약\*콤팩트이다.
   - (ii) $X'$의 공집합이 아닌 유계 약\*닫힌집합 $E$마다 $E$의 원소를 하나씩 주는 함수가 있다. 이 함수는 $X$의 정렬된 조밀한 집합 하나로 정해진다.
4. (약\*콤팩트의 판정) $X$가 [[banach-space|바나흐 공간]]이면, $E \subseteq X'$이 약\*콤팩트인 것은 정확히 $E$가 유계인 약\*닫힌집합일 때이다.
5. (가분인 경우) $X$가 가분이면 (1)–(4)가 아무 가정 없이 성립한다.
:::

:::english
The dual $X'$, the weak-star topology, weak-star closed and weak-star compact sets, well-orderable separability and well-ordered dense sets are as in their entries. $X$ is a well-orderably separable normed space over $\mathbb{K}$ and
$$
B_{X'} = \{\varphi \in X' : \lVert \varphi \rVert_{\mathrm{op}} \le 1\}.
$$
The following hold.

1. (The closed unit ball) $B_{X'}$ is weak-star compact.
2. (Functionals dominated by a seminorm) If $p$ is a seminorm on $X$ and a real $c \ge 0$ satisfies $p(x) \le c\,\lVert x \rVert_X$ for all $x \in X$, then $\{\varphi \in X' : |\varphi(x)| \le p(x) \text{ for all } x \in X\}$ is a nonempty weak-star compact convex set.
3. (Bounded weak-star closed sets)
   - (i) Every bounded weak-star closed subset of $X'$ is weak-star compact.
   - (ii) There is a function assigning to each nonempty bounded weak-star closed subset $E$ of $X'$ an element of $E$. It is determined by one well-ordered dense set of $X$.
4. (Criterion for weak-star compactness) If $X$ is a Banach space, then $E \subseteq X'$ is weak-star compact if and only if $E$ is bounded and weak-star closed.
5. (The separable case) If $X$ is separable, (1)–(4) hold without further assumptions.
:::

## 직관

유계 범함수 하나를 표로 적는다고 생각해 봅시다. 벡터마다 한 칸을 두고 그 벡터에서의 값을 적습니다. 노름이 $1$ 이하인 범함수라면 벡터 $x$의 칸에는 절댓값이 $\lVert x \rVert_X$ 이하인 수만 들어갑니다. 칸 하나에 들어갈 수 있는 값의 범위가 모두 닫힌 원판이므로 표 전체의 집합은 콤팩트입니다. 약\*위상은 칸을 유한 개씩 비교하는 위상이므로 표의 위상과 꼭 맞습니다.

모든 벡터의 칸을 둘 필요는 없습니다. 범함수는 연속이므로 조밀한 집합의 벡터에서의 값만 알면 정해집니다. 정렬 가분이라는 가정은 칸들을 정렬된 순서로 늘어놓을 수 있게 해 줍니다.

표를 아무렇게나 채우면 범함수가 되지 않습니다. 그러나 범함수의 표라는 조건은 칸을 유한 개씩만 보는 부등식들로 적을 수 있고, 그런 조건은 극한에서 깨지지 않습니다. 그래서 범함수의 표 전체는 닫힌집합입니다.

무한차원에서 쌍대공간의 닫힌 단위 공은 노름의 위상으로는 콤팩트가 아닙니다. 이 정리는 위상을 약하게 바꾸는 값으로 콤팩트성을 되찾습니다.

## 증명

:::idea
범함수를 정렬된 조밀한 집합 $D$로 제한하여 $\mathbb{K}^D$에 넣는다. 상은 원판의 곱에 포함되는 닫힌집합이다.
:::

:::hint
함수 $z : D \to \mathbb{K}$가 노름이 $1$ 이하인 범함수의 제한이 되려면 $D$의 유한 개의 원소의 일차결합에서 어떤 부등식이 성립해야 하는가?
:::

:::hint
(4)에서는 약\*콤팩트 집합이 벡터마다 유계인 것을 먼저 보인다.
:::

:::proof
$(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하자.

**(1).** $\mathbb{K}^D$에 점마다 수렴하는 위상을 주고 $\theta : B_{X'} \to \mathbb{K}^D$를 $\theta(\varphi) = \varphi|_D$로 정하자. 범함수는 연속이고 $D$는 조밀하므로 $\theta$는 단사이다. 약\*위상과 약\*위상의 (8)의 (i)에 의해 $B_{X'}$의 약\*위상은 $d \in D$에서의 값 매기기들이 정하는 위상과 같고, 이 위상의 기본 근방은 $\mathbb{K}^D$의 기본 근방의 $\theta$에 의한 역상이다. 따라서 $\theta$는 $B_{X'}$에서 상 $\theta(B_{X'})$으로의 위상동형사상이다.

*상의 모양.* $L$을, 모든 $n \ge 1$과 $d_1, \dots, d_n \in D$, $a_1, \dots, a_n \in \mathbb{K}$에서
$$
\Bigl| \sum_{i=1}^{n} a_i z(d_i) \Bigr| \le \Bigl\lVert \sum_{i=1}^{n} a_i d_i \Bigr\rVert_X
$$
인 $z \in \mathbb{K}^D$ 전체라 하자. $\theta(B_{X'}) \subseteq L$은 분명하다. 거꾸로 $z \in L$이라 하자. $\sum_i a_i d_i = \sum_j b_j d'_j$이면 두 식의 차에 위의 부등식을 써서 $\sum_i a_i z(d_i) = \sum_j b_j z(d'_j)$이다. 따라서 $f(\sum_i a_i d_i) = \sum_i a_i z(d_i)$로 $\operatorname{span}_{\mathbb{K}} D$ 위의 선형범함수 $f$가 정해지고 $|f(u)| \le \lVert u \rVert_X$이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $f$는 노름이 $1$ 이하인 $\varphi \in X'$으로 연장되고 $\theta(\varphi) = z$이다. 곧 $\theta(B_{X'}) = L$이다.

*콤팩트성.* 부등식 하나하나는 $\mathbb{K}^D$의 닫힌집합을 정하므로 $L$은 닫힌집합이다. $n = 1$, $a_1 = 1$인 부등식에 의해 $L$은 $\{z \in \mathbb{K}^D : \text{모든 } d \in D \text{에서 } |z(d)| \le \lVert d \rVert_X\}$에 포함된다. [[compactness-of-a-product-over-a-well-ordered-set|정렬된 첨자 위의 곱의 콤팩트성]]의 (3)에 의해 이 집합은 콤팩트이고, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $L$도 콤팩트이다. 따라서 $B_{X'}$은 약\*콤팩트이다.

**(3).** (i) $E$가 유계인 약\*닫힌집합이면 $E \subseteq R\,B_{X'}$인 자연수 $R$가 있다. 반노름이 정하는 위상의 (1)의 (ii)에 의해 $\varphi$를 $R\varphi$로 보내는 사상은 약\*위상에서 위상동형사상이므로 $R\,B_{X'}$은 약\*콤팩트이고, 그 닫힌 부분집합 $E$도 그렇다.

(ii) $E \ne \emptyset$이라 하고 $R$를 $E \subseteq R\,B_{X'}$인 가장 작은 자연수라 하자. $\theta(R^{-1}E)$는 콤팩트이므로 하우스도르프 공간 $\mathbb{K}^D$의 닫힌집합이고([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)), (1)의 원판의 곱에 포함되는 공집합이 아닌 집합이다. 정렬된 첨자 위의 곱의 콤팩트성의 (3)의 함수가 주는 점을 $z$라 하고 $E$에 $R\,\theta^{-1}(z) \in E$를 대응시킨다.

**(2).** 이 집합은 $x \in X$마다 정한 약\*닫힌집합 $\{\varphi \in X' : |\varphi(x)| \le p(x)\}$들의 교집합이므로 약\*닫힌집합이고, 원소의 노름이 $c$ 이하이므로 유계이다. (3)의 (i)에 의해 약\*콤팩트이다. 영사상을 원소로 갖고, 절댓값의 삼각부등식에 의해 볼록이다.

**(4).** $E$가 유계인 약\*닫힌집합이면 (3)의 (i)이다. $E$가 약\*콤팩트라 하자. 약\*위상은 하우스도르프이므로 $E$는 약\*닫힌집합이다. $x \in X$이면 $\varphi$를 $|\varphi(x)|$로 보내는 함수는 약\*연속이므로 $E$에서 유계이다. 곧 $E \subseteq \mathscr{L}(X, \mathbb{K})$는 점마다 유계이고, [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (1)의 (i)에 의해 유계이다.

**(5).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다.
:::

## 예시와 반례

:::example[유계 수열을 범함수로 보기]
$X = \ell^1(\mathbb{N})$의 쌍대공간은 $\ell^\infty(\mathbb{N})$입니다. 유계집합에서 약\*위상은 자리마다의 수렴과 같습니다. (1)은 모든 항의 절댓값이 $1$ 이하인 수열 전체가 자리마다의 수렴의 위상에서 콤팩트라는 말이 됩니다. 노름의 위상으로는 그렇지 않습니다.
:::

:::example[절댓값의 합이 1 이하인 수열]
$X = \mathrm{c}_0(\mathbb{N})$이면 $X' = \ell^1(\mathbb{N})$입니다. 닫힌 단위 공은 약\*콤팩트입니다. 단위벡터의 수열 $e_n$은 $0$으로 약\*수렴합니다. 그래서 단위 구면은 약\*닫힌집합이 아니고 약\*콤팩트도 아닙니다.
:::

:::counterexample[완비가 아닌 공간의 (4)]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^\infty$의 노름을 주면 $X$는 가분이지만 완비가 아닙니다. $\varphi_n(x) = n\,x(n)$이라 하면 $x \in X$의 항은 유한 개를 빼고 $0$이므로 $(\varphi_n)$은 $0$으로 약\*수렴합니다. 그래서 $\{0\} \cup \{\varphi_n : n \in \mathbb{N}\}$은 약\*콤팩트입니다. 그러나 $\lVert \varphi_n \rVert_{\mathrm{op}} = n$이므로 유계가 아닙니다.
:::

:::counterexample[노름으로 닫힌 유계집합]
$\mathrm{c}_0(\mathbb{N})' = \ell^1(\mathbb{N})$에서 $E = \{e_n : n \in \mathbb{N}\}$은 유계이고 노름으로 닫힌집합입니다. 그러나 $0$으로 약\*수렴하는 수열을 품으면서 $0$을 원소로 갖지 않으므로 약\*콤팩트가 아닙니다. (3)에서 "약\*닫힌"을 "닫힌"으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$X$가 유한차원이면 (1)은 무엇을 말하는가?]
약\*위상이 노름의 위상이므로, 유한차원 공간 $X'$의 닫힌 단위 공이 콤팩트라는 이미 아는 사실입니다.
:::

:::check[증명에서 $D$가 정렬되어 있다는 것은 어디에 쓰이는가?]
원판의 곱이 콤팩트라는 데 쓰입니다. 그 정리의 증명은 $D$의 순서를 따라 자리마다 값을 정해 갑니다.
:::
