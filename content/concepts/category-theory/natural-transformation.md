---
title: 자연 변환
title_en: Natural Transformation
aliases: [자연 변환의 성분, 자연성, 자연성 네모, 수직 합성, 항등 자연 변환, natural transformation, component, naturality square, vertical composition]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: "정의역과 공역이 같은 두 함자 F, G 사이의 자연 변환은 대상 A 마다 사상 α_A : F(A) → G(A) 를 하나씩 정하는 함수로서, 모든 사상 f : A → A′ 에서 G(f) ∘ α_A = α_{A′} ∘ F(f) 인 것이다. 성분마다 합성하면 다시 자연 변환이 되고, 이 합성은 결합법칙과 항등법칙을 만족한다. 사상이 항등사상뿐인 범주에서 나가는 함자 사이에서는 모든 족이 자연 변환이고, 곱 범주에서 나가는 함자 사이의 자연 변환은 변수마다 자연인 족과 같다."
requires: [function, cartesian-product, power-set, category, opposite-and-product-category, functor, functors-on-a-product-category, small-categories-as-structures, monoid, examples-of-functors, group, symmetric-group]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, 절 첫머리, pp.27–28, Definition 1.3.1, p.28, Remarks 1.3.2, pp.28–29, Example 1.3.3, p.29, Construction 1.3.6, p.30, 연습문제 1.3.27, p.39, 연습문제 1.3.29, p.39. 역사는 1장 첫머리, p.9
    checked: original
    note: "출처 Definition 1.3.1(p.28)은 자연 변환을 B 의 사상의 족 (F(A) → G(A))_{A∈A} 로서 모든 사상 f : A → A′ 에서 네모 (1.3)이 가환인 것으로 정의하고, α_A 를 성분(components)이라 부른다. 이 항목은 족을 함수 Ob 𝒜 → Mor ℬ 로 두고 네모의 가환을 등식 (N2)로 적는다. 자연 변환 전체의 집합 Nat(F, G) 는 이 사이트가 붙인 이름이고, 출처는 Construction 1.3.6(p.30)에서 함자 범주의 사상 집합으로만 다룬다. (2), (3)의 성분 (β∘α)_A = β_A∘α_A 와 (1_F)_A = 1_{F(A)} 는 Construction 1.3.6 의 정의이고, 출처는 그것이 자연 변환이라는 것과 (4)를 증명하지 않는다. (5)는 이산 범주에 대한 출처 Example 1.3.3(p.29)의 'the only maps in A are the identities, and when f is an identity, this axiom holds automatically' 를 사상이 항등사상뿐인 범주로 적은 것이다. (6)은 출처가 명제로 적지 않고 이 항목이 증명했다. 출처 연습문제 1.3.27(p.39)의 [𝒜^op, ℬ^op] ≅ [𝒜, ℬ]^op 을 보일 때 쓰이는 사실이다(함자 범주 항목의 (6)). (7)의 (i)은 출처 연습문제 1.3.29(p.39)의 진술이고(출처의 기호 F^A, F_B 는 이 사이트의 F(A, −), F(−, B) 이다), 증명은 출처에 없다(연습문제이다). (7)의 (ii)는 이 항목이 (i)을 첫째 자리가 반대 범주인 함자에 풀어 적은 것이다. Remarks 1.3.2(a)(pp.28–29)는 f 하나에서 F(A) → G(A′) 인 사상이 정확히 하나 만들어지도록 정의가 짜여 있다고 설명한다. 이 항목의 직관 둘째 문단이 그 설명을 옮긴 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 정의역 $\operatorname{dom}$, 공역 $\operatorname{cod}$, 합성 $\circ$, 항등사상 $1_A$, 빈 범주는 [[category|범주]]의 것이고, 함자는 [[functor|함자]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 그 합성 $\circ^{\mathrm{op}}$, 곱 범주 $\mathscr{A} \times \mathscr{B}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함수와 그 값은 [[function]]의 것이고, $\mathscr{P}(X)$는 [[power-set|멱집합]]이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이고 $F$, $G$, $H$는 $\mathscr{A}$에서 $\mathscr{B}$로의 함자이다.

