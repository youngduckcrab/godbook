---
title: 사상 집합 함자는 극한을 지킨다
title_en: Hom Functors Preserve Limits
aliases: [표현가능 함자는 극한을 지킨다, 사상 집합 함자와 극한, 극한의 판정, representables preserve limits, hom functors preserve limits]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 사상 집합 함자 H^A 로 도식 D 를 옮긴 집합의 도식의 극한 집합은 꼭짓점이 A 인 D 위의 뿔 전체의 집합과 같다. 그래서 D 의 극한 (L, p) 는 H^A 에 의해 집합의 범주의 극한으로 가고, 거꾸로 모든 A 에서 집합의 극한으로 가는 뿔은 극한이다. 반대 범주로 옮기면 H_A 는 쌍대극한을 극한으로 보내고, 표현가능 함자는 모두 극한을 지킨다.
requires: [function, injective-surjective-bijective, inverse-function, category, functor, opposite-and-product-category, preorder, small-categories-as-structures, categories-of-structures, initial-and-terminal-objects, natural-transformation, hom-functors, representable-functor, product-in-a-category, coproduct, cone-and-limit, equalizer, limits-of-sets, colimits-coequalizers-pushouts]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 5.3절 Interactions between functors and limits, Exercise 5.3.9, p.139. 6.1절 Limits in terms of representables and adjoints, 식 (6.1), Proposition 6.1.1, p.142, 식 (6.2), pp.142–143. 6.2절 Limits and colimits of presheaves, 소제목 Representables preserve limits, 식 (6.3), p.145, 식 (6.4), (6.5), (6.6), p.146, Lemma 6.2.1, p.146, Proposition 6.2.2, p.147, Remark 6.2.3, p.147
    checked: original
    note: "출처 Lemma 6.2.1 은 작은 범주 I, 국소적으로 작은 범주 A, 도식 D 와 A ∈ A 에 대하여 Cone(A, D) ≅ lim A(A, D) (A 와 D 에 대해 자연스럽게)라 진술하고, 식 (5.16) 의 Set 의 극한 공식으로 lim A(A, D) 의 원소가 'nothing but a cone on D with vertex A' 라고 증명한다. 이 항목의 (1)이 그것이고, 이 강의에서는 두 집합이 같다(동형이 아니라 같은 집합)는 꼴로 진술했다. 자연스러움은 이 항목에 두지 않았다. 출처 Proposition 6.2.2 는 'Representables preserve limits' 라는 이름으로 A(A, −) : A → Set 이 극한을 지킨다고 진술하고, Proposition 6.1.1 (극한 뿔은 Cone(−, D) 의 표현과 일대일로 대응한다)의 식 (6.2) 와 Lemma 6.2.1 을 이어 증명한다. 이 항목의 (3)이 그것이고, 출처의 'locally small' 가정은 이 항목에서 Mor 𝒜 ⊆ 𝔘 라는 가정으로 바뀌었다. 식 (6.2) 에 해당하는 것은 도식·뿔·극한 항목의 (2)이고, 이 항목의 (2)가 그 Φ_A 가 집합의 극한 판정의 θ 와 같은 함수임을 보인다. 출처 Proposition 6.2.2 의 이름은 'Representables preserve limits' 이고 진술은 사상 집합 함자 A(A, −) 에 대한 것이다. 이 항목의 (6)이 표현가능 함자 일반에 대한 진술과 증명이다. (4)(모든 A 에서 집합의 극한으로 가는 뿔은 극한이다)는 출처 Proposition 6.1.1 의 뜻을 이 강의의 말로 옮겨 이 항목이 증명한 것이다. 출처 Remark 6.2.3 은 A 를 A^op 로 바꾸어 A(−, A) 가 A 의 쌍대극한을 Set 의 극한으로 보낸다는 것(식 (6.9))을 적고 'limits have the upper hand' 라고 말하며, 합 X + Y 에서 A(X + Y, A) ≅ A(X, A) × A(Y, A) 를 그 예로 든다. 이 항목의 (5)가 그것이고, 확인 질문 'H_A 를 쌍대곱에 쓰면 무엇이 나오는가?'가 그 예와 같은 내용이다. 출처 pp.145–146 은 곱의 식 (6.3) 과 동등자의 식 (6.5) 에서 일반의 식 (6.6) 을 짐작해 이 소절(Representables preserve limits)을 시작하며, 예시 'H^A 가 동등자를 지킨다'가 식 (6.4), (6.5) 의 설명과 같은 내용이다. 출처 Exercise 5.3.9 (A(A, X × Y) ≅ A(A, X) × A(A, Y) 를 직접 증명하라, p.139)가 이 항목의 (3)을 두 대상의 곱에 쓴 것과 같은 내용이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주와 사상 집합은 [[category|범주]]의 것이고, 함자는 [[functor|함자]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. $\mathbf{Set}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 사상 집합 함자 $H^A$, $H_A$는 [[hom-functors|사상 집합 함자]]의 것이며, 함자의 표현은 [[representable-functor|표현가능 함자]]의 것이다. 도식, 뿔, $\operatorname{Cn}(A, D)$, 극한, $\Phi_A$, $Gf$, "극한을 지킨다"는 [[cone-and-limit|도식·뿔·극한]]의 것이고, 집합 $L_D$와 함수 $\theta_q$는 [[limits-of-sets|집합의 극한]]의 것이며, 쌍대극한과 $D^{\mathrm{op}}$는 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 것이다. $\mathbf{Set}_{\mathfrak{U}}$의 사상의 셋째 성분인 함수도 같은 이름으로 쓴다.

