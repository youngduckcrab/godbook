---
title: 유도 표현의 차원
title_en: Dimension of an Induced Representation
aliases: [유도 표현의 잉여류 분해, 잉여류 위의 부분공간, 유도 표현의 차원 공식, dimension of induced representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "부분군 H 의 표현 W 에서 유도한 표현 Ind_H^G W 는 왼쪽 잉여류 C 마다 C 밖에서 0 인 함수들의 부분공간 V_C 의 내부 직합이고, G 의 원소 g 는 V_C 를 V_{g·C} 로 옮긴다. C 의 한 점 a 에서의 값을 읽는 사상 V_C → W 는 동형사상이므로 dim Ind_H^G W = [G : H]·dim W 이다."
requires: [function, finite-set, number-of-elements-is-unique, group, group-basic-properties, subgroup, left-coset, lagrange-theorem, group-action, group-action-examples, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, sum-over-a-finite-set-in-an-abelian-group, trace-of-a-block-permuting-map, representation-of-a-group, induced-representation]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.8절 Induced Representations, Remark 4.30 (p.55); 4.9절 The Mackey formula, Theorem 4.32 의 증명 (p.55–56); 4.11절 Examples (p.57)"
    checked: original
    note: "출처 Remark 4.30(p.55)은 오른쪽 잉여류 σ 마다 대표 x_σ 를 고르면 f ∈ Ind_H^G V 가 값 {f(x_σ)} 로 하나로 정해진다고 적고, 그래서 dim Ind_H^G V = dim V·|G|/|H| 라고 적는다. 이 항목의 (3), (4)가 이것이고, 이 항목은 대표의 족을 고르지 않고 잉여류 하나마다 그 원소 a 를 써서 (3)을 진술한다. Theorem 4.32 의 증명(p.55–56)은 V_σ = {f ∈ Ind_H^G V | f(g) = 0 ∀g ∉ σ} 를 두고 Ind_H^G V = ⊕_σ V_σ 라고 적으며, α(f) = f(x_σ) 가 V_σ → V 의 동형사상이라고 적는다. 이 항목의 V_C 와 (2), (3)이 왼쪽 잉여류 꼴의 같은 것이다. 예시 'S₃ 의 원소 두 개인 부분군' 은 출처 4.11절(p.57)의 (1)이 같은 부분군의 두 1차원 표현에서 유도한 3차원 표현을 C² ⊕ C₊, C² ⊕ C₋ 로 적는 것과 같은 대상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "17장 Induced Representation, Proposition 17.2 (p.79–80), Example 17.4 (p.80–81); 18장 Character of the Induced Representation, 18.2 Induced Representations via Invariant-functions, Exercise 18.7 (p.85)"
    checked: original
    note: "출처 Proposition 17.2(p.79–80)는 Definition 17.1 의 유도 표현에서 (1) s_iW = s_ihW, (2) s_iW ∩ s_jW = {0}, (3) G 가 {s_iW} 를 옮긴다, (4) dim V = |G/H| dim W 를 진술한다. 이 항목의 (1), (2), (4)가 함수 공간 꼴의 같은 내용이다. Exercise 18.7 의 (2)(p.85)는 g ∈ s_iH 이면 f(g) = f(s_ih) = h⁻¹f(s_i) 라고 적는다. 이 항목의 (3)의 (i)이 이 식이다. 같은 연습문제의 (3)은 dim V = r·dim(W) 를 보이게 하고 (4)는 s_iH 위에서만 0 이 아닌 함수 f_i 를 생각하게 한다. 예시 'H = {e} 일 때의 조각' 은 Example 17.4(p.80–81)가 자명한 부분군에서 유도한 정칙 표현의 기저를 {se₁ : s ∈ G} 로 적는 것과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이고 $(W, \sigma)$는 $H$의 표현이다. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]]의 것이다. 왼쪽 잉여류 $aH$와 그 전체의 집합 $G/H$는 [[left-coset|잉여류]], 기호 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], $G$의 $G/H$ 위의 작용 $g \cdot C$는 [[group-action-examples|군의 작용의 예]]의 (5)의 잉여류 위의 왼쪽 곱 작용의 것이다. 부분공간의 족과 그 내부 직합은 [[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]의 (1)의 것이다. 선형사상과 동형사상, 차원 $\dim_{\mathbb{C}}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]과 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**잉여류 위의 부분공간.** $C \in G/H$이면
$$
\begin{aligned}
&V_C = \{f \in \operatorname{Ind}_H^G W :{} \\
&\quad \text{모든 } x \in G - C \text{에서 } f(x) = 0_W\}
\end{aligned}
$$
로 쓴다. 이 이름은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

다음이 성립한다.

1. (부분공간과 옮기기) $C \in G/H$이면 $V_C$는 $\operatorname{Ind}_H^G W$의 부분공간이다. $g \in G$이고 $f \in V_C$이면 $\widetilde{\sigma}(g)f \in V_{g \cdot C}$이고, $V_{g \cdot C}$의 모든 원소는 어떤 $f \in V_C$의 $\widetilde{\sigma}(g)f$이다. 또 $x \in C$이면 $gx \in g \cdot C$이다.
2. (잉여류로 나누기) $\operatorname{Ind}_H^G W$는 부분공간의 족 $V_C$ ($C \in G/H$)의 내부 직합이다. $f \in \operatorname{Ind}_H^G W$의 $V_C$-성분은 $C$ 위에서 $f$와 같고 $G - C$에서 값이 $0_W$인 함수이다.
3. (한 점의 값으로 정해진다) $C \in G/H$이고 $a \in C$라 하자.
   - (i) $f \in \operatorname{Ind}_H^G W$이고 $x \in C$이면 $a^{-1}x \in H$이고 $f(x) = \sigma(a^{-1}x)^{-1} f(a)$이다.
   - (ii) $f \in V_C$를 $f(a)$로 보내는 함수 $\operatorname{ev}_a : V_C \to W$는 동형사상이다. 그 역함수는 $w \in W$를, $x \in C$에서 $\sigma(a^{-1}x)^{-1}w$이고 $x \in G - C$에서 $0_W$인 함수로 보낸다.
   - (iii) 따라서 $\dim_{\mathbb{C}} V_C = \dim_{\mathbb{C}} W$이다.
4. (차원)
   $$
   \begin{aligned}
   &\dim_{\mathbb{C}} \operatorname{Ind}_H^G W \\
   &\quad = [G : H] \cdot \dim_{\mathbb{C}} W
   \end{aligned}
   $$
   이다. 특히 $H = \{e\}$이면 $\dim_{\mathbb{C}} \operatorname{Ind}_{\{e\}}^G W = |G| \cdot \dim_{\mathbb{C}} W$이고, $H = G$이면 $\dim_{\mathbb{C}} \operatorname{Ind}_G^G W = \dim_{\mathbb{C}} W$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, $H$ a subgroup of $G$, and $(W, \sigma)$ a representation of $H$. The induced representation $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$, left cosets $aH$ and their set $G/H$, the index $[G : H]$, the action $g \cdot C$ of $G$ on $G/H$ by left multiplication, families of subspaces and their internal direct sums, linear maps, isomorphisms and $\dim_{\mathbb{C}}$ are those of the corresponding entries.

**Subspaces over cosets.** For $C \in G/H$ write
$$
\begin{aligned}
&V_C = \{f \in \operatorname{Ind}_H^G W :{} \\
&\quad f(x) = 0_W \text{ for all } x \in G - C\}.
\end{aligned}
$$
This name is used in this entry and in entries citing it.

The following hold.

1. (Subspaces and moving them) For $C \in G/H$, $V_C$ is a subspace of $\operatorname{Ind}_H^G W$. If $g \in G$ and $f \in V_C$, then $\widetilde{\sigma}(g)f \in V_{g \cdot C}$, and every element of $V_{g \cdot C}$ is $\widetilde{\sigma}(g)f$ for some $f \in V_C$. Also $gx \in g \cdot C$ if $x \in C$.
2. (Splitting along cosets) $\operatorname{Ind}_H^G W$ is the internal direct sum of the family of subspaces $V_C$ ($C \in G/H$). The $V_C$-component of $f \in \operatorname{Ind}_H^G W$ is the function equal to $f$ on $C$ and to $0_W$ on $G - C$.
3. (Determined by the value at one point) Let $C \in G/H$ and $a \in C$.
   - (i) If $f \in \operatorname{Ind}_H^G W$ and $x \in C$, then $a^{-1}x \in H$ and $f(x) = \sigma(a^{-1}x)^{-1} f(a)$.
   - (ii) The function $\operatorname{ev}_a : V_C \to W$ sending $f$ to $f(a)$ is an isomorphism. Its inverse sends $w \in W$ to the function whose value is $\sigma(a^{-1}x)^{-1}w$ at $x \in C$ and $0_W$ at $x \in G - C$.
   - (iii) Hence $\dim_{\mathbb{C}} V_C = \dim_{\mathbb{C}} W$.
4. (Dimension)
   $$
   \begin{aligned}
   &\dim_{\mathbb{C}} \operatorname{Ind}_H^G W \\
   &\quad = [G : H] \cdot \dim_{\mathbb{C}} W.
   \end{aligned}
   $$
   In particular $\dim_{\mathbb{C}} \operatorname{Ind}_{\{e\}}^G W = |G| \cdot \dim_{\mathbb{C}} W$, and $\dim_{\mathbb{C}} \operatorname{Ind}_G^G W = \dim_{\mathbb{C}} W$.
:::

## 직관

유도 표현의 원소 $f$는 잉여류 하나 위에서 한 점의 값으로 정해집니다. $x$가 $a$와 같은 잉여류에 있으면 $x = a(a^{-1}x)$이고 $a^{-1}x \in H$이므로 조건이 $f(x)$를 $f(a)$로 적어 주기 때문입니다((3)의 (i)). 그래서 $f$를 잉여류마다의 조각으로 자르면, 각 조각은 그 잉여류의 한 점에서의 값, 곧 $W$의 원소 하나와 같은 정보를 담습니다. 잉여류가 $[G : H]$개이므로 차원은 $[G : H] \cdot \dim_{\mathbb{C}} W$입니다.

$G$의 작용은 이 조각들을 잉여류가 옮겨지는 대로 옮깁니다. $f$가 잉여류 $C$ 밖에서 $0$이면 $\widetilde{\sigma}(g)f$는 $g \cdot C$ 밖에서 $0$입니다((1)). 이렇게 조각을 옮기는 모습이 다음 항목에서 지표를 계산하는 데 쓰입니다.

조각마다 점 하나를 쓰지만, 모든 잉여류에서 한꺼번에 점을 하나씩 정할 필요는 없습니다. (3)은 잉여류 하나와 그 원소 하나에 대한 진술이고, 차원을 셀 때도 잉여류마다 "그런 원소가 있다"는 것만 씁니다.

## 증명

:::idea
조건 $f(xh) = \sigma(h)^{-1}f(x)$는 잉여류 안에서만 값을 잇고, 다른 잉여류 사이에는 아무 관계도 주지 않습니다. 그래서 $f$를 잉여류마다 자른 조각이 다시 유도 표현에 들어가고((2)), 잉여류 하나 위에서는 한 점의 값이 모든 것을 정합니다((3)). 차원은 내부 직합의 차원 공식에 넣으면 됩니다.
:::

:::proof
아래에서 그냥 "잉여류의 ($m$)"은 [[left-coset|잉여류]]의 ($m$)을, "유도 표현의 ($m$)"은 [[induced-representation|유도 표현]]의 ($m$)을, "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을 가리킨다. 먼저 두 사실을 적는다.

(가) $C \in G/H$이고 $a \in C$이면 잉여류의 (3)에 의해 $C = aH$이고, $x \in G$에 대하여 $x \in C$인 것은 정확히 $a^{-1}x \in H$일 때이다. $C = bH$이면 $a \in bH$이므로 잉여류의 (3)에 의해 $aH = bH$이다.

(나) $C \in G/H$, $x \in C$, $h \in H$이면 $xh \in C$이고, $x \notin C$이면 $xh \notin C$이다. 앞의 것은 $C = xH$이기 때문이고((가)), 뒤의 것은 $xh \in C$이면 $x = (xh)h^{-1} \in (xh)H = C$이기 때문이다.

**1의 증명.** 모든 값이 $0_W$인 함수는 $V_C$에 속하고, $f, f' \in V_C$, $\alpha \in \mathbb{C}$이면 $G - C$의 모든 점에서 $f + \alpha f'$의 값은 $0_W + \alpha 0_W = 0_W$이다. 따라서 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)에 의해 $V_C$는 부분공간이다.

