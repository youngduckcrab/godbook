---
title: 아이디얼 노름의 예
title_en: Examples of Ideal Norms
aliases: ["ℤ[√−5] 의 아이디얼", "아이디얼 (2, 1 + √−5)", "ideals of Z[sqrt(-5)]", examples of ideal norms]
kind: proposition
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 정수환 𝒪_{−5} = ℤ[√−5] 에서 노름이 2 인 아이디얼은 P = 아이디얼 (2, 1 + √−5) 하나뿐이고, 노름이 3 인 아이디얼은 Q = 아이디얼 (3, 1 + √−5) 와 그 켤레 둘뿐이다. 세 아이디얼은 극대 아이디얼이고 주 아이디얼이 아니며, P² 은 아이디얼 (2), Qσ(Q) 는 아이디얼 (3), PQ 는 아이디얼 (1 + √−5), Pσ(Q) 는 아이디얼 (1 − √−5) 이다. 이 네 주 아이디얼은 소 아이디얼이 아니다. d = −7 에서는 2 가 서로 다른 두 켤레 주 아이디얼의 곱이 된다.
requires: [ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, maximal-and-prime-ideals, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, finite-quotient-of-quadratic-ring]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, alg-NT/dedekind.tex:8–41, :57–61, Example [Factoring 6 in the integers of ℚ(√−5)] :404–415, :421–462; Minkowski bound and class groups 장, Example [Ideal classes in ℚ(√−5)] alg-NT/classgrp.tex:39–48, :599–613, 장 끝 문제 [Korea national olympiad 2014] 풀이 :1183–1193"
    checked: original
    note: "28–41행과 404–415행의 예는 ℤ[√−5] 에서 p = (1 + √−5, 2) = (1 − √−5, 2), q₁ = (1 + √−5, 3), q₂ = (1 − √−5, 3) 으로 두고 (2) = p², (3) = q₁q₂, (1 + √−5) = pq₁, (1 − √−5) = pq₂ 라고 적는다. 이 항목의 (4)가 같은 네 등식이고, 출처는 440–447행에서 q₁q₂ 만 계산하고 나머지는 같은 방법으로 하라고 남긴다. 반례 '아이디얼 (2, 1 − √−5) 는 새 아이디얼이 아니다'의 등식은 404–415행의 p 의 두 표기와 같다. 421–436행은 O_K/p 가 𝔽₂ 와 동형임을 다항식환의 몫으로 계산하게 하고 q₁, q₂ 도 극대임을 확인하게 한다. 이 항목의 (1)은 그것을 노름이 소수라는 것으로 보인다. 예시 '𝒪₋₅/Q 에서 √−5 가 가는 곳'은 같은 몫을 Q 와 σ₋₅(Q) 에서 √−5 의 잉여류로 계산한 것이다. 452–462행은 p 가 주 아이디얼이 아님을 노름이 2 인 원소가 없다는 것으로 보이고, 이 항목의 (2)는 같은 논법을 Q 와 σ(Q) 에도 쓴다. classgrp.tex 39–48행은 (2, 1 + √−5) 가 주 아이디얼이 아니라고 적고, 599–613행은 𝔮₁ = (3, 1 + √−5) 가 주 아이디얼이 아니며 (3) = 𝔮₁𝔮₂ 라고 적는다. 57–61행은 t² + 5 가 법 p 로 (t + c)(t − c) 로 인수분해되면 (p) = (p, c + √−5)(p, c − √−5) 라는 규칙을 적고, 그 근거는 뒤의 정리 [Factoring algorithm / Dedekind-Kummer theorem](499–515행)로 미룬다. classgrp.tex 1183–1193행의 풀이도 x² + 5 가 법 p 로 (x + k)(x − k) 로 인수분해되면 (p) = (p, √−5 + k)(p, √−5 − k) 라고 쓴다. 확인 질문 '$d = -5$에서 아이디얼 $(7, 3 + \\sqrt{-5})$의 표준 기저와 그 켤레 아이디얼의 표준 기저는 무엇인가?' 의 7 과 3 은 그 규칙에서 c = 3 인 경우이다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절, Example 3.1.13, p.47; 7.3절, Example 7.3.4, p.85; 연습문제 19 (a), p.203"
    checked: original
    note: "Example 3.1.13 은 ℚ(√−6) 에서 노름이 2 인 원소가 없음을 보이고 (6) 을 두 소 아이디얼의 제곱의 곱으로 쓴다. Example 7.3.4 는 같은 체에서 p₂² = 2O_K, p₃² = 3O_K 라고 적고(이 항목의 (4)의 P² = ι(2)𝒪₋₅ 와 같은 꼴이다), p₂ = (2, √−6), p₃ = (3, √−6) 이 주 아이디얼이 아님을 a² + 6b² = 2 의 해가 없다는 것으로 보이고, p₂p₃ ⊂ (√−6) 이고 두 쪽의 노름이 6 으로 같다는 것으로 p₂p₃ = (√−6) 을 얻는다. 이 항목의 (2)는 d = −5 에서 같은 노름 논법을 쓴 것이고, (4)의 곱은 노름의 곱셈성 대신 생성원으로 직접 계산했다. 연습문제 19 (a)는 주 아이디얼이 아닌 아이디얼의 예를 증명과 함께 들라고 하고, 이 항목의 (2)의 P 가 그런 예이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 표준 기저 판정을 다시 계산하고 출처 주장을 검색했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$와 표준 정수 기저 $\mathcal{E}_d$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼의 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]], 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]], 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]], 아이디얼 $(\alpha, \beta)$와 아이디얼 $(\alpha)$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다. 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이고, 주 아이디얼은 [[ideal|아이디얼]]의 (6)의 것이며, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. $I^2 = II$로 쓴다. $\mathbb{Z}_n$은 [[finite-quotient-of-quadratic-ring|정수환을 아이디얼로 나눈 몫]]의 머리말과 같다.