아래 (1)–(5)에서 $\mathscr{A}$와 $\mathscr{I}$는 범주이고, $\mathfrak{U}$는 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$인 집합이며, $A \in \operatorname{Ob}\mathscr{A}$이고 $D : \mathscr{I} \to \mathscr{A}$는 도식이다. [[hom-functors|사상 집합 함자]]의 (1)에 의해 $H^A$는 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$이고 $H_A$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$이다. 다음이 성립한다.

1. (뿔의 집합은 집합의 극한) 도식 $H^A \circ D : \mathscr{I} \to \mathbf{Set}_{\mathfrak{U}}$에 대하여 $L_{H^A \circ D} = \operatorname{Cn}(A, D)$이다.
2. (두 함수는 같다) $(L, p)$가 $D$ 위의 뿔이면 $(\mathscr{A}(A, L), H^A p)$는 $H^A \circ D$ 위의 뿔이고, 그 $\theta_{H^A p} : \mathscr{A}(A, L) \to L_{H^A \circ D}$는 $\Phi_A : \mathscr{A}(A, L) \to \operatorname{Cn}(A, D)$와 같은 함수이다. 곧 모든 $h \in \mathscr{A}(A, L)$에서 $\theta_{H^A p}(h) = p \circ h$이다.
3. (사상 집합 함자는 극한을 지킨다) $(L, p)$가 $D$의 극한이면 $(\mathscr{A}(A, L), H^A p)$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $H^A \circ D$의 극한이다. 따라서 $H^A$는 모든 범주 $\mathscr{I}$에 대해 모양 $\mathscr{I}$의 극한을 지킨다.
4. (극한의 판정) $(L, p)$가 $D$ 위의 뿔이라 하자. $(L, p)$가 $D$의 극한인 것은 정확히 모든 $A' \in \operatorname{Ob}\mathscr{A}$에서 $(\mathscr{A}(A', L), H^{A'} p)$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $H^{A'} \circ D$의 극한일 때이다.
5. (쌍대극한을 극한으로) $(C, c)$가 $D$의 쌍대극한이면, $i$에서의 값이 $H_A(c_i)$인 함수를 $H_A c$라 할 때 $(\mathscr{A}(C, A), H_A c)$는 $\mathbf{Set}_{\mathfrak{U}}$에서 도식 $H_A \circ D^{\mathrm{op}} : \mathscr{I}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$의 극한이다. 또 $L_{H_A \circ D^{\mathrm{op}}}$는 꼭짓점이 $A$인 $D$ 위의 쌍대뿔 $(A, f)$의 $f$ 전체의 집합이다.
6. (표현가능 함자는 극한을 지킨다) $\mathscr{A}$와 $\mathscr{I}$가 범주이고 $\mathfrak{V}$가 집합이며 $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 표현가능 함자라 하자. 그러면 $X$는 모든 범주 $\mathscr{I}$에 대해 모양 $\mathscr{I}$의 극한을 지킨다. 여기서 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$일 필요는 없다.
:::