$C = aH$라 하자. 군의 작용의 예의 (5)에 의해 $g \cdot C = (ga)H$이다. $x \in C$이면 $x = ah$인 $h \in H$가 있고 $gx = (ga)h \in (ga)H$이므로 $gx \in g \cdot C$이다. 같은 이유로 $y \in g \cdot C$이면 $g^{-1}y \in g^{-1} \cdot (g \cdot C) = C$이다([[group-action|군의 작용]]의 정의에 의해 $g^{-1} \cdot (g \cdot C) = (g^{-1}g) \cdot C = C$). 이제 $f \in V_C$이고 $x \in G - g \cdot C$라 하자. $g^{-1}x \in C$이면 위의 것에 의해 $x = g(g^{-1}x) \in g \cdot C$이므로 $g^{-1}x \in G - C$이고, $(\widetilde{\sigma}(g)f)(x) = f(g^{-1}x) = 0_W$이다. 따라서 $\widetilde{\sigma}(g)f \in V_{g \cdot C}$이다. $f' \in V_{g \cdot C}$이면 같은 것을 $g^{-1}$과 $g \cdot C$에 쓰면 $f = \widetilde{\sigma}(g^{-1})f' \in V_{g^{-1} \cdot (g \cdot C)} = V_C$이고, 유도 표현의 (2)에 의해 $\widetilde{\sigma}(g)f = \widetilde{\sigma}(e)f' = f'$이다.