(1)–(5)에서 $d = -5$이다. $-5 \equiv 3 \pmod 4$이므로 $\mathcal{E}_{-5}$는 $1, \sqrt{-5}$이고, 좌표가 $(m, n)$인 원소의 노름은 $m^2 + 5n^2$이다. 이 항목에서 $P$는 아이디얼 $(2, 1 + \sqrt{-5})$이고 $Q$는 아이디얼 $(3, 1 + \sqrt{-5})$이다.

1. (노름이 $2$, $3$인 아이디얼) $\mathcal{O}_{-5}$의 아이디얼 가운데 노름이 $2$인 것은 $P$ 하나뿐이고 그 표준 기저는 $(2, 1, 1)$이다. 노름이 $3$인 것은 표준 기저가 $(3, 1, 1)$인 $Q$와 $(3, 2, 1)$인 $\sigma_{-5}(Q)$ 둘뿐이다. $\sigma_{-5}(P) = P$이고 $\sigma_{-5}(Q) \ne Q$이며, $\sigma_{-5}(Q)$는 아이디얼 $(3, 1 - \sqrt{-5})$이다. $P$, $Q$, $\sigma_{-5}(Q)$는 극대 아이디얼이고, $\mathcal{O}_{-5}/P \cong \mathbb{Z}_2$, $\mathcal{O}_{-5}/Q \cong \mathcal{O}_{-5}/\sigma_{-5}(Q) \cong \mathbb{Z}_3$이다.
2. (주 아이디얼이 아니다) $\mathcal{O}_{-5}$에는 노름이 $2$나 $3$인 원소가 없다. 따라서 $P$, $Q$, $\sigma_{-5}(Q)$는 주 아이디얼이 아니다.
3. (주 아이디얼의 표준 기저) 아이디얼 $(1 + \sqrt{-5})$와 아이디얼 $(1 - \sqrt{-5})$의 표준 기저는 각각 $(6, 1, 1)$과 $(6, 5, 1)$이고, 둘은 서로의 켤레 아이디얼이며, 노름이 $6$인 아이디얼은 이 둘뿐이다. 아이디얼 $(2)$와 아이디얼 $(3)$의 표준 기저는 각각 $(2, 0, 2)$와 $(3, 0, 3)$이다.
4. (곱)
   $$
   \begin{aligned}
   P^2 &= \iota(2)\mathcal{O}_{-5}, \\
   Q\,\sigma_{-5}(Q) &= \iota(3)\mathcal{O}_{-5}, \\
   PQ &= (1 + \sqrt{-5})\mathcal{O}_{-5}, \\
   P\,\sigma_{-5}(Q) &= (1 - \sqrt{-5})\mathcal{O}_{-5}
   \end{aligned}
   $$
   이다.
