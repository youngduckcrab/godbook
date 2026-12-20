---
title: 요네다 보조정리
title_en: Yoneda Lemma
aliases: [요네다의 보조정리, 사상 집합 함자에서 나가는 자연 변환, Yoneda lemma]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 집합의 범주로 가는 반변 함자 X 와 대상 A 에 대하여, 사상 집합 함자 H_A 에서 X 로의 자연 변환 α 를 항등사상에서의 값 α_A(1_A) 로 보내는 함수는 자연 변환 전체에서 X(A) 로의 전단사이고, 그 역은 x 를 f 에서의 값이 X(f)(x) 인 자연 변환 x̃ 로 보낸다. 곧 H_A 에서 나가는 자연 변환은 1_A 에서의 값 하나로 정해진다. 이 전단사는 대상 A 를 사상으로 바꾸는 것과 함자 X 를 자연 변환으로 바꾸는 것과 어울리고, 함자와 H^A 에 대해서도 같은 것이 성립한다.
requires: [set, function, inverse-function, injective-surjective-bijective, category, functor, opposite-and-product-category, categories-of-structures, subcategory, natural-transformation, hom-functors, representable-functor, preorder, small-categories-as-structures]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 4.2절 The Yoneda lemma, Theorem 4.2.1, p.94 (bct.txt:4307–4309), 증명 pp.95–98 (bct.txt:4360–4512), 연습문제 4.2.2, p.99 (bct.txt:4518)
    checked: original
    note: "출처 Theorem 4.2.1(p.94)은 국소적으로 작은 범주 A 에 대하여 [A^op, Set](H_A, X) ≅ X(A) 가 A ∈ A 와 X ∈ [A^op, Set] 에 대하여 자연스럽다고 진술하고, 그 앞(p.94)에서 'A natural transformation H_A → X is an element of X(A).' 라고 풀어 쓴다. 출처의 증명(pp.95–98)은 α 를 α̂ = α_A(1_A) 로, x 를 x̃_B(f) = (X f)(x) 로 보내는 두 함수를 정하고 서로 역임을 보이며, 그 가운데 등식 (4.5) (X f)(α_A(1_A)) = α_B(f) 를 자연성 네모를 1_A 에서 계산해 얻는다. 이 항목의 (1)이 같은 두 함수와 같은 등식이다. 출처는 자연성을 두 함자 A^op × [A^op, Set] → Set 사이의 자연 동형으로 말하고, 증명에서는 Lemma 1.3.11 과 연습문제 1.3.29 로 A 와 X 각각의 자연성 네모 둘로 줄여 확인한다. 이 항목은 그 두 네모를 (2)와 (3)의 등식으로 진술한다. 출처의 X 는 Set 값이고, 이 항목은 Set_𝔙 값의 X 를 사상 집합을 품는 Set_𝔙′ 로 넓혀 비교한다. 출처 연습문제 4.2.2(p.99)는 요네다 보조정리의 쌍대를 적어 보라고 한다. 이 항목의 (4)가 함자 X 와 H^A 에 대한 판이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 합성, 항등사상 $1_A$, (C4)는 [[category|범주]]의 것이고, 함자와 반변 함자, 함자의 합성, (F2), (F3)은 [[functor|함자]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. $\mathbf{Set}_{\mathfrak{U}}$와 세쌍은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 포함 함자는 [[subcategory|부분범주]]의 것이다. 자연 변환, 성분, (N1), (N2), $\operatorname{Nat}(F, G)$, 성분마다의 합성은 [[natural-transformation|자연 변환]]의 것이다. 사상 집합 함자 $H_A$, $H^A$와 자연 변환 $H_f$, $H^f$는 [[hom-functors|사상 집합 함자]]의 것이고, $\mathfrak{V}' = \mathfrak{V} \cup \operatorname{Mor}\mathscr{A}$와 포함 함자 $I : \mathbf{Set}_{\mathfrak{V}} \to \mathbf{Set}_{\mathfrak{V}'}$은 [[representable-functor|표현가능 함자]]의 것이다. [[categories-of-structures|집합·군·위상공간의 범주]]의 약속대로 $\mathbf{Set}_{\mathfrak{V}'}$의 사상 $(S, T, g)$의 셋째 성분인 함수도 같은 이름으로 쓰고 그 값을 $g(p)$로 쓴다. 이 항목에서 $\mathscr{A}$는 범주이고 $\mathfrak{V}$는 집합이며 $A \in \operatorname{Ob}\mathscr{A}$이다.