**2의 증명.** $f \in \operatorname{Ind}_H^G W$이고 $C \in G/H$이면, $C$ 위에서 $f$와 같고 $G - C$에서 $0_W$인 함수를 $f_C$로 쓴다. $f_C \in \operatorname{Ind}_H^G W$임을 보인다. $x \in G$, $h \in H$라 하자. $x \in C$이면 (나)에 의해 $xh \in C$이므로 $f_C(xh) = f(xh) = \sigma(h)^{-1}f(x) = \sigma(h)^{-1}f_C(x)$이다. $x \notin C$이면 (나)에 의해 $xh \notin C$이므로 $f_C(xh) = 0_W = \sigma(h)^{-1}0_W = \sigma(h)^{-1}f_C(x)$이다. 따라서 $f_C \in \operatorname{Ind}_H^G W$이고 정의에 의해 $f_C \in V_C$이다.

[[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]의 (1)의 (i)을 확인한다. $G/H$는 잉여류의 (4)에 의해 $G$의 분할이고 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 유한집합이다. $f \in \operatorname{Ind}_H^G W$라 하고 $u(C) = f_C$로 둔다. $y \in G$이면 $y$를 원소로 갖는 잉여류 $C_0$이 정확히 하나 있다(잉여류의 (2), (4)). 유도 표현의 (1)에 의해 $y$에서의 값을 읽는 함수는 선형이므로 합의 (5)의 (i)에 의해 $\bigl(\sum_{C \in G/H} f_C\bigr)(y) = \sum_{C \in G/H} f_C(y)$이고, $C \ne C_0$이면 $y \notin C$이므로 $f_C(y) = 0_W$이다. 합의 (4)의 (iv)에 의해 이 합은 $f_{C_0}(y) = f(y)$이다. 따라서 $\sum_{C \in G/H} u(C) = f$이다.

유일성을 보인다. $u' : G/H \to \operatorname{Ind}_H^G W$가 모든 $C$에서 $u'(C) \in V_C$이고 $\sum_{C \in G/H} u'(C) = f$라 하자. $D \in G/H$와 $y \in D$를 고정하면, 위와 같이 $f(y) = \sum_{C} u'(C)(y) = u'(D)(y)$이다($C \ne D$이면 $y \notin C$이므로 $u'(C)(y) = 0_W$이다). 곧 $u'(D)$는 $D$ 위에서 $f$와 같고, $V_D$의 원소이므로 $G - D$에서 $0_W$이다. 따라서 $u'(D) = f_D = u(D)$이다. 이것으로 $\operatorname{Ind}_H^G W$는 족 $V_C$ ($C \in G/H$)의 내부 직합이고, $f$의 $V_C$-성분은 $f_C$이다.

