---
title: 분수체
title_en: Field of Fractions
aliases: [분수의 체, 몫체, field of fractions, field of quotients, fraction field]
kind: definition
field: ring-theory
msc: ["13G05", "12E99"]
level: undergrad
summary: 정역 D 에서 둘째 성분이 0 이 아닌 쌍 (a, b) 를 ad = bc 일 때 같은 것으로 묶은 동치류 전체 Frac D 는 분수의 덧셈과 곱셈을 흉내 낸 연산으로 체가 되고, a 를 (a, 1) 의 동치류로 보내는 단사 환 준동형 ι_D 가 있으며, Frac D 의 모든 원소는 ι_D(a) 와 ι_D(b) 의 역원의 곱이다.
requires: [set, injective-surjective-bijective, cartesian-product, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, binary-operation, group, ring, ring-basic-properties, ring-examples, integral-domain, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, integers-modulo-n]
sources:
  - ref: judson-abstract-algebra
    loc: "18.1절 Fields of Fractions, 첫머리와 Lemma 18.1 과 그 증명 (p.225–226), Lemma 18.2, Lemma 18.3 (p.226–227), 분수체의 이름과 Theorem 18.4 의 첫 부분 (p.227); 18.4절 Exercises, 연습문제 3, 7 (p.235), 연습문제 20 (p.236–237); Example 18.5 (p.228)"
    checked: original
    note: "출처는 S = {(a, b) : a, b ∈ D and b ≠ 0} 위에서 ad = bc 일 때 (a, b) ∼ (c, d) 로 정한 관계가 동치관계임을 Lemma 18.1 로 보이고, 동치류 전체를 F_D, (a, b) 의 동치류를 [a, b] 로 써서 연산 [a, b] + [c, d] = [ad + bc, bd], [a, b]·[c, d] = [ac, bd] 를 정한다. 이 항목은 F_D 대신 Frac D, [a, b] 대신 동치류 항목의 표기 [(a, b)] 를 쓴다. Lemma 18.1 의 증명은 반사성을 'reflexive on D' 라고 적는데 관계는 S 위의 것이다. Lemma 18.2 는 덧셈이 대표에 상관없다는 것만 증명하고 곱셈은 연습으로 넘기며, Lemma 18.3 은 항등원 [0, 1], 곱셈의 역원 [b, a], 분배법칙 하나를 보이고 덧셈의 역원은 'Similarly', 곱셈의 항등원은 'It is easy to show' 라고만 적으며, 곱셈의 결합·교환법칙과 덧셈에 대한 아벨군임은 독자에게 넘긴다. 18.4절 연습문제 3 (p.235)이 바로 이 셋(덧셈에 대한 아벨군, 곱셈이 대표에 상관없음, 곱셈의 결합·교환법칙)을 묻는다. 이 항목의 증명은 이 빠진 부분을 모두 쓰며, 동치류 위의 연산 항목의 (2)–(4)로 연산을 정하고 결합·교환법칙과 항등원을 쌍의 연산에서 끌어내린다. 출처의 분배법칙 계산은 (a, b), (c, d) 를 더한 뒤 (e, f) 를 오른쪽에 곱하는 쪽 하나이고, 이 항목은 왼쪽 분배법칙을 (2)로 보이고 오른쪽은 교환법칙으로 얻는다. (2)의 [(ca, cb)] = [(a, b)] 는 출처의 분배법칙 계산에서 [aedf + bfce, bdf²] = [aed + bce, bdf] 로 f 를 지우는 단계에 해당한다. (5), (6)은 Theorem 18.4 의 증명 첫 부분(p.227)의 사상 ϕ(a) = [a, 1] 과 ϕ(a)[ϕ(b)]⁻¹ = [a, b] 이고, 이 항목은 ϕ 를 ι_D 로 쓴다. 18.4절 연습문제 20 (c), (d)(p.237)는 a 를 a/1 로 보내는 사상 ψ : R → S⁻¹R 이 환 준동형이고 R 에 영인자가 없으며 0 ∉ S 이면 단사라는 것을 묻는데, S = D − {0} 이면 (5)와 같은 내용이다. (7)의 증명은 (1)과 나누어떨어짐의 정의에서 바로 나온다. 예시 'Frac ℤ 에서의 계산' 의 첫 계산은 출처 18.1절 첫머리(p.225)가 (3, 6) 과 (2, 4) 가 같은 분수 1/2 를 나타낸다고 하는 것과 같은 발상이다. 예시 'Frac ℤ[X] 의 두 원소' 는 출처 Example 18.5 (p.228)가 ℚ[x] 의 분수체를 유리식 p(x)/q(x) 의 집합으로 설명하는 것과 18.4절 연습문제 7 (p.235)의 F[x] 의 분수체와 같은 발상이다(출처는 계수가 체인 다항식환을 쓴다). 반례 '둘째 성분이 0 인 쌍도 넣은 관계' 는 출처 p.225 가 (5, 0) 에 대응하는 분수가 없어 둘째 성분이 0 이 아니어야 한다고 하는 것과 같은 대상을 다룬다. 반례 'ℤ₄ 의 쌍에서 깨지는 추이성' 은 출처 18.4절 연습문제 20 (p.236)의 (a)가 가환환의 곱셈적 부분집합 S 에 대해 관계를 s*(s′a − sa′) = 0 인 s* ∈ S 가 있을 때로 바꿔 정하는 것과 같은 문제(정역이 아니면 ad = bc 만으로는 추이성이 깨질 수 있다)를 다룬다. 그 반례가 말하는 '추이성의 증명에서 지운 원소'는 출처 Lemma 18.1 의 증명(p.226)이 afd = bed 에서 D 가 정역이라는 것으로 d 를 지워 af = be 를 얻는 단계의 d 이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂ 위의 X² + X, 상에 드는 판정, 체의 분수체 (8)을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. $0$, $1$, $-a$, $a - b$, 곱 $ab$는 [[ring|환]]의 표기이고, 가역원과 역원 $x^{-1}$, 체는 [[field|가역원과 체]]의 뜻이다. 동치류와 몫집합은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다.

