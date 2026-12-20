---
title: 수반의 합성
title_en: Composition of Adjunctions
aliases: [수반 쌍의 합성, 합성한 수반, 항등 수반, composite adjunction, composing adjunctions]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 수반 F ⊣ G 와 F′ ⊣ G′ 이 이어지면 두 전단사를 차례로 쓴 것이 합성 함자 F′∘F 와 G∘G′ 사이의 수반이다. 그 단위와 쌍대단위는 범주의 동치를 합성할 때와 같은 식으로 두 수반의 단위와 쌍대단위에서 나온다. 수반의 합성은 결합법칙을 만족하고, 항등 함자 사이의 항등 수반이 그 항등원 구실을 한다.
requires: [function, function-composition, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, inverse-function, division-theorem, partial-order, category, functor, natural-transformation, whiskering-and-interchange, equivalence-of-categories, preorder, small-categories-as-structures, examples-of-functors, adjunction, unit-counit-and-triangle-identities]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.1절 Definition and examples, Remark 2.1.11, p.49 (bct.txt:2331–2346). 2.2절 Adjunctions via units and counits, Lemma 2.2.4, pp.52–53 (bct.txt:2486–2500). 2.3절 Adjunctions via initial objects, 연습문제 2.3.8, p.63 (bct.txt:3003–3004)
    checked: original
    note: "(3)은 출처 Remark 2.1.11(p.49)이다. 출처는 F ⊣ G 와 F′ ⊣ G′ 에서 F′∘F ⊣ G∘G′ 을 얻는다고 하고, 근거로 A′′(F′(F(A)), A′′) ≅ A′(F(A), G′(A′′)) ≅ A(A, G(G′(A′′))) 가 'naturally in A and A′′' 라는 한 줄만 적는다. 이 항목의 (1)은 그 두 전단사를 차례로 쓴 것이 수반이라는 것을 전단사 조건과 두 자연성으로 확인한 것이다. 출처 Remark 2.1.11 은 합성한 수반의 단위와 쌍대단위의 식, 결합법칙, 항등 수반을 적지 않고, 이 항목의 (2)와 (4)가 그것을 더했다. (2)의 계산에 쓰는 '짝을 단위와 쌍대단위로 쓰는 식'은 출처 Lemma 2.2.4(pp.52–53)이고, 이 사이트에서는 unit-counit-and-triangle-identities 의 (2)이다. 예시 '정수의 덧셈 모노이드에서 합성한 수반'은 출처 연습문제 2.3.8(p.63) 'What can be said about adjunctions between groups (regarded as one-object categories)?' 이 묻는 경우의 하나(군 (ℤ, +))를 본 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 함자, 항등 함자 $1_{\mathscr{A}}$, 함자의 합성은 [[functor|함자]]의 것이다. 자연 변환과 성분마다의 합성 $\beta \circ \alpha$는 [[natural-transformation|자연 변환]]의 것이고, 위스커링 $\alpha F$, $H\alpha$는 [[whiskering-and-interchange|위스커링과 교환 법칙]]의 것이며, 범주의 동치는 [[equivalence-of-categories|범주의 동치]]의 것이다. 수반, 전단사 조건과 두 자연성, $\varphi_{A,B}^{-1}$, $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다. 함수, 함수의 합성, 전단사, 역함수는 [[function]], [[function-composition]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역함수]]의 것이다.

이 항목에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$, $\mathscr{D}$는 범주이고, $F : \mathscr{A} \to \mathscr{B}$, $G : \mathscr{B} \to \mathscr{A}$, $F' : \mathscr{B} \to \mathscr{C}$, $G' : \mathscr{C} \to \mathscr{B}$는 함자이며, $\varphi$는 $F$와 $G$ 사이의 수반, $\varphi'$은 $F'$과 $G'$ 사이의 수반이다. $\eta$, $\varepsilon$은 $\varphi$의 단위와 쌍대단위이고 $\eta'$, $\varepsilon'$은 $\varphi'$의 단위와 쌍대단위이다.