5. (소가 아닌 주 아이디얼) 아이디얼 $(2)$, $(3)$, $(1 + \sqrt{-5})$, $(1 - \sqrt{-5})$는 소 아이디얼이 아니다. 앞의 둘은 각각 $P$, $Q$의 진부분집합이고 뒤의 둘은 $P$의 진부분집합이다.
6. ($d = -7$) $d = -7 \equiv 1 \pmod 4$이면 $k = -2$이고 $\theta = \frac{1 + \sqrt{-7}}{2}$는 $\mathcal{E}_{-7}$의 둘째 항이다. 아이디얼 $(\theta)$의 표준 기저는 $(2, 0, 1)$이고, 그 켤레 아이디얼은 아이디얼 $(1 - \theta)$이며 표준 기저는 $(2, 1, 1)$이다. 두 아이디얼은 서로 다른 극대 아이디얼이고
   $$
   \theta\mathcal{O}_{-7} \cdot \sigma_{-7}(\theta\mathcal{O}_{-7}) = \iota(2)\mathcal{O}_{-7}
   $$
   이다.
:::

:::english
$\iota$, the convention of writing rationals in complex position, $\sigma_d$, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field, and $k$ and the standard integral basis $\mathcal{E}_d$ are as in the entry on the integral basis. The standard basis $(a, b, c)$ of an ideal, the norm $[\mathcal{O}_d : I]$ of an ideal, the conjugate ideal $\sigma_d(I)$, and the ideals $(\alpha, \beta)$ and $(\alpha)$ are as in the entries on $\mathbb{Z}$-bases of ideals, the norm of an ideal, conjugate ideals, and ideals generated by two elements. Prime and maximal ideals are as in the entry on maximal and prime ideals, principal ideals are as in (6) of the entry on ideals, and the product $IJ$ of two ideals is as in the entry on products of ideals; we write $I^2 = II$. $\mathbb{Z}_n$ is as in the preamble of the entry on quotients of the ring of integers by ideals.

In (1)–(5), $d = -5$. Since $-5 \equiv 3 \pmod 4$, $\mathcal{E}_{-5}$ is $1, \sqrt{-5}$, and an element with coordinates $(m, n)$ has norm $m^2 + 5n^2$. In this entry $P$ is the ideal $(2, 1 + \sqrt{-5})$ and $Q$ is the ideal $(3, 1 + \sqrt{-5})$.

1. (Ideals of norm $2$ and $3$) Among the ideals of $\mathcal{O}_{-5}$, the only one of norm $2$ is $P$, with standard basis $(2, 1, 1)$. Those of norm $3$ are exactly $Q$, with standard basis $(3, 1, 1)$, and $\sigma_{-5}(Q)$, with standard basis $(3, 2, 1)$. We have $\sigma_{-5}(P) = P$ and $\sigma_{-5}(Q) \ne Q$, and $\sigma_{-5}(Q)$ is the ideal $(3, 1 - \sqrt{-5})$. $P$, $Q$ and $\sigma_{-5}(Q)$ are maximal ideals, and $\mathcal{O}_{-5}/P \cong \mathbb{Z}_2$, $\mathcal{O}_{-5}/Q \cong \mathcal{O}_{-5}/\sigma_{-5}(Q) \cong \mathbb{Z}_3$.
2. (Not principal) $\mathcal{O}_{-5}$ has no element of norm $2$ or $3$. Hence $P$, $Q$ and $\sigma_{-5}(Q)$ are not principal ideals.
3. (Standard bases of principal ideals) The standard bases of the ideals $(1 + \sqrt{-5})$ and $(1 - \sqrt{-5})$ are $(6, 1, 1)$ and $(6, 5, 1)$; the two are conjugate ideals of each other, and they are the only ideals of norm $6$. The standard bases of the ideals $(2)$ and $(3)$ are $(2, 0, 2)$ and $(3, 0, 3)$.
4. (Products)
   $$
   \begin{aligned}
   P^2 &= \iota(2)\mathcal{O}_{-5}, \\
   Q\,\sigma_{-5}(Q) &= \iota(3)\mathcal{O}_{-5}, \\
   PQ &= (1 + \sqrt{-5})\mathcal{O}_{-5}, \\
   P\,\sigma_{-5}(Q) &= (1 - \sqrt{-5})\mathcal{O}_{-5}.
   \end{aligned}
   $$
