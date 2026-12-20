---
title: 범주의 동형
title_en: Isomorphism of Categories
aliases: [동형인 범주, 범주가 동형이다, 역함자, isomorphism of categories, isomorphic categories, inverse functor]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 서로 역인 두 함자가 있으면 그 함자를 범주의 동형이라 하고 두 범주가 동형이라 한다. 함자가 범주의 동형인 것은 정확히 대상과 사상에서의 두 함수가 전단사일 때이고, 또 정확히 충실하고 충만하며 대상에서 전단사일 때이다. 역함자는 하나뿐이고, 항등 함자와 합성과 역, 반대 범주로 옮기기에서 범주의 동형은 범주의 동형으로 간다. 모노이드가 정하는 범주 사이의 동형은 모노이드 동형사상이고, 준순서집합이 정하는 범주 사이의 동형은 역함수도 순서를 지키는 전단사이다.
requires: [function, injective-surjective-bijective, inverse-function, function-composition, category, isomorphism-in-a-category, opposite-and-product-category, functor, examples-of-functors, faithful-and-full-functor, small-categories-as-structures, monoid, preorder, group]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Exercises, 연습문제 1.2.23, p.26. 1.3절 Warning 1.3.16, p.34
    checked: original
    note: "출처 연습문제 1.2.23(p.26)은 두 범주가 'isomorphic as objects of CAT' 일 때 동형이라 하고 A ≅ B 로 쓴다. 이 사이트에는 범주 전체의 범주가 없으므로 이 항목은 서로 역인 두 함자로 직접 정의하고, 기호 ≅ 는 범주의 동형에 쓰지 않는다. 출처 Warning 1.3.16(p.34)은 기호 ≅ 를 대상의 동형과 범주의 동형에 함께 쓴다고 적는다. 출처 연습문제 1.2.23(a)는 군 G 를 대상이 하나인 범주로 보면 G^op 도 군으로 볼 수 있다고 하고, G^op 가 무엇인지와 G 가 G^op 와 동형임을 보이게 하며, (b)는 반대와 동형이 아닌 모노이드를 찾게 한다. 예시 '군이 정하는 범주와 그 반대 범주'는 (a)와 같은 대상이고, 반례 '반대 모노이드와 동형이 아닌 원소 셋의 모노이드'는 (b)의 답이 되는 예이다. (2), (3)의 판정은 출처 연습문제 1.2.23 의 정의에서 이 항목이 끌어낸 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 빈 범주는 [[category|범주]]의 것이고, 동형사상과 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 항등 함자 $1_{\mathscr{A}}$, 함자의 합성, 함자의 같음, $F_{A, A'}$, $F^{\mathrm{op}}$은 [[functor|함자]]의 것이고, 충실과 충만은 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이다. 함수의 역함수는 [[inverse-function|역함수]]의 것이다. 아래에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$는 범주이다.

**범주의 동형.** 함자 $F : \mathscr{A} \to \mathscr{B}$가 **범주의 동형**(isomorphism of categories)인 것은 정확히
$$
G \circ F = 1_{\mathscr{A}}, \qquad F \circ G = 1_{\mathscr{B}}
$$
인 함자 $G : \mathscr{B} \to \mathscr{A}$가 있을 때이다. 이런 $G$를 $F$의 **역함자**(inverse functor)라 한다. 범주의 동형 $\mathscr{A} \to \mathscr{B}$가 있을 때 $\mathscr{A}$와 $\mathscr{B}$는 **동형인 범주**라 하고 "$\mathscr{A}$와 $\mathscr{B}$는 동형이다"라고 쓴다. 이 말에는 기호를 두지 않는다.

다음이 성립한다.

