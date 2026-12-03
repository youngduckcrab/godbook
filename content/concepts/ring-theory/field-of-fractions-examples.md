---
title: 분수체의 예
title_en: Examples of Fields of Fractions
aliases: [체의 분수체, 다항식환의 분수체, "Frac F[X]", examples of fields of fractions]
kind: theorem
field: ring-theory
msc: ["13G05", "12E99"]
level: undergrad
summary: 체 F 의 분수체는 매장 ι_F 로 F 자신과 동형이다. 체 위의 다항식환 F[X] 는 체가 아니어서 Frac F[X] 가 F[X] 보다 크고, 그 원소는 함수가 아니다(ℤ₂ 위에서 분모 X² + X 는 모든 점에서 0 이 된다). ℤ[X] 의 분수체는 ℚ[X] 의 분수체와 동형이다.
requires: [function, ring, ring-basic-properties, ring-examples, subring, integral-domain, field, finite-integral-domain-is-a-field, integers-modulo-n, ring-homomorphism, subfield, rational-numbers-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, field-of-fractions, universal-property-of-field-of-fractions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.1절 Fields of Fractions, Example 18.5 (p.228); 18.4절 Exercises, 연습문제 7, 8 (p.235); 17.5절 Exercises, 연습문제 24 (p.221), 연습문제 26 (p.222); 17.3절 Lemma 17.13 의 증명 (p.216); 22.1절 Lemma 22.3 (p.278); 18.1절 첫머리 (p.225); 21.1절 Extension Fields, Theorem 21.9 (p.263); 18.2절 Factorization in Integral Domains, Lemma 18.26 과 Theorem 18.29 의 증명 (p.233)"
    checked: original
    note: "(2)는 출처 Example 18.5(p.228)가 ℚ[x] 의 분수체를 'the set of all rational expressions p(x)/q(x)' 로 설명하고 ℚ(x) 로 쓰는 것과 같은 대상을 아무 체 F 에서 다룬 것이고, 18.4절 연습문제 7 (a)(p.235)가 F[x] 의 분수체 F(x) 를 유리식의 집합과 동형이라고 보이라고 한다. 이 항목은 F(x) 라는 기호를 쓰지 않고 Frac F[X] 라 쓴다. 출처 Theorem 21.9(p.263)는 초월원 α 에 대하여 F(α) 가 F[x] 의 분수체 F(x) 와 동형이라고 한다. (3)의 ℤ₂[X] 는 18.4절 연습문제 8(p.235)의 ℤ_p[x] 의 분수체 ℤ_p(x) 에서 p = 2 인 것과 같은 대상이고, X² + X 가 ℤ₂ 의 두 원소에서 모두 0 이 된다는 것은 17.5절 연습문제 24(p.221, x^p − x 가 ℤ_p 에서 근을 p 개 갖는다)에서 p = 2 인 경우와 같은 계산이다(ℤ₂ 에서 −X = X). (4)는 출처 18.2절 Lemma 18.26 과 Theorem 18.29 의 증명(p.233)이 D 의 분수체 위의 다항식에 D 의 원소를 곱하는 상황에서 D = ℤ 인 경우와 같은 대상이다. 예시 'Frac ℚ[X] 의 원소를 ℤ[X] 의 몫으로' 는 출처 Example 18.5 의 유리식과 같은 대상이다. (4)의 증명과 이 예시가 ℚ[X] 의 다항식에 분모들의 곱을 곱해 ℤ[X] 의 다항식으로 만드는 것은 출처 17.3절 Lemma 17.13 의 증명(p.216)이 p(x) ∈ ℚ[x] 를 1/(c₀⋯c_n) 과 정수 계수 다항식의 곱으로 다시 쓰는 것과 같은 발상이다. (2)의 'F[X] 는 체가 아니다'는 출처 17.5절 연습문제 26(p.222, 체 F 에 대하여 F[x] 는 체가 아니다)과 같은 내용이다. 반례 '체가 아닌 정역 ℤ'의 대상은 출처 18.1절 첫머리(p.225)가 정역이지만 체가 아닌 예로 드는 ℤ 이다. 확인 질문 'Frac ℤ₂[X] 에서 (X + 1, X² + 1) 의 동치류는 어떤 더 간단한 쌍의 동치류인가?'가 쓰는 ℤ₂[X] 에서의 (X + 1)(X + 1) = X² + 1 은 출처 22.1절 Lemma 22.3(Freshman's Dream, p.278)의 p = 2 인 경우와 같은 계산이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂ 위의 X² + X, 상에 드는 판정, 체의 분수체 (8)을 확인."
added: 2026-12-03
---

:::statement
$\operatorname{Frac} D$, $[(a, b)]$, $\iota_D$는 [[field-of-fractions|분수체]]의 것이고, 분수체 꼴의 쌍은 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻이다. 다항식환 $R[X]$, 상수 다항식과 읽는 약속, 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, 차수는 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $g(r)$은 [[evaluation-homomorphism|대입 준동형]]의 것이다. $F$는 [[field|체]]이다.

1. (체의 분수체) $a, b \in F$, $b \ne 0$이면 $[(a, b)] = \iota_F(ab^{-1})$이다. $\iota_F : F \to \operatorname{Frac} F$는 환 동형사상이고, $F$의 항등함수를 $i_F$라 하면 $(F, i_F)$는 $F$의 분수체 꼴의 쌍이다.
2. (체 위의 다항식환) $F[X]$는 정역이고 체가 아니다. $f, g \in F[X]$, $g \ne 0$에 대하여 $[(f, g)] \in \iota_{F[X]}(F[X])$인 것은 정확히 $F[X]$에서 $g \mid f$일 때이다. 특히 $[(1, X)] \notin \iota_{F[X]}(F[X])$이므로 $\iota_{F[X]}$는 전사가 아니다.
3. (원소는 함수가 아니다) $\mathbb{Z}_2$는 체이다. $\mathbb{Z}_2[X]$에서 $g = X^2 + X$라 하면 $g \ne 0$이고, $\mathbb{Z}_2$의 모든 원소 $r$에서 $g(r) = [0]$이다. 그래도 $[(1, g)]$는 $\operatorname{Frac} \mathbb{Z}_2[X]$의 $0$이 아닌 원소이다.
4. ($\mathbb{Z}[X]$와 $\mathbb{Q}[X]$) $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이다. $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이고, 모든 $f \in \mathbb{Z}[X]$에서 $j(f) = \iota_{\mathbb{Q}[X]}(f)$인 함수 $j : \mathbb{Z}[X] \to \operatorname{Frac} \mathbb{Q}[X]$에 대하여 $(\operatorname{Frac} \mathbb{Q}[X], j)$는 $\mathbb{Z}[X]$의 분수체 꼴의 쌍이다. 따라서 모든 $f \in \mathbb{Z}[X]$에서 $\theta(\iota_{\mathbb{Z}[X]}(f)) = \iota_{\mathbb{Q}[X]}(f)$인 환 준동형 $\theta : \operatorname{Frac} \mathbb{Z}[X] \to \operatorname{Frac} \mathbb{Q}[X]$가 정확히 하나 있고, $\theta$는 환 동형사상이다.
:::

:::english
$\operatorname{Frac} D$, $[(a, b)]$ and $\iota_D$ are as in the field of fractions, and pairs of fraction-field type are as in (4) of the universal property of the field of fractions. Polynomial rings $R[X]$, constant polynomials with the reading convention, and the indeterminate $X$ are as in polynomial rings, degrees are as in the degree of a polynomial, and values $g(r)$ are as in the evaluation homomorphism. Let $F$ be a field.

1. (Field of fractions of a field) If $a, b \in F$ with $b \ne 0$, then $[(a, b)] = \iota_F(ab^{-1})$. The map $\iota_F : F \to \operatorname{Frac} F$ is a ring isomorphism, and with $i_F$ the identity function of $F$, the pair $(F, i_F)$ is a pair of fraction-field type for $F$.
2. (Polynomial rings over a field) $F[X]$ is an integral domain and not a field. For $f, g \in F[X]$ with $g \ne 0$, we have $[(f, g)] \in \iota_{F[X]}(F[X])$ exactly when $g \mid f$ in $F[X]$. In particular $[(1, X)] \notin \iota_{F[X]}(F[X])$, so $\iota_{F[X]}$ is not surjective.
3. (Elements are not functions) $\mathbb{Z}_2$ is a field. Let $g = X^2 + X$ in $\mathbb{Z}_2[X]$. Then $g \ne 0$, and $g(r) = [0]$ for every element $r$ of $\mathbb{Z}_2$. Nevertheless $[(1, g)]$ is a nonzero element of $\operatorname{Frac} \mathbb{Z}_2[X]$.
4. ($\mathbb{Z}[X]$ and $\mathbb{Q}[X]$) $\mathbb{Q}$ is the field of rational numbers. We have $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$, and for the function $j : \mathbb{Z}[X] \to \operatorname{Frac} \mathbb{Q}[X]$ with $j(f) = \iota_{\mathbb{Q}[X]}(f)$ for all $f \in \mathbb{Z}[X]$, the pair $(\operatorname{Frac} \mathbb{Q}[X], j)$ is a pair of fraction-field type for $\mathbb{Z}[X]$. Hence there is exactly one ring homomorphism $\theta : \operatorname{Frac} \mathbb{Z}[X] \to \operatorname{Frac} \mathbb{Q}[X]$ with $\theta(\iota_{\mathbb{Z}[X]}(f)) = \iota_{\mathbb{Q}[X]}(f)$ for all $f \in \mathbb{Z}[X]$, and $\theta$ is a ring isomorphism.
:::

## 직관

분수체는 나눌 수 없던 것을 나눌 수 있게 만든 것이므로, 이미 나눌 수 있는 체에서는 새로 생기는 것이 없습니다((1)). 체 위의 다항식환에서는 $X$로 나눌 수 없으므로 분수체가 정말로 커지고, 그 원소는 학교에서 "유리식"이라 부르던 $\frac{f}{g}$ 꼴을 형식적으로 만든 것입니다((2)).

다항식이 함수가 아니듯 그 몫도 함수가 아닙니다. 다항식은 계수의 열이고, 분수체의 원소는 그런 쌍의 동치류입니다. (3)의 $[(1, X^2 + X)]$는 분모에 $\mathbb{Z}_2$의 어느 원소를 넣어도 $0$이 되므로 "$r$에서의 값"을 $1$을 분모의 값으로 나눈 것으로 읽을 수 없지만, 분수체의 원소로서는 아무 문제가 없습니다.

(4)는 분모를 통분하면 계수의 분수를 없앨 수 있다는 것입니다. $\mathbb{Q}[X]$의 몫 $\frac{f}{g}$는 $f$와 $g$에 같은 자연수를 곱해 $\mathbb{Z}[X]$의 몫으로 쓸 수 있으므로, 정수 계수 다항식의 몫과 유리수 계수 다항식의 몫은 같은 체를 이룹니다.

## 증명

:::idea
(1)은 체에서 $b$가 $a$를 나누기 때문이고, (2)는 $X$가 $1$을 나누지 않기 때문이다. (3)은 $\mathbb{Z}_2$의 두 원소를 넣어 보는 계산이다. (4)는 [[rational-numbers-field|유리수체]]의 공분모로 $\mathbb{Q}[X]$의 몫을 $\mathbb{Z}[X]$의 몫으로 바꾸고 분수체의 보편 성질의 (5)를 쓴다.
:::

:::hint
(4)에서 $[(f, g)]$의 $f$, $g$에 각각 $df, eg \in \mathbb{Z}[X]$인 자연수 $d$, $e$를 찾고, 분수체의 (2)로 분자와 분모에 $de$를 곱해 보세요.
:::

:::proof
**1.** $b \ne 0$이므로 $b$는 $F$의 가역원이고([[field|가역원과 체]]), $a \cdot 1 = b(ab^{-1})$이다. 분수체의 (1)에 의해 $[(a, b)] = [(ab^{-1}, 1)] = \iota_F(ab^{-1})$이다. 체는 정역이므로(가역원과 체의 (3)) 분수체의 (8)에 의해 $\iota_F$는 환 동형사상이다. [[ring-homomorphism|환 준동형]]의 (6)의 (ii)에 의해 $i_F$는 단사인 환 준동형이고, $F$의 모든 원소 $x$는 $x = x \cdot 1^{-1} = i_F(x)i_F(1)^{-1}$이므로 $(F, i_F)$는 분수체 꼴의 쌍이다.

**2.** 체는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$는 정역이다. 같은 항목의 (2)에 의해 $X \ne 0$이고 $\deg X = 1$이다. $X$가 $F[X]$의 가역원이라면 $Xh = 1$인 $h \ne 0$이 있고, 차수의 (6)에 의해 $\deg(Xh) = 1 + \deg h \ge 1$이지만 $\deg 1 = 0$(차수의 (2))이어서 어긋난다. 따라서 $X$는 $0$이 아닌데 가역원이 아니므로 $F[X]$는 체가 아니다. 둘째 문장은 분수체의 (7)이다. 방금 본 것처럼 $Xh = 1$인 $h$가 없으므로 $X \nmid 1$이고, 따라서 $[(1, X)] \notin \iota_{F[X]}(F[X])$이다.

**3.** [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_2$는 체이다. $\operatorname{coef}_2(g) = [1] \ne [0]$이므로 $g \ne 0$이다([[polynomial-ring|다항식환]]의 (4)의 (iii)과 (2)). [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $g(r) = r^2 + r$이므로
$$
\begin{aligned}
g([0]) &= [0][0] + [0] = [0], \\
g([1]) &= [1][1] + [1] = [2] = [0]
\end{aligned}
$$
이다([[integers-modulo-n|법 n의 정수]]). $\mathbb{Z}_2 = \{[0], [1]\}$이므로 모든 $r$에서 $g(r) = [0]$이다. $1 \ne 0$이므로 분수체의 (4)의 (iii)에 의해 $[(1, g)] \ne 0$이다.

**4.** 유리수체의 (1)에 의해 $\mathbb{Z}$는 $1$을 포함하는 $\mathbb{Q}$의 부분환이므로, 다항식환의 (7)의 (i), (ii)에 의해 $\mathbb{Z}[X] \subseteq \mathbb{Q}[X]$이고 $\mathbb{Z}[X]$는 $1$을 포함하는 $\mathbb{Q}[X]$의 부분환이며 그 연산은 $\mathbb{Q}[X]$의 것과 같다. 따라서 포함 함수 $k : \mathbb{Z}[X] \to \mathbb{Q}[X]$는 단사인 환 준동형이고(환 준동형의 (7)의 (ii)), $j = \iota_{\mathbb{Q}[X]} \circ k$는 환 준동형이다(환 준동형의 (6)의 (i)). $j(f) = 0$이면 분수체의 (5)에 의해 $\iota_{\mathbb{Q}[X]}$가 단사이므로 $f = 0$이다. 곧 $\operatorname{Ker} j = \{0\}$이고 환 준동형의 (2)에 의해 $j$는 단사이다. (2)에 의해 $\mathbb{Q}[X]$는 정역이고, [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))가 정역이므로 차수의 (6)에 의해 $\mathbb{Z}[X]$도 정역이다. 분수체의 (4)에 의해 $\operatorname{Frac} \mathbb{Q}[X]$는 체이다.

$\operatorname{Frac} \mathbb{Q}[X]$의 원소는 $g \ne 0$인 어떤 $f, g \in \mathbb{Q}[X]$의 $[(f, g)]$이다. 유리수체의 (3)에 의해 $df \in \mathbb{Z}[X]$인 자연수 $d$와 $eg \in \mathbb{Z}[X]$인 자연수 $e$가 있다. $c = de$로 두면 $\mathbb{Z}[X]$가 곱에 닫혀 있으므로 $cf = e(df) \in \mathbb{Z}[X]$이고 $cg = d(eg) \in \mathbb{Z}[X]$이다(다항식환의 (3)의 (iv)의 읽는 약속). $c \ne 0$이므로 상수 다항식 $c$는 $0$이 아니고, $\mathbb{Q}[X]$는 정역이므로 $cg \ne 0$이다. 분수체의 (2)와 (6)에 의해
$$
\begin{aligned}
[(f, g)] &= [(cf, cg)] \\
&= \iota_{\mathbb{Q}[X]}(cf)\,\iota_{\mathbb{Q}[X]}(cg)^{-1} \\
&= j(cf)\,j(cg)^{-1}
\end{aligned}
$$
이다. 따라서 $(\operatorname{Frac} \mathbb{Q}[X], j)$는 $\mathbb{Z}[X]$의 분수체 꼴의 쌍이다. 분수체의 보편 성질의 (4)에 의해 $(\operatorname{Frac} \mathbb{Z}[X], \iota_{\mathbb{Z}[X]})$도 그런 쌍이므로, 같은 항목의 (5)에 의해 모든 $f \in \mathbb{Z}[X]$에서 $\theta(\iota_{\mathbb{Z}[X]}(f)) = j(f) = \iota_{\mathbb{Q}[X]}(f)$인 환 준동형 $\theta$가 정확히 하나 있고 $\theta$는 환 동형사상이다.
:::

## 예시와 반례

:::example[Frac ℚ[X] 의 원소를 ℤ[X] 의 몫으로]
$f = \tfrac{1}{2}X$, $g = \tfrac{1}{3}X^2 + 1$이라 합시다. $2f = X$이고 $3g = X^2 + 3$이므로 (4)의 증명의 $d = 2$, $e = 3$, $c = 6$에서 $6f = 3X$, $6g = 2X^2 + 6$이고 $[(f, g)] = [(3X, 2X^2 + 6)]$입니다. 실제로 엇갈린 곱은
$$
\begin{aligned}
f \cdot (2X^2 + 6) &= X^3 + 3X, \\
g \cdot 3X &= X^3 + 3X
\end{aligned}
$$
로 같습니다. $\operatorname{Frac} \mathbb{Z}[X]$의 원소 $P = \iota_{\mathbb{Z}[X]}(3X)\,\iota_{\mathbb{Z}[X]}(2X^2 + 6)^{-1}$, 곧 $\mathbb{Z}[X]$의 쌍 $(3X, 2X^2 + 6)$의 동치류에 대해, $\theta$는 전사인 환 준동형이므로 [[ring-homomorphism|환 준동형]]의 (5)에 의해 $\theta(1) = 1$이고, $u = \iota_{\mathbb{Z}[X]}(2X^2 + 6)$이면 $\theta(u)\theta(u^{-1}) = \theta(1) = 1$이어서 $\theta(u^{-1}) = \theta(u)^{-1}$입니다. 따라서 $\theta(P) = j(3X)\,j(2X^2 + 6)^{-1} = [(3X, 2X^2 + 6)] = [(f, g)]$입니다(오른쪽 둘은 $\operatorname{Frac} \mathbb{Q}[X]$의 원소). 곧 $\theta^{-1}([(f, g)]) = P$입니다.
:::

:::counterexample[체가 아닌 정역 ℤ]
(1)에서 $F$가 체라는 가정을 뺄 수 없습니다. 정역 $\mathbb{Z}$에서는 $2 \nmid 1$이므로 분수체의 (7)에 의해 $[(1, 2)] \notin \iota_{\mathbb{Z}}(\mathbb{Z})$이고, $\iota_{\mathbb{Z}}$는 전사가 아닙니다. 따라서 $\iota_{\mathbb{Z}}$는 환 동형사상이 아닙니다.
:::

## 확인 질문

:::check[Frac ℤ₂[X] 에서 (X + 1, X² + 1) 의 동치류는 어떤 더 간단한 쌍의 동치류인가?]
$(1, X + 1)$의 동치류입니다. $\mathbb{Z}_2[X]$에서 $(X + 1)(X + 1) = X^2 + [2]X + 1 = X^2 + 1$이므로 엇갈린 곱 $(X + 1)(X + 1)$과 $(X^2 + 1) \cdot 1$이 같고, 분수체의 (1)에 의해 $[(X + 1, X^2 + 1)] = [(1, X + 1)]$입니다.
:::

:::check[Frac ℚ[X] 에서 (X² − 1, X − 1) 의 동치류는 ι(ℚ[X]) 에 드는가?]
듭니다. $X^2 - 1 = (X - 1)(X + 1)$이므로 $\mathbb{Q}[X]$에서 $X - 1 \mid X^2 - 1$이고, (2)에 의해 그 동치류는 $\iota_{\mathbb{Q}[X]}(\mathbb{Q}[X])$에 듭니다. 분수체의 (1)에 의해 $(X^2 - 1) \cdot 1 = (X - 1)(X + 1)$이므로 그것은 $\iota_{\mathbb{Q}[X]}(X + 1) = [(X + 1, 1)]$입니다.
:::
