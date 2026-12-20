---
title: 집합·군·위상공간의 범주의 동형사상
title_en: Isomorphisms in Categories of Sets, Groups and Spaces
aliases: [집합의 범주의 동형사상, 군의 범주의 동형사상, 위상공간의 범주의 동형사상, isomorphisms in Set, isomorphisms in Grp, isomorphisms in Top]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
proof: full
summary: 바탕 집합과 함수로 만든 범주에서 사상 (S, T, f) 가 동형사상이면 f 는 전단사이고 역사상은 (T, S, f⁻¹) 이다. 그래서 집합의 범주의 동형사상은 전단사, 모노이드·군·가군의 범주의 동형사상은 그 동형사상, 환·체의 범주의 동형사상은 환 동형사상, 위상공간의 범주의 동형사상은 위상동형사상이다. 연속인 전단사가 동형사상이 아닌 예를 든다.
requires: [function, injective-surjective-bijective, function-composition, composition-is-associative, inverse-function, bijective-iff-inverse-is-a-function, injections-and-surjections-compared, equal-cardinality, binary-operation, category, isomorphism-in-a-category, monoid, categories-of-structures, group-isomorphism, ring-homomorphism, module-homomorphism, topology-examples, continuous-map, homeomorphism]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Examples 1.1.5–1.1.7, p.12
    checked: original
    note: "출처 Example 1.1.5 는 Set 의 동형사상이 정확히 전단사라 하고, 이것이 'not quite a logical triviality' 로서 함수가 양쪽 역함수를 갖는 것이 정확히 단사이고 전사일 때라는 주장과 같다고 적는다. 이 항목의 (1)과 (2)가 그 내용이다. 출처 Example 1.1.6 은 Grp 의 동형사상이 군의 동형사상이고, 그것을 보이려면 전단사인 준동형의 역함수가 준동형임을 보여야 한다고 하며, Ring 도 같다고 적는다. 이 항목의 (3)과 (4)가 그것이고, 역함수가 준동형이라는 것은 이 사이트의 group-isomorphism (1), ring-homomorphism (6)(iii)을 인용한다. 출처 Example 1.1.7 은 Top 의 동형사상이 위상동형사상이고, Grp 나 Ring 과 달리 Top 에서는 전단사가 동형사상이 아닐 수 있다며 연속인 전단사 [0, 1) → {z ∈ ℂ : |z| = 1}, t ↦ e^{2πit} 를 든다. 이 항목의 (5)가 앞 문장이고, 반례 '이산위상에서 밀착위상으로 가는 항등함수'는 출처의 그 예와 같은 결론(연속인 전단사이지만 동형사상이 아니다)을 원소가 둘인 공간으로 보인다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 동형사상, 역사상, $\cong$는 [[category|범주]]와 [[isomorphism-in-a-category|범주의 동형사상]]의 것이고, 세쌍 $(S, T, f)$, 바탕 집합 $\beta$, $(\mathcal{O}, \beta, H)$가 정하는 범주, $\mathbf{Set}_{\mathfrak{U}}$ 등 열 범주는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 전단사, 역함수 $f^{-1}$, $|A| = |B|$는 [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[equal-cardinality|크기가 같다]]의 것이다. 아래에서 $\mathfrak{U}$는 집합이다.

1. (일반 구성) $(\mathcal{O}, \beta, H)$가 정하는 범주에서 $(S, T, f) \in H$라 하자.
   - (i) $(S, T, f)$가 동형사상이면 $f : \beta(S) \to \beta(T)$는 전단사이고, 그 역사상은 $(T, S, f^{-1})$이다.
   - (ii) $(S, T, f)$가 동형사상인 것은 정확히 $f : \beta(S) \to \beta(T)$가 전단사이고 $(T, S, f^{-1}) \in H$일 때이다.
