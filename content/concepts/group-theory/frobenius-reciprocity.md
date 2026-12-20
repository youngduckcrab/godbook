---
title: 프로베니우스 상호법칙
title_en: Frobenius Reciprocity
aliases: [프로베니우스 상호 법칙, 상호법칙, Frobenius reciprocity, Frobenius reciprocity theorem]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "H 가 G 의 부분군이면, G 의 표현 V 에서 H 의 표현 W 를 유도한 표현으로의 얽힘 사상과, V 를 H 로 제한한 표현에서 W 로의 얽힘 사상은 α 를 v ↦ (αv)(e) 로 보내는 선형 전단사로 짝지어진다. 류함수로는 H 위의 아무 함수 f 와 G 위의 류함수 ψ 에서 ⟨Ind f, ψ⟩_G = ⟨f, ψ|_H⟩_H 이고, 따라서 기약 표현 U 가 W 를 유도한 표현에 들어 있는 개수는 W 가 U 를 제한한 표현에 들어 있는 개수와 같다."
requires: [function, injective-surjective-bijective, subgroup, group-basic-properties, sums-over-a-finite-group, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, complex-inner-product-space, function-space-on-a-finite-set, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, representation-of-a-group, representation-examples, intertwining-map, character-of-a-representation, class-function, multiplicity-of-irreducible-representation, induced-representation, character-of-induced-representation, irreducible-characters, induced-representation-examples, symmetric-group, alternating-group, character-table-of-s4, linear-characters, linear-characters-and-commutator-subgroup, roots-of-unity]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.10절 Frobenius reciprocity, Theorem 4.33 과 증명 (p.56); 4.11절 Examples (p.57)"
    checked: original
    note: "출처 Theorem 4.33 은 Hom_G(V, Ind_H^G W) 가 Hom_H(Res_H^G V, W) 와 자연스럽게 동형이라고 진술한다. 증명은 F(α)v = (αv)(e), (F′(β)v)(x) = β(xv) 로 두 사상을 정하고 (a)–(e) 다섯 가지를 확인한다. 출처의 유도 표현은 f(hx) = hf(x) 인 함수의 공간이라 F′ 의 식에 x 가 그대로 들어간다. 이 항목의 (1)이 같은 두 사상이고, 유도 표현을 f(xh) = σ(h)⁻¹f(x) 로 정의한 이 사이트의 꼴에 맞추어 F′ 에 ρ(x)⁻¹ 를 넣었다. 확인하는 다섯 가지는 출처의 (a)–(e) 와 하나씩 대응한다. 출처 4.11절의 첫째 예(p.57)는 S₃ 의 ℤ₂ 에서 C₊ 를 유도한 것이 C² ⊕ C₊ 라고 적는다. 반례 'ψ 가 류함수가 아니면 (2)의 등식이 깨질 수 있다'의 Ind_H^{S₃} u_H 가 같은 대상이다. 둘째 예(p.57)는 S₃ 의 ℤ₃ 에서 C₊ 를 유도한 것이 C₊ ⊕ C₋ 라고 적는다. 예시 'S₄ 의 A₄ 에서 자명한 지표를 유도하기'는 원소의 개수의 비가 2 인 부분군에서 자명한 표현을 유도해 자명한 표현과 부호 표현의 합을 얻는 같은 발상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "19장 Fröbenius Reciprocity, Theorem 19.2 와 증명, Exercise 19.3 (p.87–88); 18장, Proposition 18.8 (p.86)"
    checked: original
    note: "출처 Theorem 19.2(p.87)는 f 가 H 위의 류함수이고 ψ 가 G 위의 류함수이면 ⟨Ind_H^G f, ψ⟩_G = ⟨f, Res_H^G ψ⟩_H 라고 진술하고, 증명(p.87–88)은 이중 합의 순서를 바꾸고 t = x⁻¹hx 로 바꾸어 계산한다. 그 계산은 ψ 가 류함수라는 것만 쓴다. 이 항목의 (2)는 f 에 류함수 가정을 두지 않고 같은 계산을 한다. Exercise 19.3(p.88)은 (1) 지표의 내적이 얽힘 사상 공간의 차원이라는 것과 (2) ⟨W, Res_H^G V⟩_H = ⟨Ind_H^G W, V⟩_G 를 보이게 한다. 이 항목의 (3)의 (ii)가 (2)를 지표로 적은 것이다. Proposition 18.8(p.86)은 H-준동형 W → M 이 Ind_H^G W → M 인 G-준동형으로 하나뿐으로 늘어난다는 꼴로, Hom_H(W, Res_H^G M) 과 Hom_G(Ind_H^G W, M) 이 같다고 적는다. 이것은 얽힘 사상의 방향이 이 항목의 (1)과 반대이고, 증명은 군환 위의 텐서곱을 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 부분군으로의 제한 $(V, \rho|_H)$는 [[representation-examples|표현의 예]]의 (5)의 (i), 얽힘 사상과 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$와 $\chi_\rho$는 [[character-of-a-representation|표현의 지표]], 류함수와 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]](군 $H$에서는 그 항목을 $H$에 쓴 것), 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]]의 것이고, 함수를 유도한 $\operatorname{Ind}_H^G f$와 $H$ 밖에서 $0$으로 늘린 $\dot{f}$는 [[character-of-induced-representation|유도 표현의 지표]]의 것이다. $\mathbb{C}^G$, $\mathbb{C}^H$와 그 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 함수 $\psi \in \mathbb{C}^G$를 $H$로 제한한 함수를 $\psi|_H \in \mathbb{C}^H$로 쓴다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$(V, \rho)$는 $G$의 표현이고 $(W, \sigma)$는 $H$의 표현이다. $(V, \rho)$에서 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$로의 얽힘 사상 전체의 집합을 $\mathcal{A}$, $(V, \rho|_H)$에서 $(W, \sigma)$로의 얽힘 사상 전체의 집합을 $\mathcal{B}$로 쓴다. 이 두 이름은 이 항목에서만 쓴다.

