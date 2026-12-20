---
title: 충실한 함자와 충만한 함자
title_en: Faithful and Full Functors
aliases: [충실한 함자, 충만한 함자, 충실하고 충만한 함자, faithful functor, full functor, fully faithful functor, full and faithful functor]
kind: definition
field: category-theory
msc: ["18A05", "18A22"]
level: undergrad
summary: 함자가 충실하다는 것은 대상의 쌍마다 사상 집합 사이의 함수가 단사라는 것이고, 충만하다는 것은 그 함수가 전사라는 것이다. 충실한 함자도 서로 다른 사상 집합의 두 사상은 같은 사상으로 보낼 수 있다. 충실함과 충만함은 함자의 합성과 반대 범주로 옮기기에서 어떻게 움직이는지, 충실하고 충만한 함자는 동형사상과 동형인 대상을 되돌린다는 것, 충실한 함자는 모노사상과 에피사상을 되돌린다는 것을 보이고, 망각 함자, 모노이드 준동형, 순서를 지키는 함수가 주는 함자에서 판정한다.
requires: [function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, function-composition, inverse-function, category, isomorphism-in-a-category, monomorphism-and-epimorphism, opposite-and-product-category, functor, examples-of-functors, functors-preserve-isomorphisms, categories-of-structures, small-categories-as-structures, monoid, preorder, group, group-homomorphism]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Definition 1.2.16 과 Warning 1.2.17, p.25, 연습문제 1.2.27, 1.2.28, p.27. Definition 1.2.18 뒤 문단, p.25. (3)은 4.3절 Consequences of the Yoneda lemma, Lemma 4.3.8, p.103, 연습문제 4.3.15, p.106
    checked: original
    note: "정의는 출처 Definition 1.2.16(p.25)의 것이다. 출처는 A, A′ 마다의 함수 A(A, A′) → B(F(A), F(A′)) 가 단사(전사)일 때 충실(충만)하다고 한다. 출처 Warning 1.2.17(p.25)은 충실함이 'if f1 and f2 are distinct maps in A then F(f1) ≠ F(f2)' 라는 뜻이 아니라고 하고 연습문제 1.2.27(p.27)로 그런 예를 찾게 한다. (1)이 그 관계를 F_Ob 의 단사로 적은 것이다. 출처 연습문제 1.2.28(a)(p.27)는 이 절의 함자의 예 가운데 어느 것이 충실하고 어느 것이 충만한지 묻는다. (6)의 (i)–(iv)가 그 판정과 같은 발상이다. 출처 연습문제 1.2.28(b)(p.27)는 충실하고 충만한 것, 충만하지만 충실하지 않은 것, 충실하지만 충만하지 않은 것, 둘 다 아닌 것의 예를 하나씩 적게 한다. 출처 Lemma 4.3.8(p.103)은 충실하고 충만한 함자 J 에 대하여 (a) f 가 동형사상인 것이 정확히 J(f) 가 동형사상일 때이고 (c) J(A) ≅ J(A′) 인 것이 정확히 A ≅ A′ 일 때라고 진술하며, 증명을 연습문제 4.3.15(p.106)로 돌린다. 이 항목의 (3)(i)이 (a)이고 (3)(ii)가 (c)이다. 출처 Definition 1.2.18 뒤 문단(p.25)은 부분범주의 포함 함자가 'automatically faithful' 이라 한다. 예시 '모노이드 준동형으로 본 네 가지 경우'는 출처 연습문제 1.2.28(b)의 네 경우를 하나씩 든 것이고, 예시 '충실하지만 서로 다른 두 사상을 같은 사상으로 보내는 함자'는 출처 연습문제 1.2.27 의 답이 되는 예이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