**자연 변환.** 함수 $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$의 $A$에서의 값을 $\alpha_A$로 쓰고, 이것을 $\alpha$의 $A$에서의 **성분**(component)이라 한다. $\alpha$가 $F$에서 $G$로의 **자연 변환**(natural transformation)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (N1) 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\alpha_A \in \mathscr{B}(F(A), G(A))$이다.
- (N2) 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$와 모든 $f \in \mathscr{A}(A, A')$에서 $G(f) \circ \alpha_A = \alpha_{A'} \circ F(f)$이다.

(N2)의 등식을 $f$에서의 **자연성 네모**(naturality square)라 한다. "$\alpha$는 $F$에서 $G$로의 자연 변환이다"를 $\alpha : F \to G$로 쓴다. 이 기호의 $F$, $G$는 함수 $\alpha$의 정의역과 공역이 아니라 두 함자이다. 자연 변환을 말할 때는 언제나 두 함자 $F$, $G$를 함께 정한다. $F$에서 $G$로의 자연 변환 전체의 집합을 $\operatorname{Nat}(F, G)$로 쓴다.

**성분마다의 합성과 항등.** $\alpha : F \to G$와 $\beta : G \to H$가 자연 변환이면, $A$에서의 값이 $\beta_A \circ \alpha_A$인 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$를 $\beta \circ \alpha$로 쓰고 $\alpha$와 $\beta$의 **합성**(composite)이라 한다. 곧 $(\beta \circ \alpha)_A = \beta_A \circ \alpha_A$이다. 이 $\beta \circ \alpha$는 함수의 합성이 아니다. 또 $A$에서의 값이 $1_{F(A)}$인 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$를 $1_F$로 쓴다. 곧 $(1_F)_A = 1_{F(A)}$이다.

다음이 성립한다.