**원소가 정하는 성분의 족.** $X$가 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자이고 $x \in X(A)$라 하자. $B \in \operatorname{Ob}\mathscr{A}$에서의 값이 세쌍 $(\mathscr{A}(B, A), X(B), t)$인 $\operatorname{Ob}\mathscr{A}$ 위의 함수를 $\tilde{x}$로 쓴다. 여기서 $t$는 $f \in \mathscr{A}(B, A)$에서의 값이 $X(f)(x)$인 함수 $\mathscr{A}(B, A) \to X(B)$이다. $X$가 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$이고 $x \in X(A)$이면, $B$에서의 값이 세쌍 $(\mathscr{A}(A, B), X(B), t)$이고 $t$가 $f \in \mathscr{A}(A, B)$에서의 값이 $X(f)(x)$인 함수인 것도 $\tilde{x}$로 쓴다. 어느 쪽인지는 $X$가 정한다.

다음이 성립한다.

1. (요네다 보조정리) $X$가 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자라 하자. $H_A$와 $I \circ X$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$이다.
   - (i) $x \in X(A)$이면 $\tilde{x}$는 $H_A$에서 $I \circ X$로의 자연 변환이고, $\tilde{x}_A(1_A) = x$이다.
   - (ii) $\alpha : H_A \to I \circ X$가 자연 변환이면 모든 $B \in \operatorname{Ob}\mathscr{A}$와 $f \in \mathscr{A}(B, A)$에서 $\alpha_B(f) = X(f)(\alpha_A(1_A))$이다. 곧 $\alpha$는 $x = \alpha_A(1_A)$가 정하는 $\tilde{x}$와 같다.
   - (iii) $\alpha$에서의 값이 $\alpha_A(1_A)$인 함수 $\operatorname{Nat}(H_A, I \circ X) \to X(A)$는 전단사이고, 그 역함수는 $x$를 $\tilde{x}$로 보낸다.
2. (대상을 바꾸기) (1)의 $X$와 $A' \in \operatorname{Ob}\mathscr{A}$, $f \in \mathscr{A}(A', A)$에 대하여 $H_f$는 $\mathbf{Set}_{\mathfrak{V}'}$로 가는 함자 $H_{A'}$에서 $H_A$로의 자연 변환이기도 하다. $\alpha \in \operatorname{Nat}(H_A, I \circ X)$이면 $\alpha \circ H_f \in \operatorname{Nat}(H_{A'}, I \circ X)$이고
   $$
   (\alpha \circ H_f)_{A'}(1_{A'}) = X(f)\bigl(\alpha_A(1_A)\bigr)
   $$
   이다. 곧 $x \in X(A)$이면 $\tilde{x} \circ H_f$는 $X(f)(x) \in X(A')$이 정하는 자연 변환이다.
3. (함자를 바꾸기) (1)의 $X$와 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자 $Y$, 자연 변환 $\theta : X \to Y$에 대하여 $\theta$는 $I \circ X$에서 $I \circ Y$로의 자연 변환이기도 하다. $\alpha \in \operatorname{Nat}(H_A, I \circ X)$이면 $\theta \circ \alpha \in \operatorname{Nat}(H_A, I \circ Y)$이고 $(\theta \circ \alpha)_A(1_A) = \theta_A(\alpha_A(1_A))$이다. 곧 $x \in X(A)$이면 $\theta \circ \tilde{x}$는 $\theta_A(x) \in Y(A)$가 정하는 자연 변환이다.
4. (함자 판) $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 함자라 하자.
   - (i) $x \in X(A)$이면 $\tilde{x}$는 $H^A$에서 $I \circ X$로의 자연 변환이고 $\tilde{x}_A(1_A) = x$이다.
   - (ii) $\alpha : H^A \to I \circ X$가 자연 변환이면 모든 $B$와 $f \in \mathscr{A}(A, B)$에서 $\alpha_B(f) = X(f)(\alpha_A(1_A))$이다. 곧 $\alpha$는 $x = \alpha_A(1_A)$가 정하는 $\tilde{x}$와 같다.
   - (iii) $\alpha$에서의 값이 $\alpha_A(1_A)$인 함수 $\operatorname{Nat}(H^A, I \circ X) \to X(A)$는 전단사이고, 그 역함수는 $x$를 $\tilde{x}$로 보낸다.
   - (iv) $f \in \mathscr{A}(A, A')$이고 $\alpha \in \operatorname{Nat}(H^A, I \circ X)$이면 $\alpha \circ H^f \in \operatorname{Nat}(H^{A'}, I \circ X)$이고 $(\alpha \circ H^f)_{A'}(1_{A'}) = X(f)(\alpha_A(1_A))$이다.
   - (v) $Y : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 함자이고 $\theta : X \to Y$가 자연 변환이면, $\theta \in \operatorname{Nat}(I \circ X, I \circ Y)$이고 $\alpha \in \operatorname{Nat}(H^A, I \circ X)$에서 $(\theta \circ \alpha)_A(1_A) = \theta_A(\alpha_A(1_A))$이다.