다음이 성립한다.

1. (얽힘 사상의 짝) $\alpha \in \mathcal{A}$이면, $v \in V$에서의 값이 $(\alpha v)(e)$인 함수 $F(\alpha) : V \to W$는 $\mathcal{B}$의 원소이다. $\beta \in \mathcal{B}$이고 $v \in V$이면, $x \in G$에서의 값이 $\beta(\rho(x)^{-1}v)$인 함수 $F'(\beta)(v) : G \to W$는 $\operatorname{Ind}_H^G W$의 원소이고, $v$를 $F'(\beta)(v)$로 보내는 함수 $F'(\beta) : V \to \operatorname{Ind}_H^G W$는 $\mathcal{A}$의 원소이다. $\alpha$를 $F(\alpha)$로 보내는 함수 $F : \mathcal{A} \to \mathcal{B}$와 $\beta$를 $F'(\beta)$로 보내는 함수 $F' : \mathcal{B} \to \mathcal{A}$는 선형이고 서로의 역함수이다. 따라서 $F$는 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (1)의 부분공간 $\mathcal{A}$에서 부분공간 $\mathcal{B}$로의 동형사상이다.
2. (류함수의 꼴) $f \in \mathbb{C}^H$이고 $\psi$가 $G$ 위의 류함수이면
   $$
   \langle \operatorname{Ind}_H^G f, \psi \rangle_G = \langle f, \psi|_H \rangle_H
   $$
   이다. $f$에 류함수라는 가정은 필요 없다.
3. (지표의 꼴)
   - (i) 표현 $(V, \rho|_H)$의 지표는 $\chi_V|_H$이다. 곧 $\chi_{\rho|_H} = \chi_V|_H$이다.
   - (ii) $\langle \chi_{\operatorname{Ind}_H^G W}, \chi_V \rangle_G = \langle \chi_W, \chi_V|_H \rangle_H$이고 $\langle \chi_V, \chi_{\operatorname{Ind}_H^G W} \rangle_G = \langle \chi_V|_H, \chi_W \rangle_H$이다.
   - (iii) $(U, \tau)$가 $G$의 기약 표현이고 $(W, \sigma)$가 $H$의 기약 표현이면, $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$에서 $(U, \tau)$의 기약 성분의 개수는 $(U, \tau|_H)$에서 $(W, \sigma)$의 기약 성분의 개수와 같다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. Representations, the restriction $(V, \rho|_H)$, intertwining maps and $\cong$, characters $\chi_V$ and $\chi_\rho$, class functions and $\langle \cdot, \cdot \rangle_G$ (on $H$ as well), multiplicities, the induced representation $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$, the induced function $\operatorname{Ind}_H^G f$ and the extension by zero $\dot{f}$ are those of the corresponding entries. For $\psi \in \mathbb{C}^G$, $\psi|_H \in \mathbb{C}^H$ denotes its restriction to $H$. Real numbers in complex positions follow convention (3) of the entry on the complex field.