5. (Principal ideals that are not prime) The ideals $(2)$, $(3)$, $(1 + \sqrt{-5})$ and $(1 - \sqrt{-5})$ are not prime ideals. The first two are proper subsets of $P$ and $Q$ respectively, and the last two are proper subsets of $P$.
6. ($d = -7$) If $d = -7 \equiv 1 \pmod 4$, then $k = -2$ and $\theta = \frac{1 + \sqrt{-7}}{2}$ is the second term of $\mathcal{E}_{-7}$. The ideal $(\theta)$ has standard basis $(2, 0, 1)$; its conjugate ideal is the ideal $(1 - \theta)$, with standard basis $(2, 1, 1)$. The two are distinct maximal ideals, and
   $$
   \theta\mathcal{O}_{-7} \cdot \sigma_{-7}(\theta\mathcal{O}_{-7}) = \iota(2)\mathcal{O}_{-7}.
   $$
:::

## 직관

$\mathbb{Z}[\sqrt{-5}]$에서 $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$는 원소로는 두 가지로 쪼개집니다. 아이디얼로 보면 $2$, $3$, $1 \pm \sqrt{-5}$가 생성하는 주 아이디얼은 소 아이디얼이 아니고 노름이 $2$, $3$인 아이디얼 $P$, $Q$, $\sigma_{-5}(Q)$의 곱으로 더 쪼개집니다. 네 주 아이디얼이 모두 이 세 조각으로 이루어진다는 것이 (4)입니다.

조각 $P$, $Q$가 원소 하나로 생성되지 않는 까닭은 노름입니다. 주 아이디얼의 노름은 원소의 노름이므로, 노름이 $2$인 아이디얼이 주 아이디얼이려면 $m^2 + 5n^2 = 2$인 정수가 있어야 하는데, 그런 정수는 없습니다.

## 증명

:::idea
노름이 작은 아이디얼은 표준 기저의 세 정수를 모두 따져 찾는다. 곱은 생성원끼리의 곱으로 생성한 아이디얼이고, 그 생성원이 모두 한 원소의 배수이면서 그 원소가 생성원의 정수 계수 일차결합으로 나오면 두 아이디얼은 같다.
:::

:::hint
$9 - 6 = 3$이고 $(3 + 3\sqrt{-5}) - (2 + 2\sqrt{-5}) = 1 + \sqrt{-5}$이다.
:::

:::proof
**쓰는 사실.** 노름이 $N$인 아이디얼의 표준 기저 $(a, b, c)$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 $ac = N$을 만족하고, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 $\{0\}$이 아닌 아이디얼과 $a > 0$, $c > 0$, $0 \le b < a$, $c \mid a$, $c \mid b$, $ac \mid \operatorname{Nm}_d(\beta)$($[\beta]_{\mathcal{E}_d} = (b, c)$)를 만족하는 세 정수가 하나씩 짝지어진다. $N$이 소수이면 [[finite-quotient-of-quadratic-ring|정수환을 아이디얼로 나눈 몫]]의 (5)에 의해 $c = 1$, $a = N$이다. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해, 원소 $\alpha_1, \dots, \alpha_n$을 모두 품는 아이디얼은 $\alpha_1\mathcal{O}_d + \cdots + \alpha_n\mathcal{O}_d$를 품고, 이 아이디얼은 각 $\alpha_k$를 품는다. 그래서 아래에서 생성원이 모두 $\gamma\mathcal{O}_d$에 들면 생성한 아이디얼이 $\gamma\mathcal{O}_d$에 포함되고, $\gamma$가 생성한 아이디얼에 들면 거꾸로 포함된다.