5. (공역이 사상을 품을 때) $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$이면 $I \circ X = X$이고 $I \circ Y = Y$이므로, (1)–(4)에서 $I \circ X$와 $I \circ Y$를 $X$와 $Y$로 바꿔 읽어도 된다. 특히 이때 $\alpha$에서의 값이 $\alpha_A(1_A)$인 함수 $\operatorname{Nat}(H_A, X) \to X(A)$는 전단사이다.
:::

:::english
Categories, functors, contravariant functors, opposite categories, $\mathbf{Set}_{\mathfrak{U}}$, inclusion functors, natural transformations and $\operatorname{Nat}(F, G)$, the hom functors $H_A$, $H^A$, $H_f$, $H^f$, and $\mathfrak{V}' = \mathfrak{V} \cup \operatorname{Mor}\mathscr{A}$ with the inclusion $I : \mathbf{Set}_{\mathfrak{V}} \to \mathbf{Set}_{\mathfrak{V}'}$ are as on this site. Let $\mathscr{A}$ be a category, $\mathfrak{V}$ a set and $A$ an object.

**The family given by an element.** If $X$ is a contravariant functor from $\mathscr{A}$ to $\mathbf{Set}_{\mathfrak{V}}$ and $x \in X(A)$, write $\tilde{x}$ for the function on $\operatorname{Ob}\mathscr{A}$ whose value at $B$ is the triple $(\mathscr{A}(B, A), X(B), t)$, where $t(f) = X(f)(x)$. If $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$ is a functor, $\tilde{x}$ has value $(\mathscr{A}(A, B), X(B), t)$ at $B$ with $t(f) = X(f)(x)$.

The following hold.

