---
title: 몫환의 아이디얼의 예
title_en: Examples of Ideals of Quotient Rings
aliases: ["ℤ_n 의 아이디얼", "ideals of Z_n", "ideals of F[X]/fF[X]"]
kind: proposition
field: ring-theory
msc: ["13"]
level: undergrad
summary: ℤ/nℤ의 아이디얼은 n의 양의 약수 d마다 하나씩인 π(dℤ)이고, 극대·소인 것은 d가 소수일 때이다. 체 F 위에서 F[X]/fF[X]의 아이디얼은 f를 나누는 모닉 다항식 g마다 하나씩인 π(gF[X])이고, 극대·소인 것은 g가 기약일 때이다. ℤ/20ℤ와 F[X]/X²F[X]에서 모두 적어 본다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, divisibility, prime-number, division-theorem, integers-modulo-n, ring, ring-examples, ideal, quotient-ring, field, integral-domain, maximal-and-prime-ideals, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, divisibility-in-integral-domains, principal-ideal-domain, irreducible-polynomial, correspondence-theorem-for-rings, ideals-of-a-quotient-ring]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.4절 Maximal and Prime Ideals, Example 16.37, Example 16.39 p.199; 16.7절 연습문제 4 p.204; 16.4절 Example 16.36 p.199; 17.3절 Example 17.19, Theorem 17.20 p.218; 22.2절 Polynomial Codes p.284"
    checked: original
    note: "출처 Example 16.37(p.199)은 Z12 의 아이디얼 {0, 2, 4, 6, 8, 10} 이 소 아이디얼이고 극대 아이디얼이라고 적고, Example 16.39(p.199)는 Z 의 0 이 아닌 소 아이디얼이 소수 p 의 pZ 라고 적는다. 출처 연습문제 16.4(p.204)는 Z18, Z25, M2(R), M2(Z), Q 의 아이디얼을 모두 찾고 극대·소를 가리라고 한다. (1)과 (2)는 이 물음을 Zn 일반과 Z20 에서 답한 것과 같은 종류이다. 출처 22.2절(p.284)은 Theorem 16.34 와 Theorem 17.20 을 써서 Z2[x]/⟨xn − 1⟩ 의 모든 아이디얼이 xn − 1 을 나누는 모닉 다항식 g(x) 로 만든 ⟨g(t)⟩ 꼴이라고 적는다. (3)은 그것을 체 F 와 차수가 1 이상인 f 로 넓힌 것과 같은 발상이다. (4)의 아이디얼 X²F[X] 는 출처 17.3절 Example 17.19(p.218)의 ⟨x²⟩(상수항과 일차항이 없는 다항식 전체)와 같은 대상이다. 확인 질문 'n이 소수 p이면 ℤ/pℤ의 아이디얼은 무엇인가?'의 답이 적는 'ℤ/pℤ 는 체'는 출처 Example 16.36(p.199, pℤ 는 ℤ/pℤ ≅ ℤ_p 가 체이므로 극대 아이디얼이다)과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂₀ 의 아이디얼과 극대 아이디얼 셈을 다시 하고 역상·상의 진술 번호를 확인."
added: 2026-12-03
---

:::statement
환과 아이디얼, 진아이디얼, 주 아이디얼 $aR$은 [[ideal|아이디얼]]의 것이고, 몫환 $R/I$와 그 원소 $a + I$는 [[quotient-ring|몫환]]의 것이며, 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. 환 $R$의 아이디얼 $I$에 대하여 $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이고, $\pi_I(J)$는 [[image-and-preimage|상과 역상]]의 상이다. 환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이다. 다항식환 $F[X]$, 상수 다항식과 읽는 약속, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 기약은 [[irreducible-polynomial|기약 다항식]]의 것이다.