함자, 함자의 합성, $F^{\mathrm{op}}$, 사상 집합 사이의 함수 $F_{A, A'} : \mathscr{A}(A, A') \to \mathscr{B}(F(A), F(A'))$는 [[functor|함자]]의 것이고, 동형사상, 역사상, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 모노사상과 에피사상은 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 것이다. 단사와 전사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 아래에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$는 함자이다.

**충실한 함자와 충만한 함자.** 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$에서 $F_{A, A'}$이 단사일 때 $F$를 **충실한 함자**(faithful functor)라 하고, 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$에서 $F_{A, A'}$이 전사일 때 $F$를 **충만한 함자**(full functor)라 한다. 둘 다일 때 **충실하고 충만한 함자**(full and faithful functor)라 한다. 곧 $F$가 충실한 것은 정확히 같은 사상 집합 $\mathscr{A}(A, A')$의 두 사상 $f_1$, $f_2$가 $F(f_1) = F(f_2)$이면 $f_1 = f_2$일 때이고, 충만한 것은 정확히 모든 $h \in \mathscr{B}(F(A), F(A'))$에 대하여 $F(f) = h$인 $f \in \mathscr{A}(A, A')$이 있을 때이다.

다음이 성립한다.

1. (사상 전체에서의 단사) $F_{\mathrm{Mor}}$이 단사이면 $F$는 충실하다. $F$가 충실하고 $F_{\mathrm{Ob}}$이 단사이면 $F_{\mathrm{Mor}}$은 단사이다.
2. (합성) $G : \mathscr{B} \to \mathscr{C}$가 함자라 하자.
   - (i) 항등 함자 $1_{\mathscr{A}}$는 충실하고 충만하다.
   - (ii) $F$와 $G$가 충실하면 $G \circ F$는 충실하다. $F$와 $G$가 충만하면 $G \circ F$는 충만하다.
   - (iii) $G \circ F$가 충실하면 $F$는 충실하다.
   - (iv) $G \circ F$가 충만하고 $G$가 충실하면 $F$는 충만하다.
3. (동형을 되돌린다) $F$가 충실하고 충만하며 $A, A' \in \operatorname{Ob}\mathscr{A}$라 하자.
   - (i) $f \in \mathscr{A}(A, A')$이 동형사상인 것은 정확히 $F(f)$가 동형사상일 때이다.
   - (ii) $\mathscr{A}$에서 $A \cong A'$인 것은 정확히 $\mathscr{B}$에서 $F(A) \cong F(A')$일 때이다.
4. (모노사상과 에피사상을 되돌린다) $F$가 충실하고 $f \in \operatorname{Mor}\mathscr{A}$라 하자. $F(f)$가 모노사상이면 $f$는 모노사상이고, $F(f)$가 에피사상이면 $f$는 에피사상이다.
5. (반대 범주) $F$가 충실한 것은 정확히 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$이 충실할 때이고, $F$가 충만한 것은 정확히 $F^{\mathrm{op}}$이 충만할 때이다.
6. (판정) [[examples-of-functors|함자의 예]]의 함자에 대하여 다음이 성립한다.
   - (i) 그 항목의 (1)의 함자는 충실하다. 특히 (2)의 망각 함자는 충실하다.
   - (ii) 그 항목의 (3)의 대상과 사상을 그대로 보내는 함자는 충실하고 충만하다.
   - (iii) 모노이드 준동형 $\varphi : M \to N$이 주는 함자 $F_\varphi : \mathscr{C}_M \to \mathscr{C}_N$(그 항목의 (5))이 충실한 것은 정확히 $\varphi$가 단사일 때이고, 충만한 것은 정확히 $\varphi$가 전사일 때이다.
   - (iv) 순서를 지키는 함수 $f : S \to T$가 주는 함자 $F_f : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$(그 항목의 (6))는 늘 충실하다. $F_f$가 충만한 것은 정확히 모든 $x, y \in S$에서 $f(x) \preceq_2 f(y)$이면 $x \preceq_1 y$일 때이다.
   - (v) $\mathscr{A}$가 빈 범주이면 $F$는 충실하고 충만하다.
:::

:::english
Functors, composites, $F^{\mathrm{op}}$ and the functions $F_{A, A'} : \mathscr{A}(A, A') \to \mathscr{B}(F(A), F(A'))$ are those of the item on functors; isomorphisms, inverses and $\cong$, monomorphisms and epimorphisms, injections and surjections are as on this site. Below, $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$ are categories and $F : \mathscr{A} \to \mathscr{B}$ is a functor.

**Faithful and full functors.** $F$ is **faithful** if $F_{A, A'}$ is injective for all $A, A' \in \operatorname{Ob}\mathscr{A}$, and **full** if $F_{A, A'}$ is surjective for all $A, A'$; it is **full and faithful** if both hold. That is, $F$ is faithful exactly when two morphisms $f_1$, $f_2$ of the same hom-set $\mathscr{A}(A, A')$ with $F(f_1) = F(f_2)$ are equal, and full exactly when for every $h \in \mathscr{B}(F(A), F(A'))$ there is $f \in \mathscr{A}(A, A')$ with $F(f) = h$.

The following hold.

1. (Injectivity on all morphisms) If $F_{\mathrm{Mor}}$ is injective, then $F$ is faithful. If $F$ is faithful and $F_{\mathrm{Ob}}$ is injective, then $F_{\mathrm{Mor}}$ is injective.
2. (Composites) Let $G : \mathscr{B} \to \mathscr{C}$ be a functor.
   - (i) The identity functor $1_{\mathscr{A}}$ is full and faithful.
   - (ii) If $F$ and $G$ are faithful, so is $G \circ F$. If $F$ and $G$ are full, so is $G \circ F$.
   - (iii) If $G \circ F$ is faithful, then $F$ is faithful.
   - (iv) If $G \circ F$ is full and $G$ is faithful, then $F$ is full.
3. (Reflecting isomorphisms) Let $F$ be full and faithful and $A, A' \in \operatorname{Ob}\mathscr{A}$.
   - (i) $f \in \mathscr{A}(A, A')$ is an isomorphism exactly when $F(f)$ is.
   - (ii) $A \cong A'$ in $\mathscr{A}$ exactly when $F(A) \cong F(A')$ in $\mathscr{B}$.
4. (Reflecting monomorphisms and epimorphisms) Let $F$ be faithful and $f \in \operatorname{Mor}\mathscr{A}$. If $F(f)$ is a monomorphism, so is $f$; if $F(f)$ is an epimorphism, so is $f$.
5. (Opposites) $F$ is faithful exactly when $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$ is faithful, and full exactly when $F^{\mathrm{op}}$ is full.
6. (Criteria) For the functors of the item on examples of functors:
   - (i) the functor of its (1) is faithful; in particular the forgetful functors of its (2) are faithful;
   - (ii) the functors of its (3), sending objects and morphisms to themselves, are full and faithful;
   - (iii) for a monoid homomorphism $\varphi : M \to N$, the functor $F_\varphi : \mathscr{C}_M \to \mathscr{C}_N$ is faithful exactly when $\varphi$ is injective and full exactly when $\varphi$ is surjective;
   - (iv) for an order-preserving map $f : S \to T$, the functor $F_f : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$ is always faithful, and it is full exactly when $f(x) \preceq_2 f(y)$ implies $x \preceq_1 y$ for all $x, y \in S$;
   - (v) if $\mathscr{A}$ is the empty category, $F$ is full and faithful.
:::

## 직관

충실함과 충만함은 함자를 사상 집합 하나하나에서 봅니다. 대상의 쌍 $(A, A')$을 고정하면 함자는 $A$에서 $A'$으로 가는 사상을 $F(A)$에서 $F(A')$으로 가는 사상으로 보내는 함수이고, 이 함수가 단사이면 충실, 전사이면 충만입니다. 충실한 함자는 같은 두 대상 사이의 사상을 뭉개지 않고, 충만한 함자는 옮긴 두 대상 사이의 사상을 빠짐없이 덮습니다.

조심할 점은 "같은 사상 집합 안에서"라는 조건입니다. 충실한 함자도 사상 집합이 다른 두 사상, 예를 들어 서로 다른 대상의 항등사상 둘을 같은 사상으로 보낼 수 있습니다(아래 예시). (1)이 말하듯 충실한 함자가 대상까지 뭉개지 않으면 사상 전체에서 단사가 됩니다.

망각 함자는 충실하지만 보통 충만하지 않습니다. 군 준동형은 함수이므로 서로 다른 준동형은 서로 다른 함수로 가지만, 모든 함수가 준동형인 것은 아니기 때문입니다. 반대로 아벨군의 범주를 군의 범주 안에 넣는 함자는 두 아벨군 사이의 준동형을 빠짐없이 그대로 옮기므로 충실하고 충만합니다. 충실하고 충만한 함자는 "사상의 세계를 그대로 옮긴다"고 할 수 있고, 그래서 (3)처럼 동형인지 아닌지를 옮긴 쪽에서 판정해도 됩니다.

:::remark[(1)–(3)의 증명]
(1) $F_{\mathrm{Mor}}$이 단사이면 그 제한인 $F_{A, A'}$도 단사이다. 거꾸로 $F$가 충실하고 $F_{\mathrm{Ob}}$이 단사이며 $F(f_1) = F(f_2)$라 하자. (F1)에 의해 $F(\operatorname{dom} f_1) = \operatorname{dom} F(f_1) = \operatorname{dom} F(f_2) = F(\operatorname{dom} f_2)$이므로 $\operatorname{dom} f_1 = \operatorname{dom} f_2$이고, 같은 방법으로 $\operatorname{cod} f_1 = \operatorname{cod} f_2$이다. 따라서 $f_1$, $f_2$는 같은 사상 집합에 있고, 충실함에 의해 $f_1 = f_2$이다.

(2) [[functor|함자]]의 (3)에 의해 $(G \circ F)(f) = G(F(f))$이므로
$$
(G \circ F)_{A, A'} = G_{F(A), F(A')} \circ F_{A, A'}
$$
이다. (i) $(1_{\mathscr{A}})_{A, A'}$은 [[inverse-function|항등함수]]이므로 전단사이다. (ii) 단사의 합성은 단사이고 전사의 합성은 전사이다([[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]). (iii) $F(f_1) = F(f_2)$이고 $f_1, f_2 \in \mathscr{A}(A, A')$이면 $G(F(f_1)) = G(F(f_2))$이므로 $G \circ F$의 충실함에 의해 $f_1 = f_2$이다. (iv) $h \in \mathscr{B}(F(A), F(A'))$이라 하자. $G(h) \in \mathscr{C}(G(F(A)), G(F(A')))$이므로 $G \circ F$의 충만함에 의해 $G(F(f)) = G(h)$인 $f \in \mathscr{A}(A, A')$이 있다. $F(f)$와 $h$는 둘 다 $\mathscr{B}(F(A), F(A'))$의 원소이므로 $G$의 충실함에 의해 $F(f) = h$이다.

(3) (i) $f$가 동형사상이면 [[functors-preserve-isomorphisms|함자는 동형사상을 지킨다]]의 (1)에 의해 $F(f)$는 동형사상이다. 거꾸로 $F(f)$가 동형사상이고 그 역사상이 $h \in \mathscr{B}(F(A'), F(A))$라 하자. 충만함에 의해 $F(g) = h$인 $g \in \mathscr{A}(A', A)$이 있다. (F2)와 (F3)에 의해
$$
\begin{aligned}
F(g \circ f) &= h \circ F(f) \\
&= 1_{F(A)} = F(1_A)
\end{aligned}
$$
이고 $g \circ f$와 $1_A$는 둘 다 $\mathscr{A}(A, A)$의 원소이므로 충실함에 의해 $g \circ f = 1_A$이다. 같은 방법으로 $F(f \circ g) = F(f) \circ h = 1_{F(A')} = F(1_{A'})$이므로 $f \circ g = 1_{A'}$이다. 따라서 $f$는 동형사상이다. (ii) $A \cong A'$이면 같은 정리의 (1)에 의해 $F(A) \cong F(A')$이다. 거꾸로 $\mathscr{B}(F(A), F(A'))$에 동형사상 $h$가 있으면 충만함에 의해 $F(f) = h$인 $f \in \mathscr{A}(A, A')$이 있고, (i)에 의해 $f$는 동형사상이므로 $A \cong A'$이다.
:::

:::remark[(4)–(6)의 증명]
(4) $f \in \mathscr{A}(A, A')$이고 $F(f)$가 모노사상이라 하자. $x, y \in \mathscr{A}(C, A)$이고 $f \circ x = f \circ y$이면 (F2)에 의해 $F(f) \circ F(x) = F(f) \circ F(y)$이고, $F(x)$, $F(y)$는 $\mathscr{B}(F(C), F(A))$의 원소이므로 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 정의에 의해 $F(x) = F(y)$이다. 충실함에 의해 $x = y$이므로 $f$는 모노사상이다. 에피사상도 오른쪽에서 합성해 같은 방법으로 보인다.

(5) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{A}^{\mathrm{op}}(A', A) = \mathscr{A}(A, A')$이고 $\mathscr{B}^{\mathrm{op}}(F(A'), F(A)) = \mathscr{B}(F(A), F(A'))$이며, $F^{\mathrm{op}}$은 $F$와 같은 두 함수이므로 $(F^{\mathrm{op}})_{A', A}$와 $F_{A, A'}$은 정의역, 공역, 값이 모두 같다. 대상의 쌍 $(A, A')$과 $(A', A)$가 서로 짝지어지므로 단사와 전사가 그대로 옮겨진다.

(6) (i) [[examples-of-functors|함자의 예]]의 (1)의 함자가 $(S, T, f)$와 $(S, T, g)$를 같은 사상으로 보내면 $(\tau(S), \tau(T), f) = (\tau(S), \tau(T), g)$이므로 $f = g$이고 두 사상은 같다. (ii) [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)에 의해 작은 범주의 두 대상 사이의 사상 집합은 큰 범주에서도 같은 집합이므로 $F_{A, A'}$은 항등함수이다. (iii) $\mathscr{C}_M$의 대상은 $e_M$ 하나이고 $\mathscr{C}_M(e_M, e_M) = M$이며([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (5)), $(F_\varphi)_{e_M, e_M}$은 $\varphi$ 자신이다. (iv) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq_1}$의 사상 집합은 원소가 많아야 하나이므로 그 위의 함수는 단사이다. $\mathscr{C}_{\preceq_1}(x, y)$에서 $\mathscr{C}_{\preceq_2}(f(x), f(y))$로의 함수가 전사가 아닌 것은 정확히 왼쪽이 공집합이고 오른쪽이 공집합이 아닐 때, 곧 $x \preceq_1 y$가 아니고 $f(x) \preceq_2 f(y)$일 때이다. (v) $\operatorname{Ob}\mathscr{A} = \emptyset$이므로 확인할 대상의 쌍이 없다.
:::

## 예시와 반례

:::example[충실하지만 서로 다른 두 사상을 같은 사상으로 보내는 함자]
$\mathscr{D}$를 $\{0, 1\}$ 위의 이산 범주([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii))라 하고, $\mathscr{T}$를 [[category|범주]]의 예시 '대상도 사상도 하나인 범주'($\operatorname{Ob} = \operatorname{Mor} = \{x\}$)라 합니다. 모든 것을 $x$로 보내는 함자 $F : \mathscr{D} \to \mathscr{T}$를 봅니다. $\mathscr{D}$의 사상 집합은 $\mathscr{D}(0, 0) = \{1_0\}$, $\mathscr{D}(1, 1) = \{1_1\}$, $\mathscr{D}(0, 1) = \mathscr{D}(1, 0) = \emptyset$이므로 모든 $F_{A, A'}$은 단사이고, $F$는 충실합니다. 그러나 $1_0 \ne 1_1$인데 $F(1_0) = F(1_1) = x$입니다. $F_{\mathrm{Ob}}$이 단사가 아니므로 (1)의 둘째 문장과 어긋나지 않습니다. 이 $F$는 충만하지 않습니다. $\mathscr{T}(F(0), F(1)) = \{x\}$인데 $\mathscr{D}(0, 1) = \emptyset$이기 때문입니다.
:::

:::example[모노이드 준동형으로 본 네 가지 경우]
$M_2$를 $\{0, 1\}$이 정수의 곱셈으로 이루는 모노이드, $M_1$을 $\{1\}$이 정수의 곱셈으로 이루는 모노이드라 합니다(둘 다 항등원이 $1$). (6)의 (iii)으로 판정합니다.

- 충실하고 충만한 것: $M_2$의 항등함수가 주는 함자 $\mathscr{C}_{M_2} \to \mathscr{C}_{M_2}$.
- 충만하지만 충실하지 않은 것: 두 원소를 모두 $1$로 보내는 $M_2 \to M_1$. 전사이고 단사가 아닙니다.
- 충실하지만 충만하지 않은 것: 포함 $M_1 \to M_2$, 곧 $1$을 $1$로 보내는 함수. 단사이고 $0$을 덮지 않습니다.
- 둘 다 아닌 것: 두 원소를 모두 $1$로 보내는 $M_2 \to M_2$. $0$과 $1$이 같은 값으로 가고 $0$이 값이 되지 않습니다.

네 함수가 모노이드 준동형이라는 것은 항등원 $1$이 $1$로 가고, 값이 모두 $1$인 함수에서는 $\varphi(ab) = 1 = \varphi(a)\varphi(b)$라는 것으로 확인됩니다.
:::

:::counterexample[원소가 둘인 𝔘 에서 군의 망각 함자는 충만하지 않다]
$\mathfrak{U} = \{0, 1\}$이라 하고, $\mathbf{Grp}_{\mathfrak{U}}$의 두 대상으로 원소가 하나인 군 $E = (\{0\}, \ast)$와, $0$을 항등원으로 하고 $1 \ast 1 = 0$인 군 $G = (\{0, 1\}, \ast)$를 잡습니다. 군 준동형 $\{0\} \to \{0, 1\}$은 항등원을 항등원으로 보내야 하므로([[group-homomorphism|군 준동형]]의 (1)) $0$을 $0$으로 보내는 함수 하나뿐입니다. 그러나 $\mathbf{Set}_{\mathfrak{U}}(\{0\}, \{0, 1\})$에는 $0$을 $1$로 보내는 함수 $c$로 만든 사상 $(\{0\}, \{0, 1\}, c)$도 있고, 이것은 망각 함자의 값이 아닙니다. 따라서 망각 함자 $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$는 충실하지만((6)의 (i)) 충만하지 않습니다.
:::

## 확인 질문

:::check[충실하고 충만한 함자는 대상에서 단사인가?]
그렇다고 할 수 없습니다. $\{0, 1\}$ 위의 준순서 $\{0, 1\} \times \{0, 1\}$([[preorder|준순서]]의 (5))이 정하는 범주에서 [[category|범주]]의 예시 '대상도 사상도 하나인 범주'로 모든 것을 $x$로 보내는 함자를 보면, 네 사상 집합이 모두 원소가 하나이고 $\{x\}$로 가므로 $F_{A, A'}$이 모두 전단사입니다. 그러나 두 대상 $0$, $1$이 같은 대상 $x$로 갑니다. 이 범주에서 $0 \cong 1$이므로 (3)의 (ii)와도 맞습니다.
:::

:::check[F 가 충실하고 충만하며 F(A) = F(A′) 이면 A 와 A′ 은 어떤 관계인가?]
$A \cong A'$입니다. $1_{F(A)}$은 동형사상이므로 $\mathscr{B}$에서 $F(A) \cong F(A) = F(A')$이고, (3)의 (ii)에 의해 $\mathscr{A}$에서 $A \cong A'$입니다. 바로 위 질문의 예처럼 $A = A'$이라고는 할 수 없습니다.
:::