1. (역함자의 유일성) $G$와 $G'$이 둘 다 $F : \mathscr{A} \to \mathscr{B}$의 역함자이면 $G = G'$이다. 범주의 동형 $F$의 하나뿐인 역함자를 $F^{-1}$로 쓴다.
2. (두 함수로 판정) 함자 $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형인 것은 정확히 $F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$와 $F_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 둘 다 전단사일 때이다. 이때 $F^{-1}$은 두 역함수의 순서쌍 $(F_{\mathrm{Ob}}^{-1}, F_{\mathrm{Mor}}^{-1})$이다.
3. (충실·충만으로 판정) 함자 $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형인 것은 정확히 $F$가 충실하고 충만하며 $F_{\mathrm{Ob}}$이 전단사일 때이다.
4. (항등, 역, 합성) $1_{\mathscr{A}}$는 범주의 동형이고 $(1_{\mathscr{A}})^{-1} = 1_{\mathscr{A}}$이다. $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형이면 $F^{-1}$도 범주의 동형이고 $(F^{-1})^{-1} = F$이다. $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{C}$가 범주의 동형이면 $G \circ F$도 범주의 동형이고
   $$
   (G \circ F)^{-1} = F^{-1} \circ G^{-1}
   $$
   이다. 따라서 $\mathscr{A}$는 $\mathscr{A}$와 동형이고, $\mathscr{A}$와 $\mathscr{B}$가 동형이면 $\mathscr{B}$와 $\mathscr{A}$가 동형이며, $\mathscr{A}$와 $\mathscr{B}$, $\mathscr{B}$와 $\mathscr{C}$가 동형이면 $\mathscr{A}$와 $\mathscr{C}$가 동형이다.
5. (동형사상과 동형인 대상) $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형이면, 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$에서 $F_{A, A'}$은 전단사이다. $f \in \operatorname{Mor}\mathscr{A}$가 동형사상인 것은 정확히 $F(f)$가 동형사상일 때이고, $A \cong A'$인 것은 정확히 $F(A) \cong F(A')$일 때이다.
6. (반대 범주) $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형이면 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$도 범주의 동형이고 $(F^{\mathrm{op}})^{-1} = (F^{-1})^{\mathrm{op}}$이다. 따라서 $\mathscr{A}$와 $\mathscr{B}$가 동형이면 $\mathscr{A}^{\mathrm{op}}$와 $\mathscr{B}^{\mathrm{op}}$가 동형이다.
7. (모노이드와 준순서가 정하는 범주) 아래의 $\mathscr{C}_M$, $\mathscr{C}_{\preceq}$, $F_\varphi$, $F_f$는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]와 [[examples-of-functors|함자의 예]]의 (5), (6)의 것이다.
   - (i) $M$, $N$이 모노이드이고 $\varphi : M \to N$이 모노이드 준동형이면, $F_\varphi$가 범주의 동형인 것은 정확히 $\varphi$가 모노이드 동형사상일 때이고, 이때 $(F_\varphi)^{-1} = F_{\varphi^{-1}}$이다. 따라서 $\mathscr{C}_M$과 $\mathscr{C}_N$이 동형인 것은 정확히 $M$에서 $N$으로의 모노이드 동형사상이 있을 때이다.
   - (ii) $(S, \preceq_1)$, $(T, \preceq_2)$가 준순서집합이고 $f : S \to T$가 순서를 지키는 함수이면, $F_f$가 범주의 동형인 것은 정확히 $f$가 전단사이고 역함수 $f^{-1}$도 순서를 지키는 함수일 때이다.
8. (빈 범주) 빈 범주와 동형인 범주는 빈 범주뿐이다.
:::

:::english
Categories, isomorphisms of objects and functors are those of the earlier items. A functor $F : \mathscr{A} \to \mathscr{B}$ is an **isomorphism of categories** if there is a functor $G : \mathscr{B} \to \mathscr{A}$, an **inverse functor**, with $G \circ F = 1_{\mathscr{A}}$ and $F \circ G = 1_{\mathscr{B}}$. Then $\mathscr{A}$ and $\mathscr{B}$ are called **isomorphic categories**; no symbol is used for this.

1. (Uniqueness) The inverse functor is unique; it is written $F^{-1}$.
2. (Criterion by two functions) $F$ is an isomorphism exactly when $F_{\mathrm{Ob}}$ and $F_{\mathrm{Mor}}$ are bijections, and then $F^{-1} = (F_{\mathrm{Ob}}^{-1}, F_{\mathrm{Mor}}^{-1})$.
3. (Criterion by fullness) $F$ is an isomorphism exactly when it is faithful, full and bijective on objects.
4. (Identities, inverses, composites) $1_{\mathscr{A}}$, $F^{-1}$ and $G \circ F$ are isomorphisms with $(G \circ F)^{-1} = F^{-1} \circ G^{-1}$; being isomorphic is reflexive, symmetric and transitive.
5. (Isomorphisms of objects) An isomorphism of categories is bijective on each hom-set, and $f$ is an isomorphism exactly when $F(f)$ is; $A \cong A'$ exactly when $F(A) \cong F(A')$.
6. (Opposites) $F^{\mathrm{op}}$ is an isomorphism with inverse $(F^{-1})^{\mathrm{op}}$.
7. (Monoids and preorders) $F_\varphi$ is an isomorphism exactly when the monoid homomorphism $\varphi$ is a monoid isomorphism, and then $(F_\varphi)^{-1} = F_{\varphi^{-1}}$; so $\mathscr{C}_M$ and $\mathscr{C}_N$ are isomorphic exactly when $M$ and $N$ are. $F_f$ is an isomorphism exactly when $f$ is a bijection whose inverse is order-preserving.
8. (Empty category) The only category isomorphic to the empty category is the empty category.
:::

