---
title: 유한 개의 대수적 수를 품는 분해체
title_en: A Splitting Field Containing Finitely Many Algebraic Numbers
aliases: [대수적 수들을 품는 분해체, 대수적 정수의 갈루아 켤레의 곱, 자기동형으로 고정되는 대수적 정수, splitting field containing given algebraic numbers, product of Galois conjugates]
kind: lemma
field: field-theory
msc: ["12F10", "11R32"]
level: undergrad
summary: 유한 개의 대수적 수는 유리수체에 한 다항식의 근을 모두 붙인 복소수체의 부분체 하나에 함께 들어간다. 그 체의 자기동형군은 유한군이고 고정체는 유리수체이다. 자기동형은 대수적 정수를 대수적 정수로 보내므로, 모든 자기동형으로 고정되는 대수적 정수는 정수이다.
requires: [algebraic-number, field-of-algebraic-numbers, splitting-fields-in-complex-numbers, separable-polynomial, order-of-galois-group, automorphism-group-of-extension, automorphisms-permute-roots, fixed-field, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, extension-field, subfield, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, integral-domain, product-over-a-finite-set-in-a-commutative-ring, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, complex-field]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "1절, Remark 1.3 (p.5), Lemma 1.5, Corollary 1.1 (p.6), Definition 1.3, Lemma 1.7 (p.7), Remark 1.5, Remark 1.6 (p.8)"
    checked: original
    note: "출처는 ℂ 의 부분체와 그 매장으로 말한다. (2)는 유한 정규 확대 L/ℚ 의 갈루아 군의 원소가 L : ℚ 개라는 Lemma 1.5 와, 모든 매장으로 고정되는 원소는 유리수라는 Corollary 1.1 에 해당한다. (3)의 (ii)는 Remark 1.6 의 앞부분이다. (5)의 곱은 E/ℚ 가 정규일 때 출처 Definition 1.3 의 norm 과 같은 곱이고, 유리수라는 것은 Lemma 1.7, 대수적 정수이면 정수라는 것은 Remark 1.6 에 있다. 출처는 최소다항식의 상수항(비에타의 공식)으로 보이고, 이 항목은 고정체로 보인다."
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Theorem 23.7 (p.295); 23.2절 The Fundamental Theorem, Proposition 23.17 (p.298)"
    checked: original
    note: "(2)의 위수와 고정체는 출처의 두 정리를 ℂ 의 부분체에 쓴 것이다. 출처는 앞의 것에서 다항식에 겹친 근이 없다고, 뒤의 것에서 다항식이 separable 이라고 가정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F = \iota(\mathbb{Q})$로 쓴다. $F$는 $\mathbb{C}$의 [[subfield|부분체]]이다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)). 함수 $\iota$는 [[complex-field|복소수체]], 대수적 수는 [[algebraic-number|대수적 수와 초월수]], 대수적 수 전체의 집합 $\mathbb{A}$와 $F$ 위의 켤레는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이다. $\operatorname{Aut}(E/F)$와 항등원 $i_E$는 [[automorphism-group-of-extension|확대의 자기동형군]], 고정체 $E^G$는 [[fixed-field|고정체]], 차수 $[E : F]$는 [[extension-field|확대체]], 곱 $\prod_{\sigma \in G}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, 다항식환 $F[X]$는 [[polynomial-ring|다항식환]]의 것이다.

$f \in F[X]$가 영다항식이 아니고 $\deg f \ge 1$일 때, $f$의 $\mathbb{C}$ 안의 근 전체의 집합 $R$을 $F$에 붙인 체 $F(R)$은 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (ii)의 것이다.

1. (존재) $n$이 $0$ 이상인 정수이고 $z_1, \dots, z_n \in \mathbb{A}$이면, 모든 $z_j$를 원소로 갖고 어떤 $f$에 대하여 위의 $F(R)$과 같은 $\mathbb{C}$의 부분체 $E$가 있다. 모든 $z_j$가 $F$의 원소이면($n = 0$인 경우도 그렇다) $E = F$로 잡을 수 있다.