1. (집합과 성분의 자리) $\operatorname{Nat}(F, G)$는 $\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$의 부분집합이다. $\alpha : F \to G$가 자연 변환이면 모든 $A$에서 $F(A) = \operatorname{dom}\alpha_A$이고 $G(A) = \operatorname{cod}\alpha_A$이다.
2. (항등) $1_F$는 $F$에서 $F$로의 자연 변환이다.
3. (합성) $\alpha : F \to G$와 $\beta : G \to H$가 자연 변환이면 $\beta \circ \alpha$는 $F$에서 $H$로의 자연 변환이다.
4. (결합법칙과 항등법칙) $K : \mathscr{A} \to \mathscr{B}$도 함자이고 $\alpha : F \to G$, $\beta : G \to H$, $\gamma : H \to K$가 자연 변환이면 $\gamma \circ (\beta \circ \alpha) = (\gamma \circ \beta) \circ \alpha$이고, $\alpha \circ 1_F = \alpha = 1_G \circ \alpha$이다.
5. (사상이 항등사상뿐인 정의역) $\mathscr{A}$의 모든 사상이 항등사상이면, (N1)을 만족하는 모든 함수 $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$는 $F$에서 $G$로의 자연 변환이다. 특히 $\mathscr{A}$가 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)의 이산 범주이면 그렇다.
6. (반대 범주) [[functor|함자]]의 (5)의 $F^{\mathrm{op}}, G^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$에 대하여, 함수 $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 $F$에서 $G$로의 자연 변환인 것은 정확히 같은 함수 $\alpha$가 $G^{\mathrm{op}}$에서 $F^{\mathrm{op}}$로의 자연 변환일 때이다.
7. (곱 범주 위의 함자) $\mathscr{C}$가 범주이고 $P$, $Q$가 범주 $\mathscr{D}$에서 $\mathscr{C}$로의 함자이며, 함자 $F(A, -)$, $F(-, B)$는 [[functors-on-a-product-category|곱 범주 위의 함자]]의 것이라 하자. 함수 $\alpha : \operatorname{Ob}\mathscr{D} \to \operatorname{Mor}\mathscr{C}$의 $(A, B)$에서의 값을 $\alpha_{A,B}$로 쓴다.
   - (i) $\mathscr{D} = \mathscr{A} \times \mathscr{B}$라 하자. $\alpha$가 $P$에서 $Q$로의 자연 변환인 것은 정확히 다음 두 조건이 모두 성립할 때이다. (가) 모든 $A \in \operatorname{Ob}\mathscr{A}$에서, $B$에서의 값이 $\alpha_{A,B}$인 함수 $\operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{C}$는 $P(A, -)$에서 $Q(A, -)$로의 자연 변환이다. (나) 모든 $B \in \operatorname{Ob}\mathscr{B}$에서, $A$에서의 값이 $\alpha_{A,B}$인 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{C}$는 $P(-, B)$에서 $Q(-, B)$로의 자연 변환이다. 이때 "$\alpha_{A,B}$는 $A$와 $B$에 대하여 자연스럽다"고 한다.
   - (ii) $\mathscr{D} = \mathscr{A}^{\mathrm{op}} \times \mathscr{B}$라 하자. $\alpha$가 $P$에서 $Q$로의 자연 변환인 것은 정확히 (N1)의 $\alpha_{A,B} \in \mathscr{C}(P(A, B), Q(A, B))$가 모든 $A$, $B$에서 성립하고, 모든 $f \in \mathscr{A}(A, A')$와 $g \in \mathscr{B}(B, B')$에서 $Q(f, g) \circ \alpha_{A',B} = \alpha_{A,B'} \circ P(f, g)$일 때이다. 이것은 다시 정확히 모든 $f \in \mathscr{A}(A, A')$에서 $Q(f, 1_B) \circ \alpha_{A',B} = \alpha_{A,B} \circ P(f, 1_B)$이고 모든 $g \in \mathscr{B}(B, B')$에서 $Q(1_A, g) \circ \alpha_{A,B} = \alpha_{A,B'} \circ P(1_A, g)$일 때이다.
8. (빈 범주) $\mathscr{A}$가 빈 범주이면 $F = G = (\emptyset, \emptyset)$이고 $\operatorname{Nat}(F, G) = \{\emptyset\}$이다.
:::

:::english
Categories, hom-sets $\mathscr{A}(A, B)$, $\operatorname{dom}$, $\operatorname{cod}$, composition $\circ$, identities $1_A$ and the empty category are those of the entry on categories; functors are those of the entry on functors; opposite categories $\mathscr{A}^{\mathrm{op}}$ with composition $\circ^{\mathrm{op}}$ and product categories are those of the entry on opposite and product categories. Throughout, $\mathscr{A}$, $\mathscr{B}$ are categories and $F$, $G$, $H$ are functors from $\mathscr{A}$ to $\mathscr{B}$.

