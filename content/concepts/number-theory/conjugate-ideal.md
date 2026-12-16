---
title: 켤레 아이디얼
title_en: Conjugate Ideal
aliases: [아이디얼의 켤레, conjugate ideal, Galois conjugate of an ideal]
kind: definition
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 아이디얼 I 의 원소마다 켤레 σ_d 를 씌운 집합 σ_d(I) 를 I 의 켤레 아이디얼이라 한다. σ_d(I) 는 아이디얼이고, 두 번 씌우면 I 로 돌아오며, 생성원의 켤레로 생성되고, 합과 곱을 지키며, 포함 관계와 소 아이디얼·극대 아이디얼을 지킨다. I 의 표준 기저가 (a, b, c) 이면 σ_d(I) 의 표준 기저는 (a, b*, c) 꼴이므로 두 아이디얼의 노름은 같다.
requires: [division-theorem, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, maximal-and-prime-ideals, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, generated-submodule, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.2절, p.101"
    checked: original
    note: "9.2절 첫 문단은 K 가 ℚ 의 갈루아 확대이고 σ ∈ Gal(K/ℚ) 이면 O_K 의 아이디얼 I 에 대하여 σ(I) = {σ(x) : x ∈ I} 도 O_K 의 아이디얼이라고 증명 없이 적는다. 이 항목의 정의와 (1)은 이것을 이차 수체의 σ_d 에 쓴 것이다. 같은 쪽의 문단은 σ 가 유한체의 동형 O_K/P → O_K/σ(P) 를 준다고 적고, 그래서 P 와 σ(P) 의 잉여류 차수가 같다고 적는다. 이 항목의 (5)는 그 가운데 소 아이디얼과 극대 아이디얼이 옮겨진다는 부분을 몫환 없이 직접 증명한 것이고, (4)의 노름의 같음은 잉여류 차수가 같다는 것을 영이 아닌 모든 아이디얼의 노름으로 진술한 것이다. 같은 쪽의 식 (9.2.1)은 σ((a)/p) = (σ(a))/σ(p) 꼴의 계산을 쓰고, 이 항목의 (2)와 (3)의 (iii)이 정수 아이디얼에서 같은 꼴의 등식이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, alg-NT/dedekind.tex:404–415, :648–651; Minkowski bound and class groups 장, alg-NT/classgrp.tex:767–770"
    checked: original
    note: "dedekind.tex 404–415행의 예는 ℤ[√−5] 에서 q₁ = (1 + √−5, 3) 과 q₂ = (1 − √−5, 3) 을 함께 들고, 650행은 (2 + i) 와 (2 − i) 의 노름이 둘 다 5 라고 적는다. 두 쌍은 이 항목의 뜻에서 서로의 켤레 아이디얼이지만 출처는 그 이름을 쓰지 않는다. classgrp.tex 767–770행은 갈루아 확대이면 Gal(K/ℚ) 의 원소 σ 에 대한 σ(b) 의 곱이 (n) 이라고 증명 없이 적고, σ(b) 를 따로 정의하지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 표준 기저 판정을 다시 계산하고 출처 주장을 검색했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$, 표준 정수 기저 $\mathcal{E}_d$, 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼, 주 아이디얼 $\alpha\mathcal{O}_d$, 두 아이디얼의 합 $I + J$는 [[ideal|아이디얼]]의 것이고, $\alpha_1\mathcal{O}_d + \cdots + \alpha_n\mathcal{O}_d$는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 것이며, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. 아이디얼의 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것이다.

**정의.** $I$가 $\mathcal{O}_d$의 아이디얼일 때
$$
\sigma_d(I) = \{\sigma_d(\alpha) : \alpha \in I\}
$$
를 $I$의 **켤레 아이디얼**(conjugate ideal)이라 한다. $d < 0$이면 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (4)의 (i)에 의해 $\sigma_d(I)$는 $I$의 원소의 켤레복소수 전체의 집합이지만, 이 강의는 늘 $\sigma_d(I)$로 쓴다.

다음이 성립한다. 아래에서 $I$, $J$는 $\mathcal{O}_d$의 아이디얼이다.

1. (아이디얼이다) $\sigma_d(I)$는 $\mathcal{O}_d$의 아이디얼이고 $\sigma_d(\sigma_d(I)) = I$이다. $\sigma_d(\{0\}) = \{0\}$이고 $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$이며, $\sigma_d(I) = \{0\}$인 것은 정확히 $I = \{0\}$일 때이다.
2. (생성원의 켤레) $n$이 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_n$이 $\mathcal{O}_d$의 원소의 열이면
   $$
   \begin{aligned}
   &\sigma_d(\alpha_1\mathcal{O}_d + \cdots + \alpha_n\mathcal{O}_d) \\
   &\quad = \sigma_d(\alpha_1)\mathcal{O}_d + \cdots \\
   &\qquad + \sigma_d(\alpha_n)\mathcal{O}_d
   \end{aligned}
   $$
   이다. 특히 $\alpha \in \mathcal{O}_d$이면 $\sigma_d(\alpha\mathcal{O}_d) = \sigma_d(\alpha)\mathcal{O}_d$이고, 정수 $m$에 대하여 $\sigma_d(\iota(m)\mathcal{O}_d) = \iota(m)\mathcal{O}_d$이다.
3. (포함, 합, 곱)
   - (i) $I \subseteq J$인 것은 정확히 $\sigma_d(I) \subseteq \sigma_d(J)$일 때이다. 따라서 $\sigma_d(I) = \sigma_d(J)$인 것은 정확히 $I = J$일 때이다.
   - (ii) $\sigma_d(I + J) = \sigma_d(I) + \sigma_d(J)$이다.
   - (iii) $\sigma_d(IJ) = \sigma_d(I)\,\sigma_d(J)$이다.
4. (표준 기저와 노름) $I \ne \{0\}$이고 $I$의 표준 기저가 $(a, b, c)$라 하자. 정수 $b^*$를, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $-b$를, $d \equiv 1 \pmod 4$이면 $-b - c$를 $a$로 나눈 [[division-theorem|나눗셈 정리]]의 나머지로 정한다. 곧 $0 \le b^* < a$이다. 그러면 $\sigma_d(I)$의 표준 기저는 $(a, b^*, c)$이다. 따라서
   $$
   [\mathcal{O}_d : \sigma_d(I)] = [\mathcal{O}_d : I]
   $$
   이고 $\sigma_d(I) \cap \iota(\mathbb{Z}) = I \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$이다.
5. (소 아이디얼과 극대 아이디얼) $I$가 소 아이디얼인 것은 정확히 $\sigma_d(I)$가 소 아이디얼일 때이고, $I$가 극대 아이디얼인 것은 정확히 $\sigma_d(I)$가 극대 아이디얼일 때이다.
:::

:::english
$\iota$, $\iota(\mathbb{Z})$, the convention of writing rationals in complex position, $\sigma_d$, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field, and $k$, the standard integral basis $\mathcal{E}_d$ and coordinate vectors $[\alpha]_{\mathcal{E}_d}$ are as in the entry on the integral basis. Ideals, principal ideals $\alpha\mathcal{O}_d$ and sums $I + J$ of two ideals are as in the entry on ideals, $\alpha_1\mathcal{O}_d + \cdots + \alpha_n\mathcal{O}_d$ is as in the entry on ideals generated by finitely many elements, and the product $IJ$ of two ideals is as in the entry on products of ideals. Prime and maximal ideals are as in the entry on maximal and prime ideals. The standard basis $(a, b, c)$ of an ideal is as in the entry on $\mathbb{Z}$-bases of ideals, and the norm $[\mathcal{O}_d : I]$ of an ideal is as in the entry on the norm of an ideal.

**Definition.** For an ideal $I$ of $\mathcal{O}_d$, the set
$$
\sigma_d(I) = \{\sigma_d(\alpha) : \alpha \in I\}
$$
is called the **conjugate ideal** of $I$. If $d < 0$, then by (4)(i) of the entry on conjugation in a quadratic field, $\sigma_d(I)$ is the set of complex conjugates of the elements of $I$, but this course always writes $\sigma_d(I)$.

The following hold. Below, $I$ and $J$ are ideals of $\mathcal{O}_d$.

1. (It is an ideal) $\sigma_d(I)$ is an ideal of $\mathcal{O}_d$ and $\sigma_d(\sigma_d(I)) = I$. Also $\sigma_d(\{0\}) = \{0\}$ and $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$, and $\sigma_d(I) = \{0\}$ if and only if $I = \{0\}$.
2. (Conjugates of generators) If $n$ is an integer with $n \ge 0$ and $\alpha_1, \dots, \alpha_n$ is a sequence of elements of $\mathcal{O}_d$, then
   $$
   \begin{aligned}
   &\sigma_d(\alpha_1\mathcal{O}_d + \cdots + \alpha_n\mathcal{O}_d) \\
   &\quad = \sigma_d(\alpha_1)\mathcal{O}_d + \cdots \\
   &\qquad + \sigma_d(\alpha_n)\mathcal{O}_d.
   \end{aligned}
   $$
   In particular, $\sigma_d(\alpha\mathcal{O}_d) = \sigma_d(\alpha)\mathcal{O}_d$ for $\alpha \in \mathcal{O}_d$, and $\sigma_d(\iota(m)\mathcal{O}_d) = \iota(m)\mathcal{O}_d$ for every integer $m$.
3. (Inclusions, sums, products)
   - (i) $I \subseteq J$ if and only if $\sigma_d(I) \subseteq \sigma_d(J)$. Hence $\sigma_d(I) = \sigma_d(J)$ if and only if $I = J$.
   - (ii) $\sigma_d(I + J) = \sigma_d(I) + \sigma_d(J)$.
   - (iii) $\sigma_d(IJ) = \sigma_d(I)\,\sigma_d(J)$.
4. (Standard basis and norm) Let $I \ne \{0\}$ have standard basis $(a, b, c)$. Define the integer $b^*$ to be the remainder, in the division theorem, of $-b$ divided by $a$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$, and of $-b - c$ divided by $a$ if $d \equiv 1 \pmod 4$; thus $0 \le b^* < a$. Then the standard basis of $\sigma_d(I)$ is $(a, b^*, c)$. Hence
   $$
   [\mathcal{O}_d : \sigma_d(I)] = [\mathcal{O}_d : I]
   $$
   and $\sigma_d(I) \cap \iota(\mathbb{Z}) = I \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$.
5. (Prime and maximal ideals) $I$ is a prime ideal if and only if $\sigma_d(I)$ is, and $I$ is a maximal ideal if and only if $\sigma_d(I)$ is.
:::

## 직관

$\sigma_d$는 $\sqrt{d}$를 $-\sqrt{d}$로 바꾸는 거울입니다. 거울은 덧셈과 곱셈을 지키고 정수환을 정수환으로 보내므로, 아이디얼을 거울에 비춘 모양도 아이디얼이고, 아이디얼에 관한 성질(포함, 합, 곱, 소, 극대)은 거울에 비춰도 그대로 남습니다.

좌표로 보면 거울은 둘째 좌표의 부호를 바꾸고($d \equiv 1$이면 첫째 좌표에 둘째 좌표를 더합니다), 정수 $\iota(a)$는 움직이지 않습니다. 그래서 $\{0\}$이 아닌 아이디얼의 켤레 아이디얼은 원래 아이디얼과 같은 $a$와 $c$를 갖고, 바둑판 조각의 크기 $ac$, 곧 노름도 같습니다. 달라질 수 있는 것은 비스듬한 정도를 나타내는 $b$뿐입니다.

## 증명

:::idea
$\sigma_d$를 $\mathcal{O}_d$에 제한한 함수는 자기 자신이 역함수인 환 동형사상이다. 아이디얼에 관한 성질은 환 동형사상으로 옮겨지고, 반대 방향은 $\sigma_d$를 한 번 더 씌워 얻는다. 표준 기저는 $\mathbb{Z}$-기저의 켤레를 다시 표준 꼴로 고쳐 얻는다.
:::

:::hint
$\sigma_d(\iota(p)\iota(a) + \iota(q)\beta) = \iota(p)\iota(a) + \iota(q)\sigma_d(\beta)$이다. $-\sigma_d(\beta)$의 좌표를 계산해 보라.
:::

:::proof
**쓰는 사실.** [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (3)에 의해 $\beta \in \mathcal{O}_d$에서의 값이 $\sigma_d(\beta)$인 함수 $s : \mathcal{O}_d \to \mathcal{O}_d$는 전단사인 환 동형사상이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (i)에 의해 모든 $\beta$에서 $\sigma_d(\sigma_d(\beta)) = \beta$이고, (1)의 (iii)에 의해 모든 정수 $m$에서 $\sigma_d(\iota(m)) = \iota(m)$이다. 따라서 정수 $m$과 $\beta \in \mathcal{O}_d$에 대하여 $\sigma_d(\iota(m)\beta) = \iota(m)\sigma_d(\beta)$이다.

**(1)** [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)을 $R = R' = \mathcal{O}_d$와 전사 환 준동형 $s$에 쓰면 상 $\sigma_d(I) = s(I)$는 $\mathcal{O}_d$의 아이디얼이다. $\sigma_d(\sigma_d(I)) = \{\sigma_d(\sigma_d(\alpha)) : \alpha \in I\} = \{\alpha : \alpha \in I\} = I$이다. $\sigma_d(0) = 0$이므로 $\sigma_d(\{0\}) = \{0\}$이고, 정수환의 (3)에 의해 $\sigma_d(\mathcal{O}_d) = \mathcal{O}_d$이다. $I = \{0\}$이면 $\sigma_d(I) = \{0\}$이고, 거꾸로 $\sigma_d(I) = \{0\}$이면 $I = \sigma_d(\sigma_d(I)) = \sigma_d(\{0\}) = \{0\}$이다.

**(2)** 같은 항목의 (6)의 (ii)를 $s$에 쓴 것이다. $n = 1$이면 첫째 등식이고, $\alpha = \iota(m)$이면 $\sigma_d(\iota(m)) = \iota(m)$이므로 둘째 등식이다.

**(3)** (i) $I \subseteq J$이고 $\alpha \in I$이면 $\alpha \in J$이므로 $\sigma_d(\alpha) \in \sigma_d(J)$이다. 따라서 $\sigma_d(I) \subseteq \sigma_d(J)$이다. 거꾸로 $\sigma_d(I) \subseteq \sigma_d(J)$이면, (1)에 의해 이 둘은 아이디얼이므로 방금 보인 것을 이 둘에 쓰면 $I = \sigma_d(\sigma_d(I)) \subseteq \sigma_d(\sigma_d(J)) = J$이다. 같음은 두 포함을 두 번 쓴 것이다.

(ii) [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $I + J = \{x + y : x \in I,\ y \in J\}$이다. $\sigma_d(x + y) = \sigma_d(x) + \sigma_d(y)$이므로 $\sigma_d(I + J)$의 원소는 $\sigma_d(I) + \sigma_d(J)$의 원소이고, 거꾸로 $\sigma_d(I) + \sigma_d(J)$의 원소 $\sigma_d(x) + \sigma_d(y)$는 $\sigma_d(x + y) \in \sigma_d(I + J)$이다.

(iii) 먼저 모든 아이디얼 $I$, $J$에서 $\sigma_d(I)\sigma_d(J) \subseteq \sigma_d(IJ)$임을 보인다. (1)에 의해 $\sigma_d(IJ)$는 아이디얼이다. $\sigma_d(I)$의 원소는 $\sigma_d(x)$($x \in I$), $\sigma_d(J)$의 원소는 $\sigma_d(y)$($y \in J$) 꼴이고, [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $xy \in IJ$이므로 $\sigma_d(x)\sigma_d(y) = \sigma_d(xy) \in \sigma_d(IJ)$이다. 같은 (1)에 의해 $\sigma_d(I)\sigma_d(J) \subseteq \sigma_d(IJ)$이다.

이것을 아이디얼 $\sigma_d(I)$, $\sigma_d(J)$에 쓰면 $\sigma_d(\sigma_d(I))\sigma_d(\sigma_d(J)) \subseteq \sigma_d(\sigma_d(I)\sigma_d(J))$, 곧 $IJ \subseteq \sigma_d(\sigma_d(I)\sigma_d(J))$이다. 아이디얼의 곱은 아이디얼이므로(곱의 (1)) (i)과 (1)에 의해 $\sigma_d(IJ) \subseteq \sigma_d(I)\sigma_d(J)$이다. 두 포함으로 같다.

**(4)** $[\beta]_{\mathcal{E}_d} = (b, c)$인 $\beta$로 $\iota(a), \beta$가 $I$의 $\mathbb{Z}$-기저이므로, $I$의 원소는 정확히 $\iota(p)\iota(a) + \iota(q)\beta$($p, q \in \mathbb{Z}$)이다. 그 켤레는 $\iota(p)\iota(a) + \iota(q)\sigma_d(\beta)$이므로
$$
\sigma_d(I) = \operatorname{span}_{\mathbb{Z}}\bigl(\iota(a), \sigma_d(\beta)\bigr)
$$
이다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)에 의해 $[\sigma_d(\beta)]_{\mathcal{E}_d}$는 $d \equiv 2, 3$이면 $(b, -c)$, $d \equiv 1$이면 $(b + c, -c)$이고, 좌표는 정수배를 지키므로(같은 항목의 (2)) $[-\sigma_d(\beta)]_{\mathcal{E}_d}$는 $(-b, c)$ 또는 $(-b - c, c)$이다. 나눗셈 정리로 $-b = sa + b^*$ 또는 $-b - c = sa + b^*$인 정수 $s$가 있고, $\beta^* = -\sigma_d(\beta) - \iota(s)\iota(a)$로 두면 $[\beta^*]_{\mathcal{E}_d} = (b^*, c)$이다.

[[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (3)의 (iv)를 두 번 쓰면(가역원 $-1$을 곱하고, 첫째 항의 $-s$배를 더한다)
$$
\sigma_d(I) = \operatorname{span}_{\mathbb{Z}}\bigl(\iota(a), \beta^*\bigr)
$$
이다. (1)에 의해 이것은 아이디얼이고 $a > 0$, $c > 0$, $0 \le b^* < a$이므로, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 세 조건이 성립하고 그 표준 기저는 $(a, b^*, c)$이다. [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 두 노름은 모두 $ac$이다. 아이디얼의 ℤ-기저의 (3)에 의해 표준 기저의 첫 수는 그 항목의 (2)의 $a$이므로, (2)의 (ii)에 의해 $\sigma_d(I) \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z}) = I \cap \iota(\mathbb{Z})$이다.

**(5)** 먼저 $I$가 진아이디얼인 것은 정확히 $\sigma_d(I)$가 진아이디얼일 때이다. $\sigma_d(I) = \mathcal{O}_d$이면 (1)에 의해 $I = \sigma_d(\mathcal{O}_d) = \mathcal{O}_d$이고, 거꾸로도 (1)에 의해 같다.

$P$가 소 아이디얼이라 하자. $\sigma_d(P)$는 진아이디얼이다. $x, y \in \mathcal{O}_d$이고 $xy \in \sigma_d(P)$이면 $\sigma_d(x)\sigma_d(y) = \sigma_d(xy) \in \sigma_d(\sigma_d(P)) = P$이므로 $\sigma_d(x) \in P$이거나 $\sigma_d(y) \in P$이고, 그러면 $x = \sigma_d(\sigma_d(x)) \in \sigma_d(P)$이거나 $y \in \sigma_d(P)$이다. 따라서 $\sigma_d(P)$는 소 아이디얼이다. 거꾸로 $\sigma_d(P)$가 소 아이디얼이면 이것을 $\sigma_d(P)$에 써서 $\sigma_d(\sigma_d(P)) = P$가 소 아이디얼이다.

$M$이 극대 아이디얼이라 하자. $\sigma_d(M)$은 진아이디얼이다. $\sigma_d(M) \subseteq J$인 아이디얼 $J$가 있으면 (3)의 (i)과 (1)에 의해 $M \subseteq \sigma_d(J)$이고 $\sigma_d(J)$는 아이디얼이므로, $\sigma_d(J) = M$이거나 $\sigma_d(J) = \mathcal{O}_d$이다. 다시 $\sigma_d$를 씌우면 $J = \sigma_d(M)$이거나 $J = \mathcal{O}_d$이다. 따라서 $\sigma_d(M)$은 극대 아이디얼이고, 거꾸로는 소 아이디얼에서처럼 $\sigma_d(M)$에 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 에서 서로 다른 두 켤레 아이디얼]
$d = 2$이면 $\mathcal{E}_2$는 $1, \sqrt{2}$입니다. $\operatorname{Nm}_2(3 + \sqrt{2}) = 9 - 2 = 7$이므로 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(7, 3, 1)$인 아이디얼 $I$가 있습니다. $-3 = (-1) \cdot 7 + 4$이므로 $b^* = 4$이고, (4)에 의해 $\sigma_2(I)$의 표준 기저는 $(7, 4, 1)$입니다. 실제로 $\operatorname{Nm}_2(4 + \sqrt{2}) = 16 - 2 = 14$는 $7$의 배수입니다. 표준 기저가 다르므로 $\sigma_2(I) \ne I$이고, 두 노름은 모두 $7$입니다.
:::

:::example[d = 2 에서 자기 자신이 켤레인 아이디얼]
$\operatorname{Nm}_2(\sqrt{2}) = -2$이므로 표준 기저가 $(2, 0, 1)$인 아이디얼 $I$가 있습니다. $-0 = 0 \cdot 2 + 0$이므로 $b^* = 0$이고, (4)에 의해 $\sigma_2(I)$의 표준 기저도 $(2, 0, 1)$입니다. 아이디얼의 ℤ-기저의 (4)에 의해 표준 기저가 같으면 같은 아이디얼이므로 $\sigma_2(I) = I$입니다.
:::

:::counterexample[d = 5 에서 −c 를 빠뜨린 계산]
$d = 5 \equiv 1 \pmod 4$이면 $k = 1$이고 $\mathcal{E}_5$의 둘째 항은 $\theta = \frac{1 + \sqrt{5}}{2}$입니다. $\operatorname{Nm}_5(3 + \theta) = 9 + 3 - 1 = 11$이므로 표준 기저가 $(11, 3, 1)$인 아이디얼 $I$가 있습니다. (4)대로 $-3 - 1 = -4 = (-1) \cdot 11 + 7$이므로 $\sigma_5(I)$의 표준 기저는 $(11, 7, 1)$이고, 실제로 $\operatorname{Nm}_5(7 + \theta) = 49 + 7 - 1 = 55$는 $11$의 배수입니다.

$d \equiv 2, 3$일 때처럼 $-b = -3$만 줄여 $(11, 8, 1)$이라 하면 틀립니다. $\operatorname{Nm}_5(8 + \theta) = 64 + 8 - 1 = 71$은 $11$의 배수가 아니므로, 아이디얼의 ℤ-기저의 (4)에 의해 $\operatorname{span}_{\mathbb{Z}}(11, 8 + \theta)$는 아이디얼이 아닙니다. $d \equiv 1$이면 $\sigma_5(\theta) = 1 - \theta$라서 켤레가 첫째 좌표도 옮기기 때문입니다.
:::

## 확인 질문

:::check[$d = -6$에서 표준 기저가 $(5, 2, 1)$인 아이디얼의 켤레 아이디얼의 표준 기저는 무엇인가?]
$d = -6 \equiv 2 \pmod 4$이므로 $-2 = (-1) \cdot 5 + 3$에서 $b^* = 3$이고, 표준 기저는 $(5, 3, 1)$입니다. $\operatorname{Nm}_{-6}(2 + \sqrt{-6}) = 4 + 6 = 10$, $\operatorname{Nm}_{-6}(3 + \sqrt{-6}) = 9 + 6 = 15$가 둘 다 $5$의 배수인 것으로 두 아이디얼이 실제로 있음을 확인할 수 있습니다. $d < 0$이므로 이 켤레는 켤레복소수입니다.
:::

:::check[표준 기저가 $(a, 0, c)$인 아이디얼의 켤레 아이디얼의 표준 기저는 무엇인가?]
$d \equiv 2, 3$이면 $-0$의 나머지는 $0$이므로 $(a, 0, c)$ 그대로이고, 그 아이디얼은 자기 자신이 켤레입니다. $d \equiv 1$이면 $-c$를 $a$로 나눈 나머지를 봅니다. $c \mid a$이므로 $c = a$이면 나머지는 $0$이고, $c < a$이면 $-c = (-1) \cdot a + (a - c)$에서 나머지는 $a - c$입니다. 따라서 $d \equiv 1$이고 $c < a$이면 켤레 아이디얼의 표준 기저는 $(a, a - c, c)$이고 원래 아이디얼과 다릅니다.
:::