$D \times (D - \{0\})$([[cartesian-product|곱집합]])을 $S$로 쓴다. 곧 $S = \{(a, b) : a, b \in D,\ b \ne 0\}$이다. $S$ 위의 관계 $\sim$를 다음과 같이 정한다: $(a, b), (c, d) \in S$에 대하여 $(a, b) \sim (c, d)$인 것은 정확히 $ad = bc$일 때이다. $(a, b) \in S$의 동치류를 $[(a, b)]$로 쓰고, 몫집합 $S/{\sim}$를 $\operatorname{Frac} D$로 쓴다. 또 $S$ 위의 두 [[binary-operation|이항연산]] $\ast$, $\star$를
$$
\begin{aligned}
(a, b) \ast (c, d) &= (ad + bc,\ bd), \\
(a, b) \star (c, d) &= (ac,\ bd)
\end{aligned}
$$
로 정한다(아래 (3)에서 이것이 $S$ 위의 이항연산임을 보인다).

다음이 성립한다.

1. (동치관계) $\sim$는 $S$ 위의 [[equivalence-relation|동치관계]]이다. 따라서 $(a, b), (c, d) \in S$에 대하여 $[(a, b)] = [(c, d)]$인 것은 정확히 $ad = bc$일 때이다.
2. (분자와 분모에 같은 원소 곱하기) $(a, b) \in S$이고 $c \in D$, $c \ne 0$이면 $(ca, cb) \in S$이고 $[(ca, cb)] = [(a, b)]$이다.
3. (연산) $\ast$와 $\star$는 $S$ 위의 이항연산이고 둘 다 $\sim$와 호환된다. 그것들이 $\operatorname{Frac} D$에 정하는 연산을 각각 $+$, $\cdot$으로 쓴다. 곧 모든 $(a, b), (c, d) \in S$에서
   $$
   \begin{aligned}
   &[(a, b)] + [(c, d)] \\
   &\quad = [(ad + bc,\ bd)], \\
   &[(a, b)] \cdot [(c, d)] \\
   &\quad = [(ac,\ bd)]
   \end{aligned}
   $$
   이다.