**Natural transformation.** For a function $\alpha : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$ write $\alpha_A$ for its value at $A$, called the **component** of $\alpha$ at $A$. The function $\alpha$ is a **natural transformation** from $F$ to $G$ exactly when (N1) $\alpha_A \in \mathscr{B}(F(A), G(A))$ for every object $A$, and (N2) $G(f) \circ \alpha_A = \alpha_{A'} \circ F(f)$ for all objects $A, A'$ and every $f \in \mathscr{A}(A, A')$. The equation in (N2) is the **naturality square** at $f$. We write $\alpha : F \to G$; here $F$ and $G$ are the two functors, not the domain and codomain of the function $\alpha$, and a natural transformation is always given together with $F$ and $G$. The set of natural transformations from $F$ to $G$ is written $\operatorname{Nat}(F, G)$.

**Componentwise composite and identity.** For natural transformations $\alpha : F \to G$ and $\beta : G \to H$, the **composite** $\beta \circ \alpha$ is the function with $(\beta \circ \alpha)_A = \beta_A \circ \alpha_A$; it is not a composite of functions. The function $1_F$ is given by $(1_F)_A = 1_{F(A)}$.

1. $\operatorname{Nat}(F, G)$ is a subset of $\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$. If $\alpha : F \to G$ is natural, then $F(A) = \operatorname{dom}\alpha_A$ and $G(A) = \operatorname{cod}\alpha_A$ for every $A$.
2. $1_F$ is a natural transformation from $F$ to $F$.
3. If $\alpha : F \to G$ and $\beta : G \to H$ are natural, then $\beta \circ \alpha$ is a natural transformation from $F$ to $H$.
4. Composition is associative, $\gamma \circ (\beta \circ \alpha) = (\gamma \circ \beta) \circ \alpha$, and $\alpha \circ 1_F = \alpha = 1_G \circ \alpha$.
5. If every morphism of $\mathscr{A}$ is an identity, every function satisfying (N1) is a natural transformation from $F$ to $G$; in particular this holds when $\mathscr{A}$ is a discrete category.
6. A function $\alpha$ is a natural transformation from $F$ to $G$ exactly when the same function is a natural transformation from $G^{\mathrm{op}}$ to $F^{\mathrm{op}}$.
7. Let $P$, $Q$ be functors from $\mathscr{D}$ to $\mathscr{C}$ and write $\alpha_{A,B}$ for the value of $\alpha$ at $(A, B)$. (i) If $\mathscr{D} = \mathscr{A} \times \mathscr{B}$, then $\alpha$ is natural from $P$ to $Q$ exactly when, for each $A$, the family $(\alpha_{A,B})_B$ is natural from $P(A, -)$ to $Q(A, -)$ and, for each $B$, the family $(\alpha_{A,B})_A$ is natural from $P(-, B)$ to $Q(-, B)$; we then say $\alpha_{A,B}$ is natural in $A$ and $B$. (ii) If $\mathscr{D} = \mathscr{A}^{\mathrm{op}} \times \mathscr{B}$, then $\alpha$ is natural from $P$ to $Q$ exactly when $\alpha_{A,B} \in \mathscr{C}(P(A, B), Q(A, B))$ for all $A$, $B$ and $Q(f, g) \circ \alpha_{A',B} = \alpha_{A,B'} \circ P(f, g)$ for all $f \in \mathscr{A}(A, A')$ and $g \in \mathscr{B}(B, B')$; equivalently, $Q(f, 1_B) \circ \alpha_{A',B} = \alpha_{A,B} \circ P(f, 1_B)$ for all such $f$ and $Q(1_A, g) \circ \alpha_{A,B} = \alpha_{A,B'} \circ P(1_A, g)$ for all such $g$.
8. If $\mathscr{A}$ is empty, then $F = G = (\emptyset, \emptyset)$ and $\operatorname{Nat}(F, G) = \{\emptyset\}$.
:::

## 직관

함자가 범주에서 범주로 가는 "사상"이라면, 자연 변환은 같은 두 범주 사이의 두 함자를 잇는 "사상"입니다. 함자 $F$와 $G$는 범주 $\mathscr{A}$의 그림을 $\mathscr{B}$ 안에 두 번 그려 놓은 것이고, 자연 변환 $\alpha$는 첫째 그림의 점 $F(A)$마다 둘째 그림의 점 $G(A)$로 가는 화살 $\alpha_A$를 하나씩 놓은 것입니다. 조건 (N2)는 이 화살들이 그림의 선들과 어긋나지 않는다는 요구입니다. $f : A \to A'$을 따라 첫째 그림에서 먼저 움직인 뒤 둘째 그림으로 건너가도, 먼저 건너간 뒤 둘째 그림에서 움직여도 같은 곳에 닿아야 합니다.

교재는 이것을 다음처럼 설명합니다. $f : A \to A'$ 하나가 주어지면 $F(A)$에서 $G(A')$으로 가는 사상을 만드는 방법이 두 가지 있습니다. $G(f) \circ \alpha_A$와 $\alpha_{A'} \circ F(f)$입니다. 자연 변환은 이 두 방법이 늘 같은 사상을 주도록 짜인 것이고, 그래서 $f$마다 $F(A) \to G(A')$인 사상이 정확히 하나 정해집니다. $f = 1_A$이면 그 사상은 성분 $\alpha_A$ 자신입니다.

성분이 대상마다 따로 주어지므로, 정의역 범주에 사상이 적을수록 (N2)가 약해집니다. 사상이 항등사상뿐이면 (N2)는 $\alpha_A \circ 1_{F(A)} = 1_{G(A)} \circ \alpha_A$가 되어 저절로 성립하고, 아무 족이나 자연 변환입니다((5)). 사상이 있으면 (N2)가 성분들을 묶습니다. 아래 반례처럼 대상이 하나뿐이어도, 그 위의 사상 때문에 (N1)을 만족하는 족이 자연 변환이 아닐 수 있습니다.

(7)은 두 변수의 경우입니다. 곱 범주의 사상 $(f, g)$는 한 변수씩 움직이는 두 사상의 합성으로 쪼개지므로, 두 변수를 함께 움직일 때의 자연성은 한 변수씩 움직일 때의 자연성 두 가지로 쪼개집니다. 뒤 단원에서 "$A$와 $X$에 대하여 자연스럽다"고 말하는 곳은 모두 이 뜻입니다.

:::remark[(1)–(8)의 증명]
**(1)** 자연 변환은 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$이고, [[function|함수]]는 곱집합 $\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$의 부분집합이므로 $\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$의 원소이다. 그 원소 가운데 (N1), (N2)를 만족하는 것만 모은 것이 $\operatorname{Nat}(F, G)$이므로 그 부분집합이다. (N1)의 $\alpha_A \in \mathscr{B}(F(A), G(A))$는 $\operatorname{dom}\alpha_A = F(A)$이고 $\operatorname{cod}\alpha_A = G(A)$라는 뜻이다.

**(2)** (N1): $1_{F(A)} \in \mathscr{B}(F(A), F(A))$이다. (N2): $f \in \mathscr{A}(A, A')$이면 $F(f) \in \mathscr{B}(F(A), F(A'))$이므로 항등법칙에 의해 $F(f) \circ 1_{F(A)} = F(f) = 1_{F(A')} \circ F(f)$이다.

**(3)** (N1): $\alpha_A \in \mathscr{B}(F(A), G(A))$이고 $\beta_A \in \mathscr{B}(G(A), H(A))$이므로 합성할 수 있고 $\beta_A \circ \alpha_A \in \mathscr{B}(F(A), H(A))$이다. (N2): $f \in \mathscr{A}(A, A')$이면 결합법칙과 $\beta$, $\alpha$의 자연성 네모에 의해
$$
\begin{aligned}
&H(f) \circ (\beta_A \circ \alpha_A) \\
&\quad = (H(f) \circ \beta_A) \circ \alpha_A \\
&\quad = (\beta_{A'} \circ G(f)) \circ \alpha_A \\
&\quad = \beta_{A'} \circ (G(f) \circ \alpha_A) \\
&\quad = \beta_{A'} \circ (\alpha_{A'} \circ F(f)) \\
&\quad = (\beta_{A'} \circ \alpha_{A'}) \circ F(f)
\end{aligned}
$$
이다.

**(4)** 두 쪽은 모두 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$이므로 모든 $A$에서 값이 같으면 같다. $A$에서의 값은 $\gamma_A \circ (\beta_A \circ \alpha_A)$와 $(\gamma_A \circ \beta_A) \circ \alpha_A$이고 $\mathscr{B}$의 결합법칙에 의해 같다. 또 $(\alpha \circ 1_F)_A = \alpha_A \circ 1_{F(A)} = \alpha_A$이고 $(1_G \circ \alpha)_A = 1_{G(A)} \circ \alpha_A = \alpha_A$이다($\alpha_A \in \mathscr{B}(F(A), G(A))$이므로 항등법칙).

**(5)** $f \in \mathscr{A}(A, A')$이면 가정에 의해 $f$는 어떤 대상의 항등사상이고, 그 정의역과 공역이 $A$와 $A'$이므로 $A = A'$이고 $f = 1_A$이다. 함자는 항등사상을 지키므로 $F(f) = 1_{F(A)}$, $G(f) = 1_{G(A)}$이고, (N2)의 두 쪽은 항등법칙에 의해 모두 $\alpha_A$이다. 이산 범주의 사상은 모두 항등사상이다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)).

**(6)** [[functor|함자]]의 (5)에 의해 $F^{\mathrm{op}}$, $G^{\mathrm{op}}$은 $F$, $G$와 같은 함수의 순서쌍이므로 대상과 사상에서의 값이 같다. [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{B}(F(A), G(A)) = \mathscr{B}^{\mathrm{op}}(G(A), F(A))$이므로 $F$에서 $G$로의 (N1)과 $G^{\mathrm{op}}$에서 $F^{\mathrm{op}}$로의 (N1)은 같은 조건이다. $G^{\mathrm{op}}$에서 $F^{\mathrm{op}}$로의 (N2)는, $\mathscr{A}^{\mathrm{op}}(A', A) = \mathscr{A}(A, A')$의 모든 $f$에서
$$
\begin{aligned}
&F^{\mathrm{op}}(f) \circ^{\mathrm{op}} \alpha_{A'} \\
&\quad = \alpha_{A} \circ^{\mathrm{op}} G^{\mathrm{op}}(f)
\end{aligned}
$$
라는 것이다. 왼쪽은 $\alpha_{A'} \circ F(f)$이고 오른쪽은 $G(f) \circ \alpha_A$이므로, 이것은 $F$에서 $G$로의 (N2)와 같은 조건이다.

**(7)** (i) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (4)에 의해 $\mathscr{A} \times \mathscr{B}$에서 $(A, B)$에서 $(A', B')$으로의 사상은 $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$의 순서쌍 $(f, g)$이고, 항등사상은 $(1_A, 1_B)$, 합성은 자리마다의 합성이다. [[functors-on-a-product-category|곱 범주 위의 함자]]의 정의와 (2)의 (i)에 의해 $P(A, -)(B) = P(A, B)$, $P(A, -)(g) = P(1_A, g)$, $P(-, B)(A) = P(A, B)$, $P(-, B)(f) = P(f, 1_B)$이고 $Q$도 같다. 따라서 (가)와 (나)의 (N1)은 모두 $\alpha_{A,B} \in \mathscr{C}(P(A, B), Q(A, B))$라는 같은 조건이다.

$\alpha$가 자연 변환이라 하자. (가)의 (N2)는 사상 $(1_A, g)$에서의 자연성 네모 $Q(1_A, g) \circ \alpha_{A,B} = \alpha_{A,B'} \circ P(1_A, g)$이고, (나)의 (N2)는 $(f, 1_B)$에서의 자연성 네모 $Q(f, 1_B) \circ \alpha_{A,B} = \alpha_{A',B} \circ P(f, 1_B)$이다. 거꾸로 (가)와 (나)가 성립하고 $(f, g)$가 $(A, B)$에서 $(A', B')$으로의 사상이라 하자. [[functors-on-a-product-category|곱 범주 위의 함자]]의 (2)의 (ii)에 의해 $Q(f, g) = Q(A', -)(g) \circ Q(-, B)(f)$이고 $P(f, g) = P(A', -)(g) \circ P(-, B)(f)$이다. 이 두 식의 네 사상을 $q_1 = Q(-, B)(f)$, $q_2 = Q(A', -)(g)$, $p_1 = P(-, B)(f)$, $p_2 = P(A', -)(g)$로 줄여 쓰자. (나)를 $f$에서, (가)를 $A'$과 $g$에서 쓰면
$$
\begin{aligned}
q_1 \circ \alpha_{A,B} &= \alpha_{A',B} \circ p_1, \\
q_2 \circ \alpha_{A',B} &= \alpha_{A',B'} \circ p_2
\end{aligned}
$$
이다. 결합법칙과 이 두 등식에 의해
$$
\begin{aligned}
Q(f, g) \circ \alpha_{A,B} &= q_2 \circ q_1 \circ \alpha_{A,B} \\
&= q_2 \circ \alpha_{A',B} \circ p_1 \\
&= \alpha_{A',B'} \circ p_2 \circ p_1 \\
&= \alpha_{A',B'} \circ P(f, g)
\end{aligned}
$$
이다.

(ii) $\mathscr{A}^{\mathrm{op}} \times \mathscr{B}$에서 $(A', B)$에서 $(A, B')$으로의 사상은 $f \in \mathscr{A}^{\mathrm{op}}(A', A) = \mathscr{A}(A, A')$과 $g \in \mathscr{B}(B, B')$의 순서쌍 $(f, g)$이다. 따라서 그 사상에서의 자연성 네모가 첫 문장의 등식이다. 둘째 문장은 (i)을 범주 $\mathscr{A}^{\mathrm{op}}$와 $\mathscr{B}$에 쓴 것이다. $\mathscr{A}^{\mathrm{op}} \times \mathscr{B}$에서 $(f, 1_B)$는 $(A', B)$에서 $(A, B)$로, $(1_A, g)$는 $(A, B)$에서 $(A, B')$으로의 사상이고, 그 둘에서의 자연성 네모가 적힌 두 등식이다.

**(8)** [[functor|함자]]의 (7)에 의해 빈 범주에서 나가는 함자는 $(\emptyset, \emptyset)$ 하나뿐이다. $\operatorname{Ob}\mathscr{A} = \emptyset$이므로 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$는 빈 함수 $\emptyset$ 하나뿐이고, (N1)과 (N2)는 대상과 사상이 없으므로 저절로 성립한다.
:::

## 예시와 반례

:::example[모노이드의 두 함자 사이의 자연 변환]
$M$, $N$이 [[monoid|모노이드]]이고 $\varphi, \psi : M \to N$이 모노이드 준동형이라 하자. [[examples-of-functors|함자의 예]]의 (5)에 의해 $F_\varphi, F_\psi : \mathscr{C}_M \to \mathscr{C}_N$은 함자입니다. $\mathscr{C}_M$의 대상은 $e_M$ 하나이고 $\mathscr{C}_N$의 사상은 $N$의 원소, 합성은 $N$의 곱입니다. 따라서 함수 $\alpha : \{e_M\} \to N$이 $F_\varphi$에서 $F_\psi$로의 자연 변환인 것은, $a = \alpha_{e_M}$이라 쓸 때 정확히 모든 $m \in M$에서
$$
\psi(m) \ast a = a \ast \varphi(m)
$$
일 때입니다((N1)은 $\mathscr{C}_N(e_N, e_N) = N$이므로 저절로 성립합니다). $a = e_N$이면 이 조건은 $\psi = \varphi$입니다. $N$이 가환이면 $\varphi = \psi$일 때 모든 $a \in N$이 조건을 만족하므로, 같은 함수 $\alpha$가 $F_\varphi$에서 $F_\varphi$로의 자연 변환이 되는 $\varphi$가 여럿일 수 있습니다. 자연 변환을 말할 때 두 함자를 함께 정하는 까닭입니다.
:::

:::counterexample[S₃ 의 항등 함자에서 맞바꿈 하나로 정한 족]
$G = S_{\{1, 2, 3\}}$을 [[symmetric-group|대칭군]]이라 하고 $F$를 $\mathscr{C}_G$의 항등 함자라 하자. 위 예에서 $\varphi = \psi = i_G$로 두면, 함수 $\alpha : \{e\} \to G$가 $F$에서 $F$로의 자연 변환인 것은 정확히 $a = \alpha_e$가 모든 $g \in G$와 $ga = ag$를 만족할 때입니다. $a$를 $1$과 $2$를 맞바꾸고 $3$을 고정하는 치환으로, $g$를 $2$와 $3$을 맞바꾸고 $1$을 고정하는 치환으로 두면 $(ga)(1) = g(2) = 3$이고 $(ag)(1) = a(1) = 2$이므로 $ga \ne ag$입니다. 따라서 이 $\alpha$는 (N1)을 만족하지만 자연 변환이 아닙니다. 대상이 하나뿐이어도 그 위의 사상들이 (N2)를 통해 성분을 묶습니다.
:::

## 역사와 맥락

교재는 1장 첫머리에서, 1940년대 초 새뮤얼 에일렌베르크(Samuel Eilenberg)와 손더스 매클레인(Saunders Mac Lane)이 자연 변환을 정의하려 했고 그러려면 함자를, 함자를 정의하려면 범주를 먼저 정의해야 했다고 적습니다. 범주와 함자보다 자연 변환이 먼저 쓰였다는 것입니다.

## 확인 질문

:::check[자연 변환 α : F → G 가 주어지면 F 와 G 는 정해지는가?]
대상에서의 값은 정해집니다. (1)에 의해 $F(A) = \operatorname{dom}\alpha_A$이고 $G(A) = \operatorname{cod}\alpha_A$입니다. 사상에서의 값은 정해지지 않을 수 있습니다. 위 예에서 $N$이 가환이면 성분이 같은 하나의 함수 $\alpha$가 서로 다른 모노이드 준동형 $\varphi$마다 $F_\varphi$에서 $F_\varphi$로의 자연 변환입니다.
:::

:::check[𝒜 가 빈 범주가 아니고 F 와 G 가 같은 함자이면 Nat(F, G) 는 비어 있지 않은가?]
비어 있지 않습니다. (2)에 의해 $1_F \in \operatorname{Nat}(F, F)$입니다. $\mathscr{A}$가 빈 범주이면 (8)에 의해 $\operatorname{Nat}(F, F) = \{\emptyset\}$이고, 이때 $1_F$는 빈 함수 $\emptyset$입니다.
:::

:::check[곱 범주 𝒜 × ℬ 에서 나가는 두 함자 사이의 족이 A 를 고정할 때마다 B 에 자연이기만 하면 자연 변환인가?]
아닙니다. (7)의 (i)은 (가)와 (나)를 함께 요구합니다. $\mathscr{B}$의 사상이 항등사상뿐이면 (5)에 의해 (가)는 (N1)만으로 성립합니다. 예를 들어 $\mathscr{A} = \mathscr{C}_G$($G = S_{\{1, 2, 3\}}$)이고 $\mathscr{B}$가 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 $\{0\}$ 위의 이산 범주이며, $P = Q$가 대상 $(e, 0)$을 $e$로, 사상 $(g, 1_0)$을 $g$로 보내는 함자 $\mathscr{A} \times \mathscr{B} \to \mathscr{C}_G$라 하자. 위 반례의 맞바꿈 $a$를 $\alpha_{e,0}$으로 두면 (가)는 성립하지만 (나)는 위 반례의 족 그대로이므로 성립하지 않고, $\alpha$는 자연 변환이 아닙니다.
:::