**합성한 수반.** $(A, C) \in \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{C}$에서의 값이 함수의 합성
$$
\varphi''_{A,C} = \varphi_{A,G'(C)} \circ \varphi'_{F(A),C}
$$
인 함수 $\varphi''$을 $\varphi$와 $\varphi'$의 **합성**이라 한다. 곧 $h \in \mathscr{C}(F'(F(A)), C)$이면 $\varphi''_{A,C}(h) = \varphi_{A,G'(C)}(\varphi'_{F(A),C}(h))$이다.

**항등 수반.** $(A, A') \in \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{A}$에서의 값이 $\mathscr{A}(A, A')$ 위의 항등함수인 함수를 $\mathscr{A}$의 **항등 수반**이라 한다.

다음이 성립한다.

1. (합성은 수반) $\varphi''$은 $F' \circ F : \mathscr{A} \to \mathscr{C}$와 $G \circ G' : \mathscr{C} \to \mathscr{A}$ 사이의 수반이고, $\varphi''^{-1}_{A,C} = \varphi'^{-1}_{F(A),C} \circ \varphi^{-1}_{A,G'(C)}$이다.
2. (단위와 쌍대단위) $\varphi''$의 단위 $\eta''$과 쌍대단위 $\varepsilon''$은
   $$
   \begin{aligned}
   \eta'' &= G(\eta' F) \circ \eta, \\
   \varepsilon'' &= \varepsilon' \circ (F'\varepsilon)G'
   \end{aligned}
   $$
   이다. 성분으로는 모든 $A \in \operatorname{Ob}\mathscr{A}$와 $C \in \operatorname{Ob}\mathscr{C}$에서 $\eta''_A = G(\eta'_{F(A)}) \circ \eta_A$이고 $\varepsilon''_C = \varepsilon'_C \circ F'(\varepsilon_{G'(C)})$이다.
3. (왼쪽 수반 함자의 합성) $F \dashv G$이고 $F' \dashv G'$이면 $F' \circ F \dashv G \circ G'$이다.
4. (결합법칙과 항등 수반)
   - (i) $\mathscr{A}$의 항등 수반은 $1_{\mathscr{A}}$와 $1_{\mathscr{A}}$ 사이의 수반이고, 그 단위와 쌍대단위의 성분은 모두 항등사상이다.
   - (ii) $\varphi$와 $\mathscr{B}$의 항등 수반의 합성은 $\varphi$이고, $\mathscr{A}$의 항등 수반과 $\varphi$의 합성도 $\varphi$이다.
   - (iii) $F'' : \mathscr{C} \to \mathscr{D}$, $G'' : \mathscr{D} \to \mathscr{C}$가 함자이고 $\varphi'''$이 $F''$과 $G''$ 사이의 수반이라 하자. $\varphi$와 $\varphi'$의 합성과 $\varphi'''$의 합성은, $\varphi$와 ($\varphi'$과 $\varphi'''$의 합성)의 합성과 같다.
:::

:::english
Let $\varphi$ be an adjunction between $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$, and $\varphi'$ an adjunction between $F' : \mathscr{B} \to \mathscr{C}$ and $G' : \mathscr{C} \to \mathscr{B}$, with units $\eta$, $\eta'$ and counits $\varepsilon$, $\varepsilon'$. The composite $\varphi''_{A,C} = \varphi_{A,G'(C)} \circ \varphi'_{F(A),C}$ is an adjunction between $F' \circ F$ and $G \circ G'$, with unit $\eta'' = G(\eta' F) \circ \eta$ and counit $\varepsilon'' = \varepsilon' \circ (F'\varepsilon)G'$. Hence $F \dashv G$ and $F' \dashv G'$ imply $F' \circ F \dashv G \circ G'$. Composition of adjunctions is associative, and the identity adjunction (identity functions on hom-sets) between $1_{\mathscr{A}}$ and $1_{\mathscr{A}}$ is a unit for it.
:::