Let $(V, \rho)$ be a representation of $G$ and $(W, \sigma)$ a representation of $H$. Write $\mathcal{A}$ for the set of intertwining maps from $(V, \rho)$ to $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ and $\mathcal{B}$ for the set of intertwining maps from $(V, \rho|_H)$ to $(W, \sigma)$; these names are used only in this entry.

1. (Pairing of intertwining maps) For $\alpha \in \mathcal{A}$, the function $F(\alpha) : V \to W$ with $F(\alpha)(v) = (\alpha v)(e)$ lies in $\mathcal{B}$. For $\beta \in \mathcal{B}$ and $v \in V$, the function $F'(\beta)(v) : G \to W$ with value $\beta(\rho(x)^{-1}v)$ at $x$ lies in $\operatorname{Ind}_H^G W$, and the map $F'(\beta) : V \to \operatorname{Ind}_H^G W$ sending $v$ to $F'(\beta)(v)$ lies in $\mathcal{A}$. The maps $F : \mathcal{A} \to \mathcal{B}$ and $F' : \mathcal{B} \to \mathcal{A}$ are linear and inverse to each other. Hence $F$ is an isomorphism of the subspace $\mathcal{A}$ onto the subspace $\mathcal{B}$.
2. (Class-function form) If $f \in \mathbb{C}^H$ and $\psi$ is a class function on $G$, then
   $$
   \langle \operatorname{Ind}_H^G f, \psi \rangle_G = \langle f, \psi|_H \rangle_H.
   $$
   No class-function hypothesis on $f$ is needed.
3. (Character form)
   - (i) The character of $(V, \rho|_H)$ is $\chi_V|_H$; that is, $\chi_{\rho|_H} = \chi_V|_H$.
   - (ii) $\langle \chi_{\operatorname{Ind}_H^G W}, \chi_V \rangle_G = \langle \chi_W, \chi_V|_H \rangle_H$ and $\langle \chi_V, \chi_{\operatorname{Ind}_H^G W} \rangle_G = \langle \chi_V|_H, \chi_W \rangle_H$.
   - (iii) If $(U, \tau)$ is an irreducible representation of $G$ and $(W, \sigma)$ is an irreducible representation of $H$, then the multiplicity of $(U, \tau)$ in $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ equals the multiplicity of $(W, \sigma)$ in $(U, \tau|_H)$.
:::

## 직관

유도 표현의 원소 $f$는 왼쪽 잉여류 하나 위에서 한 점의 값으로 정해지고, [[induced-representation|유도 표현]]의 (3)에 의해 $f(x)$는 $f$를 $x^{-1}$로 옮긴 함수의 $e$에서의 값입니다. 그래서 $G$-얽힘 사상 $\alpha : V \to \operatorname{Ind}_H^G W$도 $v$마다 $e$에서의 값 $(\alpha v)(e)$만 알면 정해집니다. $v$를 그 값 $(\alpha v)(e)$로 보내는 사상은 $G$ 전체와 얽힐 필요가 없고 $H$와만 얽히면 됩니다. 이것이 (1)입니다. 거꾸로 $H$와만 얽히는 $\beta$에서는 $x$에서의 값을 $\beta(\rho(x)^{-1}v)$로 정해 $G$-얽힘 사상을 다시 만듭니다. $\beta$가 $H$와 얽힌다는 것이 정확히 이 함수가 유도 표현의 조건 $f(xh) = \sigma(h)^{-1}f(x)$를 만족한다는 것입니다.