**(1)** 노름이 $2$이면 $c = 1$, $a = 2$이고 조건은 $2 \mid b^2 + 5$($0 \le b < 2$)이다. $b = 0$이면 $5$, $b = 1$이면 $6$이므로 $b = 1$뿐이다. 노름이 $3$이면 $c = 1$, $a = 3$이고 $3 \mid b^2 + 5$($0 \le b < 3$)에서 $b^2 + 5$는 $5, 6, 9$이므로 $b = 1, 2$이다. 이 세 조합은 모두 조건을 만족하므로 그런 아이디얼이 각각 정확히 하나씩 있다. [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (2)에 의해 표준 기저가 $(2, 1, 1)$인 아이디얼은 $P$이고 $(3, 1, 1)$인 아이디얼은 $Q$이다.

[[conjugate-ideal|켤레 아이디얼]]의 (4)에서 $d \equiv 3$이므로 $b^*$는 $-b$를 $a$로 나눈 나머지이다. $P$에서 $-1 = (-1) \cdot 2 + 1$이므로 $b^* = 1$이고 $\sigma_{-5}(P)$의 표준 기저는 $(2, 1, 1)$, 곧 $\sigma_{-5}(P) = P$이다. $Q$에서 $-1 = (-1) \cdot 3 + 2$이므로 $\sigma_{-5}(Q)$의 표준 기저는 $(3, 2, 1)$이고 $\sigma_{-5}(Q) \ne Q$이다. 켤레 아이디얼의 (2)에 의해 $\sigma_{-5}(Q) = 3\mathcal{O}_{-5} + (1 - \sqrt{-5})\mathcal{O}_{-5}$이다. 세 노름이 소수이므로 정수환을 아이디얼로 나눈 몫의 (5)에 의해 셋은 극대 아이디얼이고 몫은 각각 $\mathbb{Z}_2$, $\mathbb{Z}_3$, $\mathbb{Z}_3$과 동형이다.

**(2)** 정수 $m$, $n$에 대하여 $n \ne 0$이면 $m^2 + 5n^2 \ge 5$이다. $n = 0$이면 $m^2$이고, $|m| \le 1$이면 $m^2 \le 1$, $|m| \ge 2$이면 $m^2 \ge 4$이므로 $m^2$은 $2$나 $3$이 아니다. 따라서 노름이 $2$나 $3$인 원소가 없다. $P = \alpha\mathcal{O}_{-5}$이면 $\alpha \ne 0$이고 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $\operatorname{Nm}_{-5}(\alpha) = |\operatorname{Nm}_{-5}(\alpha)| = 2$이어서 어긋난다(노름은 $m^2 + 5n^2 \ge 0$이다). $Q$, $\sigma_{-5}(Q)$도 같다.

**(3)** $1 + \sqrt{-5}$의 좌표는 $(1, 1)$이고 노름은 $6$이므로, 주 아이디얼의 노름의 (2)에 의해 표준 기저는 $c = \gcd(1, 1) = 1$, $a = 6$이다. 둘째 좌표가 $1$인 원소 $1 + \sqrt{-5}$에 아이디얼의 ℤ-기저의 (3)의 (ii)를 쓰면 $6 \mid 1 - b$이므로 $b = 1$이다. $-(1 - \sqrt{-5}) = -1 + \sqrt{-5}$의 좌표는 $(-1, 1)$이므로 같은 방법으로 $6 \mid -1 - b$이고 $b = 5$이다. 켤레 아이디얼의 (2)에 의해 $\sigma_{-5}((1 + \sqrt{-5})\mathcal{O}_{-5}) = (1 - \sqrt{-5})\mathcal{O}_{-5}$이다. 노름이 $6$이면 $ac = 6$이고 $c \mid a$이므로, $c = 2$이면 $a = 3$, $c = 3$이면 $a = 2$, $c = 6$이면 $a = 1$이 되어 모두 $c \nmid a$이고, $c = 1$, $a = 6$뿐이다. $6 \mid b^2 + 5$($0 \le b < 6$)에서 $b^2 + 5$는 $5, 6, 9, 14, 21, 30$이므로 $b = 1, 5$뿐이다. 마지막 문장은 아이디얼의 ℤ-기저의 (6)의 (ii)이다.

**(4)** 두 원소로 생성되는 아이디얼의 (3)에 의해 $P^2$은 $4$, $2 + 2\sqrt{-5}$, $2 + 2\sqrt{-5}$, $(1 + \sqrt{-5})^2 = -4 + 2\sqrt{-5}$로 생성한 아이디얼이다. 네 원소는 $2$의 배수이므로 $P^2 \subseteq \iota(2)\mathcal{O}_{-5}$이고, $(2 + 2\sqrt{-5}) - (-4 + 2\sqrt{-5}) - 4 = 2 \in P^2$이므로 $\iota(2)\mathcal{O}_{-5} \subseteq P^2$이다.

$Q\sigma_{-5}(Q)$는 $9$, $3(1 - \sqrt{-5})$, $3(1 + \sqrt{-5})$, $(1 + \sqrt{-5})(1 - \sqrt{-5}) = 6$으로 생성한 아이디얼이다. 넷은 $3$의 배수이고 $9 - 6 = 3$이므로 $Q\sigma_{-5}(Q) = \iota(3)\mathcal{O}_{-5}$이다.

$PQ$는 $6$, $2(1 + \sqrt{-5})$, $3(1 + \sqrt{-5})$, $(1 + \sqrt{-5})^2$로 생성한 아이디얼이다. $6 = (1 + \sqrt{-5})(1 - \sqrt{-5})$이므로 넷은 $1 + \sqrt{-5}$의 배수이고, $3(1 + \sqrt{-5}) - 2(1 + \sqrt{-5}) = 1 + \sqrt{-5}$이므로 $PQ = (1 + \sqrt{-5})\mathcal{O}_{-5}$이다. 켤레 아이디얼의 (3)의 (iii)과 (2), 그리고 (1)의 $\sigma_{-5}(P) = P$에 의해
$$
\begin{aligned}
P\,\sigma_{-5}(Q) &= \sigma_{-5}(PQ) \\
&= (1 - \sqrt{-5})\mathcal{O}_{-5}
\end{aligned}
$$
이다.

**(5)** (4)와 [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $\iota(2)\mathcal{O}_{-5} = P^2 \subseteq P$, $\iota(3)\mathcal{O}_{-5} = Q\sigma_{-5}(Q) \subseteq Q$, $(1 \pm \sqrt{-5})\mathcal{O}_{-5} \subseteq P$이다. (1)과 (3)에 의해 왼쪽의 노름은 $4, 9, 6, 6$이고 오른쪽의 노름 $2, 3, 2, 2$와 다르므로 포함은 진포함이다. 왼쪽의 아이디얼은 $\{0\}$이 아니고, 진아이디얼 $P$나 $Q$에 진포함되므로 극대 아이디얼이 아니다. 정수환을 아이디얼로 나눈 몫의 (3)에 의해 소 아이디얼도 아니다.

**(6)** $d = -7$이면 좌표가 $(m, n)$인 원소의 노름은 $m^2 + mn + 2n^2$이다. $\theta$의 좌표는 $(0, 1)$이고 노름은 $2$이므로, 주 아이디얼의 노름의 (2)에 의해 $c = 1$, $a = 2$이고, $\theta$에서 $2 \mid 0 - b$이므로 $b = 0$이다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)에 의해 $\sigma_{-7}(\theta)$의 좌표는 $(1, -1)$, 곧 $\sigma_{-7}(\theta) = 1 - \theta$이고, 켤레 아이디얼의 (2)에 의해 $\sigma_{-7}(\theta\mathcal{O}_{-7}) = (1 - \theta)\mathcal{O}_{-7}$이다. 켤레 아이디얼의 (4)에서 $-0 - 1 = (-1) \cdot 2 + 1$이므로 그 표준 기저는 $(2, 1, 1)$이고, 표준 기저가 다르므로 두 아이디얼은 다르다. 노름 $2$가 소수이므로 둘은 극대 아이디얼이다. 두 원소로 생성되는 아이디얼의 (3)과 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (5)에 의해 곱은 $\theta\sigma_{-7}(\theta)\mathcal{O}_{-7} = \iota(\operatorname{Nm}_{-7}(\theta))\mathcal{O}_{-7} = \iota(2)\mathcal{O}_{-7}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[𝒪₋₅/Q 에서 √−5 가 가는 곳]
(1)에 의해 $\mathcal{O}_{-5}/Q \cong \mathbb{Z}_3$이고, 그 동형은 [[finite-quotient-of-quadratic-ring|정수환을 아이디얼로 나눈 몫]]의 (2)에서처럼 정수 $m$의 잉여류 $m + Q$를 $[m]$에 대응시킵니다. $1 + \sqrt{-5} \in Q$이므로 $\sqrt{-5} + Q = -1 + Q = 2 + Q$이고, $\sqrt{-5}$의 잉여류는 $[2]$에 대응합니다. $(\sqrt{-5})^2 = -5$이 몫에서 $[2]^2 = [4] = [1] = [-5]$로 맞습니다. 같은 방법으로 $\sigma_{-5}(Q)$에서는 $1 - \sqrt{-5}$가 들므로 $\sqrt{-5}$의 잉여류가 $[1]$에 대응합니다. 두 켤레 아이디얼에서 $\sqrt{-5}$는 $x^2 \equiv -5 \pmod 3$의 서로 다른 두 해 $2$와 $1$로 갑니다.
:::

:::counterexample[아이디얼 (2, 1 − √−5) 는 새 아이디얼이 아니다]
$Q$의 켤레가 $Q$와 다르다고 해서 $P$의 생성원 $1 + \sqrt{-5}$를 켤레로 바꾼 아이디얼 $(2, 1 - \sqrt{-5})$가 $P$와 다른 것은 아닙니다. $1 - \sqrt{-5} = 2 - (1 + \sqrt{-5}) \in P$이고 $1 + \sqrt{-5} = 2 - (1 - \sqrt{-5})$이므로 두 아이디얼은 서로를 품고, 아이디얼 $(2, 1 - \sqrt{-5})$는 $P$입니다. [[conjugate-ideal|켤레 아이디얼]]의 (2)에 의해 이것은 $\sigma_{-5}(P)$이기도 하므로 (1)의 $\sigma_{-5}(P) = P$와 맞습니다.
:::

## 확인 질문

:::check[$d = -5$에서 아이디얼 $(7, 3 + \sqrt{-5})$의 표준 기저와 그 켤레 아이디얼의 표준 기저는 무엇인가?]
$\operatorname{Nm}_{-5}(3 + \sqrt{-5}) = 9 + 5 = 14$는 $7$의 배수이므로 표준 기저가 $(7, 3, 1)$인 아이디얼이 있고, 두 원소로 생성되는 아이디얼의 (2)에 의해 그것이 아이디얼 $(7, 3 + \sqrt{-5})$입니다. 켤레 아이디얼은 $-3 = (-1) \cdot 7 + 4$에서 표준 기저가 $(7, 4, 1)$입니다. 노름 $7$은 소수이므로 둘 다 극대 아이디얼입니다.
:::

:::check[$d = -5$에서 노름이 $5$인 아이디얼은 무엇인가?]
$ac = 5$이고 $c \mid a$이므로 $c = 1$, $a = 5$이고, $5 \mid b^2 + 5$($0 \le b < 5$)에서 $b = 0$뿐입니다. 표준 기저가 $(5, 0, 1)$인 아이디얼은 하나뿐이고, $\operatorname{Nm}_{-5}(\sqrt{-5}) = 5$이므로 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (2)에 의해 주 아이디얼 $\sqrt{-5}\,\mathcal{O}_{-5}$의 표준 기저도 $(5, 0, 1)$입니다. 곧 그 아이디얼은 주 아이디얼 $(\sqrt{-5})$입니다.
:::