**3의 증명.** (i) (가)에 의해 $a^{-1}x \in H$이다. $h = a^{-1}x$로 두면 $x = ah$이므로 유도 표현의 정의에 의해 $f(x) = f(ah) = \sigma(h)^{-1}f(a)$이다.

(ii) $\operatorname{ev}_a$는 유도 표현의 (1)에 의해 선형이다. $w \in W$이면 $x \in C$에서 $\sigma(a^{-1}x)^{-1}w$이고 $x \in G - C$에서 $0_W$인 함수를 $\theta_w$로 쓴다((가)에 의해 $x \in C$이면 $a^{-1}x \in H$이므로 정의된다). $\theta_w \in \operatorname{Ind}_H^G W$임을 보인다. $x \in G$, $h \in H$라 하자. $x \in C$이면 (나)에 의해 $xh \in C$이고, $\sigma$가 준동형이므로
$$
\begin{aligned}
\theta_w(xh) &= \sigma(a^{-1}xh)^{-1}w \\
&= \bigl(\sigma(a^{-1}x) \circ \sigma(h)\bigr)^{-1}w \\
&= \sigma(h)^{-1}\sigma(a^{-1}x)^{-1}w \\
&= \sigma(h)^{-1}\theta_w(x)
\end{aligned}
$$
이다. $x \notin C$이면 (나)에 의해 $xh \notin C$이므로 두 쪽 모두 $0_W$이다. 따라서 $\theta_w \in V_C$이고, $\sigma(a^{-1}a) = \sigma(e) = i_W$이므로 $\operatorname{ev}_a(\theta_w) = w$이다. 거꾸로 $f \in V_C$이면 (i)에 의해 $C$ 위에서 $f(x) = \sigma(a^{-1}x)^{-1}f(a) = \theta_{f(a)}(x)$이고 $G - C$에서 두 함수 모두 $0_W$이므로 $f = \theta_{\operatorname{ev}_a(f)}$이다. 따라서 $\operatorname{ev}_a$는 전단사이고 그 역함수는 $w$를 $\theta_w$로 보낸다.