지표로는 이것이 "유도와 제한은 내적의 두 자리를 서로 바꾼다"는 등식이 됩니다((2), (3)). 유도한 함수의 값은 $x^{-1}gx$를 $H$에 넣어 평균을 낸 것이고, $\psi$가 켤레 아래에서 변하지 않으므로 그 평균을 $\psi$와 짝지으면 켤레를 벗겨 $H$ 위의 합 하나로 줄일 수 있습니다. 이때 켤레를 벗기는 데 쓰는 것은 $\psi$가 류함수라는 것뿐이어서 $f$는 아무 함수여도 됩니다.

## 증명

:::idea
(1)은 다섯 가지를 확인하는 계산입니다. $F(\alpha)$가 $H$와 얽힌다, $F'(\beta)(v)$가 유도 표현의 원소이다, $F'(\beta)$가 $G$와 얽힌다, 그리고 두 합성이 항등함수이다. 마지막 것에는 유도 표현의 (3)의 "값을 항등원으로 옮기기"를 씁니다. (2)는 이중 합의 순서를 바꾸고 각 $x$에서 $g$를 $x^{-1}gx$로 바꾸는 계산이고, (3)은 (2)를 지표에 쓴 것입니다.
:::

:::hint
(1)에서 $F(\alpha)(\rho(h)v)$를 계산할 때는 $\alpha \circ \rho(h) = \widetilde{\sigma}(h) \circ \alpha$로 바꾼 뒤 $(\widetilde{\sigma}(h)f)(e) = f(h^{-1}) = f(e \cdot h^{-1})$에 유도 표현의 조건을 씁니다.
:::

:::hint
(2)에서 $x$를 고정하면 $g$를 $x^{-1}gx$로 보내는 것은 $G$의 전단사이고, $\psi(g) = \psi(x^{-1}gx)$입니다. 그러면 안쪽 합은 $x$에 무관하게 $\sum_{k \in H} f(k)\,\overline{\psi(k)}$가 됩니다.
:::

:::proof
아래에서 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을, "유도 표현의 ($m$)"은 [[induced-representation|유도 표현]]의 ($m$)을 가리킨다. $\rho$와 $\sigma$는 준동형이므로 모든 $x, y \in G$와 $h \in H$에서 $\rho(xy) = \rho(x)\rho(y)$, $\rho(x^{-1}) = \rho(x)^{-1}$, $\sigma(h^{-1}) = \sigma(h)^{-1}$이다([[group-basic-properties|군의 기본 성질]]).

**1의 증명.** $\alpha \in \mathcal{A}$, $\beta \in \mathcal{B}$, $v, v' \in V$, $c \in \mathbb{C}$라 하자.

(가) $F(\alpha) \in \mathcal{B}$. 유도 표현의 (1)에 의해 $f$를 $f(e)$로 보내는 함수 $\operatorname{Ind}_H^G W \to W$는 선형이고, $F(\alpha)$는 이것과 선형사상 $\alpha$의 합성이므로 선형이다. $h \in H$이면 $\alpha$가 얽힘 사상이므로 $\alpha(\rho(h)v) = \widetilde{\sigma}(h)(\alpha v)$이고, $\alpha v \in \operatorname{Ind}_H^G W$이므로
$$
\begin{aligned}
&F(\alpha)(\rho(h)v) \\
&\quad = (\widetilde{\sigma}(h)(\alpha v))(e) \\
&\quad = (\alpha v)(h^{-1}) \\
&\quad = (\alpha v)(e h^{-1}) \\
&\quad = \sigma(h^{-1})^{-1} (\alpha v)(e) \\
&\quad = \sigma(h)\,F(\alpha)(v)
\end{aligned}
$$
이다. $\rho|_H(h) = \rho(h)$이므로 $F(\alpha)$는 $(V, \rho|_H)$에서 $(W, \sigma)$로의 얽힘 사상이다.

(나) $F'(\beta)(v) \in \operatorname{Ind}_H^G W$. $x \in G$, $h \in H$이면 $\rho(xh)^{-1} = \rho(h)^{-1}\rho(x)^{-1} = \rho(h^{-1})\rho(x)^{-1}$이고, $\beta$가 $(V, \rho|_H)$에서 $(W, \sigma)$로의 얽힘 사상이므로
$$
\begin{aligned}
F'(\beta)(v)(xh) &= \beta(\rho(h^{-1})\rho(x)^{-1}v) \\
&= \sigma(h^{-1})\,\beta(\rho(x)^{-1}v) \\
&= \sigma(h)^{-1}\,F'(\beta)(v)(x)
\end{aligned}
$$
이다.