4. (체) $(\operatorname{Frac} D, +, \cdot)$는 체이다. 이 체를 $D$의 **분수체**(field of fractions)라 하고, 이후 $\operatorname{Frac} D$에는 [[ring|환]]의 표기를 쓴다. $(a, b) \in S$에 대하여 다음이 성립한다.
   - (i) $\operatorname{Frac} D$의 $0$은 $[(0, 1)]$이고 단위원은 $[(1, 1)]$이다.
   - (ii) $-[(a, b)] = [(-a, b)]$이고, $(c, d) \in S$이면 $[(a, b)] - [(c, d)] = [(ad - bc,\ bd)]$이다.
   - (iii) $[(a, b)] = 0$인 것은 정확히 $a = 0$일 때이다.
   - (iv) $a \ne 0$이면 $(b, a) \in S$이고 $[(a, b)]^{-1} = [(b, a)]$이다.
5. (매장) 모든 $a \in D$에서 $\iota_D(a) = [(a, 1)]$인 함수 $\iota_D : D \to \operatorname{Frac} D$는 단사인 [[ring-homomorphism|환 준동형]]이고 $\iota_D(1) = 1$이다.
6. (분수 꼴) $(a, b) \in S$이면 $\iota_D(b) \ne 0$이고 $[(a, b)] = \iota_D(a)\,\iota_D(b)^{-1}$이다. 따라서 $\operatorname{Frac} D$의 모든 원소는 $a, b \in D$, $b \ne 0$인 어떤 $a$, $b$에 대하여 $\iota_D(a)\,\iota_D(b)^{-1}$이다.
7. (상에 드는 원소) $(a, b) \in S$에 대하여 $[(a, b)] \in \iota_D(D)$인 것은 정확히 $D$에서 $b \mid a$([[polynomial-ring|다항식환]]의 (6)의 나누어떨어짐)일 때이다.
8. (체의 분수체) $D$가 체이면 $\iota_D : D \to \operatorname{Frac} D$는 환 동형사상이다.
:::

:::english
Let $D$ be an integral domain. We use the notation of rings for $0$, $1$, $-a$, $a - b$ and the product $ab$, and units, inverses $x^{-1}$ and fields are as in units and fields. Equivalence classes and quotient sets are as in operations on equivalence classes.

Write $S$ for $D \times (D - \{0\})$; that is, $S = \{(a, b) : a, b \in D,\ b \ne 0\}$. Define a relation $\sim$ on $S$ as follows: for $(a, b), (c, d) \in S$, $(a, b) \sim (c, d)$ exactly when $ad = bc$. Write $[(a, b)]$ for the equivalence class of $(a, b) \in S$, and write $\operatorname{Frac} D$ for the quotient set $S/{\sim}$. Also define two binary operations $\ast$, $\star$ on $S$ by
$$
\begin{aligned}
(a, b) \ast (c, d) &= (ad + bc,\ bd), \\
(a, b) \star (c, d) &= (ac,\ bd)
\end{aligned}
$$
(that these are binary operations on $S$ is shown in (3) below).

The following hold.

1. (Equivalence relation) $\sim$ is an equivalence relation on $S$. Hence, for $(a, b), (c, d) \in S$, we have $[(a, b)] = [(c, d)]$ exactly when $ad = bc$.
2. (Multiplying numerator and denominator by the same element) If $(a, b) \in S$ and $c \in D$ with $c \ne 0$, then $(ca, cb) \in S$ and $[(ca, cb)] = [(a, b)]$.
3. (Operations) $\ast$ and $\star$ are binary operations on $S$, and both are compatible with $\sim$. We write $+$ and $\cdot$ for the operations they induce on $\operatorname{Frac} D$. That is, for all $(a, b), (c, d) \in S$,
   $$
   \begin{aligned}
   &[(a, b)] + [(c, d)] \\
   &\quad = [(ad + bc,\ bd)], \\
   &[(a, b)] \cdot [(c, d)] \\
   &\quad = [(ac,\ bd)].
   \end{aligned}
   $$