:::english
Categories, functors, opposite categories, $\mathbf{Set}_{\mathfrak{U}}$, hom functors $H^A$, $H_A$, representations, cones, $\operatorname{Cn}(A, D)$, limits, $\Phi_A$, preservation of limits, $L_D$ and $\theta_q$, colimits and $D^{\mathrm{op}}$ are as in their items. In (1)–(5), $\mathfrak{U}$ is a set with $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$, $A \in \operatorname{Ob}\mathscr{A}$ and $D : \mathscr{I} \to \mathscr{A}$ is a diagram.

1. (Cones form the limit set) $L_{H^A \circ D} = \operatorname{Cn}(A, D)$.
2. (Two functions agree) For a cone $(L, p)$ on $D$, $(\mathscr{A}(A, L), H^A p)$ is a cone on $H^A \circ D$, and $\theta_{H^A p} = \Phi_A$, i.e. $\theta_{H^A p}(h) = p \circ h$.
3. (Hom functors preserve limits) If $(L, p)$ is a limit of $D$, then $(\mathscr{A}(A, L), H^A p)$ is a limit of $H^A \circ D$ in $\mathbf{Set}_{\mathfrak{U}}$. Hence $H^A$ preserves limits of every shape.
4. (Detecting limits) A cone $(L, p)$ is a limit of $D$ exactly when, for every object $A'$, $(\mathscr{A}(A', L), H^{A'} p)$ is a limit of $H^{A'} \circ D$.
5. (Colimits to limits) If $(C, c)$ is a colimit of $D$, then $(\mathscr{A}(C, A), H_A c)$ is a limit of $H_A \circ D^{\mathrm{op}} : \mathscr{I}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$, and $L_{H_A \circ D^{\mathrm{op}}}$ is the set of cocones on $D$ with vertex $A$.
6. (Representables preserve limits) For any set $\mathfrak{V}$, every representable functor $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$ preserves limits of every shape; $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$ is not needed.
:::

## 직관

[[cone-and-limit|도식·뿔·극한]]의 (2)는 "$L$로 가는 사상은 꼭짓점이 같은 뿔과 정확히 짝지어진다"는 것이 극한의 정의와 같다고 말했습니다. [[limits-of-sets|집합의 극한]]은 집합의 도식의 극한이 "맞물리는 원소의 족 전체의 집합"이라고 말했습니다. 사상 집합 함자 $H^A$로 $D$를 옮기면 $D(i)$ 자리에 집합 $\mathscr{A}(A, D(i))$가 오고, 맞물리는 원소의 족이란 $D$의 사상을 따라 맞물리는 사상의 족, 곧 꼭짓점이 $A$인 뿔입니다((1)). 그래서 두 정리의 문장이 하나로 겹치고, "$\mathscr{A}(A, L)$이 뿔의 집합과 짝지어진다"는 극한의 정의가 그대로 "$H^A$가 극한을 집합의 극한으로 보낸다"는 말이 됩니다((2), (3)).

거꾸로 읽으면, 모든 $A'$에서 그렇게 짝지어지는 뿔은 극한입니다((4)). 극한이라는 성질을 대상 하나하나에서 보이는 집합의 성질로 판정할 수 있다는 뜻입니다. 대상 하나만으로는 모자랍니다(아래 반례).

반대 범주에서는 화살표가 뒤집히므로, 쌍대곱에서 나가는 사상이 두 사상의 쌍과 짝지어진다는 것처럼 쌍대극한에서 나가는 사상은 쌍대뿔과 짝지어집니다. 그래서 $H_A$는 쌍대극한을 쌍대극한이 아닌 극한으로 보냅니다((5)).

## 증명

:::idea
(1)은 두 집합의 정의를 나란히 놓습니다. $H^A(D(u))$는 $D(u)$를 왼쪽에 합성하는 함수이므로 $L_{H^A \circ D}$의 맞물림 조건이 뿔의 조건 (K2)와 같습니다. (2)도 정의를 풀어 쓰는 것이고, (3)과 (4)는 [[cone-and-limit|도식·뿔·극한]]의 (2)와 [[limits-of-sets|집합의 극한]]의 (2)를 (2)로 잇습니다. (5)는 반대 범주에 (3)을 씁니다. (6)은 표현의 자연 동형 $\alpha$로 $X(L)$을 $\mathscr{A}(A, L)$로, $L_{X \circ D}$를 $\operatorname{Cn}(A, D)$로 옮겨 (2)의 전단사로 돌아옵니다.
:::