1. (법 $n$의 정수) $n$이 자연수이고 $I = n\mathbb{Z}$라 하자.
   - (i) $d$가 $n$의 양의 약수이고 $n = dm$이면, $\pi_I(d\mathbb{Z})$는 $\mathbb{Z}/n\mathbb{Z}$의 아이디얼이고, $0 \le k \le m - 1$인 정수 $k$에 대한 $kd + I$ 전체의 집합이며, 이 $m$개의 원소 $kd + I$는 서로 다르다.
   - (ii) $\mathbb{Z}/n\mathbb{Z}$의 모든 아이디얼은 (i)의 꼴이다. 또 $n$의 서로 다른 두 양의 약수 $d$, $d'$에서 $\pi_I(d\mathbb{Z}) \ne \pi_I(d'\mathbb{Z})$이다. 곧 $n$의 양의 약수 $d$를 $\pi_I(d\mathbb{Z})$로 보내는 함수는 $n$의 양의 약수 전체의 집합에서 $\mathbb{Z}/n\mathbb{Z}$의 아이디얼 전체의 집합으로의 전단사이다.
   - (iii) $n \ge 2$이면 $I$는 진아이디얼이고, $n$의 양의 약수 $d$에 대하여 다음 세 조건은 서로 동치이다: $\pi_I(d\mathbb{Z})$가 $\mathbb{Z}/n\mathbb{Z}$의 극대 아이디얼이다, $\pi_I(d\mathbb{Z})$가 $\mathbb{Z}/n\mathbb{Z}$의 소 아이디얼이다, $d$가 [[prime-number|소수]]이다.
2. (법 $20$의 정수) $I = 20\mathbb{Z}$이면 $\mathbb{Z}/20\mathbb{Z}$의 아이디얼은 다음 여섯이다.
   $$
   \begin{aligned}
   \pi_I(1\mathbb{Z}) &= \mathbb{Z}/20\mathbb{Z}, \\
   \pi_I(2\mathbb{Z}) &= \{0, 2, \dots, 18\} + I, \\
   \pi_I(4\mathbb{Z}) &= \{0, 4, 8, 12, 16\} + I, \\
   \pi_I(5\mathbb{Z}) &= \{0, 5, 10, 15\} + I, \\
   \pi_I(10\mathbb{Z}) &= \{0, 10\} + I, \\
   \pi_I(20\mathbb{Z}) &= \{0 + I\}.
   \end{aligned}
   $$
   여기서 $\{0, 4, 8, 12, 16\} + I$는 $\{0 + I, 4 + I, 8 + I, 12 + I, 16 + I\}$를 줄여 쓴 것이고, $\{0, 2, \dots, 18\} + I$는 $0 \le k \le 9$인 정수 $k$에 대한 $2k + I$ 전체의 집합이며, 나머지도 같다. 이 가운데 극대 아이디얼은 $\pi_I(2\mathbb{Z})$와 $\pi_I(5\mathbb{Z})$이고, 소 아이디얼도 이 둘뿐이다.
3. (체 위의 다항식환의 몫) $F$가 [[field|체]]이고 $f \in F[X]$가 영다항식이 아니며 $\deg f \ge 1$이고 $I = fF[X]$라 하자.
   - (i) $I$는 $F[X]$의 진아이디얼이다.
   - (ii) $g$가 $g \mid f$인 모닉 다항식이면 $\pi_I(gF[X])$는 $F[X]/I$의 아이디얼이다. $F[X]/I$의 모든 아이디얼은 이 꼴이고, $g \mid f$인 서로 다른 두 모닉 다항식 $g$, $g'$에서 $\pi_I(gF[X]) \ne \pi_I(g'F[X])$이다.
   - (iii) $g \mid f$인 모닉 다항식 $g$에 대하여 다음 세 조건은 서로 동치이다: $\pi_I(gF[X])$가 $F[X]/I$의 극대 아이디얼이다, $\pi_I(gF[X])$가 $F[X]/I$의 소 아이디얼이다, $g$가 $F$ 위에서 기약이다.
4. ($F[X]/X^2F[X]$) $F$가 체이고 $I = X^2F[X]$이면, $X^2$을 나누는 모닉 다항식은 $1$, $X$, $X^2$의 셋뿐이다. 따라서 $F[X]/I$의 아이디얼은 $F[X]/I$, $\pi_I(XF[X])$, $\{0 + I\}$의 셋이고, 이 가운데 극대 아이디얼과 소 아이디얼은 모두 $\pi_I(XF[X])$ 하나뿐이다.
:::