(iii) $\operatorname{ev}_a$는 단사이고 전사인 선형사상이다. $V_C$는 유한차원인 $\operatorname{Ind}_H^G W$의 부분공간이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii)에 의해 $\dim_{\mathbb{C}} \operatorname{Ran} \operatorname{ev}_a = \dim_{\mathbb{C}} V_C$이다. $\operatorname{Ran} \operatorname{ev}_a = W$이므로 $\dim_{\mathbb{C}} V_C = \dim_{\mathbb{C}} W$이다.

**4의 증명.** 모든 $C \in G/H$에서 $C = aH$인 $a$가 있고 $a \in C$이므로(잉여류의 (2)), (3)의 (iii)에 의해 $\dim_{\mathbb{C}} V_C = \dim_{\mathbb{C}} W$이다. (2)와 조각을 옮기는 사상의 대각합의 (2)의 (iii)에 의해
$$
\begin{aligned}
\dim_{\mathbb{C}} \operatorname{Ind}_H^G W &= \sum_{C \in G/H} \dim_{\mathbb{C}} V_C \\
&= |G/H| \cdot \dim_{\mathbb{C}} W
\end{aligned}
$$
이고(합의 (4)의 (iii)), $|G/H| = [G : H]$이다. $H = \{e\}$이면 라그랑주 정리의 (2)에 의해 $[G : \{e\}] = |G|$이고, $H = G$이면 $[G : G] = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[H = {e} 일 때의 조각]
$H = \{e\}$이면 왼쪽 잉여류는 원소 하나짜리 집합 $\{x\}$이고, $V_{\{x\}}$는 $x$ 밖에서 $0_W$인 함수 전체입니다. (3)의 (ii)는 이런 함수가 $x$에서의 값 하나로 정해진다는 것이고, (4)는 $\dim_{\mathbb{C}} \operatorname{Ind}_{\{e\}}^G W = |G| \cdot \dim_{\mathbb{C}} W$를 줍니다. $W = \mathbb{C}^1$이면 이것은 $|G|$이고, $g$는 $V_{\{x\}}$를 $V_{\{gx\}}$로 옮깁니다.
:::