1. (Yoneda lemma) Let $X$ be a contravariant functor from $\mathscr{A}$ to $\mathbf{Set}_{\mathfrak{V}}$. (i) For $x \in X(A)$, $\tilde{x}$ is a natural transformation $H_A \to I \circ X$ with $\tilde{x}_A(1_A) = x$. (ii) If $\alpha : H_A \to I \circ X$ is natural, then $\alpha_B(f) = X(f)(\alpha_A(1_A))$ for all $B$ and $f \in \mathscr{A}(B, A)$, so $\alpha$ is the $\tilde{x}$ given by $x = \alpha_A(1_A)$. (iii) The function $\operatorname{Nat}(H_A, I \circ X) \to X(A)$ sending $\alpha$ to $\alpha_A(1_A)$ is a bijection whose inverse sends $x$ to $\tilde{x}$.
2. (Changing the object) For $f \in \mathscr{A}(A', A)$, $H_f$ is also a natural transformation $H_{A'} \to H_A$ of functors into $\mathbf{Set}_{\mathfrak{V}'}$, and $(\alpha \circ H_f)_{A'}(1_{A'}) = X(f)(\alpha_A(1_A))$ for $\alpha \in \operatorname{Nat}(H_A, I \circ X)$; that is, $\tilde{x} \circ H_f$ is the transformation given by $X(f)(x)$.
3. (Changing the functor) If $Y$ is another contravariant functor and $\theta : X \to Y$ is natural, then $\theta$ is also natural $I \circ X \to I \circ Y$, and $(\theta \circ \alpha)_A(1_A) = \theta_A(\alpha_A(1_A))$; that is, $\theta \circ \tilde{x}$ is the transformation given by $\theta_A(x)$.
4. (Covariant version) For a functor $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$: (i) $\tilde{x}$ is natural $H^A \to I \circ X$ with $\tilde{x}_A(1_A) = x$; (ii) $\alpha_B(f) = X(f)(\alpha_A(1_A))$ for $f \in \mathscr{A}(A, B)$; (iii) sending $\alpha$ to $\alpha_A(1_A)$ is a bijection $\operatorname{Nat}(H^A, I \circ X) \to X(A)$ whose inverse sends $x$ to $\tilde{x}$; (iv) for $f \in \mathscr{A}(A, A')$, $(\alpha \circ H^f)_{A'}(1_{A'}) = X(f)(\alpha_A(1_A))$; (v) for a natural $\theta : X \to Y$, $(\theta \circ \alpha)_A(1_A) = \theta_A(\alpha_A(1_A))$.
5. (Codomain containing the morphisms) If $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$, then $I \circ X = X$ and $I \circ Y = Y$, so $I$ may be dropped in (1)–(4).
:::

## 직관

$H_A$의 원소는 $A$로 들어오는 사상들이고, 그 가운데 $1_A$는 특별합니다. $B$에서 $A$로 가는 아무 사상 $f$도 $1_A$에 $H_A(f)$를 씌운 것, 곧 $1_A \circ f = f$로 얻어지기 때문입니다. 그래서 $H_A$에서 나가는 자연 변환 $\alpha$는 $1_A$를 어디로 보내는지만 정하면 나머지가 모두 정해집니다. 자연성 네모는 "먼저 $f$로 당긴 뒤 $\alpha$로 보내나, 먼저 $\alpha$로 보낸 뒤 $X(f)$로 당기나 같다"고 말하므로, $f = H_A(f)(1_A)$에서의 값은 $X(f)(\alpha_A(1_A))$일 수밖에 없습니다((1)의 (ii)). 거꾸로 $X(A)$의 원소 $x$ 하나를 아무것이나 정해 $1_A$의 상으로 삼으면, 그 식으로 정한 $\tilde{x}$는 늘 자연 변환입니다((1)의 (i)). 출처는 이것을 "$H_A$에서 $X$로의 자연 변환은 $X(A)$의 원소이다"라고 줄여 말합니다.

자연성이 쓰이는 곳은 (1)의 (ii)의 한 줄, 그것도 $f$에서의 네모를 $1_A$ 한 점에서 계산하는 곳뿐입니다. 성분의 족이 (N1)만 만족하고 자연성을 만족하지 않으면 $1_A$에서의 값이 나머지를 정하지 않습니다(아래 반례).

(2)와 (3)은 이 전단사가 "자연스럽다"는 말을 풀어 쓴 것입니다. 대상 $A$를 사상 $f : A' \to A$로 바꾸면 왼쪽에서는 $H_f$를 앞에 합성하고 오른쪽에서는 $X(f)$를 씌우는데, 두 일이 전단사를 거쳐 맞아떨어집니다. 함자 $X$를 자연 변환 $\theta$로 바꿀 때도 같습니다.

## 증명

:::idea
$\tilde{x}$가 자연 변환이라는 것은 $X$가 합성의 순서를 바꿔 지킨다는 것을 두 쪽에 넣어 비교하면 된다. 거꾸로 자연 변환 $\alpha$는 자연성 네모를 $1_A$에서 계산하면 $\alpha_A(1_A)$가 정하는 $\tilde{x}$와 같아진다. 두 함수가 서로 역이므로 전단사이다. (2)와 (3)은 $1_{A'}$와 $1_A$에서 성분을 계산한다. (4)는 같은 계산을 합성의 방향만 바꿔 한다.
:::

:::hint
- (1)의 (i): $g \in \mathscr{A}(B', B)$이고 $f \in \mathscr{A}(B, A)$이면 $X(g)(X(f)(x)) = X(f \circ g)(x)$이다.
- (1)의 (ii): $f \in \mathscr{A}(B, A)$에서의 자연성 네모를 $1_A \in \mathscr{A}(A, A)$에서 계산하면 $1_A \circ f = f$이다.
- (2): $(\alpha \circ H_f)_{A'}(1_{A'}) = \alpha_{A'}(f \circ 1_{A'})$이다.
:::

:::proof
**준비.** [[hom-functors|사상 집합 함자]]의 (1)에 의해 $H_A$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\operatorname{Mor}\mathscr{A}}$이고, 같은 항목의 (5)의 (i)을 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}'$에 쓰면 $H_A$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$이기도 하다. 같은 (5)의 (i)을 $\mathfrak{V} \subseteq \mathfrak{V}'$에 쓰면 $I \circ X$는 $X$와 같은 순서쌍인 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$이다. 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$ 사이의 자연 변환에서 (N2)는, $\mathscr{A}^{\mathrm{op}}(B, B') = \mathscr{A}(B', B)$이므로, 모든 $B, B'$과 $g \in \mathscr{A}(B', B)$에서
$$
(I \circ X)(g) \circ \alpha_B = \alpha_{B'} \circ H_A(g)
$$
라는 조건이다. 여기서 $H_A(g) = (\mathscr{A}(B, A), \mathscr{A}(B', A), - \circ g)$이고, [[functor|함자]]의 (6)에 의해 $X(g)$는 $\mathbf{Set}_{\mathfrak{V}}$의 사상 $X(B) \to X(B')$이다. $\mathbf{Set}_{\mathfrak{V}'}$에서 두 사상이 같은 것은 정의역, 공역, 셋째 성분의 함수가 모두 같을 때이고, 합성의 셋째 성분은 함수의 합성이다([[categories-of-structures|집합·군·위상공간의 범주]]).

**(1)의 (i).** $x \in X(A)$라 하자. $B \in \operatorname{Ob}\mathscr{A}$이고 $f \in \mathscr{A}(B, A)$이면 [[functor|함자]]의 (6)에 의해 $X(f)$는 $X(A)$에서 $X(B)$로의 사상이므로 $X(f)(x) \in X(B)$이다. 또 $\mathscr{A}(B, A) \subseteq \operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}'$이고 $X(B) \subseteq \mathfrak{V} \subseteq \mathfrak{V}'$이므로 $\tilde{x}_B$는 $\mathbf{Set}_{\mathfrak{V}'}$에서 $H_A(B)$로부터 $(I \circ X)(B)$로의 사상이고 (N1)이 성립한다. (N2): $g \in \mathscr{A}(B', B)$라 하자. 두 쪽은 모두 $\mathscr{A}(B, A)$에서 $X(B')$로의 사상이다. $f \in \mathscr{A}(B, A)$에서 두 쪽의 값은
$$
\begin{aligned}
&X(g)\bigl(X(f)(x)\bigr) \\
&\quad = \bigl(X(g) \circ X(f)\bigr)(x), \\
&\tilde{x}_{B'}(f \circ g) = X(f \circ g)(x)
\end{aligned}
$$
이고, [[functor|함자]]의 (6)의 (ii)에 의해 $X(f \circ g) = X(g) \circ X(f)$이므로 같다. 따라서 $\tilde{x}$는 자연 변환이다. 또 같은 (6)의 (iii)에 의해 $X(1_A) = 1_{X(A)}$이고, 이것의 셋째 성분은 항등함수이므로 $\tilde{x}_A(1_A) = X(1_A)(x) = x$이다.

**(1)의 (ii).** $\alpha : H_A \to I \circ X$가 자연 변환이고 $f \in \mathscr{A}(B, A)$라 하자. (N2)를 $B$ 대신 $A$, $B'$ 대신 $B$, $g$ 대신 $f$로 쓰면 $(I \circ X)(f) \circ \alpha_A = \alpha_B \circ H_A(f)$이다. 두 쪽을 $1_A \in \mathscr{A}(A, A)$에서 계산하면, (C4)에 의해 $1_A \circ f = f$이므로
$$
\begin{aligned}
X(f)\bigl(\alpha_A(1_A)\bigr) &= \alpha_B(1_A \circ f) \\
&= \alpha_B(f)
\end{aligned}
$$
이다. 이제 $x = \alpha_A(1_A)$로 두면, 모든 $B$에서 $\alpha_B$와 $\tilde{x}_B$는 (N1)에 의해 정의역이 $\mathscr{A}(B, A)$이고 공역이 $X(B)$이며, 방금 본 등식에 의해 셋째 성분의 값이 모두 같다. 따라서 $\alpha_B = \tilde{x}_B$이고, 두 함수 $\alpha$와 $\tilde{x}$는 $\operatorname{Ob}\mathscr{A}$ 위에서 값이 같으므로 같다.

**(1)의 (iii).** $\Phi(\alpha) = \alpha_A(1_A)$인 함수 $\Phi : \operatorname{Nat}(H_A, I \circ X) \to X(A)$와, (i)에 의해 뜻이 있는 함수 $\Psi(x) = \tilde{x}$인 $\Psi : X(A) \to \operatorname{Nat}(H_A, I \circ X)$를 보자. (i)에 의해 $\Phi(\Psi(x)) = \tilde{x}_A(1_A) = x$이고, (ii)에 의해 $\Psi(\Phi(\alpha)) = \alpha$이다. 따라서 $\Psi$는 $\Phi$의 역함수이고([[inverse-function|역함수]]), $\Phi$는 전단사이다([[injective-surjective-bijective|단사, 전사, 전단사]]).

**(2).** [[hom-functors|사상 집합 함자]]의 (4)의 (i)에 의해 $H_f$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\operatorname{Mor}\mathscr{A}}$인 $H_{A'}$에서 $H_A$로의 자연 변환이고, 같은 항목의 (5)의 (ii)를 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}'$에 쓰면 $\mathbf{Set}_{\mathfrak{V}'}$로 가는 함자 사이의 자연 변환이기도 하다. [[natural-transformation|자연 변환]]의 (3)에 의해 $\alpha \circ H_f \in \operatorname{Nat}(H_{A'}, I \circ X)$이다. 성분마다의 합성의 정의와 $H_f$의 정의, (C4)에 의해
$$
\begin{aligned}
&(\alpha \circ H_f)_{A'}(1_{A'}) \\
&\quad = \alpha_{A'}\bigl((H_f)_{A'}(1_{A'})\bigr) \\
&\quad = \alpha_{A'}(f \circ 1_{A'}) = \alpha_{A'}(f)
\end{aligned}
$$
이고, $f \in \mathscr{A}(A', A)$이므로 (1)의 (ii)에 의해 이것은 $X(f)(\alpha_A(1_A))$이다. 마지막 문장: $\alpha = \tilde{x}$로 두면 (1)의 (i)에 의해 $\tilde{x}_A(1_A) = x$이므로 $(\tilde{x} \circ H_f)_{A'}(1_{A'}) = X(f)(x)$이고, (1)의 (ii)를 $A'$과 $\tilde{x} \circ H_f$에 쓰면 $\tilde{x} \circ H_f$는 $X(f)(x)$가 정하는 자연 변환이다.

**(3).** [[hom-functors|사상 집합 함자]]의 (5)의 (ii)에 의해 $\operatorname{Nat}(X, Y) = \operatorname{Nat}(I \circ X, I \circ Y)$이므로 $\theta$는 $I \circ X$에서 $I \circ Y$로의 자연 변환이다. [[natural-transformation|자연 변환]]의 (3)에 의해 $\theta \circ \alpha \in \operatorname{Nat}(H_A, I \circ Y)$이고, 성분마다의 합성의 정의에 의해 $(\theta \circ \alpha)_A = \theta_A \circ \alpha_A$이므로 $(\theta \circ \alpha)_A(1_A) = \theta_A(\alpha_A(1_A))$이다. 마지막 문장: $\alpha = \tilde{x}$로 두면 이 값은 $\theta_A(x)$이고, (1)의 (ii)를 $Y$와 $\theta \circ \tilde{x}$에 쓰면 $\theta \circ \tilde{x}$는 $\theta_A(x)$가 정하는 자연 변환이다.

**(4).** 같은 계산을 합성의 방향을 바꿔 한다. 이번에는 $H^A$와 $I \circ X$가 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{V}'}$이고([[hom-functors|사상 집합 함자]]의 (1)과 (5)의 (i)), (N2)는 모든 $g \in \mathscr{A}(B, B')$에서 $(I \circ X)(g) \circ \alpha_B = \alpha_{B'} \circ H^A(g)$라는 조건이다. 여기서 $H^A(g) = (\mathscr{A}(A, B), \mathscr{A}(A, B'), g \circ -)$이다.

(i) $f \in \mathscr{A}(A, B)$이면 [[functor|함자]]의 (1)에 의해 $X(f) \in \mathbf{Set}_{\mathfrak{V}}(X(A), X(B))$이므로 $X(f)(x) \in X(B)$이고, (1)의 (i)과 같이 (N1)이 성립한다. $g \in \mathscr{A}(B, B')$이고 $f \in \mathscr{A}(A, B)$이면 (N2)의 두 쪽의 $f$에서의 값은 $X(g)(X(f)(x))$와 $\tilde{x}_{B'}(g \circ f) = X(g \circ f)(x)$이고, (F2)에 의해 $X(g \circ f) = X(g) \circ X(f)$이므로 같다. (F3)에 의해 $\tilde{x}_A(1_A) = X(1_A)(x) = x$이다.

(ii) $f \in \mathscr{A}(A, B)$에서의 네모 $(I \circ X)(f) \circ \alpha_A = \alpha_B \circ H^A(f)$를 $1_A$에서 계산하면 (C4)에 의해 $X(f)(\alpha_A(1_A)) = \alpha_B(f \circ 1_A) = \alpha_B(f)$이다. $x = \alpha_A(1_A)$로 두면 모든 $B$에서 $\alpha_B$와 $\tilde{x}_B$는 정의역 $\mathscr{A}(A, B)$, 공역 $X(B)$, 셋째 성분의 값이 모두 같으므로 $\alpha = \tilde{x}$이다.

(iii) (i)에 의해 $\tilde{x}_A(1_A) = x$이고 (ii)에 의해 $\alpha$는 $\alpha_A(1_A)$가 정하는 $\tilde{x}$이므로, (1)의 (iii)과 같이 두 함수는 서로 역이고 전단사이다.

(iv) [[hom-functors|사상 집합 함자]]의 (4)의 (i)과 (5)의 (ii)에 의해 $H^f$는 $\mathbf{Set}_{\mathfrak{V}'}$로 가는 함자 $H^{A'}$에서 $H^A$로의 자연 변환이고, [[natural-transformation|자연 변환]]의 (3)에 의해 $\alpha \circ H^f \in \operatorname{Nat}(H^{A'}, I \circ X)$이다. $H^f$의 정의와 (C4), (ii)에 의해 $(\alpha \circ H^f)_{A'}(1_{A'}) = \alpha_{A'}(1_{A'} \circ f) = \alpha_{A'}(f) = X(f)(\alpha_A(1_A))$이다.

(v) (3)과 같이 [[hom-functors|사상 집합 함자]]의 (5)의 (ii)에 의해 $\theta \in \operatorname{Nat}(I \circ X, I \circ Y)$이고, $(\theta \circ \alpha)_A = \theta_A \circ \alpha_A$이다.

**(5).** $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$이면 [[representable-functor|표현가능 함자]]의 (1)에 의해 $\mathfrak{V}' = \mathfrak{V}$이고 $I \circ X = X$이다. $Y$도 같다.
:::

## 예시와 반례

:::example[원소가 둘인 순서집합 위의 반변 함자]
정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])의 사상은 $(0, 0)$, $(0, 1)$, $(1, 1)$이고, $(0, 1)$은 $0$에서 $1$로 갑니다. 반변 함자 $X : \mathscr{C}_{\preceq} \to \mathbf{Set}_{\{0, 1\}}$을
$$
\begin{aligned}
&X(0) = \{0\}, \quad X(1) = \{0, 1\}, \\
&X\bigl((0, 1)\bigr) = \bigl(\{0, 1\}, \{0\}, c\bigr)
\end{aligned}
$$
로 둡니다. 여기서 $c$는 값이 $0$인 상수함수이고, 항등사상은 항등사상으로 보냅니다. 합성할 수 있는 쌍에는 늘 항등사상이 끼어 있으므로 [[functor|함자]]의 (6)의 세 조건이 성립합니다.

(1)에 의해 $\operatorname{Nat}(H_1, I \circ X)$는 $X(1)$과 전단사이므로 원소가 둘입니다. 실제로 $H_1(1) = \{(1, 1)\}$, $H_1(0) = \{(0, 1)\}$이고, $x \in X(1)$이 정하는 $\tilde{x}$는
$$
\begin{aligned}
&\tilde{x}_1\bigl((1, 1)\bigr) = x, \\
&\tilde{x}_0\bigl((0, 1)\bigr) = X\bigl((0, 1)\bigr)(x) = 0
\end{aligned}
$$
입니다. $x = 0$과 $x = 1$이 서로 다른 두 자연 변환을 줍니다. 한편 $H_0(1) = \mathscr{C}_{\preceq}(1, 0) = \emptyset$이므로 $H_0$에서 나가는 자연 변환의 $1$에서의 성분은 공집합에서 나가는 함수 하나뿐이고, $\operatorname{Nat}(H_0, I \circ X)$는 $X(0) = \{0\}$처럼 원소가 하나입니다. (2)를 $f = (0, 1) \in \mathscr{C}_{\preceq}(0, 1)$에 쓰면 $\tilde{x} \circ H_{(0, 1)}$은 $X((0, 1))(x) = 0$이 정하는 자연 변환, 곧 그 하나뿐인 원소입니다.
:::

:::counterexample[(N1) 만 만족하는 성분의 족은 1_1 에서의 값으로 정해지지 않는다]
같은 $\mathscr{C}_{\preceq}$ 위에서 반변 함자 $Z$를 $Z(0) = Z(1) = \{0, 1\}$, $Z((0, 1)) = 1_{\{0, 1\}}$로 둡니다. 성분의 족 $\beta$를 $\beta_1((1, 1)) = 0$, $\beta_0((0, 1)) = 1$로 두면 (N1)은 성립하고 $\beta_1(1_1) = 0$입니다. 그러나 (1)의 (ii)의 등식은 $\beta_0((0, 1)) = Z((0, 1))(\beta_1(1_1)) = 0$을 요구하므로 성립하지 않습니다. 실제로 $(0, 1)$에서의 자연성 네모를 $(1, 1)$에서 계산하면 한쪽은 $0$, 다른 쪽은 $1$입니다. $1_1$에서의 값이 같은 $0$인 족이 $\tilde{0}$과 $\beta$ 둘이므로, 자연성이 없으면 $1_1$에서의 값이 족을 정하지 않습니다.
:::

## 확인 질문

:::check[X(A) = ∅ 이면 H_A 에서 I∘X 로의 자연 변환은 몇 개인가?]
없습니다. (1)의 (iii)에 의해 자연 변환 전체는 $X(A) = \emptyset$과 전단사입니다. 직접 보면 성분 $\alpha_A$는 $1_A$를 원소로 갖는 $\mathscr{A}(A, A)$에서 $X(A) = \emptyset$으로의 함수여야 하는데 그런 함수가 없습니다.
:::

:::check[함자 X 와 자연 변환 α : H^A → I∘X 에서 f ∈ 𝒜(A, B) 이면 α_B(f) 는 무엇인가?]
(4)의 (ii)에 의해 $\alpha_B(f) = X(f)(\alpha_A(1_A))$입니다. 반변인 경우와 달리 $f$는 $A$에서 나가고, $X(f)$는 $X(A)$에서 $X(B)$로 갑니다.
:::

:::check[A, A′ ∈ Ob 𝒜 이면 H_A 에서 H_{A′} 으로의 자연 변환은 몇 개인가?]
$X = H_{A'}$, $\mathfrak{V} = \operatorname{Mor}\mathscr{A}$로 두면 (5)에 의해 $\operatorname{Nat}(H_A, H_{A'})$는 $H_{A'}(A) = \mathscr{A}(A, A')$과 전단사입니다. 곧 사상 $A \to A'$의 개수만큼 있습니다. 하나의 $u \in \mathscr{A}(A, A')$이 정하는 $\tilde{u}$는 $f \in \mathscr{A}(B, A)$를 $H_{A'}(f)(u) = u \circ f$로 보내므로 $H_u$와 같습니다.
:::