:::english
Rings, ideals, proper ideals and principal ideals $aR$, the quotient ring $R/I$ with its elements $a + I$, and maximal and prime ideals are as in the corresponding entries. For an ideal $I$ of a ring $R$, $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of the entry on quotient rings, and $\pi_I(J)$ is the image. The ring $\mathbb{Z}$ is that of item (1) of the entry on examples of rings. The polynomial ring $F[X]$, constant polynomials and the reading convention, and divisibility $g \mid f$ are as in the entry on polynomial rings; degree $\deg$ and monic are as in the entry on degrees; irreducible is as in the entry on irreducible polynomials.

1. (Integers modulo $n$) Let $n$ be a natural number and $I = n\mathbb{Z}$.
   - (i) If $d$ is a positive divisor of $n$ and $n = dm$, then $\pi_I(d\mathbb{Z})$ is an ideal of $\mathbb{Z}/n\mathbb{Z}$, it is the set of all $kd + I$ for integers $k$ with $0 \le k \le m - 1$, and these $m$ elements $kd + I$ are distinct.
   - (ii) Every ideal of $\mathbb{Z}/n\mathbb{Z}$ is of the form in (i). For two different positive divisors $d$, $d'$ of $n$, $\pi_I(d\mathbb{Z}) \ne \pi_I(d'\mathbb{Z})$. That is, sending a positive divisor $d$ of $n$ to $\pi_I(d\mathbb{Z})$ is a bijection from the set of positive divisors of $n$ onto the set of ideals of $\mathbb{Z}/n\mathbb{Z}$.
   - (iii) If $n \ge 2$, then $I$ is a proper ideal, and for a positive divisor $d$ of $n$ the following three conditions are equivalent: $\pi_I(d\mathbb{Z})$ is a maximal ideal of $\mathbb{Z}/n\mathbb{Z}$; $\pi_I(d\mathbb{Z})$ is a prime ideal of $\mathbb{Z}/n\mathbb{Z}$; $d$ is a prime.
2. (Integers modulo $20$) If $I = 20\mathbb{Z}$, the ideals of $\mathbb{Z}/20\mathbb{Z}$ are the following six.
   $$
   \begin{aligned}
   \pi_I(1\mathbb{Z}) &= \mathbb{Z}/20\mathbb{Z}, \\
   \pi_I(2\mathbb{Z}) &= \{0, 2, \dots, 18\} + I, \\
   \pi_I(4\mathbb{Z}) &= \{0, 4, 8, 12, 16\} + I, \\
   \pi_I(5\mathbb{Z}) &= \{0, 5, 10, 15\} + I, \\
   \pi_I(10\mathbb{Z}) &= \{0, 10\} + I, \\
   \pi_I(20\mathbb{Z}) &= \{0 + I\}.
   \end{aligned}
   $$
   Here $\{0, 4, 8, 12, 16\} + I$ abbreviates $\{0 + I, 4 + I, 8 + I, 12 + I, 16 + I\}$, $\{0, 2, \dots, 18\} + I$ is the set of all $2k + I$ for integers $k$ with $0 \le k \le 9$, and similarly for the others. Among these, the maximal ideals are $\pi_I(2\mathbb{Z})$ and $\pi_I(5\mathbb{Z})$, and these two are also the only prime ideals.
3. (Quotients of a polynomial ring over a field) Let $F$ be a field, let $f \in F[X]$ be nonzero with $\deg f \ge 1$, and let $I = fF[X]$.
   - (i) $I$ is a proper ideal of $F[X]$.
   - (ii) If $g$ is a monic polynomial with $g \mid f$, then $\pi_I(gF[X])$ is an ideal of $F[X]/I$. Every ideal of $F[X]/I$ is of this form, and for two different monic polynomials $g$, $g'$ dividing $f$, $\pi_I(gF[X]) \ne \pi_I(g'F[X])$.
   - (iii) For a monic polynomial $g$ with $g \mid f$, the following three conditions are equivalent: $\pi_I(gF[X])$ is a maximal ideal of $F[X]/I$; $\pi_I(gF[X])$ is a prime ideal of $F[X]/I$; $g$ is irreducible over $F$.