:::example[S₃ 의 원소 두 개인 부분군]
$G = S_3$, $H = \{i, (1\ 2)\}$이면 왼쪽 잉여류는
$$
\begin{gathered}
H, \quad (1\ 3)H = \{(1\ 3), (1\ 2\ 3)\}, \\
(2\ 3)H = \{(2\ 3), (1\ 3\ 2)\}
\end{gathered}
$$
의 셋입니다(곱은 합성이고 오른쪽 것을 먼저 적용합니다). $H$의 표현이 $1$차원이면 (4)에 의해 유도 표현은 $3$차원이고, 세 조각 $V_H$, $V_{(1\ 3)H}$, $V_{(2\ 3)H}$가 각각 $1$차원입니다. $g = (1\ 3)$은 $g \cdot H = (1\ 3)H$, $g \cdot (1\ 3)H = H$, $g \cdot (2\ 3)H = (1\ 3)(2\ 3)H = (1\ 3\ 2)H = (2\ 3)H$이므로 첫 두 조각을 맞바꾸고 셋째 조각을 제자리에 둡니다.
:::

:::counterexample[잉여류가 아닌 집합 위에서 자르면 유도 표현을 벗어난다]
(2)의 조각은 잉여류 위에서 잘라야 합니다. 위의 $S_3$, $H = \{i, (1\ 2)\}$, $\mathbb{C}^1$ 위의 자명한 표현에서 모든 값이 $e_1$인 상수 함수 $f$는 유도 표현의 원소입니다. 이것을 잉여류가 아닌 집합 $\{i\}$ 위에서 자른 함수, 곧 $i$에서 $e_1$이고 다른 곳에서 $0$인 함수 $f'$은 $f'((1\ 2)) = 0 \ne e_1 = f'(i)$라 잉여류 $H$ 위에서 상수가 아니므로 유도 표현에 속하지 않습니다.
:::

## 확인 질문

:::check[$W = \{0_W\}$이면 (4)는 무엇을 말하는가?]
오른쪽은 $[G : H] \cdot 0 = 0$이고, [[induced-representation|유도 표현]]의 (4)에 의해 이때 유도 표현은 영표현이라 왼쪽도 $0$입니다. 각 $V_C$도 $\{0\}$이고, (3)의 (ii)의 $\operatorname{ev}_a$는 영공간 사이의 동형사상입니다.
:::

:::check[$f \in V_C$이고 $f(a) = 0_W$인 $a \in C$가 하나 있으면 $f$는 무엇인가?]
(3)의 (ii)에 의해 $\operatorname{ev}_a$는 단사이므로 $f$는 영벡터, 곧 모든 값이 $0_W$인 함수입니다. 실제로 (3)의 (i)에 의해 $C$의 모든 $x$에서 $f(x) = \sigma(a^{-1}x)^{-1}0_W = 0_W$이고, $C$ 밖에서는 $V_C$의 정의에 의해 $0_W$입니다.
:::