2. (집합) $\mathbf{Set}_{\mathfrak{U}}$에서 $(A, B, f)$가 동형사상인 것은 정확히 $f : A \to B$가 전단사일 때이다. 따라서 $\mathbf{Set}_{\mathfrak{U}}$에서 $A \cong B$인 것은 정확히 $|A| = |B|$일 때이다.
3. (모노이드, 군, 가군)
   - (i) $\mathbf{Mon}_{\mathfrak{U}}$에서 $(M, N, \varphi)$가 동형사상인 것은 정확히 $\varphi$가 [[monoid|모노이드]] 동형사상일 때이다.
   - (ii) $\mathbf{Grp}_{\mathfrak{U}}$와 $\mathbf{Ab}_{\mathfrak{U}}$에서 $(G, G', \varphi)$가 동형사상인 것은 정확히 $\varphi$가 [[group-isomorphism|군 동형사상]]일 때이다. 따라서 두 대상이 이 범주에서 동형인 것은 정확히 군으로 동형일 때이다.
   - (iii) $\mathbf{Mod}_{R, \mathfrak{U}}$에서 $(M, M', \varphi)$가 동형사상인 것은 정확히 $\varphi$가 [[module-homomorphism|가군 준동형]]의 뜻에서 동형사상일 때이다. 따라서 두 대상이 이 범주에서 동형인 것은 정확히 $R$-가군으로 동형일 때이다.
4. (환과 체) $(R, +, \cdot)$와 $(R', +', \cdot')$이 곱셈의 항등원 $1$, $1'$을 갖는 환이고 $\varphi : R \to R'$이 전단사인 [[ring-homomorphism|환 준동형]]이면 $\varphi(1) = 1'$이다. 따라서 $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$, $\mathbf{Field}_{\mathfrak{U}}$에서 $(R, R', \varphi)$가 동형사상인 것은 정확히 $\varphi$가 환 동형사상일 때이고, 두 대상이 이 범주에서 동형인 것은 정확히 환으로서 동형일 때이다.
5. (위상공간) $\mathbf{Top}_{\mathfrak{U}}$에서 $((X, \mathcal{T}_X), (Y, \mathcal{T}_Y), f)$가 동형사상인 것은 정확히 $f$가 [[homeomorphism|위상동형사상]]일 때이다. 따라서 두 대상이 이 범주에서 동형인 것은 정확히 위상동형일 때이다. $\mathbf{Top}_{*, \mathfrak{U}}$에서 사상 $f$가 동형사상인 것은 정확히 $f$가 위상동형사상일 때이다.
:::

:::english
Categories, isomorphisms, inverses and $\cong$ are those of the items on categories and on isomorphisms in a category; triples $(S, T, f)$, underlying sets $\beta$, the category determined by $(\mathcal{O}, \beta, H)$, and the ten categories $\mathbf{Set}_{\mathfrak{U}}$ etc. are those of the item on categories of sets, groups and spaces. Below, $\mathfrak{U}$ is a set.

1. (The general construction) Let $(S, T, f) \in H$ in the category determined by $(\mathcal{O}, \beta, H)$.
   - (i) If $(S, T, f)$ is an isomorphism, then $f : \beta(S) \to \beta(T)$ is a bijection and the inverse of $(S, T, f)$ is $(T, S, f^{-1})$.
   - (ii) $(S, T, f)$ is an isomorphism if and only if $f : \beta(S) \to \beta(T)$ is a bijection and $(T, S, f^{-1}) \in H$.
2. (Sets) In $\mathbf{Set}_{\mathfrak{U}}$, $(A, B, f)$ is an isomorphism if and only if $f : A \to B$ is a bijection. Hence $A \cong B$ in $\mathbf{Set}_{\mathfrak{U}}$ if and only if $|A| = |B|$.
3. (Monoids, groups, modules)
   - (i) In $\mathbf{Mon}_{\mathfrak{U}}$, $(M, N, \varphi)$ is an isomorphism if and only if $\varphi$ is a monoid isomorphism.
   - (ii) In $\mathbf{Grp}_{\mathfrak{U}}$ and $\mathbf{Ab}_{\mathfrak{U}}$, $(G, G', \varphi)$ is an isomorphism if and only if $\varphi$ is a group isomorphism. Hence two objects are isomorphic in these categories if and only if they are isomorphic as groups.
   - (iii) In $\mathbf{Mod}_{R, \mathfrak{U}}$, $(M, M', \varphi)$ is an isomorphism if and only if $\varphi$ is an isomorphism of $R$-modules. Hence two objects are isomorphic in this category if and only if they are isomorphic as $R$-modules.
4. (Rings and fields) If $(R, +, \cdot)$ and $(R', +', \cdot')$ are rings with multiplicative identities $1$, $1'$ and $\varphi : R \to R'$ is a bijective ring homomorphism, then $\varphi(1) = 1'$. Hence in $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{CRing}_{\mathfrak{U}}$ and $\mathbf{Field}_{\mathfrak{U}}$, $(R, R', \varphi)$ is an isomorphism if and only if $\varphi$ is a ring isomorphism, and two objects are isomorphic in these categories if and only if they are isomorphic as rings.
5. (Spaces) In $\mathbf{Top}_{\mathfrak{U}}$, $((X, \mathcal{T}_X), (Y, \mathcal{T}_Y), f)$ is an isomorphism if and only if $f$ is a homeomorphism. Hence two objects are isomorphic in this category if and only if they are homeomorphic. In $\mathbf{Top}_{*, \mathfrak{U}}$, a morphism $f$ is an isomorphism if and only if $f$ is a homeomorphism.
:::

## 직관

범주의 동형사상은 "되돌릴 수 있는 사상"으로 정의되었고, 그 정의는 사상이 함수인지 묻지 않습니다. 이 항목은 사상이 함수에서 온 범주에서 그 정의가 익숙한 동형과 같은 말이라는 것을 확인합니다.

확인할 것은 두 가지입니다. 먼저 사상 $(S, T, f)$가 범주 안에서 역사상 $(T, S, g)$를 가지면 $g \circ f$와 $f \circ g$가 항등함수이므로 $f$는 전단사이고 $g$는 역함수입니다((1)의 (i)). 이것은 사상의 조건과 상관없이 늘 성립합니다. 다음으로 거꾸로 가는 방향에서는, $f$가 전단사일 때 역함수 $f^{-1}$이 다시 그 범주의 사상인지를 보아야 합니다((1)의 (ii)). 집합에서는 조건이 없으니 저절로 되고, 모노이드·군·환·가군에서는 "전단사인 준동형의 역함수는 준동형이다"라는 각 분야의 정리가 그 일을 합니다.

위상공간에서는 이 둘째 단계가 깨질 수 있습니다. 연속인 전단사의 역함수가 연속이 아닐 수 있기 때문입니다(아래 반례). 그래서 $\mathbf{Top}_{\mathfrak{U}}$의 동형사상은 "연속인 전단사"가 아니라 "역함수도 연속인 전단사", 곧 위상동형사상입니다.

환의 범주에서 사상은 곱셈의 항등원을 지켜야 하지만, 전단사인 환 준동형은 그것을 저절로 지킵니다((4)). 그래서 환 동형사상이라는 말에 따로 조건을 붙이지 않아도 됩니다.

## 증명

:::idea
범주 안의 역사상 $(T, S, g)$는 합성의 정의에 의해 $g \circ f$와 $f \circ g$를 항등함수로 만들므로 $f$는 전단사이고 $g = f^{-1}$이다. 거꾸로는 $f^{-1}$이 그 범주의 사상인지만 보면 되고, 각 분야의 "전단사인 준동형의 역함수는 준동형이다"가 그것을 준다. 환에서는 전단사인 환 준동형이 곱셈의 항등원을 저절로 지킨다.
:::

:::hint
$(S, T, f) \circ (T, S, g)$와 $(T, S, g) \circ (S, T, f)$를 세쌍으로 계산해 항등사상과 비교하십시오. 함수 $g \circ f$가 항등함수이면 $f$는 단사입니까, 전사입니까?
:::

:::proof
**(1)과 (2).** (1)의 (i): 역사상은 $(T, S)$를 앞 두 성분으로 갖는 $H$의 원소이므로 $(T, S, g)$ 꼴이고, (H1)에 의해 $g : \beta(T) \to \beta(S)$는 함수이다. [[categories-of-structures|집합·군·위상공간의 범주]]의 합성과 항등사상의 정의에 의해
$$
\begin{aligned}
(S, S, g \circ f) &= (S, S, i_{\beta(S)}), \\
(T, T, f \circ g) &= (T, T, i_{\beta(T)})
\end{aligned}
$$
이므로 $g \circ f = i_{\beta(S)}$이고 $f \circ g = i_{\beta(T)}$이다. [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (3)을 첫째 등식에 쓰면 $f$는 단사이고, 둘째 등식에 쓰면 $f$는 전사이다. 따라서 $f$는 전단사이고, [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $f^{-1} : \beta(T) \to \beta(S)$가 있다. [[composition-is-associative|합성의 결합법칙]]에 의해 $g = g \circ (f \circ f^{-1}) = (g \circ f) \circ f^{-1} = f^{-1}$이다.

(1)의 (ii): 앞 방향은 (i)이다. 거꾸로 $f$가 전단사이고 $(T, S, f^{-1}) \in H$이면, [[inverse-function|역함수]]의 두 등식 $f^{-1} \circ f = i_{\beta(S)}$, $f \circ f^{-1} = i_{\beta(T)}$에 의해 $(T, S, f^{-1}) \circ (S, T, f) = 1_S$이고 $(S, T, f) \circ (T, S, f^{-1}) = 1_T$이다.

(2): $\mathbf{Set}_{\mathfrak{U}}$의 사상에는 조건이 없으므로, $f : A \to B$가 전단사이면 $f^{-1} \subseteq B \times A \subseteq \mathfrak{U} \times \mathfrak{U}$인 함수 $f^{-1} : B \to A$에 대하여 $(B, A, f^{-1})$은 사상이다. (1)의 (ii)에 의해 앞 문장이 나온다. $A \cong B$는 $A$에서 $B$로의 동형사상이 있다는 것이고, 이것은 $A$에서 $B$로의 전단사가 있다는 것, 곧 [[equal-cardinality|크기가 같다]]의 $|A| = |B|$이다.

**(3)–(5).** 각 경우에 (1)을 쓴다. 동형사상이면 (1)의 (i)에 의해 $\varphi$는 전단사이고 그 범주의 사상이므로 준동형(연속함수)이다. 거꾸로는 $\varphi^{-1}$이 그 범주의 사상인지만 보이면 된다.

(3) (i) [[monoid|모노이드]]의 (4)에 의해 모노이드 동형사상의 역함수는 모노이드 동형사상이다. (ii) [[group-isomorphism|군 동형사상]]의 (1)에 의해 군 동형사상의 역함수는 군 동형사상이다. (iii) [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $R$-가군의 동형사상의 역함수는 $R$-준동형이다. 동형인 두 대상 사이에는 동형사상인 사상이 있고, 그 사상의 함수가 각 분야의 동형사상이며, 거꾸로도 같으므로 뒤 문장들이 나온다.

(4) $b \in R'$이면 $\varphi$가 전사이므로 $b = \varphi(a)$인 $a \in R$가 있고, $\varphi(1) \cdot' b = \varphi(1 \cdot a) = b$, $b \cdot' \varphi(1) = \varphi(a \cdot 1) = b$이다. 따라서 $\varphi(1)$은 $\cdot'$의 항등원이고, [[binary-operation|이항연산]]의 (1)에 의해 $\varphi(1) = 1'$이다. 이제 $\varphi$가 환 동형사상이면 [[ring-homomorphism|환 준동형]]의 (6)의 (iii)에 의해 $\varphi^{-1}$은 환 동형사상이고, 앞의 사실을 $\varphi^{-1}$에 쓰면 $\varphi^{-1}(1') = 1$이다. 따라서 $(R', R, \varphi^{-1})$은 세 범주 각각의 사상이다(체와 가환환의 범주의 사상의 조건도 같다). 앞 사실에 의해 환 동형사상은 그 자체로 이 범주들의 사상이므로 뒤 문장이 나온다.

(5) $f$가 동형사상이면 (1)의 (i)에 의해 $f$는 전단사이고 연속이며, 역사상 $((Y, \mathcal{T}_Y), (X, \mathcal{T}_X), f^{-1})$이 사상이므로 $f^{-1}$도 연속이다. 따라서 $f$는 [[homeomorphism|위상동형사상]]이다. 거꾸로 $f$가 위상동형사상이면 $f^{-1}$은 연속이므로 $((Y, \mathcal{T}_Y), (X, \mathcal{T}_X), f^{-1})$은 사상이고, (1)의 (ii)에 의해 동형사상이다. $\mathbf{Top}_{*, \mathfrak{U}}$에서는 $f(x_0) = y_0$이면 $f^{-1}(y_0) = x_0$이므로 같은 논증이 그대로 된다.
:::

## 예시와 반례

:::example[원소가 둘인 𝔘 의 집합 범주의 동형사상]
$\mathfrak{U} = \{0, 1\}$이면 [[categories-of-structures|집합·군·위상공간의 범주]]의 예시처럼 $\mathbf{Set}_{\mathfrak{U}}$의 사상은 $18$개입니다. (2)에 의해 그 가운데 동형사상은 전단사인 것이고, $(\emptyset, \emptyset, \emptyset)$ 하나, 원소 하나인 두 집합 사이의 네 개, $\{0, 1\}$에서 $\{0, 1\}$로의 두 개(항등함수와 $0$, $1$을 맞바꾸는 함수)로 모두 $7$개입니다. 대상은 동형으로 $\{\emptyset\}$, $\{\{0\}, \{1\}\}$, $\{\{0, 1\}\}$의 세 묶음으로 나뉩니다. $\{0\}$과 $\{1\}$은 동형이지만 같은 대상이 아닙니다.
:::

:::example[정수의 덧셈군의 두 자기 사상]
$\mathbb{Z} \subseteq \mathfrak{U}$이면 $(\mathbb{Z}, +)$는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상입니다. 모든 정수 $n$에서 $\varphi(n) = -n$인 함수는 준동형이고 전단사이므로 (3)의 (ii)에 의해 동형사상이며, $\varphi \circ \varphi = i_{\mathbb{Z}}$이므로 역사상은 자기 자신입니다. 모든 정수 $n$에서 $\psi(n) = 2n$인 함수는 준동형이지만 $1$이 그 값이 아니므로 전사가 아니고, (1)의 (i)에 의해 동형사상이 아닙니다.
:::

:::counterexample[이산위상에서 밀착위상으로 가는 항등함수]
$X = \{0, 1\} \subseteq \mathfrak{U}$라 하고, $X$에 [[topology-examples|이산위상]] $\mathscr{P}(X)$를 준 공간과 밀착위상 $\{\emptyset, X\}$를 준 공간을 생각합니다. 항등함수 $i_X : (X, \mathscr{P}(X)) \to (X, \{\emptyset, X\})$는 [[continuous-map|연속함수]]의 (3)에 의해 연속이고 전단사이므로 $\mathbf{Top}_{\mathfrak{U}}$의 사상입니다. 그러나 역함수 $i_X : (X, \{\emptyset, X\}) \to (X, \mathscr{P}(X))$는 연속이 아닙니다. $\{0\}$은 이산위상에서 열린집합인데 그 역상 $\{0\}$은 밀착위상의 원소가 아니기 때문입니다. 따라서 (5)에 의해 이 사상은 동형사상이 아닙니다. 두 대상의 바탕 집합은 같지만, $\mathbf{Top}_{\mathfrak{U}}$에서 연속인 전단사는 동형사상이 아닐 수 있습니다.
:::

## 확인 질문

:::check[Set_𝔘 에서 사상 ({0}, {0, 1}, {(0, 0)}) 은 동형사상인가?]
아닙니다. 함수 $\{(0, 0)\} : \{0\} \to \{0, 1\}$은 $1$을 값으로 갖지 않으므로 전사가 아니고, (2)에 의해 동형사상이 아닙니다. 같은 집합 $\{(0, 0)\}$을 공역 $\{0\}$으로 둔 사상 $(\{0\}, \{0\}, \{(0, 0)\})$은 항등사상이므로 동형사상입니다.
:::

:::check[환의 범주의 동형사상인지 확인할 때 φ(1) = 1 을 따로 확인해야 하는가?]
아닙니다. 곱셈의 항등원을 갖는 두 환 사이의 전단사인 환 준동형은 (4)에 의해 언제나 $\varphi(1) = 1'$을 만족합니다. 전단사가 아닌 환 준동형에서는 따로 확인해야 합니다. 예를 들어 $R'$이 영환이 아니면 영 준동형 $R \to R'$은 $1$을 $0 \ne 1'$으로 보냅니다.
:::