4. ($F[X]/X^2F[X]$) If $F$ is a field and $I = X^2F[X]$, then the monic polynomials dividing $X^2$ are exactly $1$, $X$ and $X^2$. Hence the ideals of $F[X]/I$ are the three ideals $F[X]/I$, $\pi_I(XF[X])$ and $\{0 + I\}$, and among them $\pi_I(XF[X])$ is the only maximal ideal and the only prime ideal.
:::

## 직관

[[correspondence-theorem-for-rings|환의 대응 정리]]에 의해 몫환 $R/I$의 아이디얼을 찾는 일은 $I$를 포함하는 $R$의 아이디얼을 찾는 일과 같습니다. $\mathbb{Z}$와 체 위의 다항식환 $F[X]$에서는 모든 아이디얼이 원소 하나로 만든 주 아이디얼이고, 주 아이디얼 사이의 포함은 나누어떨어짐으로 바뀝니다. 곧 $d\mathbb{Z}$가 $n\mathbb{Z}$를 포함하는 것은 $d$가 $n$을 나눌 때입니다. 그래서 $\mathbb{Z}/n\mathbb{Z}$의 아이디얼은 $n$의 약수를, $F[X]/fF[X]$의 아이디얼은 $f$의 약수를 늘어놓는 것으로 모두 얻습니다. 약수를 하나로 정하려고 $\mathbb{Z}$에서는 양수를, $F[X]$에서는 모닉 다항식을 고릅니다.

어느 것이 극대·소인지는 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]이 $R$로 옮겨 주고, $R$에서는 "생성원이 소수(기약)일 때"로 이미 알고 있습니다.

## 증명

:::proof
아래에서 "대응 정리의 ($k$)"는 [[correspondence-theorem-for-rings|환의 대응 정리]]의 ($k$), "몫환의 극대·소의 ($k$)"는 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 ($k$), "극대·소의 ($k$)"는 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 ($k$), "아이디얼의 ($k$)"는 [[ideal|아이디얼]]의 ($k$), "주 아이디얼 정역의 ($k$)"는 [[principal-ideal-domain|주 아이디얼 정역]]의 ($k$), "나누어떨어짐의 ($k$)"는 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 ($k$)이다. 대응 정리의 (3)에 의해, $I$를 포함하는 $R$의 아이디얼 $J$를 $\pi_I(J)$로 보내는 함수는 $I$를 포함하는 $R$의 아이디얼 전체의 집합에서 $R/I$의 아이디얼 전체의 집합으로의 전단사이다. 이것을 아래에서 "대응"이라 부른다.

**(1)** 아이디얼의 (7)에 의해 $\mathbb{Z}$의 아이디얼은 $0$ 이상인 정수 $d$에 대한 $d\mathbb{Z}$이고, 그런 $d$는 아이디얼마다 하나뿐이다. $n\mathbb{Z} \subseteq d\mathbb{Z}$이면 $n = n \cdot 1 \in d\mathbb{Z}$이므로 $d \mid n$이다. 거꾸로 $d \mid n$, 곧 $n = dm$이면 $nk = d(mk)$이므로 $n\mathbb{Z} \subseteq d\mathbb{Z}$이다. $d = 0$이면 $d\mathbb{Z} = \{0\}$이고 $n \ne 0$이므로 $n \notin d\mathbb{Z}$이다. 따라서 $I$를 포함하는 $\mathbb{Z}$의 아이디얼은 정확히 $n$의 양의 약수 $d$에 대한 $d\mathbb{Z}$이고, 서로 다른 $d$는 서로 다른 아이디얼을 준다. 대응에 의해 (ii)와 (i)의 첫 문장이 나온다.