4. (Field) $(\operatorname{Frac} D, +, \cdot)$ is a field. It is called the **field of fractions** of $D$, and from now on we use the notation of rings for $\operatorname{Frac} D$. For $(a, b) \in S$ the following hold.
   - (i) The $0$ of $\operatorname{Frac} D$ is $[(0, 1)]$ and its unity is $[(1, 1)]$.
   - (ii) $-[(a, b)] = [(-a, b)]$, and if $(c, d) \in S$ then $[(a, b)] - [(c, d)] = [(ad - bc,\ bd)]$.
   - (iii) $[(a, b)] = 0$ exactly when $a = 0$.
   - (iv) If $a \ne 0$, then $(b, a) \in S$ and $[(a, b)]^{-1} = [(b, a)]$.
5. (Embedding) The function $\iota_D : D \to \operatorname{Frac} D$ with $\iota_D(a) = [(a, 1)]$ for all $a \in D$ is an injective ring homomorphism, and $\iota_D(1) = 1$.
6. (Fraction form) If $(a, b) \in S$, then $\iota_D(b) \ne 0$ and $[(a, b)] = \iota_D(a)\,\iota_D(b)^{-1}$. Hence every element of $\operatorname{Frac} D$ equals $\iota_D(a)\,\iota_D(b)^{-1}$ for some $a, b \in D$ with $b \ne 0$.
7. (Elements in the image) For $(a, b) \in S$, we have $[(a, b)] \in \iota_D(D)$ exactly when $b \mid a$ in $D$ (divisibility as in (6) of polynomial rings).
8. (Field of fractions of a field) If $D$ is a field, then $\iota_D : D \to \operatorname{Frac} D$ is a ring isomorphism.
:::

## 직관

정수 $1$과 $2$로 분수 $\frac{1}{2}$를 만들듯이, 정역의 두 원소를 "분자"와 "분모"로 짝지은 쌍 $(a, b)$로 분수를 흉내 냅니다. 요리법의 비율에 비유할 수 있습니다. 밀가루 $2$컵에 물 $4$컵과 밀가루 $1$컵에 물 $2$컵은 같은 비율이고, 이것을 곱해서 확인하면 $2 \cdot 2 = 4 \cdot 1$입니다. 이 "엇갈려 곱하기"가 관계 $ad = bc$이고, 같은 비율인 쌍을 한데 묶은 것이 동치류 $[(a, b)]$입니다. 비유와 달리 $D$의 원소는 음수나 다항식일 수도 있고, 분모 자리가 $0$인 쌍은 처음부터 뺍니다.

덧셈과 곱셈은 분수의 계산 $\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}$, $\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}$를 그대로 쌍에 옮긴 것입니다. 쌍 자체의 연산 $\ast$, $\star$는 결합법칙과 교환법칙을 글자 그대로 만족하지만, 쌍의 덧셈에는 역원이 없을 수 있습니다. $D = \mathbb{Z}$에서 $(1, 2) \ast (c, d) = (d + 2c,\ 2d)$의 둘째 성분 $2d$는 $1$이 될 수 없으므로 $(1, 2) \ast (c, d) = (0, 1)$인 쌍 $(c, d)$는 없습니다. 같은 비율을 묶은 동치류에서는 $[(1, 2)] + [(-1, 2)] = [(0, 4)] = [(0, 1)]$이 되고, 이렇게 덧셈의 역원과 분배법칙을 얻을 때 쓰이는 것이 분자와 분모에 같은 원소를 곱해도 동치류가 그대로라는 (2)입니다.