(2)–(5)에서 $E$는 어떤 $f$에 대하여 위의 $F(R)$과 같은 $\mathbb{C}$의 부분체이고, $G = \operatorname{Aut}(E/F)$이며, $\alpha \in E$이다.

2. (유한군과 고정체)
   - (i) $E$는 $F$의 유한 확대이고 $E \subseteq \mathbb{A}$이다.
   - (ii) $G$는 유한군이고 $|G| = [E : F]$이다.
   - (iii) $E^G = F$이다. 곧 모든 $\sigma \in G$에서 $\sigma(\alpha) = \alpha$인 것은 정확히 $\alpha \in F$일 때이다.
   - (iv) $G = \{i_E\}$인 것은 정확히 $E = F$일 때이다.
3. (켤레와 대수적 정수) $\sigma \in G$라 하자.
   - (i) $\sigma(\alpha)$는 $\alpha$의 $F$ 위의 켤레이다.
   - (ii) $\sigma(\alpha)$가 대수적 정수인 것은 정확히 $\alpha$가 대수적 정수일 때이다.
4. (고정되는 대수적 정수) $\alpha$가 대수적 정수이고 모든 $\sigma \in G$에서 $\sigma(\alpha) = \alpha$이면, $\alpha = \iota(m)$인 정수 $m$이 있다.
5. (켤레의 곱) $P = \prod_{\sigma \in G} \sigma(\alpha)$로 두면 $P \in F$이고, $P = 0$인 것은 정확히 $\alpha = 0$일 때이다. $\alpha$가 대수적 정수이면 $P = \iota(m)$인 정수 $m$이 있고, 여기에 더해 $\alpha \ne 0$이면 $m \ne 0$이다.
:::

:::english
Write $F = \iota(\mathbb{Q})$. $F$ is a subfield of $\mathbb{C}$. The map $\iota$ is that of the field of complex numbers, algebraic numbers are those of algebraic and transcendental numbers, the set $\mathbb{A}$ of all algebraic numbers and conjugates over $F$ are those of the field of algebraic numbers, and algebraic integers are as usual. $\operatorname{Aut}(E/F)$ and its identity $i_E$ are those of the automorphism group of an extension, $E^G$ is the fixed field, $[E : F]$ is the degree of an extension, and $\prod_{\sigma \in G}$ is the product over a finite set of values in a commutative ring. $F[X]$ is the polynomial ring.

If $f \in F[X]$ is not the zero polynomial and $\deg f \ge 1$, then $F(R)$, the field obtained by adjoining to $F$ the set $R$ of all roots of $f$ in $\mathbb{C}$, is that of splitting fields in the complex numbers, (3)(ii).

1. (Existence) If $n$ is a nonnegative integer and $z_1, \dots, z_n \in \mathbb{A}$, then there is a subfield $E$ of $\mathbb{C}$ that contains every $z_j$ and equals the above $F(R)$ for some $f$. If every $z_j$ is an element of $F$ (as is the case when $n = 0$), one can take $E = F$.

In (2)–(5), $E$ is a subfield of $\mathbb{C}$ that equals the above $F(R)$ for some $f$, $G = \operatorname{Aut}(E/F)$, and $\alpha \in E$.

2. (Finite group and fixed field)
   - (i) $E$ is a finite extension of $F$, and $E \subseteq \mathbb{A}$.
   - (ii) $G$ is a finite group and $|G| = [E : F]$.
   - (iii) $E^G = F$. That is, $\sigma(\alpha) = \alpha$ for every $\sigma \in G$ exactly when $\alpha \in F$.
   - (iv) $G = \{i_E\}$ exactly when $E = F$.
3. (Conjugates and algebraic integers) Let $\sigma \in G$.
   - (i) $\sigma(\alpha)$ is a conjugate of $\alpha$ over $F$.
   - (ii) $\sigma(\alpha)$ is an algebraic integer exactly when $\alpha$ is an algebraic integer.