(다) $F'(\beta) \in \mathcal{A}$. 모든 $x \in G$에서 $\beta$와 $\rho(x)^{-1}$이 선형이므로
$$
\begin{aligned}
&F'(\beta)(v + cv')(x) \\
&\quad = F'(\beta)(v)(x) + c\,F'(\beta)(v')(x)
\end{aligned}
$$
이고, 유도 표현의 (1)의 연산으로 $F'(\beta)(v + cv') = F'(\beta)(v) + c\,F'(\beta)(v')$이다. 곧 $F'(\beta)$는 선형이다. $g \in G$이면 모든 $x \in G$에서 $\rho(x)^{-1}\rho(g) = \rho(x^{-1}g) = \rho(g^{-1}x)^{-1}$이므로
$$
\begin{aligned}
&F'(\beta)(\rho(g)v)(x) \\
&\quad = \beta(\rho(g^{-1}x)^{-1}v) \\
&\quad = F'(\beta)(v)(g^{-1}x) \\
&\quad = (\widetilde{\sigma}(g)F'(\beta)(v))(x)
\end{aligned}
$$
이다. 따라서 $F'(\beta) \circ \rho(g) = \widetilde{\sigma}(g) \circ F'(\beta)$이다.

(라) $F(F'(\beta)) = \beta$. $F(F'(\beta))(v) = F'(\beta)(v)(e) = \beta(\rho(e)^{-1}v) = \beta(v)$이다.

(마) $F'(F(\alpha)) = \alpha$. $x \in G$이면 $\alpha$가 얽힘 사상이고 $\rho(x)^{-1} = \rho(x^{-1})$이므로, 유도 표현의 (3)에 의해
$$
\begin{aligned}
F'(F(\alpha))(v)(x) &= (\alpha(\rho(x^{-1})v))(e) \\
&= (\widetilde{\sigma}(x^{-1})(\alpha v))(e) \\
&= (\alpha v)(x)
\end{aligned}
$$
이다. 곧 $F'(F(\alpha))(v) = \alpha v$이다.

(가)와 (다)에 의해 $F$와 $F'$은 함수 $\mathcal{A} \to \mathcal{B}$, $\mathcal{B} \to \mathcal{A}$이고, (라)와 (마)에 의해 서로의 역함수이다. $\alpha, \alpha' \in \mathcal{A}$이면 $\mathcal{A}$의 연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $L(V, \operatorname{Ind}_H^G W)$의 것이고, 유도 표현의 (1)에 의해 $e$에서의 값을 주는 함수가 선형이므로
$$
\begin{aligned}
&F(\alpha + c\alpha')(v) \\
&\quad = (\alpha v + c\,\alpha' v)(e) \\
&\quad = F(\alpha)(v) + c\,F(\alpha')(v)
\end{aligned}
$$
이다. 따라서 $F$는 선형이다. 같은 방법으로 $F'(\beta + c\beta')(v)(x) = F'(\beta)(v)(x) + c\,F'(\beta')(v)(x)$이므로 $F'$도 선형이다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (1)에 의해 $\mathcal{A}$와 $\mathcal{B}$는 각각 $L(V, \operatorname{Ind}_H^G W)$와 $L(V, W)$의 부분공간이고, $F$는 그 사이의 선형 전단사, 곧 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 뜻의 동형사상이다.

**2의 증명.** 내적과 유도한 함수의 정의, 그리고 합의 (6)의 (i)과 [[complex-conjugate|켤레복소수]]($\iota(|H|)^{-1}$은 실수인 복소수이다)에 의해
$$
\begin{aligned}
&\langle \operatorname{Ind}_H^G f, \psi \rangle_G \\
&\quad = \frac{1}{|G|\,|H|} \sum_{g \in G} \sum_{x \in G} \dot{f}(x^{-1}gx)\,\overline{\psi(g)}
\end{aligned}
$$
이다. 합의 (9)로 합의 순서를 바꾼다. $x \in G$를 고정하자. $\psi$가 류함수이므로 $\psi(g) = \psi(x(x^{-1}gx)x^{-1}) = \psi(x^{-1}gx)$이고, [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (3)을 $h = x^{-1}$에 쓰면
$$
\begin{aligned}
&\sum_{g \in G} \dot{f}(x^{-1}gx)\,\overline{\psi(g)} \\
&\quad = \sum_{g \in G} \dot{f}(x^{-1}gx)\,\overline{\psi(x^{-1}gx)} \\
&\quad = \sum_{y \in G} \dot{f}(y)\,\overline{\psi(y)}
\end{aligned}
$$
이다. $\dot{f}$는 $G - H$에서 $0$이고 $H$에서 $f$이므로, 합의 (7)의 (iii)에 의해 이것은 $\sum_{k \in H} f(k)\,\overline{\psi(k)}$이고 $x$에 무관하다. 합의 (4)의 (iii)에 의해 $x \in G$에 걸친 합은 그 $|G|$배이므로
$$
\begin{aligned}
\langle \operatorname{Ind}_H^G f, \psi \rangle_G &= \frac{1}{|H|} \sum_{k \in H} f(k)\,\overline{\psi|_H(k)} \\
&= \langle f, \psi|_H \rangle_H
\end{aligned}
$$
이다.

**3의 증명.** (i) $h \in H$이면 지표의 정의에 의해 $\chi_{\rho|_H}(h) = \operatorname{tr} \rho|_H(h) = \operatorname{tr} \rho(h) = \chi_V(h)$이다.

(ii) [[class-function|류함수와 그 내적]]의 (1)에 의해 $\chi_V$는 $G$ 위의 류함수이다. [[character-of-induced-representation|유도 표현의 지표]]의 (5)에 의해 $\chi_{\operatorname{Ind}_H^G W} = \operatorname{Ind}_H^G \chi_W$이므로, (2)를 $f = \chi_W$, $\psi = \chi_V$에 쓰면 첫 등식이 나온다. 두 쪽에 켤레를 취하면, [[complex-inner-product-space|복소 내적]]의 켤레대칭과 류함수와 그 내적의 (4)에 의해 둘째 등식이 나온다.

(iii) $m$을 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$에서 $(U, \tau)$의 기약 성분의 개수, $m'$을 $(U, \tau|_H)$에서 $(W, \sigma)$의 기약 성분의 개수라 하자. [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)를 군 $G$와 군 $H$에 쓰고 (i), (ii)를 쓰면
$$
\begin{aligned}
\iota(m) &= \langle \chi_{\operatorname{Ind}_H^G W}, \chi_U \rangle_G \\
&= \langle \chi_W, \chi_U|_H \rangle_H \\
&= \langle \chi_W, \chi_{\tau|_H} \rangle_H = \iota(m')
\end{aligned}
$$
이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $m = m'$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₄ 의 A₄ 에서 자명한 지표를 유도하기]
$H = A_4 \subseteq S_4$이고 지표표의 이름은 [[character-table-of-s4|S₄ 의 지표표]]의 것이라 합시다. $A_4$의 원소는 항등원 하나, $D$의 셋, $C$의 여덟입니다. (3)의 (ii)에 의해 $\psi \in \operatorname{Irr}(S_4)$에서 $\langle \operatorname{Ind}_{A_4}^{S_4} u_{A_4}, \psi \rangle_{S_4} = \langle u_{A_4}, \psi|_{A_4} \rangle_{A_4} = \frac{1}{12}\bigl(\psi(i) + 3\psi(D) + 8\psi(C)\bigr)$이고, 여기서 $\psi(D)$, $\psi(C)$는 그 켤레류에서의 값입니다. 지표표로 계산하면 $u_{S_4}$와 $\operatorname{sgn}$에서 $\frac{12}{12} = 1$, $\chi$와 $\operatorname{sgn}\chi$에서 $\frac{3 - 3 + 0}{12} = 0$, $\xi$에서 $\frac{2 + 6 - 8}{12} = 0$입니다. 따라서 $\operatorname{Ind}_{A_4}^{S_4} u_{A_4} = u_{S_4} + \operatorname{sgn}$입니다. 유도한 지표를 직접 계산하지 않고, 작은 군 $A_4$ 위의 합만으로 분해를 얻었습니다.
:::

:::example[S₄ 의 A₄ 에서 1차원 지표를 유도하기]
$\omega \in \mu_3$이고 $\omega \ne 1$이며, $\lambda$가 [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (5)의 $A_4$의 1차원 지표로서 $\lambda((1\ 2\ 3)) = \omega$인 것이라 합시다. $\lambda$는 $V$ 위에서 $1$입니다. $C$의 여덟 원소에서의 $\lambda$의 값을 하나씩 알 필요는 없습니다. [[linear-characters|1차원 지표]]의 (3)에 의해 $\lambda \in \operatorname{Irr}(A_4)$이고 $\lambda \ne u_{A_4}$이므로, [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \lambda, u_{A_4} \rangle_{A_4} = 0$, 곧 $\sum_{g \in A_4} \lambda(g) = 0$이고, 따라서 $\sum_{c \in C} \lambda(c) = -(1 + 3) = -4$입니다. $S_4$의 기약 지표 $\psi$는 $S_4$의 켤레류 $C$ 위에서 상수이므로
$$
\begin{aligned}
&\langle \lambda, \psi|_{A_4} \rangle_{A_4} \\
&\quad = \tfrac{1}{12}\bigl(\psi(i) + 3\psi(D) - 4\psi(C)\bigr)
\end{aligned}
$$
입니다(값이 모두 실수라 켤레가 사라집니다). 이것은 $u_{S_4}$, $\operatorname{sgn}$에서 $0$, $\chi$, $\operatorname{sgn}\chi$에서 $\frac{3 - 3 - 0}{12} = 0$, $\xi$에서 $\frac{2 + 6 + 4}{12} = 1$입니다. (3)의 (ii)에 의해 $\operatorname{Ind}_{A_4}^{S_4} \lambda = \xi$이고, $1$차원 표현을 유도한 $2$차원 표현이 기약입니다.
:::

:::counterexample[ψ 가 류함수가 아니면 (2)의 등식이 깨질 수 있다]
$G = S_3$, $H = \{i, (1\ 2)\}$, $f = u_H$라 하고, $\psi$를 $(1\ 2)$에서 $1$, 나머지 원소에서 $0$인 함수라 합시다. $\psi$는 류함수가 아닙니다. 유도한 함수 $\operatorname{Ind}_H^{S_3} u_H$는 항등원에서 $3$, 호환에서 $1$, 길이 $3$인 순환치환에서 $0$이므로 $\langle \operatorname{Ind}_H^{S_3} u_H, \psi \rangle_{S_3} = \frac{1}{6} \cdot 1 = \frac{1}{6}$입니다. 반면 $\langle u_H, \psi|_H \rangle_H = \frac{1}{2} \cdot 1 = \frac{1}{2}$입니다. 증명에서 $\psi(g) = \psi(x^{-1}gx)$로 바꾼 단계가 여기서 성립하지 않습니다.
:::

## 확인 질문

:::check[$H = G$이면 (1)의 $F$는 무엇인가?]
$F(\alpha)$는 $\alpha$ 다음에 $e$에서의 값을 취한 것입니다. [[induced-representation-examples|유도 표현의 예]]의 (1)에 의해 $e$에서의 값을 주는 함수 $\operatorname{ev}_e : \operatorname{Ind}_G^G W \to W$는 표현의 동형사상이므로, $F(\alpha) = \operatorname{ev}_e \circ \alpha$입니다. 곧 $V$에서 $\operatorname{Ind}_G^G W$로의 얽힘 사상과 $V$에서 $W$로의 얽힘 사상을 그 동형사상으로 짝지은 것입니다.
:::

:::check[$W = \{0_W\}$이면 (1)은 무엇을 말하는가?]
$\mathcal{B}$의 원소는 $V$에서 영공간으로 가는 선형사상이므로 영사상 하나뿐입니다. [[induced-representation|유도 표현]]의 (4)에 의해 $\operatorname{Ind}_H^G W$도 영공간이므로 $\mathcal{A}$도 영사상 하나뿐입니다. (1)은 원소가 하나인 두 집합을 짝짓는 것이고, 두 쪽이 함께 자명해집니다.
:::