영인자가 없다는 가정은 두 가지 꼴로 쓰입니다. $0$이 아닌 두 원소의 곱이 $0$이 아니라는 꼴은 쌍의 연산의 둘째 성분 $bd$와 (2)의 $cb$가 다시 $0$이 아니게 하고, 소거법칙의 꼴은 추이성을 보일 때 $d(af) = d(be)$에서 $d$를 지우게 합니다. (6)은 이렇게 만든 체의 모든 원소가 $D$의 원소를 옮긴 두 원소의 몫이라는 것이고, (7)은 그 몫이 $D$의 원소를 옮긴 것이 되는 때가 정확히 분모가 분자를 나눌 때라는 것입니다.

:::remark[(1)–(8)의 증명]
**쓰는 사실.** $D$는 단위원을 갖는 가환환이므로 곱셈은 결합법칙과 교환법칙을 만족하고, $0 \ne 1$이다([[ring|환]]). 정역이므로 $x \ne 0$, $y \ne 0$이면 $xy \ne 0$이고(정역의 정의), [[integral-domain|정역]]의 (1)의 소거법칙이 성립한다. 또 다음을 쓴다.

- (가) $x, y, z, w \in D$이면 $(xy)(zw) = (xz)(yw)$이다. 곱셈의 결합법칙과 교환법칙에 의해 $(xy)(zw) = x(y(zw)) = x((yz)w) = x((zy)w) = x(z(yw)) = (xz)(yw)$이기 때문이다.

**1.** $(a, b) \in S$이면 $ab = ba$이므로 $(a, b) \sim (a, b)$이다. $(a, b) \sim (c, d)$이면 $ad = bc$이므로 $cb = bc = ad = da$이고 $(c, d) \sim (a, b)$이다. $(a, b) \sim (c, d)$이고 $(c, d) \sim (e, f)$이면 $ad = bc$, $cf = de$이므로
$$
\begin{aligned}
d(af) &= (ad)f = (bc)f = b(cf) \\
&= b(de) = (bd)e = d(be)
\end{aligned}
$$
이다. $d \ne 0$이므로 소거법칙에 의해 $af = be$, 곧 $(a, b) \sim (e, f)$이다. 따라서 $\sim$는 동치관계이고, 뒷부분은 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]과 $\sim$의 정의에서 나온다.

**2.** $c \ne 0$, $b \ne 0$이므로 $cb \ne 0$이고 $(ca, cb) \in S$이다. $(ca)b = c(ab) = c(ba) = (cb)a$이므로 $(ca, cb) \sim (a, b)$이고, (1)에 의해 $[(ca, cb)] = [(a, b)]$이다.

**3.** $(a, b), (c, d) \in S$이면 $b \ne 0$, $d \ne 0$이므로 $bd \ne 0$이고, 두 쌍 $(ad + bc, bd)$, $(ac, bd)$는 $S$에 속한다. 따라서 $\ast$, $\star$는 $S$ 위의 이항연산이다. 덧셈과 곱셈의 교환법칙에 의해 $(c, d) \ast (a, b) = (cb + da,\ db) = (ad + bc,\ bd) = (a, b) \ast (c, d)$이고 $(c, d) \star (a, b) = (ca, db) = (a, b) \star (c, d)$이다. 곧 두 연산은 글자 그대로 교환법칙을 만족한다.