:::proof
**(1)** $u \in \mathscr{I}(i, j)$이면 $(H^A \circ D)(i) = \mathscr{A}(A, D(i))$이고 $(H^A \circ D)(u)$의 셋째 성분은 $x \in \mathscr{A}(A, D(i))$를 $D(u) \circ x$로 보내는 함수이다. 따라서
$$
\begin{aligned}
&L_{H^A \circ D} \\
&= \{\, x \in \mathfrak{U}^{\operatorname{Ob}\mathscr{I}} : \\
&\text{모든 } i \text{에서 } x(i) \in \mathscr{A}(A, D(i)), \\
&\text{모든 } u \in \mathscr{I}(i, j) \text{에서} \\
&D(u) \circ x(i) = x(j) \,\}
\end{aligned}
$$
이다. 이 집합의 원소 $x$는 값이 모두 $\operatorname{Mor}\mathscr{A}$에 있으므로 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$이기도 하고([[function|함수]]의 "공역은 선언하기 나름이다"), 두 조건은 뿔의 (K1), (K2)이다. 거꾸로 $f \in \operatorname{Cn}(A, D)$이면 값이 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$에 있으므로 $f \in \mathfrak{U}^{\operatorname{Ob}\mathscr{I}}$이고 두 조건을 만족한다. 두 집합은 같은 원소를 가지므로 같다.

**(2)** [[cone-and-limit|도식·뿔·극한]]의 (8)에 의해 $(H^A(L), H^A p) = (\mathscr{A}(A, L), H^A p)$는 $H^A \circ D$ 위의 뿔이다. $h \in \mathscr{A}(A, L)$이면 $\theta_{H^A p}(h)$는 $i$에서의 값이 $H^A(p_i)(h) = p_i \circ h$인 함수이고, 이것은 $p \circ h = \Phi_A(h)$이다. (1)에 의해 두 함수의 공역도 같다.

**(3)** [[cone-and-limit|도식·뿔·극한]]의 (2)에 의해 $\Phi_A$는 전단사이고, (2)에 의해 $\theta_{H^A p}$가 전단사이다. [[limits-of-sets|집합의 극한]]의 (2)의 (i)에 의해 $(\mathscr{A}(A, L), H^A p)$는 $H^A \circ D$의 극한이다. $A$와 $D$가 아무것이어도 되므로 $H^A$는 모든 도식의 극한을 지킨다.