(i)의 원소: $a \in d\mathbb{Z}$이면 $a = dk'$인 정수 $k'$이 있다. [[division-theorem|나눗셈 정리]]에 의해 $k' = mq + k$, $0 \le k \le m - 1$인 정수 $q$, $k$가 있고 $a - kd = dmq = nq \in I$이므로 [[quotient-ring|몫환]]의 (3)에 의해 $a + I = kd + I$이다. 거꾸로 $kd \in d\mathbb{Z}$이다. 따라서 $\pi_I(d\mathbb{Z})$는 $0 \le k \le m - 1$인 $kd + I$ 전체의 집합이다. $0 \le k < k' \le m - 1$이면 $0 \le kd < k'd \le n - 1$이고, 몫환의 (6)에 의해 $\mathbb{Z}/n\mathbb{Z} = \mathbb{Z}_n$이고 $kd + I = [kd]$이므로, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $kd + I \ne k'd + I$이다.

(iii): $n \ge 2$이면 $1 \notin n\mathbb{Z}$이므로 아이디얼의 (4)에 의해 $I$는 진아이디얼이다. $\mathbb{Z}$는 단위원을 갖는 가환환이므로 몫환의 극대·소의 (2), (3)에 의해 $\pi_I(d\mathbb{Z})$가 극대(소) 아이디얼인 것은 정확히 $d\mathbb{Z}$가 $\mathbb{Z}$의 극대(소) 아이디얼일 때이다. $d = 1$이면 $d\mathbb{Z} = \mathbb{Z}$는 극대·소의 (7)의 (iii)에 의해 극대도 소도 아니고 $1$은 소수가 아니다. $d \ge 2$이면 극대·소의 (7)의 (i)에 의해 세 조건이 동치이다.

**(2)** (1)을 $n = 20$에 쓴다. $20$의 양의 약수는 $1, 2, 4, 5, 10, 20$이고(각 $d$에서 $20 = dm$인 $m$은 차례로 $20, 10, 5, 4, 2, 1$), [[prime-number|소수]]의 진술에 의해 자연수의 양의 약수는 그 수 이하이고, $1$ 이상 $20$ 이하의 나머지 정수 $k$는 $20$을 $k$로 나눈 나머지가 $0$이 아니므로([[division-theorem|나눗셈 정리]]의 유일성. 예컨대 $20 = 3 \cdot 6 + 2$) $20$을 나누지 않는다. 따라서 이것이 전부이다. (1)의 (i)로 각 아이디얼의 원소를 적으면 위의 표가 된다. (1)의 (iii)에 의해 극대 아이디얼과 소 아이디얼은 소수인 약수 $2$, $5$에 대한 것이다.

**(3)** (i) $\deg f \ge 1$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 $f$는 $F[X]$의 가역원이 아니고, 나누어떨어짐의 (3)에 의해 $fF[X] \ne F[X]$이다.

(ii) $J$가 $I \subseteq J$인 $F[X]$의 아이디얼이라 하자. $f \ne 0$이고 $f \in J$이므로 $J \ne \{0\}$이고, 주 아이디얼 정역의 (2), (4)의 (i)에 의해 $J = gF[X]$인 모닉 다항식 $g$가 정확히 하나 있으며, $f \in J$이므로 $g \mid f$이다. 거꾸로 $g$가 $g \mid f$인 모닉 다항식이면 나누어떨어짐의 (1)에 의해 $fF[X] \subseteq gF[X]$이다. 서로 다른 모닉 다항식 $g$, $g'$에서 $gF[X] = g'F[X]$이면 주 아이디얼 정역의 (4)의 (i)의 "정확히 하나"에 어긋나므로 $gF[X] \ne g'F[X]$이다. 대응에 의해 (ii)가 나온다.