## 직관

범주의 동형은 두 범주가 이름만 다를 뿐 똑같이 생겼다는 뜻입니다. 대상은 대상과, 사상은 사상과 하나씩 짝지어지고, 그 짝짓기가 정의역과 공역, 합성, 항등사상을 지킵니다((2)). 군의 동형사상이 군의 원소를 하나씩 짝지으며 곱을 지키는 것과 같은 모양이고, 실제로 모노이드가 정하는 범주 사이의 동형은 모노이드 동형사상입니다((7)의 (i)).

(2)에서 역함수의 순서쌍이 저절로 함자가 된다는 것이 쓸모 있습니다. 군의 동형사상의 역함수가 저절로 준동형인 것처럼, 범주의 동형을 보이려면 두 함수가 전단사인지만 보면 됩니다. (3)은 같은 것을 사상 집합마다 말한 것입니다. 사상 집합마다 전단사여도 대상에서 전단사가 아니면 범주의 동형이 아닙니다. 대상의 개수가 다를 수 있기 때문입니다.

:::remark[(1)–(4)의 증명]
(1) [[functor|함자]]의 (3)의 결합법칙과 항등법칙에 의해
$$
\begin{aligned}
G &= G \circ 1_{\mathscr{B}} = G \circ (F \circ G') \\
&= (G \circ F) \circ G' = 1_{\mathscr{A}} \circ G' = G'
\end{aligned}
$$
이다.

(2) $F$가 범주의 동형이고 $G = F^{-1}$이라 하자. 함자의 같음과 합성의 정의에 의해 $G_{\mathrm{Ob}} \circ F_{\mathrm{Ob}}$과 $F_{\mathrm{Ob}} \circ G_{\mathrm{Ob}}$은 항등함수이고 사상에서도 그렇다. [[inverse-function|역함수]]에 의해 $F_{\mathrm{Ob}}$과 $F_{\mathrm{Mor}}$은 전단사이고 그 역함수는 $G_{\mathrm{Ob}}$과 $G_{\mathrm{Mor}}$이다. 거꾸로 두 함수가 전단사라 하고 $G = (F_{\mathrm{Ob}}^{-1}, F_{\mathrm{Mor}}^{-1})$로 두자. $G$가 함자이면 $G \circ F$와 $F \circ G$의 두 함수가 항등함수이므로 $G \circ F = 1_{\mathscr{A}}$, $F \circ G = 1_{\mathscr{B}}$이고 $F$는 범주의 동형이다. $G$가 (F1)–(F3)을 만족함을 보인다. $h \in \operatorname{Mor}\mathscr{B}$이면 $h = F(f)$, $f = G(h)$이고 (F1)에 의해 $\operatorname{dom} h = F(\operatorname{dom} f)$이므로 $G(\operatorname{dom} h) = \operatorname{dom} f = \operatorname{dom} G(h)$이다. 공역도 같다. $(k, h)$가 $\mathscr{B}$에서 합성할 수 있고 $f = G(h)$, $g = G(k)$라 하자. $F(\operatorname{dom} g) = \operatorname{dom} k = \operatorname{cod} h = F(\operatorname{cod} f)$이고 $F_{\mathrm{Ob}}$이 단사이므로 $\operatorname{dom} g = \operatorname{cod} f$, 곧 $(g, f)$는 합성할 수 있다. (F2)에 의해 $F(g \circ f) = k \circ h$이므로 $G(k \circ h) = g \circ f = G(k) \circ G(h)$이다. $B \in \operatorname{Ob}\mathscr{B}$이고 $A = G(B)$이면 (F3)에 의해 $F(1_A) = 1_{F(A)} = 1_B$이므로 $G(1_B) = 1_A = 1_{G(B)}$이다.

(3) $F$가 범주의 동형이면 (2)에 의해 $F_{\mathrm{Ob}}$은 전단사이다. $F_{A, A'}$은 단사 $F_{\mathrm{Mor}}$을 $\mathscr{A}(A, A')$으로 제한한 것이므로 단사이다. $h \in \mathscr{B}(F(A), F(A'))$이면 $F_{\mathrm{Mor}}$이 전사이므로 $h = F(f)$인 $f$가 있고, (F1)에 의해 $F(\operatorname{dom} f) = \operatorname{dom} h = F(A)$이며 $F_{\mathrm{Ob}}$이 단사이므로 $\operatorname{dom} f = A$이다. 같은 방법으로 $\operatorname{cod} f = A'$이므로 $f \in \mathscr{A}(A, A')$이고 $F_{A, A'}$은 전사이다. 따라서 $F$는 충실하고 충만하다. 거꾸로 $F$가 충실하고 충만하며 $F_{\mathrm{Ob}}$이 전단사라 하자. [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (1)에 의해 $F_{\mathrm{Mor}}$은 단사이다. $h \in \operatorname{Mor}\mathscr{B}$이면 $F_{\mathrm{Ob}}$이 전사이므로 $\operatorname{dom} h = F(A)$, $\operatorname{cod} h = F(A')$인 $A$, $A'$이 있고, $F$가 충만하므로 $h = F(f)$인 $f \in \mathscr{A}(A, A')$이 있다. 따라서 $F_{\mathrm{Mor}}$은 전사이고, (2)에 의해 $F$는 범주의 동형이다.

(4) $1_{\mathscr{A}} \circ 1_{\mathscr{A}} = 1_{\mathscr{A}}$이므로 $1_{\mathscr{A}}$는 자기 자신의 역함자이다. 역함자의 정의는 $F$와 $F^{-1}$에 대해 대칭이므로 $F$는 $F^{-1}$의 역함자이다. [[functor|함자]]의 (3)의 결합법칙과 항등법칙에 의해
$$
\begin{aligned}
&(F^{-1} \circ G^{-1}) \circ (G \circ F) \\
&\quad = F^{-1} \circ (G^{-1} \circ G) \circ F \\
&\quad = F^{-1} \circ F = 1_{\mathscr{A}}
\end{aligned}
$$
이고 같은 방법으로 $(G \circ F) \circ (F^{-1} \circ G^{-1}) = 1_{\mathscr{C}}$이다. 마지막 문장은 앞의 세 문장이다.
:::

:::remark[(5)–(8)의 증명]
(5) (3)에 의해 $F$는 충실하고 충만하므로 $F_{A, A'}$은 전단사이다. 나머지는 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 (3)의 (i)과 (ii)이다.

(6) [[functor|함자]]의 (5)에 의해 $F^{\mathrm{op}}$과 $(F^{-1})^{\mathrm{op}}$은 함자이고 $(G \circ F)^{\mathrm{op}} = G^{\mathrm{op}} \circ F^{\mathrm{op}}$, $(1_{\mathscr{A}})^{\mathrm{op}} = 1_{\mathscr{A}^{\mathrm{op}}}$이다. 따라서
$$
\begin{aligned}
(F^{-1})^{\mathrm{op}} \circ F^{\mathrm{op}} &= (F^{-1} \circ F)^{\mathrm{op}} \\
&= (1_{\mathscr{A}})^{\mathrm{op}} = 1_{\mathscr{A}^{\mathrm{op}}}
\end{aligned}
$$
이고 같은 방법으로 $F^{\mathrm{op}} \circ (F^{-1})^{\mathrm{op}} = 1_{\mathscr{B}^{\mathrm{op}}}$이다.

(7) (i) $F_\varphi$의 대상의 함수 $\{e_M\} \to \{e_N\}$은 원소가 하나인 두 집합 사이의 함수이므로 전단사이고, 사상의 함수는 $\varphi$이다. (2)에 의해 $F_\varphi$가 범주의 동형인 것은 정확히 $\varphi$가 전단사, 곧 [[monoid|모노이드]]의 뜻에서 모노이드 동형사상일 때이다. 이때 같은 항목의 (4)에 의해 $\varphi^{-1}$은 모노이드 동형사상이고, (2)에 의해 $(F_\varphi)^{-1}$은 $e_N$을 $e_M$으로 보내는 함수와 $\varphi^{-1}$의 순서쌍, 곧 $F_{\varphi^{-1}}$이다. [[examples-of-functors|함자의 예]]의 (5)에 의해 함자 $\mathscr{C}_M \to \mathscr{C}_N$은 모두 어떤 $F_\varphi$이므로 마지막 문장이 나온다. (ii) $F_f$의 대상의 함수는 $f$이고 사상의 함수는 $(x, y)$를 $(f(x), f(y))$로 보낸다. $f$가 단사이면 사상의 함수도 단사이다. $f$가 전단사이고 $f^{-1}$이 순서를 지키면 $u \preceq_2 v$일 때 $f^{-1}(u) \preceq_1 f^{-1}(v)$이므로 $(u, v)$는 $(f^{-1}(u), f^{-1}(v))$의 값이고 사상의 함수는 전사이다. 거꾸로 $F_f$가 범주의 동형이면 (2)에 의해 $f$는 전단사이고, $u \preceq_2 v$이면 사상의 함수가 전사이므로 $(f(x), f(y)) = (u, v)$인 $x \preceq_1 y$가 있으며 $x = f^{-1}(u)$, $y = f^{-1}(v)$이다. 따라서 $f^{-1}$은 순서를 지킨다. (2)로 결론이 나온다.

(8) $F : \mathscr{A} \to \mathscr{B}$가 범주의 동형이고 둘 가운데 하나가 빈 범주이면 (2)에 의해 $F_{\mathrm{Ob}}$이 전단사이므로 다른 하나의 대상의 집합도 공집합이고, [[category|범주]]의 (5)에 의해 빈 범주이다.
:::

## 예시와 반례

:::example[군이 정하는 범주와 그 반대 범주]
$(G, \ast)$가 군이면 [[opposite-and-product-category|반대 범주와 곱 범주]]의 (8)에 의해 $(\mathscr{C}_G)^{\mathrm{op}} = \mathscr{C}_{G^{\mathrm{op}}}$이고, $G^{\mathrm{op}}$의 곱은 $a \ast^{\mathrm{op}} b = b \ast a$입니다. 역원을 대응시키는 함수 $\varphi(a) = a^{-1}$은 $G$에서 $G^{\mathrm{op}}$으로의 모노이드 동형사상입니다. [[monoid|모노이드]]의 (1)과 (5)의 (i), (iii)에 의해 군의 원소는 모두 가역원이고 $(a \ast b)^{-1} = b^{-1} \ast a^{-1}$이므로 $\varphi(a \ast b) = b^{-1} \ast a^{-1} = \varphi(a) \ast^{\mathrm{op}} \varphi(b)$이고, $\varphi(e) = e$이며, $(a^{-1})^{-1} = a$이므로 $\varphi$는 자기 자신이 역함수인 전단사입니다. (7)의 (i)에 의해 $F_\varphi : \mathscr{C}_G \to (\mathscr{C}_G)^{\mathrm{op}}$은 범주의 동형입니다. 군이 정하는 범주는 언제나 자기 반대 범주와 동형입니다.
:::

:::counterexample[반대 모노이드와 동형이 아닌 원소 셋의 모노이드]
$M = \{e, a, b\}$($e$, $a$, $b$는 서로 다르다) 위에 $e \ast y = y$, 그리고 $x \in \{a, b\}$이면 $x \ast y = x$로 연산을 정합니다. 결합법칙은 $x = e$이면 양쪽이 $y \ast z$이고, $x \in \{a, b\}$이면 양쪽이 $x$이므로 성립합니다. $e$는 항등원입니다($y \ast e = y$는 $y = e$이면 $e$, $y \in \{a, b\}$이면 정의에서 나옵니다). 그래서 $(M, \ast)$는 모노이드이고, $M^{\mathrm{op}}$에서는 $x \in \{a, b\}$일 때 $y \ast^{\mathrm{op}} x = x \ast y = x$입니다.

모노이드 동형사상 $\varphi : M \to M^{\mathrm{op}}$이 있다고 합시다. $\varphi(e) = e$이고 $\varphi$는 전단사이므로 $\varphi(a), \varphi(b) \in \{a, b\}$입니다. 그러면
$$
\begin{aligned}
\varphi(a) &= \varphi(a \ast b) = \varphi(a) \ast^{\mathrm{op}} \varphi(b) \\
&= \varphi(b) \ast \varphi(a) = \varphi(b)
\end{aligned}
$$
이므로 $\varphi$가 단사라는 것과 어긋납니다. 따라서 그런 $\varphi$는 없고, (7)의 (i)에 의해 $\mathscr{C}_M$과 $(\mathscr{C}_M)^{\mathrm{op}} = \mathscr{C}_{M^{\mathrm{op}}}$은 동형이 아닙니다. 위 예시처럼 군에서는 이런 일이 없습니다.
:::

## 확인 질문

:::check[F : 𝒜 → ℬ 가 범주의 동형이고 G : ℬ → 𝒜 가 G ∘ F = 1_𝒜 를 만족하는 함자이면 G = F⁻¹ 인가?]
그렇습니다. [[functor|함자]]의 (3)에 의해 $G = G \circ (F \circ F^{-1}) = (G \circ F) \circ F^{-1} = 1_{\mathscr{A}} \circ F^{-1} = F^{-1}$입니다. 한쪽 등식만으로 역함자가 정해지는 것은 $F$가 범주의 동형이라는 것을 이미 알기 때문입니다.
:::

:::check[{0, 1} 위의 이산 범주에서 정수의 ≤ 를 {0, 1} 로 제한한 준순서가 정하는 범주로, 대상을 그대로 보내는 함자는 범주의 동형인가?]
아닙니다. 이 함자는 [[examples-of-functors|함자의 예]]의 (6)의 $F_f$이고 $f$는 $\{0, 1\}$의 항등함수입니다. $f$는 전단사이고 $F_f$는 충실하지만, $0 \le 1$인데 이산 범주에서는 $(0, 1)$이 사상이 아니므로 $f^{-1}$이 순서를 지키지 않습니다. (7)의 (ii)에 의해 범주의 동형이 아닙니다. (3)으로 보면 충만하지 않은 것입니다.
:::