**(4)** 극한이면 (3)에서 나온다. 거꾸로 모든 $A'$에서 $(\mathscr{A}(A', L), H^{A'} p)$가 극한이라 하자. $1_{A'} \in \operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이므로 $\mathfrak{U} \ne \emptyset$이고, [[limits-of-sets|집합의 극한]]의 (2)의 (ii)에 의해 $\theta_{H^{A'} p}$는 전단사이다. (2)에 의해 모든 $A'$에서 $\Phi_{A'}$가 전단사이고, [[cone-and-limit|도식·뿔·극한]]의 (2)에 의해 $(L, p)$는 $D$의 극한이다.

**(5)** [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (1)에 의해 $(C, c)$는 $\mathscr{A}^{\mathrm{op}}$에서 $D^{\mathrm{op}}$의 극한이고, 꼭짓점이 $A$인 $D$ 위의 쌍대뿔의 $f$ 전체는 $\mathscr{A}^{\mathrm{op}}$에서 $\operatorname{Cn}(A, D^{\mathrm{op}})$이다. [[hom-functors|사상 집합 함자]]의 (3)에 의해 $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^A$는 $\mathscr{A}$에서 만든 $H_A$와 같은 순서쌍이고, $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이다. 따라서 $\mathscr{A}^{\mathrm{op}}$와 $D^{\mathrm{op}}$에 (1)과 (3)을 쓰면 두 주장이 나온다. $\mathscr{A}^{\mathrm{op}}(A, C) = \mathscr{A}(C, A)$이다.

**(6)** $(A, \alpha)$가 $X$의 표현이라 하자. $\mathfrak{V}' = \mathfrak{V} \cup \operatorname{Mor}\mathscr{A}$이고 $\alpha$는 자연 동형 $H^A \to I \circ X$이다([[representable-functor|표현가능 함자]]). 그 (7)에 의해 모든 대상 $B$에서 $\alpha_B : \mathscr{A}(A, B) \to X(B)$는 전단사이다. [[hom-functors|사상 집합 함자]]의 (5)의 (i)에 의해 $I \circ X$는 $X$와 같은 순서쌍이고, $\mathbf{Set}_{\mathfrak{V}'}$의 합성은 함수의 합성이므로, [[natural-transformation|자연 변환]]의 (N2)는 모든 $g \in \mathscr{A}(B, B')$과 $h \in \mathscr{A}(A, B)$에서
$$
X(g)(\alpha_B(h)) = \alpha_{B'}(g \circ h)
$$
라는 것이다.

$(L, p)$가 도식 $D : \mathscr{I} \to \mathscr{A}$의 극한이라 하자. [[cone-and-limit|도식·뿔·극한]]의 (8)에 의해 $(X(L), Xp)$는 $\mathbf{Set}_{\mathfrak{V}}$에서 $X \circ D$ 위의 뿔이다. $f \in \operatorname{Cn}(A, D)$이면 $i$에서의 값이 $\alpha_{D(i)}(f_i)$인 함수를 $\beta(f)$로 쓴다. $\beta(f)(i) \in X(D(i)) \subseteq \mathfrak{V}$이고, $u \in \mathscr{I}(i, j)$이면 위 등식과 (K2)에 의해
$$
\begin{aligned}
&X(D(u))(\alpha_{D(i)}(f_i)) \\
&= \alpha_{D(j)}(D(u) \circ f_i) \\
&= \alpha_{D(j)}(f_j)
\end{aligned}
$$
이므로 $\beta(f) \in L_{X \circ D}$이다. 이렇게 정한 $\beta : \operatorname{Cn}(A, D) \to L_{X \circ D}$는 전단사이다. 성분마다 $\alpha_{D(i)}$가 단사이므로 $\beta$는 단사이다. $x \in L_{X \circ D}$이면 $f_i = \alpha_{D(i)}^{-1}(x(i)) \in \mathscr{A}(A, D(i))$로 둔 함수 $f$에서, $u \in \mathscr{I}(i, j)$이면
$$
\begin{aligned}
\alpha_{D(j)}(D(u) \circ f_i) &= X(D(u))(x(i)) \\
&= x(j) = \alpha_{D(j)}(f_j)
\end{aligned}
$$
이고 $\alpha_{D(j)}$가 단사이므로 $D(u) \circ f_i = f_j$이다. 따라서 $f \in \operatorname{Cn}(A, D)$이고 $\beta(f) = x$이므로 $\beta$는 전사이다.

$h \in \mathscr{A}(A, L)$이면 위 등식에 의해 $\theta_{Xp}(\alpha_L(h))$의 $i$에서의 값은 $X(p_i)(\alpha_L(h)) = \alpha_{D(i)}(p_i \circ h)$이고, 이것은 $\beta(\Phi_A(h))$의 $i$에서의 값이다. 따라서 $\theta_{Xp} \circ \alpha_L = \beta \circ \Phi_A$이고, $\theta_{Xp} = \beta \circ \Phi_A \circ \alpha_L^{-1}$은 전단사의 합성이므로 전단사이다([[cone-and-limit|도식·뿔·극한]]의 (2)에 의해 $\Phi_A$는 전단사이다). [[limits-of-sets|집합의 극한]]의 (2)의 (i)에 의해 $(X(L), Xp)$는 $\mathbf{Set}_{\mathfrak{V}}$에서 $X \circ D$의 극한이다.
:::

## 예시와 반례

:::example[H^A 가 동등자를 지킨다]
$(E, e)$가 $s, t \in \mathscr{A}(X, Y)$의 동등자라 합시다. [[equalizer|동등자]]의 (3)의 (ii)에 의해, 대상 $0$, $1$에서의 값이 $e$, $s \circ e$인 함수를 $p$라 할 때 $(E, p)$는 도식 $D^{\mathsf{E}}_{s, t}$의 극한입니다. (3)에 의해 $(\mathscr{A}(A, E), H^A p)$는 $H^A \circ D^{\mathsf{E}}_{s, t}$의 극한이고, 동등자의 (3)에 의해 이 도식은 $D^{\mathsf{E}}_{H^A(s), H^A(t)}$이므로, 다시 동등자의 (3)의 (ii)에 의해 $(\mathscr{A}(A, E), H^A(e))$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $H^A(s)$와 $H^A(t)$의 동등자입니다. 여기서 $H^A(e)$, $H^A(s)$, $H^A(t)$의 함수는 왼쪽에 $e$, $s$, $t$를 합성하는 함수입니다. 이것을 직접 풀어 쓰면, 왼쪽에 $e$를 합성하는 함수 $\mathscr{A}(A, E) \to \mathscr{A}(A, X)$는 단사이고 그 상은 $\{g \in \mathscr{A}(A, X) : s \circ g = t \circ g\}$라는 것입니다. 동등자의 정의가 바로 "$s \circ g = t \circ g$인 $g$마다 $e \circ h = g$인 $h$가 정확히 하나 있다"이기 때문입니다. [[equalizer|동등자]]의 (5)의 집합 $\{x : s(x) = t(x)\}$가 여기서는 $\{g : s \circ g = t \circ g\}$입니다.
:::

:::counterexample[대상 하나에서만 보면 모자란다]
$\mathfrak{U}_0 = \{0, 1\}$이고 $\mathscr{A} = \mathbf{Set}_{\mathfrak{U}_0}$, $\mathfrak{U} = \operatorname{Mor}\mathscr{A}$라 합시다. 빈 범주 모양의 도식 $(\emptyset, \emptyset)$ 위의 뿔 $(\{0, 1\}, \emptyset)$을 봅시다. $\emptyset$에서 $\{0, 1\}$로의 사상은 $(\emptyset, \{0, 1\}, \emptyset)$ 하나뿐이므로 $\mathscr{A}(\emptyset, \{0, 1\})$은 원소가 하나인 $\mathfrak{U}$의 부분집합이고, [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상입니다. 따라서 [[cone-and-limit|도식·뿔·극한]]의 (7)의 (ii)에 의해 $(\mathscr{A}(\emptyset, \{0, 1\}), \emptyset)$는 빈 도식의 극한입니다. 그러나 $\{0\}$에서 $\{0, 1\}$로의 사상은 둘이므로 $\{0, 1\}$은 $\mathscr{A}$의 끝 대상이 아니고, $(\{0, 1\}, \emptyset)$는 극한이 아닙니다. 그래서 (4)에서 "모든 $A'$에서"를 대상 하나로 줄일 수 없습니다.
:::

## 확인 질문

:::check[준순서의 범주에서 (3)은 무엇을 말하는가?]
준순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$에서 $\mathscr{C}_{\preceq}(a, b)$는 $a \preceq b$이면 $\{(a, b)\}$이고 아니면 공집합입니다. 그래서 $\operatorname{Cn}(a, D)$는 모든 $i$에서 $a \preceq D(i)$일 때 원소가 하나이고 아니면 공집합입니다. $\mathfrak{U}$가 $\preceq$를 품는다고 하고 $(L, p)$가 $D$의 극한이라 합시다. (3)의 증명에서와 같이 [[cone-and-limit|도식·뿔·극한]]의 (2)에 의해 $\Phi_a : \mathscr{C}_{\preceq}(a, L) \to \operatorname{Cn}(a, D)$가 전단사이고, (2)와 (1)에 의해 이것이 $\theta_{H^a p} : \mathscr{C}_{\preceq}(a, L) \to L_{H^a \circ D}$와 같은 함수이므로 두 집합은 동시에 비거나 동시에 원소가 하나입니다. 곧 "$a \preceq L$인 것은 정확히 모든 $i$에서 $a \preceq D(i)$일 때"입니다. $L$은 모든 $D(i)$ 아래에 있고, 모든 $D(i)$ 아래에 있는 $a$는 모두 $L$ 아래에 있습니다.
:::

:::check[H_A 를 쌍대곱에 쓰면 무엇이 나오는가?]
$(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱이라 합시다. 원소가 둘인 이산 범주 모양의 쌍대극한이므로([[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (2)의 (i)), (5)에 의해 그 반대 범주 모양의 도식에서 극한이 나옵니다. 이산 범주의 사상은 항등사상 $(i, i)$뿐이므로 반대 범주의 정의에 의해 반대 범주도 같은 이산 범주이고, 따라서 $\mathscr{A}(S, A)$와 두 함수 $- \circ i_1$, $- \circ i_2$는 $\mathbf{Set}_{\mathfrak{U}}$에서 이산 모양 도식의 극한이고, [[cone-and-limit|도식·뿔·극한]]의 (7)의 (i)에 의해 $\mathscr{A}(X, A)$와 $\mathscr{A}(Y, A)$의 곱입니다. 곧 사상 $S \to A$는 두 사상 $X \to A$, $Y \to A$의 쌍과 짝지어지고, 이것은 [[coproduct|쌍대곱]]의 (3)과 같은 내용입니다.
:::