## 직관

$F' \circ F$에서 나가는 사상을 $G \circ G'$으로 들어가는 사상으로 옮기려면 두 단계를 거치면 됩니다. $h : F'(F(A)) \to C$를 먼저 $\varphi'$으로 $F(A) \to G'(C)$로 옮기고, 그것을 다시 $\varphi$로 $A \to G(G'(C))$로 옮깁니다. 두 단계가 각각 전단사이고 사상을 앞뒤에 붙이는 일과 어울리므로, 차례로 쓴 것도 그렇습니다.

단위의 식 $\eta''_A = G(\eta'_{F(A)}) \circ \eta_A$도 같은 두 단계로 읽힙니다. $A$를 먼저 $\eta_A$로 $G(F(A))$에 넣고, 그 안의 $F(A)$를 $\eta'_{F(A)}$로 $G'(F'(F(A)))$에 넣습니다. 이 식은 [[equivalence-of-categories|범주의 동치]]의 (4)에서 두 동치를 합성할 때의 $\eta''$과 같은 식이고, 쌍대단위의 식도 같습니다. 왼쪽 수반 함자는 $F$, $F'$의 순서로 쓰고 오른쪽 수반 함자는 $G'$, $G$의 순서로 쓰므로, 합성한 함자는 $F' \circ F$와 $G \circ G'$입니다. 순서가 뒤집히는 것은 역함수의 합성 $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$과 닮았습니다.

## 증명

:::idea
(1)은 두 전단사의 합성이 전단사라는 것과, 두 자연성을 $\varphi'$에서 한 번, $\varphi$에서 한 번 쓰는 것입니다. (2)는 $\varphi''$으로 항등사상의 짝을 계산하면서 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)를 쓰고, (4)는 함수의 합성이 결합법칙을 만족한다는 것입니다.
:::