(iii) (i)에 의해 $I$는 진아이디얼이고 $F[X]$는 단위원을 갖는 가환환이므로, 몫환의 극대·소의 (2), (3)에 의해 $\pi_I(gF[X])$가 극대(소) 아이디얼인 것은 정확히 $gF[X]$가 $F[X]$의 극대(소) 아이디얼일 때이다. 모닉 다항식 $g$는 영다항식이 아니다. 주 아이디얼 정역의 (2), (5)에 의해 $gF[X]$가 극대인 것은 정확히 $g$가 $F[X]$의 기약원일 때이고, 나누어떨어짐의 (7)과 주 아이디얼 정역의 (6)에 의해 $gF[X]$가 소 아이디얼인 것은 정확히 $g$가 소원, 곧 기약원일 때이다. [[irreducible-polynomial|기약 다항식]]의 (1)에 의해 $g$가 $F[X]$의 기약원인 것은 정확히 $g$가 $F$ 위에서 기약일 때이다.

**(4)** 다항식의 차수의 (2)에 의해 $X^2$은 차수가 $2$인 모닉 다항식이므로 (3)을 $f = X^2$에 쓸 수 있다. $g$가 $X^2$을 나누는 모닉 다항식이라 하고 $X^2 = gh$라 하자. 다항식의 차수의 (6)에 의해 $F[X]$는 정역이고 $h \ne 0$이며 $\deg g + \deg h = 2$이다.

- $\deg g = 0$이면 다항식의 차수의 (2)에 의해 $g$는 상수 다항식이고, 모닉이므로 $g = 1$이다.
- $\deg g = 2$이면 $\deg h = 0$이므로 $h$는 영이 아닌 상수 $c$이고, 최고차계수를 비교하면(다항식의 차수의 (6)) $1 \cdot c = 1$이므로 $h = 1$, $g = X^2$이다.
- $\deg g = 1$이면 다항식의 차수의 (1)에 의해 $g = X + c$인 $c \in F$가 있다. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $X^2$, $g$, $h$에 $-c$를 넣으면 $c^2 = (-c)^2 = g(-c)h(-c) = 0 \cdot h(-c) = 0$이고, [[field|체]]의 (3)에 의해 $F$는 정역이므로 $c = 0$, 곧 $g = X$이다.

거꾸로 $1$, $X$, $X^2$은 $X^2$을 나누는 모닉 다항식이다. 따라서 (3)의 (ii)에 의해 아이디얼은 $\pi_I(1F[X]) = \pi_I(F[X]) = F[X]/I$, $\pi_I(XF[X])$, $\pi_I(X^2F[X]) = \{0 + I\}$의 셋이다. 기약 다항식의 (3)의 (i)에 의해 $1$은 기약이 아니고, (3)의 (ii)에 의해 $X$는 기약이며, $X^2$은 차수가 $2$이고 $F$ 안에 근 $0$을 가지므로 기약 다항식의 (4)에 의해 기약이 아니다. (3)의 (iii)에 의해 극대 아이디얼과 소 아이디얼은 모두 $\pi_I(XF[X])$뿐이다. $\blacksquare$
:::

## 확인 질문

:::check[n이 소수 p이면 ℤ/pℤ의 아이디얼은 무엇인가?]
$p$의 양의 약수는 $1$과 $p$뿐이므로 (1)의 (ii)에 의해 아이디얼은 $\pi_I(1\mathbb{Z}) = \mathbb{Z}/p\mathbb{Z}$와 $\pi_I(p\mathbb{Z}) = \{0 + I\}$의 둘뿐입니다. (1)의 (iii)에 의해 $\{0 + I\}$는 극대 아이디얼이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (5)와 맞게 $\mathbb{Z}/p\mathbb{Z}$는 체입니다.
:::

:::check[F[X]/X²F[X]에서 {0 + I}가 소 아이디얼이 아님을 원소로 보여라.]
$X + I \ne 0 + I$입니다. $X \in X^2F[X]$라면 $X^2 \mid X$인데 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $X = X^2 h$이면 $1 = 2 + \deg h$가 되어 맞지 않기 때문입니다. 그런데 $(X + I)(X + I) = X^2 + I = 0 + I$입니다. 곱이 $\{0 + I\}$에 드는데 두 인수 모두 들지 않으므로 $\{0 + I\}$는 소 아이디얼이 아닙니다. 이것은 (4)와 맞습니다.
:::