호환을 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (3)으로 보인다. $(a, b) \sim (a', b')$, 곧 $ab' = ba'$이고 $(c, d) \in S$라 하자. (가)를 써서
$$
\begin{aligned}
&(ad + bc)(b'd) \\
&\quad = (ad)(b'd) + (bc)(b'd) \\
&\quad = (ab')(dd) + (bb')(cd), \\
&(bd)(a'd + b'c) \\
&\quad = (bd)(a'd) + (bd)(b'c) \\
&\quad = (ba')(dd) + (bb')(dc)
\end{aligned}
$$
이고, $ab' = ba'$와 $cd = dc$에 의해 두 값은 같다. 따라서 $(a, b) \ast (c, d) \sim (a', b') \ast (c, d)$이다. 또 (가)에 의해 $(ac)(b'd) = (ab')(cd) = (ba')(cd) = (bd)(a'c)$이므로 $(a, b) \star (c, d) \sim (a', b') \star (c, d)$이다. 다른 쪽은 교환법칙으로 얻는다: $(c, d) \ast (a, b) = (a, b) \ast (c, d) \sim (a', b') \ast (c, d) = (c, d) \ast (a', b')$이고, $\star$도 같다. 동치류 위의 연산의 (3)에 의해 $\ast$와 $\star$는 $\sim$와 호환되고, 같은 항목의 (2)에 의해 진술의 두 등식을 만족하는 $\operatorname{Frac} D$ 위의 이항연산 $+$, $\cdot$이 정확히 하나씩 있다.

**4.** (결합법칙, 교환법칙, 항등원) $(a, b), (c, d), (e, f) \in S$이면 분배법칙과 결합법칙에 의해
$$
\begin{aligned}
&((a, b) \ast (c, d)) \ast (e, f) \\
&\quad = ((ad + bc)f + (bd)e,\ (bd)f) \\
&\quad = (a(df) + b(cf + de),\ b(df)) \\
&\quad = (a, b) \ast ((c, d) \ast (e, f))
\end{aligned}
$$
이고($(ad + bc)f + (bd)e = a(df) + b(cf) + b(de)$), $((a, b) \star (c, d)) \star (e, f) = ((ac)e, (bd)f) = (a(ce), b(df)) = (a, b) \star ((c, d) \star (e, f))$이다. $(a, b) \ast (0, 1) = (a1 + b0,\ b1) = (a, b)$이고 $(a, b) \star (1, 1) = (a1, b1) = (a, b)$이다([[ring-basic-properties|환의 기본 성질]]의 (1)). 교환법칙과 함께 $(0, 1)$은 $\ast$의 항등원, $(1, 1)$은 $\star$의 항등원이다. 동치류 위의 연산의 (4)의 (i), (ii)에 의해 $+$와 $\cdot$은 결합법칙과 교환법칙을 만족하고, $[(0, 1)]$은 $+$의 항등원, $[(1, 1)]$은 $\cdot$의 항등원이다.

(덧셈의 역원) $(-a, b) \in S$이고 $[(a, b)] + [(-a, b)] = [(ab + b(-a),\ bb)] = [(0, bb)]$이다(환의 기본 성질의 (2)). $0 \cdot 1 = 0 = (bb)0$이므로 (1)에 의해 $[(0, bb)] = [(0, 1)]$이다. 교환법칙에 의해 $[(-a, b)] + [(a, b)]$도 같다. $\operatorname{Frac} D$의 모든 원소는 어떤 $(a, b) \in S$의 $[(a, b)]$이므로, 위의 것과 함께 $(\operatorname{Frac} D, +)$는 아벨군이다([[group|군]]).

(분배법칙) $(a, b), (c, d), (e, f) \in S$라 하자. 결합·교환법칙과 분배법칙에 의해 $(ac)(bf) = b(a(cf))$, $(bd)(ae) = b(a(de))$, $(bd)(bf) = b(b(df))$이므로
$$
\begin{aligned}
&[(a, b)][(c, d)] \\
&\quad + [(a, b)][(e, f)] \\
&\quad = [((ac)(bf) + (bd)(ae), \\
&\qquad\quad (bd)(bf))] \\
&\quad = [(b(a(cf + de)),\ b(b(df)))]
\end{aligned}
$$
이다. $b \ne 0$이므로 (2)에 의해 이것은 $[(a(cf + de),\ b(df))] = [(a, b)][(cf + de,\ df)] = [(a, b)]([(c, d)] + [(e, f)])$이다. 다른 쪽 분배법칙은 $\cdot$의 교환법칙으로 얻는다. 따라서 $(\operatorname{Frac} D, +, \cdot)$는 곱셈의 항등원 $[(1, 1)]$을 갖는 가환환이다. $1 \cdot 1 = 1 \ne 0 = 1 \cdot 0$이므로 (1)에 의해 $[(1, 1)] \ne [(0, 1)]$이고, 이 환은 단위원 $[(1, 1)]$을 갖는다. 이로써 (i)과 (ii)의 앞부분이 나온다. (ii)의 뒷부분은 $[(a, b)] - [(c, d)] = [(a, b)] + [(-c, d)] = [(ad + b(-c),\ bd)] = [(ad - bc,\ bd)]$이다.

(iii) (1)에 의해 $[(a, b)] = [(0, 1)]$인 것은 정확히 $a1 = b0$, 곧 $a = 0$일 때이다.

(iv) $a \ne 0$이면 $(b, a) \in S$이고 $[(a, b)][(b, a)] = [(ab, ba)] = [(ab, ab)]$이다. $(ab)1 = (ab)1$이므로 (1)에 의해 이것은 $[(1, 1)]$이고, 교환법칙에 의해 $[(b, a)][(a, b)]$도 그렇다. 따라서 $[(b, a)]$는 $[(a, b)]$의 역원이다. (iii)에 의해 $0$이 아닌 모든 원소가 가역원이므로 $\operatorname{Frac} D$는 체이다([[field|가역원과 체]]).

**5.** $a, b \in D$이면 $\iota_D(a) + \iota_D(b) = [(a1 + 1b,\ 1 \cdot 1)] = [(a + b, 1)] = \iota_D(a + b)$이고 $\iota_D(a)\iota_D(b) = [(ab, 1 \cdot 1)] = \iota_D(ab)$이므로 $\iota_D$는 환 준동형이다. (4)의 (iii)에 의해 $\iota_D(a) = 0$인 것은 정확히 $a = 0$일 때이므로 $\operatorname{Ker} \iota_D = \{0\}$이고, [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\iota_D$는 단사이다. (4)의 (i)에 의해 $\iota_D(1) = [(1, 1)] = 1$이다.

**6.** $b \ne 0$이므로 (4)의 (iii)에 의해 $\iota_D(b) = [(b, 1)] \ne 0$이고, (4)의 (iv)에 의해 $\iota_D(b)^{-1} = [(1, b)]$이다. 따라서 $\iota_D(a)\iota_D(b)^{-1} = [(a1,\ 1b)] = [(a, b)]$이다. 몫집합의 정의에 의해 $\operatorname{Frac} D$의 모든 원소는 어떤 $(a, b) \in S$의 $[(a, b)]$이다.

**7.** $[(a, b)] \in \iota_D(D)$인 것은 정확히 $[(a, b)] = [(c, 1)]$인 $c \in D$가 있을 때이고, (1)에 의해 이것은 $a1 = bc$, 곧 $a = bc$인 $c \in D$가 있을 때, 곧 $b \mid a$일 때이다([[polynomial-ring|다항식환]]의 (6)).

**8.** $D$가 체라 하자. (5)에 의해 $\iota_D$는 단사인 환 준동형이다. $\operatorname{Frac} D$의 원소는 어떤 $(a, b) \in S$의 $[(a, b)]$이다. $b \ne 0$이므로 $b$는 $D$의 가역원이고([[field|가역원과 체]]), $c = b^{-1}a$로 두면 $bc = (bb^{-1})a = 1a = a$이므로 $b \mid a$이다. (7)에 의해 $[(a, b)] \in \iota_D(D)$이므로 $\iota_D$는 전사이다. 따라서 $\iota_D$는 [[injective-surjective-bijective|전단사]]인 환 준동형, 곧 환 동형사상이다.
:::

## 예시와 반례

:::example[Frac ℤ 에서의 계산]
$D = \mathbb{Z}$([[ring-examples|환의 예]]의 (1), [[integral-domain|정역]]의 (2))라 하자. $2 \cdot 2 = 4 = (-4)(-1)$이므로 (1)에 의해 $[(2, -4)] = [(-1, 2)]$입니다. (3)에 의해
$$
\begin{aligned}
&[(1, 2)] + [(1, 3)] \\
&\quad = [(1 \cdot 3 + 2 \cdot 1,\ 2 \cdot 3)] \\
&\quad = [(5, 6)]
\end{aligned}
$$
입니다. (4)의 (iv)에 의해 $[(-2, 6)]^{-1} = [(6, -2)]$이고, $6 \cdot 1 = 6 = (-2)(-3)$이므로 (1)에 의해 이것은 $[(-3, 1)] = \iota_{\mathbb{Z}}(-3)$입니다. 실제로 (7)에서 $-2 \mid 6$입니다.
:::

:::example[Frac ℤ[X] 의 두 원소]
[[polynomial-ring|다항식환]] $\mathbb{Z}[X]$는 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 정역입니다. $X(X + 1) = X^2 + X = (X^2 + X) \cdot 1$이므로 (1)에 의해 $[(X, X^2 + X)] = [(1, X + 1)]$입니다.

$[(1, X)]$는 $\iota_{\mathbb{Z}[X]}(\mathbb{Z}[X])$에 들지 않습니다. (7)에 의해 그렇다면 $Xc = 1$인 $c \in \mathbb{Z}[X]$가 있어 $X$가 $\mathbb{Z}[X]$의 가역원이어야 합니다. 그런데 다항식의 차수의 (7)에 의해 $\mathbb{Z}[X]$의 가역원은 상수 다항식뿐이고, $X$는 같은 항목의 (2)에 의해 차수가 $1$이므로 상수 다항식이 아닙니다.
:::

:::counterexample[둘째 성분이 0 인 쌍도 넣은 관계]
$S$ 대신 $\mathbb{Z} \times \mathbb{Z}$ 전체 위에 같은 규칙 "$ad = bc$"로 관계를 정하면 추이성이 깨집니다. $1 \cdot 0 = 1 \cdot 0$이므로 $(1, 1)$과 $(0, 0)$은 관계가 있고, $0 \cdot 1 = 0 \cdot 0$이므로 $(0, 0)$과 $(0, 1)$도 관계가 있습니다. 그러나 $1 \cdot 1 = 1 \ne 0 = 1 \cdot 0$이므로 $(1, 1)$과 $(0, 1)$은 관계가 없습니다. 쌍 $(0, 0)$은 모든 쌍과 관계가 있어 서로 다른 비율을 이어 붙여 버립니다.
:::

:::counterexample[ℤ₄ 의 쌍에서 깨지는 추이성]
정역이 아닌 [[integers-modulo-n|법 4의 정수]] $\mathbb{Z}_4$에서 $S$와 $\sim$를 같은 식으로 정해 봅니다. $[1][2] = [2] = [1][2]$이므로 $([1], [1]) \sim ([2], [2])$이고, $[2][2] = [4] = [0] = [2][0]$이므로 $([2], [2]) \sim ([0], [2])$입니다. 그러나 $[1][2] = [2]$이고 $[1][0] = [0]$이며 $[2] \ne [0]$이므로 $([1], [1])$과 $([0], [2])$는 관계가 없습니다. 추이성의 증명에서 지운 원소에 해당하는 $[2]$가 영인자여서 지울 수 없기 때문입니다.
:::

## 확인 질문

:::check[Frac ℤ 에서 (4, 6) 의 동치류와 (−1, 3) 의 동치류의 합은 (1, 3) 의 동치류인가?]
그렇습니다. (3)에 의해 합은 $[(4 \cdot 3 + 6 \cdot (-1),\ 6 \cdot 3)] = [(6, 18)]$이고, $6 \cdot 3 = 18 = 18 \cdot 1$이므로 (1)에 의해 $[(6, 18)] = [(1, 3)]$입니다.
:::

:::check[둘째 성분이 같은 두 쌍의 동치류를 더하면 어떤 쌍의 동치류인가?]
$(a, b), (c, b) \in S$이면 $[(a, b)] + [(c, b)] = [(a + c, b)]$입니다. (3)에 의해 합은 $[(ab + bc,\ bb)]$이고, 분배법칙과 교환법칙으로 $ab + bc = b(a + c)$이므로 이것은 $[(b(a + c),\ bb)]$입니다. $b \ne 0$이므로 (2)에 의해 $[(a + c, b)]$와 같습니다.
:::