:::proof
**(1)** $A \in \operatorname{Ob}\mathscr{A}$, $C \in \operatorname{Ob}\mathscr{C}$라 하자. 전단사 조건에 의해 $\varphi'_{F(A),C}$는 $\mathscr{C}(F'(F(A)), C)$에서 $\mathscr{B}(F(A), G'(C))$로의 전단사이고, $\varphi_{A,G'(C)}$는 $\mathscr{B}(F(A), G'(C))$에서 $\mathscr{A}(A, G(G'(C)))$로의 전단사이다. 함수의 합성은 [[function-composition]]의 것이고, 두 전단사의 합성은 [[composition-preserves-injectivity-and-surjectivity|합성이 단사와 전사를 보존한다는 것]]에 의해 전단사이며 그 역함수는 $\varphi'^{-1}_{F(A),C} \circ \varphi^{-1}_{A,G'(C)}$이다. $(F' \circ F)(A) = F'(F(A))$이고 $(G \circ G')(C) = G(G'(C))$이므로, $\varphi''_{A,C}$는 $\mathscr{C}((F' \circ F)(A), C)$에서 $\mathscr{A}(A, (G \circ G')(C))$로의 전단사이다. 이것이 전단사 조건이다.

$C$에 대한 자연성: $h \in \mathscr{C}(F'(F(A)), C)$이고 $r \in \mathscr{C}(C, C')$이라 하자. $\varphi'$의 $B$에 대한 자연성(대상 $F(A)$, $C$, $C'$에서)과 $\varphi$의 $B$에 대한 자연성(대상 $A$, $G'(C)$, $G'(C')$과 사상 $G'(r)$에서)에 의해, $u = \varphi'_{F(A),C}(h)$로 두면
$$
\begin{aligned}
&\varphi''_{A,C'}(r \circ h) \\
&\quad = \varphi_{A,G'(C')}(G'(r) \circ u) \\
&\quad = G(G'(r)) \circ \varphi_{A,G'(C)}(u) \\
&\quad = (G \circ G')(r) \circ \varphi''_{A,C}(h)
\end{aligned}
$$
이다.

$A$에 대한 자연성: $p \in \mathscr{A}(A', A)$이고 $h \in \mathscr{C}(F'(F(A)), C)$라 하자. $\varphi'$의 $A$에 대한 자연성(대상 $F(A')$, $F(A)$, $C$와 사상 $F(p)$에서)과 $\varphi$의 $A$에 대한 자연성(대상 $A'$, $A$, $G'(C)$에서)에 의해, $u = \varphi'_{F(A),C}(h)$로 두면
$$
\begin{aligned}
&\varphi''_{A',C}(h \circ F'(F(p))) \\
&\quad = \varphi_{A',G'(C)}(u \circ F(p)) \\
&\quad = \varphi_{A,G'(C)}(u) \circ p \\
&\quad = \varphi''_{A,C}(h) \circ p
\end{aligned}
$$
이고, $F'(F(p)) = (F' \circ F)(p)$이다. 따라서 $\varphi''$은 $F' \circ F$와 $G \circ G'$ 사이의 수반이다.

**(2)** $C_1 = F'(F(A))$로 두면 단위의 정의와 $\varphi'$의 단위의 정의에 의해
$$
\begin{aligned}
\eta''_A &= \varphi_{A,G'(C_1)}(\varphi'_{F(A),C_1}(1_{C_1})) \\
&= \varphi_{A,G'(C_1)}(\eta'_{F(A)})
\end{aligned}
$$
이고, [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)의 첫째 식을 $\varphi$에 쓰면 이것은 $G(\eta'_{F(A)}) \circ \eta_A$이다. 쌍대단위도 같다. $A_0 = G(G'(C))$로 두면 (1)의 역함수의 식과 쌍대단위의 정의에 의해
$$
\begin{aligned}
\varepsilon''_C &= \varphi'^{-1}_{F(A_0),C}(\varphi^{-1}_{A_0,G'(C)}(1_{A_0})) \\
&= \varphi'^{-1}_{F(A_0),C}(\varepsilon_{G'(C)})
\end{aligned}
$$
이고, 같은 항목의 (2)의 둘째 식을 $\varphi'$에 쓰면 이것은 $\varepsilon'_C \circ F'(\varepsilon_{G'(C)})$이다. [[whiskering-and-interchange|위스커링과 교환 법칙]]의 위스커링의 정의에 의해 $(G(\eta' F))_A = G((\eta' F)_A) = G(\eta'_{F(A)})$이고 $((F'\varepsilon)G')_C = (F'\varepsilon)_{G'(C)} = F'(\varepsilon_{G'(C)})$이므로, 두 식은 성분마다의 합성으로 쓴 $\eta'' = G(\eta' F) \circ \eta$, $\varepsilon'' = \varepsilon' \circ (F'\varepsilon)G'$과 같다.

**(3)** $F \dashv G$, $F' \dashv G'$이면 수반 $\varphi$, $\varphi'$이 있고, (1)에 의해 그 합성이 $F' \circ F$와 $G \circ G'$ 사이의 수반이다.

**(4)** (i) 항등함수는 전단사이므로 전단사 조건이 성립한다. $1_{\mathscr{A}}(q) = q$이므로 두 자연성은 둘 다 $q \circ g = q \circ g$, $g \circ p = g \circ p$라는 식이다. 단위의 성분은 $1_{\mathscr{A}}(A) = A$에서 $1_A$의 짝, 곧 $1_A$이고 쌍대단위도 같다.

(ii) $\varphi$와 $\mathscr{B}$의 항등 수반의 합성의 $(A, B)$에서의 값은 $\varphi_{A,1_{\mathscr{B}}(B)}$와 $\mathscr{B}(F(A), B)$ 위의 항등함수의 합성, 곧 $\varphi_{A,B}$이다. $\mathscr{A}$의 항등 수반과 $\varphi$의 합성의 $(A, B)$에서의 값은 $\mathscr{A}(A, G(B))$ 위의 항등함수와 $\varphi_{1_{\mathscr{A}}(A),B}$의 합성, 곧 $\varphi_{A,B}$이다. [[functor|함자]]의 합성에서 $F \circ 1_{\mathscr{A}} = F$이고 $1_{\mathscr{B}} \circ F = F$이므로 두 합성은 $F$와 $G$ 사이의 수반이고, 값이 모두 같으므로 $\varphi$와 같다.

(iii) $(A, D) \in \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{D}$에서 앞의 것의 값은
$$
\begin{aligned}
&\varphi''_{A,G''(D)} \circ \varphi'''_{F'(F(A)),D} \\
&\quad = \varphi_{A,G'(G''(D))} \circ \varphi'_{F(A),G''(D)} \\
&\qquad \circ \varphi'''_{F'(F(A)),D}
\end{aligned}
$$
이고, 뒤의 것의 값은 $\varphi_{A,G'(G''(D))}$와 ($\varphi'$과 $\varphi'''$의 합성의 $(F(A), D)$에서의 값 $\varphi'_{F(A),G''(D)} \circ \varphi'''_{F'(F(A)),D}$)의 합성이다. 함수의 합성은 결합법칙을 만족하므로 두 값은 같다.
:::

## 예시와 반례

:::example[동치를 합성할 때와 같은 식]
$(F, G, \eta, \varepsilon)$과 $(F', G', \eta', \varepsilon')$이 각각 삼각 항등식을 만족하는 범주의 동치라 합시다. [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (4)에 의해 단위가 $\eta$, 쌍대단위가 $\varepsilon$인 수반 $\varphi$와, 단위가 $\eta'$, 쌍대단위가 $\varepsilon'$인 수반 $\varphi'$이 있습니다. (2)에 의해 그 합성의 단위와 쌍대단위는 $G(\eta'F) \circ \eta$와 $\varepsilon' \circ (F'\varepsilon)G'$이고, 이것은 [[equivalence-of-categories|범주의 동치]]의 (4)가 두 동치를 합성해 얻는 $\eta''$, $\varepsilon''$과 글자 그대로 같습니다. 따라서 합성한 동치 $(F' \circ F, G \circ G', \eta'', \varepsilon'')$의 $\eta''$과 $\varepsilon''$은 합성한 수반의 단위와 쌍대단위이고, [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (3)에 의해 삼각 항등식을 만족합니다.
:::

:::example[정수의 덧셈 모노이드에서 합성한 수반]
[[adjunction|수반 함자]]의 예시 '덧셈 모노이드 ℤ 의 범주에서 항등 함자의 수반'의 범주 $\mathscr{C}_{\mathbb{Z}}$에서 $\mathscr{A} = \mathscr{B} = \mathscr{C} = \mathscr{C}_{\mathbb{Z}}$이고 네 함자가 모두 항등 함자라 합시다. 그 예시에서 보았듯이 $\varphi(g) = g + c$, $\varphi'(g) = g + c'$인 정수 $c$, $c'$이 있습니다. 합성은
$$
\begin{aligned}
\varphi''(h) &= \varphi(\varphi'(h)) \\
&= h + (c' + c)
\end{aligned}
$$
이므로 정수 $c + c'$을 더하는 수반입니다. 단위의 성분은 (2)에 의해 $G(\eta'_0) \circ \eta_0 = c' + c$이고, 이것은 $\varphi''(0)$과 같습니다. 정수 $c$를 더하는 수반에 $c$를 대응시키면 수반의 합성은 정수의 덧셈이 되고, 항등 수반은 $c = 0$인 것입니다.
:::

:::counterexample[순서를 맞추지 않은 합성]
[[partial-order|부분순서와 전순서]]의 (6)의 (i)의 $(\mathbb{Z}, \le)$가 정하는 범주 $\mathscr{C}_{\le}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])에서 봅시다. 정수 $n$을 2 로 나눈 [[division-theorem|나눗셈 정리]]의 몫, 곧 $n = 2q + r$, $r \in \{0, 1\}$인 정수 $q$를 $g(n)$으로 두고, $f(m) = 2m$, $f'(m) = m + 1$, $g'(n) = n - 1$로 둡니다. 모든 정수 $m$, $n$에서 $2m \le n$인 것은 정확히 $m \le g(n)$일 때이고, $m + 1 \le n$인 것은 정확히 $m \le n - 1$일 때입니다. 앞의 것은 $m \le q$이면 $2m \le 2q \le n$이고, $m \ge q + 1$이면 $2m \ge 2q + 2 > n$이기 때문입니다. 앞의 것에서 $m = g(n)$으로 두면 $n \le n'$일 때 $2g(n) \le n \le n'$이므로 $g(n) \le g(n')$이고, 네 함수는 모두 순서를 지킵니다. 그것들이 주는 함자([[examples-of-functors|함자의 예]]의 (6))를 $F_f$, $F_g$, $F_{f'}$, $F_{g'}$으로 씁니다.

$\mathscr{C}_{\le}$의 사상 집합은 원소가 많아야 하나이므로([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)), $\mathscr{C}_{\le}(f(m), n)$에서 $\mathscr{C}_{\le}(m, g(n))$으로의 전단사가 있는 것은 정확히 두 집합이 함께 비었거나 함께 비지 않았을 때이고, 그때 전단사는 하나뿐입니다. 두 자연성의 두 쪽은 원소가 많아야 하나인 같은 사상 집합의 원소이므로 저절로 같습니다. 따라서 이 두 사실에 의해 $F_f \dashv F_g$이고 $F_{f'} \dashv F_{g'}$이며, (3)에 의해 $F_{f'} \circ F_f \dashv F_g \circ F_{g'}$입니다.

순서를 맞추지 않은 $F_{f'} \circ F_f$와 $F_{g'} \circ F_g$ 사이에는 수반이 없습니다. $m = 1$, $n = 3$이면 $f'(f(1)) = 3 \le 3$이어서 $\mathscr{C}_{\le}(3, 3)$은 원소가 하나이지만, $g'(g(3)) = 1 - 1 = 0$이고 $1 \le 0$이 아니어서 $\mathscr{C}_{\le}(1, 0)$은 공집합이므로, 둘 사이에 전단사가 없습니다.
:::

## 확인 질문

:::check[합성한 수반의 쌍대단위가 ε′ ∘ F′(ε_{G′(C)}) 의 순서이고 그 반대가 아닌 까닭은 무엇인가?]
$\varepsilon''_C$는 $\mathscr{C}(F'(F(G(G'(C)))), C)$의 원소여야 합니다. $\varepsilon_{G'(C)}$는 $F(G(G'(C)))$에서 $G'(C)$로 가므로 $F'(\varepsilon_{G'(C)})$는 $F'(F(G(G'(C))))$에서 $F'(G'(C))$로 가고, 그 뒤에 $\varepsilon'_C : F'(G'(C)) \to C$를 붙여야 $C$에 닿습니다. 순서를 바꾼 $F'(\varepsilon_{G'(C)}) \circ \varepsilon'_C$는 $\varepsilon'_C$의 공역 $C$와 $F'(\varepsilon_{G'(C)})$의 정의역 $F'(F(G(G'(C))))$가 일반적으로 달라 합성할 수 없습니다.
:::

:::check[예시 '정수의 덧셈 모노이드에서 합성한 수반'에서 c = 3, c′ = −5 이면 합성한 수반은 h = 7 을 무엇으로 보내는가?]
$\varphi'(7) = 7 + (-5) = 2$이고 $\varphi(2) = 2 + 3 = 5$이므로 $\varphi''(7) = 5$입니다. $7 + (c' + c) = 7 - 2 = 5$와 같습니다.
:::