4. (Fixed algebraic integers) If $\alpha$ is an algebraic integer and $\sigma(\alpha) = \alpha$ for every $\sigma \in G$, then there is an integer $m$ with $\alpha = \iota(m)$.
5. (Product of conjugates) Put $P = \prod_{\sigma \in G} \sigma(\alpha)$. Then $P \in F$, and $P = 0$ exactly when $\alpha = 0$. If $\alpha$ is an algebraic integer, then there is an integer $m$ with $P = \iota(m)$, and if moreover $\alpha \ne 0$, then $m \ne 0$.
:::

## 직관

대수적 수 몇 개로 어떤 수를 만들었는데 그것이 정수라는 것을 알고 싶을 때가 있습니다. 값을 직접 계산하기는 어려워도 다음 두 가지는 확인할 수 있는 경우가 많습니다. 하나는 그 수가 대수적 정수라는 것이고, 다른 하나는 근들을 서로 바꾸어도 그 수가 변하지 않는다는 것입니다. (4)는 이 둘이면 충분하다고 말합니다. 변하지 않는다는 것에서 유리수임이 나오고, 유리수인 대수적 정수는 정수입니다.

"근들을 서로 바꾼다"를 정확히 말하려면 그 수들을 모두 담은 체 $E$와 $E$의 자기동형이 필요합니다. 이때 $E$에는 주어진 수뿐 아니라 그 켤레도 모두 들어 있어야 합니다. 켤레가 빠져 있으면 바꿀 상대가 없어서 유리수가 아닌 수도 고정될 수 있습니다. 그래서 (1)에서는 최소다항식의 근을 하나도 빠뜨리지 않고 붙입니다.

자기동형은 덧셈과 곱셈을 지키는 함수일 뿐입니다. 연속이라거나 크기를 지킨다는 말은 하지 않습니다. 그래서 유한 번의 덧셈과 곱셈으로 만든 식에는 $\sigma$를 씌울 수 있지만, 극한으로 정한 $\exp(\alpha)$에는 그럴 수 없습니다. $\exp(\alpha)$가 $E$의 원소라는 보장부터 없습니다.

## 증명

:::idea
최소다항식들의 곱의 근을 모두 붙인다. $\mathbb{C}$ 안에서는 기약 다항식의 근이 서로 다르므로 분해체의 갈루아 군에 관한 정리를 쓸 수 있다. (4)는 고정체가 유리수체라는 것과 유리수인 대수적 정수가 정수라는 것을 잇는다.
:::

:::hint
열이 비어 있어도 차수가 $1$ 이상이 되도록 $f = X m_1 \cdots m_n$으로 둔다.
:::

:::hint
$\tau \in G$를 곱 $P$에 씌우면 인수의 차례만 바뀐다. $\sigma$에 $\tau\sigma$를 대응시키는 함수 $G \to G$가 전단사이기 때문이다.
:::

:::proof
**1의 증명.** $z_j$는 $F$ 위에서 대수적이다. $m_j \in F[X]$를 $z_j$의 $F$ 위의 최소다항식이라 하고 $f = X m_1 m_2 \cdots m_n$으로 둔다($n = 0$이면 $f = X$이다). 모닉 다항식의 곱은 모닉이고 차수는 더해지므로([[degree-of-a-polynomial|다항식의 차수]]의 (5)) $f$는 모닉이고 $\deg f \ge 1$이다. $R$을 $f$의 $\mathbb{C}$ 안의 근 전체의 집합이라 하고 $E = F(R)$로 둔다. $m_j(z_j) = 0$이므로 $f(z_j) = 0$이고([[evaluation-homomorphism|대입 준동형]]의 (2)), 따라서 $z_j \in R \subseteq E$이다.

