---
title: 분수체의 보편 성질
title_en: Universal Property of the Field of Fractions
aliases: [분수체의 유일성, 분수체 꼴의 쌍, universal property of the field of fractions]
kind: theorem
field: ring-theory
msc: ["13G05", "12E99"]
level: undergrad
summary: 정역 D 에서 체 E 로 가는 단사 환 준동형 φ 는 Frac D 에서 E 로 가는 환 준동형으로 정확히 한 가지로 늘어나고, 늘인 준동형은 단사이며 그 상은 φ(D) 를 포함하는 E 의 가장 작은 부분체이다. 모든 원소가 φ(a)φ(b)⁻¹ 꼴인 체와 φ 의 쌍(분수체 꼴의 쌍)은 Frac D 와 동형이고, 그런 두 쌍 사이의 동형사상은 하나뿐이다.
requires: [function, injective-surjective-bijective, function-composition, inverse-function, operation-on-equivalence-classes, binary-operation, ring, ring-basic-properties, ring-examples, integral-domain, field, finite-integral-domain-is-a-field, integers-modulo-n, ring-homomorphism, subfield, field-of-fractions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.1절 Fields of Fractions, Theorem 18.4 와 그 증명 (p.227–228), 첫머리 (p.225); 21.1절 Extension Fields, Theorem 21.9 의 증명 (p.263); 18.4절 Exercises, 연습문제 6, 10 (p.235–236); 16.3절, Example 16.20 (p.195)"
    checked: original
    note: "출처 Theorem 18.4 는 D 를 포함하는 체 E 에 대해 F_D 를 E 의 부분체와 동형으로 보내는 사상 ψ 가 있다고 하고(증명에서 ψ([a, b]) = ab⁻¹), 'unique in the sense that' 를 이 뜻으로 쓰며 'we identify a with its image in F_D' 라고 적는다. 증명은 ψ 가 대표에 상관없다는 것, 덧셈과 곱셈을 보존한다는 것, 핵이 영원 하나라는 것을 보인다. 이 항목은 D ⊆ E 와 동일시 대신 단사인 환 준동형 φ : D → E 로 진술하고(그래서 ψ([(a, b)]) = φ(a)φ(b)⁻¹), 대표에 상관없다는 것과 단사를 (1)의 한 등식으로 함께 보인다. (1)의 φ(1) = 1, (3)의 ψ 가 하나뿐이라는 것, (4)의 '분수체 꼴의 쌍' 이라는 이름과 (5)의 두 쌍 사이의 동형이 하나뿐이라는 것은 이 항목이 더한 것이다. (6)은 출처 첫머리(p.225)의 'the rationals are the smallest field that contains the integers' 와 'how to construct a smallest field F containing D', 그리고 Theorem 21.9 의 증명(p.263)의 'The smallest field containing F[x] is the field of fractions F(x). By Theorem 18.4, E must contain a copy of this field' 를 진술로 올린 것이다. 출처의 연습문제 6(표수 0 인 체는 ℚ 와 동형인 부분체를 갖는다)과 10(소체)은 이 정리를 쓰는 문제이다. 반례 '단사가 아닌 ℤ → ℤ₅' 의 사상은 출처 16.3절 Example 16.20 (p.195)의 ϕ : ℤ → ℤ_n 에서 n = 5 인 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Theorem 18.4 원문과 대조해 유일성·φ(1) = 1 이 출처에 없음을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이고, $S$, $[(a, b)]$, $\operatorname{Frac} D$, $\iota_D$는 [[field-of-fractions|분수체]]의 것이라 하자. $E$, $K$, $K'$은 [[field|체]]이고, $0$, $1$, 곱은 [[ring|환]]의 표기, 역원 $x^{-1}$은 [[field|가역원과 체]]의 것이며, 부분체는 [[subfield|부분체]]의 뜻이다. $\varphi : D \to E$가 단사인 [[ring-homomorphism|환 준동형]]이라 하자.

1. (단위원과 몫) $\varphi(1) = 1$이고, $b \in D$, $b \ne 0$이면 $\varphi(b) \ne 0$이다. $(a, b), (c, d) \in S$에 대하여 $\varphi(a)\varphi(b)^{-1} = \varphi(c)\varphi(d)^{-1}$인 것은 정확히 $ad = bc$일 때이다.
2. (늘이기) 모든 $(a, b) \in S$에서 $\psi([(a, b)]) = \varphi(a)\varphi(b)^{-1}$인 함수 $\psi : \operatorname{Frac} D \to E$가 정확히 하나 있다. 이 $\psi$는 단사인 환 준동형이고 $\psi(1) = 1$이며, 모든 $a \in D$에서 $\psi(\iota_D(a)) = \varphi(a)$이다.
3. (하나뿐) $\psi' : \operatorname{Frac} D \to E$가 환 준동형이고 모든 $a \in D$에서 $\psi'(\iota_D(a)) = \varphi(a)$이면 $\psi' = \psi$이다.
4. (분수체 꼴의 쌍) 체 $K$와 단사인 환 준동형 $j : D \to K$의 쌍 $(K, j)$가 **$D$의 분수체 꼴의 쌍**인 것은 정확히 $K$의 모든 원소가 $a, b \in D$, $b \ne 0$인 어떤 $a$, $b$에 대하여 $j(a)j(b)^{-1}$일 때이다. $(\operatorname{Frac} D, \iota_D)$는 $D$의 분수체 꼴의 쌍이다. $(E, \varphi)$가 $D$의 분수체 꼴의 쌍이면 (2)의 $\psi$는 환 동형사상이다.
5. (두 쌍 사이의 동형) $(K, j)$와 $(K', j')$이 $D$의 분수체 꼴의 쌍이면, 모든 $a \in D$에서 $\theta(j(a)) = j'(a)$인 환 준동형 $\theta : K \to K'$이 정확히 하나 있고, 이 $\theta$는 환 동형사상이다.
6. (가장 작은 부분체) (2)의 $\psi$에 대하여 $\psi(\operatorname{Frac} D) = \{\varphi(a)\varphi(b)^{-1} : (a, b) \in S\}$는 $E$의 부분체이고 $\varphi(D) \subseteq \psi(\operatorname{Frac} D)$이다. $L$이 $E$의 부분체이고 $\varphi(D) \subseteq L$이면 $\psi(\operatorname{Frac} D) \subseteq L$이다.
:::

:::english
Let $D$ be an integral domain, and let $S$, $[(a, b)]$, $\operatorname{Frac} D$ and $\iota_D$ be as in the field of fractions. Let $E$, $K$, $K'$ be fields; we use the notation of rings for $0$, $1$ and products, inverses $x^{-1}$ are as in units and fields, and subfields are as in subfields. Let $\varphi : D \to E$ be an injective ring homomorphism.

1. (Unity and quotients) $\varphi(1) = 1$, and $\varphi(b) \ne 0$ for every $b \in D$ with $b \ne 0$. For $(a, b), (c, d) \in S$ we have $\varphi(a)\varphi(b)^{-1} = \varphi(c)\varphi(d)^{-1}$ exactly when $ad = bc$.
2. (Extension) There is exactly one function $\psi : \operatorname{Frac} D \to E$ with $\psi([(a, b)]) = \varphi(a)\varphi(b)^{-1}$ for all $(a, b) \in S$. This $\psi$ is an injective ring homomorphism, $\psi(1) = 1$, and $\psi(\iota_D(a)) = \varphi(a)$ for all $a \in D$.
3. (Uniqueness) If $\psi' : \operatorname{Frac} D \to E$ is a ring homomorphism with $\psi'(\iota_D(a)) = \varphi(a)$ for all $a \in D$, then $\psi' = \psi$.
4. (Pairs of fraction-field type) A pair $(K, j)$ of a field $K$ and an injective ring homomorphism $j : D \to K$ is a **pair of fraction-field type for $D$** exactly when every element of $K$ equals $j(a)j(b)^{-1}$ for some $a, b \in D$ with $b \ne 0$. The pair $(\operatorname{Frac} D, \iota_D)$ is a pair of fraction-field type for $D$. If $(E, \varphi)$ is a pair of fraction-field type for $D$, then the $\psi$ of (2) is a ring isomorphism.
5. (Isomorphism between two pairs) If $(K, j)$ and $(K', j')$ are pairs of fraction-field type for $D$, then there is exactly one ring homomorphism $\theta : K \to K'$ with $\theta(j(a)) = j'(a)$ for all $a \in D$, and this $\theta$ is a ring isomorphism.
6. (Smallest subfield) For the $\psi$ of (2), the set $\psi(\operatorname{Frac} D) = \{\varphi(a)\varphi(b)^{-1} : (a, b) \in S\}$ is a subfield of $E$, and $\varphi(D) \subseteq \psi(\operatorname{Frac} D)$. If $L$ is a subfield of $E$ with $\varphi(D) \subseteq L$, then $\psi(\operatorname{Frac} D) \subseteq L$.
:::

## 직관

체 $E$ 안에 $D$를 옮겨 놓은 $\varphi(D)$가 있으면, 체에서는 $0$이 아닌 원소로 나눌 수 있으므로 $\varphi(a)\varphi(b)^{-1}$이라는 "분수"를 계산할 수 있습니다. 분수체는 이 분수들을 미리 형식적으로 모아 둔 것이라서, $[(a, b)]$를 $\varphi(a)\varphi(b)^{-1}$로 보내는 것이 저절로 덧셈과 곱셈을 지킵니다. 외국어 사전에 비유할 수 있습니다. $D$의 낱말 $a$의 뜻 $\varphi(a)$만 정해 주면 "분수 $[(a, b)]$"의 뜻은 사전을 찾지 않아도 $\varphi(a)\varphi(b)^{-1}$로 정해지고(늘이기), 달리 정할 수 없습니다(하나뿐). 비유의 "뜻을 정해 준다"가 $\psi \circ \iota_D = \varphi$라는 조건입니다.

$\varphi$가 단사라는 가정은 분모 $\varphi(b)$가 $0$이 아니게 하는 데와, 몫의 등식을 $ad = bc$로 되돌려 $\psi$가 단사임을 보이는 데 쓰입니다. 공역이 체라는 가정은 $\varphi(b)^{-1}$이 있게 합니다. 아래의 두 반례가 각각 하나씩을 뺀 것입니다.

분수체 꼴의 쌍은 "분수체를 다른 재료로 만든 것"입니다. (5)는 그런 것이 둘 있으면 $D$의 옮긴 자리를 맞추는 동형사상이 꼭 하나 있다는 것입니다. 특히 모든 분수체 꼴의 쌍은 $(\operatorname{Frac} D, \iota_D)$와 이런 동형사상으로 이어집니다. (6)은 분수체가 $D$를 담는 가장 작은 체라는 말을 $E$ 안에서 정확히 한 것입니다.

## 증명

:::idea
분모가 $0$이 아니고 체에서 나눌 수 있으므로 $\varphi(a)\varphi(b)^{-1}$이 정해지고, 엇갈려 곱한 등식 $ad = bc$가 단사를 거쳐 몫의 등식과 같아진다. 이 한 등식이 대표에 상관없다는 것과 단사를 함께 준다. 하나뿐이라는 것은 환 준동형이 역원을 역원으로 보내기 때문이다.
:::

:::hint
(1)의 $\varphi(1) = 1$은 $\varphi(1)\varphi(1) = \varphi(1)$에서 $\varphi(1)$을 지워서 얻습니다. 지우려면 $\varphi(1) \ne 0$이 필요한데, 이것이 단사에서 나옵니다.
:::

:::hint
(5)는 두 쌍을 모두 $\operatorname{Frac} D$와 비교합니다. $(K, j)$와 $(K', j')$에서 (2)로 얻은 두 동형사상을 하나는 거꾸로, 하나는 그대로 이어 붙여 보세요.
:::

:::proof
**쓰는 사실.** 체는 단위원을 갖는 가환환이고 $0$이 아닌 원소는 가역원이다([[field|가역원과 체]]). 같은 항목의 (1)에 의해 가역원 $x$, $y$에 대하여 $xy$도 가역원이고 $(xy)^{-1} = y^{-1}x^{-1} = x^{-1}y^{-1}$이며, (5)에 의해 가역원 $x$에 대하여 $xz = w$인 $z$는 $x^{-1}w$ 하나뿐이다. [[ring-homomorphism|환 준동형]]의 (1)에 의해 환 준동형은 $0$을 $0$으로 보내고 뺄셈을 보존한다. 체에서 넷 이상의 원소의 곱의 순서를 바꿀 때는 곱셈의 결합법칙과 교환법칙을 쓴다.

**1.** $\varphi$는 환 준동형이므로 $\varphi(1)\varphi(1) = \varphi(1 \cdot 1) = \varphi(1)$이다. $D$에서 $1 \ne 0$이고 $\varphi$는 단사이므로 $\varphi(1) \ne \varphi(0) = 0$이다. 따라서 $\varphi(1)$은 가역원이고 위의 등식에 $\varphi(1)^{-1}$을 곱하면 $\varphi(1) = 1$이다. 같은 이유로 $b \ne 0$이면 $\varphi(b) \ne \varphi(0) = 0$이다.

$(a, b), (c, d) \in S$라 하고 $x = \varphi(a)$, $y = \varphi(b)$, $z = \varphi(c)$, $w = \varphi(d)$로 두자. 앞 문단에 의해 $y \ne 0$, $w \ne 0$이다. $xy^{-1} = zw^{-1}$이면 양변에 $yw$를 곱해 $xw = (xy^{-1})(yw) = (zw^{-1})(yw) = zy$를 얻는다. 거꾸로 $xw = zy$이면 양변에 $y^{-1}w^{-1}$을 곱해 $xy^{-1} = (xw)(y^{-1}w^{-1}) = (zy)(y^{-1}w^{-1}) = zw^{-1}$을 얻는다. 곧 $xy^{-1} = zw^{-1}$인 것은 정확히 $xw = zy$일 때이다. 그런데 $xw = \varphi(ad)$, $zy = \varphi(cb) = \varphi(bc)$이고 $\varphi$는 단사이므로, $xw = zy$인 것은 정확히 $ad = bc$일 때이다.

**2.** (1)에 의해 모든 $(a, b) \in S$에서 $\varphi(b) \ne 0$이므로, $(a, b)$에 $\varphi(a)\varphi(b)^{-1}$을 대응시키는 [[function|함수]] $f : S \to E$가 있다. $(a, b) \sim (c, d)$, 곧 $ad = bc$이면 (1)에 의해 $f((a, b)) = f((c, d))$이므로 $f$는 $\sim$와 호환된다. [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 모든 $(a, b) \in S$에서 $\psi([(a, b)]) = f((a, b))$인 함수 $\psi$가 정확히 하나 있다.

$(a, b), (c, d) \in S$라 하고 $x$, $y$, $z$, $w$를 (1)에서처럼 두자. 분수체의 (3)과 $\varphi$가 환 준동형이라는 것에 의해
$$
\begin{aligned}
&\psi([(a, b)] + [(c, d)]) \\
&\quad = \varphi(ad + bc)\,\varphi(bd)^{-1} \\
&\quad = (xw + yz)(y^{-1}w^{-1}) \\
&\quad = (xy^{-1})(ww^{-1}) \\
&\qquad + (yy^{-1})(zw^{-1}) \\
&\quad = xy^{-1} + zw^{-1}
\end{aligned}
$$
이고, 이것은 $\psi([(a, b)]) + \psi([(c, d)])$이다. 또 $\psi([(a, b)][(c, d)]) = \varphi(ac)\varphi(bd)^{-1} = (xz)(y^{-1}w^{-1}) = (xy^{-1})(zw^{-1}) = \psi([(a, b)])\psi([(c, d)])$이다. $\operatorname{Frac} D$의 모든 원소는 어떤 $(a, b) \in S$의 $[(a, b)]$이므로 $\psi$는 환 준동형이다. $\psi([(a, b)]) = \psi([(c, d)])$이면 (1)에 의해 $ad = bc$이고 분수체의 (1)에 의해 $[(a, b)] = [(c, d)]$이므로 $\psi$는 단사이다. 분수체의 (4)의 (i)과 (1)에 의해 $\psi(1) = \psi([(1, 1)]) = \varphi(1)\varphi(1)^{-1} = 1$이고, $a \in D$이면 $\psi(\iota_D(a)) = \psi([(a, 1)]) = \varphi(a)1^{-1} = \varphi(a)$이다($1 \cdot 1 = 1$이므로 $1^{-1} = 1$).

**3.** 분수체의 (5)에 의해 $\iota_D(1) = 1$이므로 $\psi'(1) = \psi'(\iota_D(1)) = \varphi(1) = 1$이다((1)). $(a, b) \in S$라 하자. 분수체의 (6)에 의해 $u = \iota_D(b)$는 $0$이 아니고 $[(a, b)] = \iota_D(a)u^{-1}$이다. $\psi'$이 환 준동형이므로 $\varphi(b)\,\psi'(u^{-1}) = \psi'(u)\psi'(u^{-1}) = \psi'(uu^{-1}) = \psi'(1) = 1$이고, $\varphi(b) \ne 0$이므로 $\psi'(u^{-1}) = \varphi(b)^{-1}$이다. 따라서 $\psi'([(a, b)]) = \psi'(\iota_D(a))\psi'(u^{-1}) = \varphi(a)\varphi(b)^{-1} = \psi([(a, b)])$이다. $\operatorname{Frac} D$의 모든 원소가 이런 꼴이므로 $\psi' = \psi$이다.

**4.** 분수체의 (4), (5), (6)에 의해 $\operatorname{Frac} D$는 체, $\iota_D$는 단사인 환 준동형이고 $\operatorname{Frac} D$의 모든 원소는 $\iota_D(a)\iota_D(b)^{-1}$($b \ne 0$) 꼴이므로, $(\operatorname{Frac} D, \iota_D)$는 분수체 꼴의 쌍이다. $(E, \varphi)$가 분수체 꼴의 쌍이면 $E$의 원소 $y$마다 $y = \varphi(a)\varphi(b)^{-1} = \psi([(a, b)])$인 $(a, b) \in S$가 있으므로 $\psi$는 전사이다. (2)에 의해 단사이므로 $\psi$는 [[injective-surjective-bijective|전단사]]인 환 준동형, 곧 환 동형사상이다.

**5.** $(K, j)$와 $(K', j')$에 (2)를 써서 얻은 함수를 각각 $\psi_1 : \operatorname{Frac} D \to K$, $\psi_2 : \operatorname{Frac} D \to K'$이라 하자. (4)에 의해 둘 다 환 동형사상이다. 환 준동형의 (6)의 (iii)에 의해 [[inverse-function|역함수]] $\psi_1^{-1} : K \to \operatorname{Frac} D$는 환 동형사상이고, 같은 항목의 (6)의 (i)에 의해 [[function-composition|합성]] $\theta = \psi_2 \circ \psi_1^{-1}$은 환 동형사상이다. $a \in D$이면 $\psi_1(\iota_D(a)) = j(a)$이므로 $\psi_1^{-1}(j(a)) = \iota_D(a)$이고, $\theta(j(a)) = \psi_2(\iota_D(a)) = j'(a)$이다.

$\theta' : K \to K'$이 환 준동형이고 모든 $a \in D$에서 $\theta'(j(a)) = j'(a)$라 하자. 환 준동형의 (6)의 (i)에 의해 $\theta' \circ \psi_1 : \operatorname{Frac} D \to K'$은 환 준동형이고 $(\theta' \circ \psi_1)(\iota_D(a)) = \theta'(j(a)) = j'(a)$이다. $(K', j')$에 (3)을 쓰면 $\theta' \circ \psi_1 = \psi_2$이다. 따라서 $K$의 모든 원소 $y$에서 $\theta'(y) = \theta'(\psi_1(\psi_1^{-1}(y))) = \psi_2(\psi_1^{-1}(y)) = \theta(y)$이고, $\theta' = \theta$이다.

**6.** 분수체의 (6)에 의해 $\operatorname{Frac} D = \{[(a, b)] : (a, b) \in S\}$이므로 $\psi(\operatorname{Frac} D)$는 진술의 집합이다. [[subfield|부분체]]의 (1)의 세 조건을 확인한다. (2)에 의해 $1 = \psi(1) \in \psi(\operatorname{Frac} D)$이다. $y = \psi(P)$, $y' = \psi(Q)$이면 $y - y' = \psi(P - Q)$이고 $yy' = \psi(PQ)$이다. $y \ne 0$이면 $\psi(0) = 0$이므로 $P \ne 0$이고, $\operatorname{Frac} D$는 체이므로 $P^{-1}$이 있으며, $y\,\psi(P^{-1}) = \psi(PP^{-1}) = \psi(1) = 1$이므로 $y^{-1} = \psi(P^{-1}) \in \psi(\operatorname{Frac} D)$이다. 따라서 $\psi(\operatorname{Frac} D)$는 $E$의 부분체이다. $a \in D$이면 $\varphi(a) = \psi(\iota_D(a))$이므로 $\varphi(D) \subseteq \psi(\operatorname{Frac} D)$이다.

$L$이 $E$의 부분체이고 $\varphi(D) \subseteq L$이라 하자. $(a, b) \in S$이면 $\varphi(a), \varphi(b) \in L$이고 $\varphi(b) \ne 0$이므로, 부분체의 (1)에 의해 $\varphi(b)^{-1} \in L$이고 $\varphi(a)\varphi(b)^{-1} \in L$이다. 따라서 $\psi(\operatorname{Frac} D) \subseteq L$이다.
:::

## 예시와 반례

:::example[체 ℤ₃ 의 분수체]
[[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_3$은 체이고, 체는 정역이므로 $D = \mathbb{Z}_3$에 분수체를 만들 수 있습니다. $S$는 둘째 성분이 $[1]$이나 $[2]$인 쌍 $3 \cdot 2 = 6$개입니다. $[2][2] = [4] = [1]$이므로 $([1], [2]) \sim ([2], [1])$이고 $([1], [1]) \sim ([2], [2])$, $([0], [1]) \sim ([0], [2])$이어서 동치류는
$$
\begin{aligned}
&\{([0], [1]),\ ([0], [2])\}, \\
&\{([1], [1]),\ ([2], [2])\}, \\
&\{([2], [1]),\ ([1], [2])\}
\end{aligned}
$$
의 세 개입니다(서로 다른 동치류에서 하나씩 고른 두 쌍은 엇갈린 곱이 다릅니다. 예컨대 $[1][1] = [1] \ne [2] = [1][2]$). $E = \mathbb{Z}_3$, $\varphi$를 항등함수([[ring-homomorphism|환 준동형]]의 (6)의 (ii))로 두면 $\psi$는 셋째 동치류를 $[2][1]^{-1} = [2]$로 보내고, 같은 동치류의 다른 쌍으로 계산해도 $[1][2]^{-1} = [1][2] = [2]$로 같습니다. $\psi$는 세 동치류를 차례로 $[0]$, $[1]$, $[2]$로 보내는 전단사이므로 $(\mathbb{Z}_3, \varphi)$는 $\mathbb{Z}_3$의 분수체 꼴의 쌍이고 (4)대로 $\psi$는 환 동형사상입니다.
:::

:::counterexample[단사가 아닌 ℤ → ℤ₅]
[[ring-homomorphism|환 준동형]]의 (7)의 (i)의 $f(n) = [n]$인 $f : \mathbb{Z} \to \mathbb{Z}_5$는 환 준동형이고 공역 $\mathbb{Z}_5$는 체이지만, $f(5) = [0] = f(0)$이어서 단사가 아닙니다. 환 준동형 $\psi' : \operatorname{Frac} \mathbb{Z} \to \mathbb{Z}_5$로서 모든 정수 $n$에서 $\psi'(\iota_{\mathbb{Z}}(n)) = f(n)$인 것은 없습니다. 있다면 $u = \iota_{\mathbb{Z}}(5) \ne 0$의 역원 $u^{-1}$에 대해
$$
\begin{aligned}
[1] &= f(1) = \psi'(\iota_{\mathbb{Z}}(1)) \\
&= \psi'(uu^{-1}) = f(5)\,\psi'(u^{-1}) \\
&= [0]\,\psi'(u^{-1}) = [0]
\end{aligned}
$$
이 되어([[ring-basic-properties|환의 기본 성질]]의 (1)) $\mathbb{Z}_5$에서 $[1] \ne [0]$인 것과 어긋납니다. (1)의 "분모가 $0$으로 가지 않는다"가 깨진 것입니다.
:::

:::counterexample[체가 아닌 공역 ℤ]
항등함수 $\varphi : \mathbb{Z} \to \mathbb{Z}$는 단사인 환 준동형이지만 $\mathbb{Z}$는 체가 아닙니다. 환 준동형 $\psi' : \operatorname{Frac} \mathbb{Z} \to \mathbb{Z}$로서 모든 정수 $n$에서 $\psi'(\iota_{\mathbb{Z}}(n)) = n$인 것은 없습니다. 있다면 $u = \iota_{\mathbb{Z}}(2)$에 대해 $2\,\psi'(u^{-1}) = \psi'(uu^{-1}) = \psi'(\iota_{\mathbb{Z}}(1)) = 1$이어서 $2$가 $\mathbb{Z}$의 가역원이 되는데, [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$입니다.
:::

## 확인 질문

:::check[영 준동형 Frac D → E 는 (3)의 ψ′ 가 될 수 있는가?]
될 수 없습니다. 영 준동형 $z$는 $z(\iota_D(1)) = 0$인데 (1)에 의해 $\varphi(1) = 1 \ne 0$이므로 "모든 $a$에서 $z(\iota_D(a)) = \varphi(a)$"를 만족하지 않습니다. (3)은 $\psi'(1) = 1$을 가정하지 않지만, 이 조건이 $\psi'(1) = \varphi(1) = 1$을 강제합니다.
:::

:::check[D = ℤ 이고 φ 가 ℤ 에서 체 E 로 가는 단사 환 준동형이면 E 에서 φ(2)⁻¹ + φ(2)⁻¹ 은?]
$1$입니다. $(1, 2) \in S$이고 $\psi([(1, 2)]) = \varphi(1)\varphi(2)^{-1} = \varphi(2)^{-1}$입니다((1)). 분수체의 (3)에 의해 $[(1, 2)] + [(1, 2)] = [(1 \cdot 2 + 2 \cdot 1,\ 2 \cdot 2)] = [(4, 4)]$이고, $4 \cdot 1 = 4 \cdot 1$이므로 분수체의 (1)에 의해 이것은 $[(1, 1)] = 1$입니다. $\psi$가 환 준동형이고 $\psi(1) = 1$이므로 $\varphi(2)^{-1} + \varphi(2)^{-1} = \psi(1) = 1$입니다.
:::