모든 $z_j$가 $F$의 원소이면 $m_j = X - z_j$이고([[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)) $R = \{0, z_1, \dots, z_n\} \subseteq F$이다. $F(R)$은 $F$와 $R$을 포함하는 $\mathbb{C}$의 가장 작은 부분체이므로 $F(R) = F$이다.

**2의 증명.** $E = F(R)$인 $f$를 잡는다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (iii)과 (iv)에 의해 $E$는 $F$ 위에서 $f$의 분해체이고 $F$의 유한 확대이며, $f$의 $F$ 위의 모닉 기약 인수마다 $E$에서 [[separable-polynomial|근이 서로 다르다]]. 유한 확대의 원소는 모두 $F$ 위에서 대수적이므로([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)) $E \subseteq \mathbb{A}$이다. 이것이 (i)이다. [[order-of-galois-group|분해체의 갈루아 군의 위수]]의 (1)이 (ii)이고 (3)이 (iii)이다. $E = F$이면 $G = \operatorname{Aut}(E/E) = \{i_E\}$이다([[automorphism-group-of-extension|확대의 자기동형군]]의 (1)의 (ii)). $G = \{i_E\}$이면 $E^G = E$이므로 (iii)에 의해 $E = F$이다. 이것이 (iv)이다.

**3의 증명.** 영다항식이 아닌 $g \in F[X]$에 대하여 $\sigma(g(\alpha)) = g(\sigma(\alpha))$이다([[automorphisms-permute-roots|자기동형과 근의 치환]]의 (1)의 (ii)). $\alpha$는 (2)의 (i)에 의해 대수적 수이다. $g$를 $\alpha$의 $F$ 위의 최소다항식으로 두면 $g(\sigma(\alpha)) = \sigma(0) = 0$이므로 $\sigma(\alpha)$는 $\alpha$의 $F$ 위의 켤레이다. 이것이 (i)이다. $\alpha$가 대수적 정수이면 $h^{\iota}(\alpha) = 0$인 모닉 $h \in \mathbb{Z}[X]$가 있다. $h^{\iota}$는 계수가 $\iota(\mathbb{Z}) \subseteq F$에 속하는 모닉 다항식이므로 $h^{\iota}(\sigma(\alpha)) = \sigma(h^{\iota}(\alpha)) = 0$이고, $\sigma(\alpha)$는 대수적 정수이다. 거꾸로 $\sigma(\alpha)$가 대수적 정수이면 방금 보인 것을 $\sigma^{-1} \in G$와 $\sigma(\alpha)$에 써서 $\alpha$가 대수적 정수이다. 이것이 (ii)이다.

**4의 증명.** (2)의 (iii)에 의해 $\alpha \in F = \iota(\mathbb{Q})$이다. $\iota(\mathbb{Q})$의 원소인 대수적 정수는 $\iota(\mathbb{Z})$의 원소이다([[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)).

**5의 증명.** $P$는 유한집합 $G$ 위의 $E$의 원소의 곱이므로 $E$의 원소이고, 이 곱은 $E$에서 계산하든 $\mathbb{C}$에서 계산하든 같다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (ii)). $\tau \in G$라 하자. $\tau$는 $\tau(1) = 1$인 환 준동형이고([[automorphism-group-of-extension|확대의 자기동형군]]의 (2)) $\sigma$에 $\tau\sigma$를 대응시키는 함수 $G \to G$는 전단사이므로, 유한집합 위의 곱의 (5)의 (i)과 (3)에 의해
$$
\begin{aligned}
\tau(P) &= \prod_{\sigma \in G} \tau(\sigma(\alpha)) \\
&= \prod_{\sigma \in G} (\tau\sigma)(\alpha) = P
\end{aligned}
$$
이다. 따라서 (2)의 (iii)에 의해 $P \in F$이다.

체 $E$는 [[integral-domain|정역]]이므로 $P = 0$인 것은 정확히 $\sigma(\alpha) = 0$인 $\sigma \in G$가 있을 때이다(유한집합 위의 곱의 (8)). $\sigma$는 단사이고 $\sigma(0) = 0$이므로 이것은 정확히 $\alpha = 0$일 때이다($G$는 $i_E$를 원소로 가지므로 공집합이 아니다).

$\alpha$가 대수적 정수이면 (3)의 (ii)에 의해 모든 $\sigma(\alpha)$가 대수적 정수이고, 그 유한 곱 $P$도 대수적 정수이다([[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (3)). 위에서 보았듯이 $P$는 모든 $\tau \in G$로 고정되므로 (4)에 의해 $P = \iota(m)$인 정수 $m$이 있다. $\alpha \ne 0$이면 $P \ne 0$이므로 $m \ne 0$이다.
:::

## 예시와 반례

:::example[√2 와 i 를 품는 체]
$z_1 = \sqrt{2}$, $z_2 = i$이면 (1)의 증명의 다항식은 $f = X(X^2 - 2)(X^2 + 1)$이고 $E = F(\sqrt{2}, i)$입니다. $F(\sqrt{2})$의 원소는 모두 실수인 복소수여서 $i$는 $F(\sqrt{2})$에 속하지 않습니다. 따라서 $[E : F] = 4$이고 $G$의 원소는 네 개입니다. $\sigma \in G$는 $\sqrt{2}$를 $\pm\sqrt{2}$로, $i$를 $\pm i$로 보내고, 네 가지 부호의 짝이 한 번씩 나타납니다. $\alpha = \sqrt{2} + i$는 대수적 정수이고 켤레의 곱은
$$
\begin{aligned}
&(\sqrt{2} + i)(\sqrt{2} - i) \\
&\quad \cdot (-\sqrt{2} + i)(-\sqrt{2} - i) \\
&\quad = 3 \cdot 3 = 9
\end{aligned}
$$
입니다. (5)가 말하는 대로 $0$이 아닌 정수입니다.
:::

:::example[열이 비어 있거나 유리수뿐일 때]
$n = 0$이거나 $z_1, \dots, z_n$이 모두 유리수를 옮긴 수이면 $E = F$로 잡을 수 있습니다. 이때 $G = \{i_E\}$입니다. (4)는 유리수인 대수적 정수가 정수라는 말이 되고, (5)의 곱은 인수가 하나여서 $P = \alpha$입니다.
:::

:::counterexample[근을 일부만 붙여 고정체가 커진 예]
$c = \iota(\sqrt{\sqrt{2}})$로 두면 $c^4 = 2$입니다. $L = F(c)$의 원소는 모두 실수인 복소수입니다. $\sigma \in \operatorname{Aut}(L/F)$이면 $\sigma(c)^4 = 2$이고 $\sigma(c)$는 실수인 복소수이므로 $\sigma(c) = \pm c$입니다. 어느 쪽이든 $\sigma(c^2) = c^2$입니다. 그런데 $c^2 = \iota(\sqrt{2})$는 대수적 정수이면서 $F$의 원소가 아닙니다. $X^4 - 2$의 근 $\pm ci$가 $L$에 들어 있지 않아서 (2)의 (iii)과 (4)의 결론이 깨졌습니다.
:::

## 확인 질문

:::check[$\alpha = 1 + \sqrt{2}$일 때, (5)의 곱 $P$는 $E = F(\sqrt{2})$에서와 $E = F(\sqrt{2}, i)$에서 같은가?]
다릅니다. $F(\sqrt{2})$에서는 $G$의 원소가 둘이고 $P = (1 + \sqrt{2})(1 - \sqrt{2}) = -1$입니다. $F(\sqrt{2}, i)$에서는 $G$의 원소 네 개 가운데 둘이 $\sqrt{2}$를 고정하고 둘이 $-\sqrt{2}$로 보내므로 $P = (-1)^2 = 1$입니다. $P$는 $\alpha$뿐 아니라 $E$에도 따라 달라집니다. 어느 쪽이든 $0$이 아닌 정수입니다.
:::

:::check[(5)의 곱 $P$가 정수이면 $\alpha$는 대수적 정수인가?]
아닙니다. $E = F(i)$이고 $\alpha = \dfrac{3 + 4i}{5}$이면 $G$의 원소는 항등사상과 켤레복소수를 취하는 함수이고 $P = \dfrac{(3 + 4i)(3 - 4i)}{25} = 1$입니다. $\alpha$가 대수적 정수라면 켤레 $\overline{\alpha}$도 그렇고 합 $\alpha + \overline{\alpha} = \dfrac{6}{5}$도 대수적 정수여야 하는데, $6/5$은 정수가 아닌 유리수입니다.
:::
