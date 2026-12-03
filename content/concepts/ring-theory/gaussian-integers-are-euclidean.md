---
title: 가우스 정수는 유클리드 정역이다
title_en: The Gaussian Integers Form a Euclidean Domain
aliases: [가우스 정수의 나눗셈, "ℤ[i]는 유클리드 정역", Gaussian integers are Euclidean, "division with remainder in Z[i]"]
kind: theorem
field: ring-theory
msc: ["13F07", "11R11"]
level: undergrad
summary: 가우스 정수 α 와 0 이 아닌 β 에 대하여 α = βq + r 이고 2N(r) ≤ N(β) 인 가우스 정수 q, r 이 있다. 몫의 실수부와 허수부를 가장 가까운 정수로 잡으면 되고, 계산은 모두 정수로 한다. 따라서 노름은 ℤ[i] 의 유클리드 함수이고, ℤ[i] 는 주 아이디얼 정역이자 유일 인수분해 정역이며, 그 기약원은 소원이다.
requires: [prime-number, well-ordering-principle, even-and-odd, division-theorem, ring, field, polynomial-ring, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, principal-ideal-domain, euclidean-domain, euclidean-domain-is-a-pid, proper-divisor-has-smaller-value, euclidean-domain-is-a-ufd, complex-field, gaussian-integers, norm-of-gaussian-integer]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Corollary 18.13 (p.229), Theorem 18.15 (p.230), Euclidean Domains 소절의 Example 18.20 (pp.231–232), Theorem 18.21 과 Corollary 18.22 (p.232); 18.4절 Exercises, 연습문제 2, 9, 11 (pp.235–236); Appendix B, 18.4.9 의 Hint (p.331)"
    checked: original
    note: "출처 Example 18.20(pp.231–232)은 ν(a + bi) = a² + b² 가 ℤ[i] 의 유클리드 함수(출처의 말로 Euclidean valuation)임을 보인다. 첫째 조건은 ν(zw) = ν(z)ν(w) 와 ν(z) ≥ 1 로 보이고, 둘째 조건은 z, w 를 분수체 Q(i) 의 원소로 보고 zw⁻¹ 의 실수부와 허수부를 가장 가까운 정수 m₁, m₂ 와 절댓값이 1/2 이하인 나머지 s, t 로 쪼개어 q = m₁ + m₂i, r = w(s + ti) 로 둔 뒤 s² + t² ≤ 1/2 에서 ν(r) ≤ ν(w)/2 < ν(w) 를 얻는다. 이 항목의 (1)의 증명은 같은 몫을 고르되, 분수 대신 zw̄ 의 두 정수 성분을 N(w) 로 나눈 정수의 나눗셈으로 하고 ν(w)ν(s + ti) 대신 정수 N(r)N(w̄) 를 쓴다. 출처는 ℤ[i] 의 원소가 아닌 s + ti 에도 ν(s + ti) 라고 쓰고(ν 는 ℤ[i] 의 0 이 아닌 원소 위에서 정의되어 있다), 나머지의 조건을 '|nᵢ/(a² + b²)| ≤ 1/2' 이라 적는데(PDF 그림으로 대조했다) 같은 줄의 분모가 c² + d² 이므로 a² + b² 는 c² + d² 여야 한다. 출처의 첫째 조건 증명은 이 항목의 (2)의 (i) 의 증명과 같고, 출처의 마지막 줄 ν(r) ≤ ν(w)/2 가 (1)의 2N(r) ≤ N(β) 이다. 출처는 바로 뒤의 Theorem 18.21(p.232)에서 유클리드 정역이 주 아이디얼 정역임을 보이고, 이어지는 Corollary 18.22(p.232)는 유클리드 정역이 ufd 라는 것이고, 연습문제 2(p.235)는 'The Gaussian integers, Z[i], are a ufd.' 라고 적고 분해를 묻는다. (3)은 이것들과 pid 에서 기약원이 소원이라는 Corollary 18.13(p.229), pid 가 ufd 라는 Theorem 18.15(p.230)를 ℤ[i] 에 적용한 것이다. 출처가 둘째 조건의 증명에서 9/8 = 1 + 1/8, 15/8 = 2 − 1/8 로 가장 가까운 정수를 잡는 예를 드는 것은 반례 '$8 + 7i$를 $3 + 2i$로 나눌 때 몫의 성분을 내림하면' 이 내림 대신 가장 가까운 정수를 잡는 까닭을 보이는 것과 같은 발상이다. 연습문제 9(p.235)는 ℤ[i] 의 분수체가 Q(i) 임을 보이라는 것이고 Hint(p.331)는 z/w ∈ Q(i) 임을 보이라고 하며, 출처의 증명이 쓰는 Q(i) 가 이것이다. 연습문제 11(d)(p.236)는 ν(a + b√2 i) = a² + 2b² 로 ℤ[√2 i] 가 유클리드 정역임을 보이라는 것으로, 이 항목과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ[i] 가 체가 아니라는 출처 문장(L9699)을 원문으로 확인하고 노름 진술을 따졌다."
added: 2026-12-03
---

:::statement
가우스 정수와 $\mathbb{Z}[i]$, 켤레 $\overline{\alpha}$, $\iota(n)$은 [[gaussian-integers|가우스 정수]]의 것이고, 노름 $N(\alpha)$는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 것이다. 유클리드 함수와 유클리드 정역은 [[euclidean-domain|유클리드 정역]]의 것이고, 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 것이며, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. 가역원, 연관원, 기약원, 소원, 나누어떨어짐 $\alpha \mid \beta$는 [[field|가역원과 체]], [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]], [[polynomial-ring|다항식환]]의 (6)의 것이다. $\mathbb{Z}[i] - \{0\}$은 $\mathbb{Z}[i]$에서 $0$을 뺀 차집합이다.

1. (나머지가 있는 나눗셈) $\alpha, \beta \in \mathbb{Z}[i]$이고 $\beta \ne 0$이면
   $$
   \alpha = \beta q + r, \quad 2N(r) \le N(\beta)
   $$
   인 $q, r \in \mathbb{Z}[i]$가 있다. 이때 $r = 0$이거나 $N(r) < N(\beta)$이다.
2. (유클리드 정역) $0$이 아닌 가우스 정수 $\alpha$에서 값이 $N(\alpha)$인 함수 $\mathbb{Z}[i] - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$은 $\mathbb{Z}[i]$의 유클리드 함수이다. 곧 다음이 성립한다.
   - (i) $0$이 아닌 모든 $\alpha, \beta \in \mathbb{Z}[i]$에 대하여 $N(\alpha) \le N(\alpha\beta)$이다.
   - (ii) 모든 $\alpha, \beta \in \mathbb{Z}[i]$에 대하여 $\beta \ne 0$이면, $\alpha = \beta q + r$이고 "$r = 0$이거나 $N(r) < N(\beta)$"인 $q, r \in \mathbb{Z}[i]$가 있다.

   따라서 $\mathbb{Z}[i]$는 유클리드 정역이다.
3. (주 아이디얼 정역과 유일 인수분해 정역) $\mathbb{Z}[i]$는 주 아이디얼 정역이고 유일 인수분해 정역이다. $\mathbb{Z}[i]$의 원소가 기약원인 것은 정확히 소원일 때이다. $0$이 아니고 가역원이 아닌 모든 가우스 정수는 기약원 분해를 갖는다.
4. (약수의 노름) $\alpha, \gamma \in \mathbb{Z}[i]$, $\alpha \ne 0$이고 $\gamma \mid \alpha$라 하자. $\gamma$와 $\alpha$가 연관원이 아니면 $N(\gamma) < N(\alpha)$이다. 특히 $\alpha = \gamma\delta$인 $\gamma, \delta \in \mathbb{Z}[i]$가 모두 가역원이 아니면 $N(\gamma) < N(\alpha)$이고 $N(\delta) < N(\alpha)$이다.
:::

:::english
Gaussian integers, $\mathbb{Z}[i]$, the conjugate $\overline{\alpha}$ and $\iota(n)$ are those of the entry on Gaussian integers, and the norm $N(\alpha)$ is that of the entry on the norm of a Gaussian integer. Euclidean functions and Euclidean domains are those of the entry on Euclidean domains, principal ideal domains are those of the entry on principal ideal domains, and unique factorization domains are those of the entry on unique factorization domains. Units, associates, irreducible elements, prime elements and divisibility $\alpha \mid \beta$ are those of the entries on units and fields, on divisibility in integral domains, and of item (6) of the entry on polynomial rings. $\mathbb{Z}[i] - \{0\}$ is the set difference obtained by removing $0$ from $\mathbb{Z}[i]$.

1. (Division with remainder) If $\alpha, \beta \in \mathbb{Z}[i]$ and $\beta \ne 0$, then there are $q, r \in \mathbb{Z}[i]$ with
   $$
   \alpha = \beta q + r, \quad 2N(r) \le N(\beta).
   $$
   Then $r = 0$ or $N(r) < N(\beta)$.
2. (Euclidean domain) The function $\mathbb{Z}[i] - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$ whose value at a nonzero Gaussian integer $\alpha$ is $N(\alpha)$ is a Euclidean function on $\mathbb{Z}[i]$. That is:
   - (i) for all nonzero $\alpha, \beta \in \mathbb{Z}[i]$, $N(\alpha) \le N(\alpha\beta)$;
   - (ii) for all $\alpha, \beta \in \mathbb{Z}[i]$ with $\beta \ne 0$, there are $q, r \in \mathbb{Z}[i]$ with $\alpha = \beta q + r$ and "$r = 0$ or $N(r) < N(\beta)$".

   Hence $\mathbb{Z}[i]$ is a Euclidean domain.
3. (Principal ideal domain and unique factorization domain) $\mathbb{Z}[i]$ is a principal ideal domain and a unique factorization domain. An element of $\mathbb{Z}[i]$ is irreducible if and only if it is prime. Every nonzero Gaussian integer that is not a unit has a factorization into irreducibles.
4. (Norms of divisors) Let $\alpha, \gamma \in \mathbb{Z}[i]$ with $\alpha \ne 0$ and $\gamma \mid \alpha$. If $\gamma$ and $\alpha$ are not associates, then $N(\gamma) < N(\alpha)$. In particular, if $\alpha = \gamma\delta$ with $\gamma, \delta \in \mathbb{Z}[i]$ both non-units, then $N(\gamma) < N(\alpha)$ and $N(\delta) < N(\alpha)$.
:::

## 직관

정수의 나눗셈에서는 몫을 내림해 나머지를 $0$ 이상으로 잡습니다. 가우스 정수에서는 몫이 될 복소수 $\alpha/\beta$가 평면의 한 점이고, 바둑판의 교차점(가우스 정수) 가운데 그 점에 가장 가까운 것을 몫 $q$로 잡습니다. 가로와 세로로 각각 반 칸 넘게 떨어지지 않으므로 $\alpha/\beta - q$의 절댓값의 제곱은 $1/4 + 1/4 = 1/2$ 이하이고, $\beta$를 곱하면 나머지의 노름이 $N(\beta)$의 절반 이하가 됩니다. 이것이 (1)의 $2N(r) \le N(\beta)$입니다.

이 사이트의 증명은 분수를 쓰지 않습니다. $\alpha/\beta$에 분모 $N(\beta)$를 곱한 $\alpha\overline{\beta}$는 가우스 정수이고, 그 두 성분을 정수 $N(\beta)$로 나눈 몫과 나머지가 위의 "가장 가까운 교차점"과 "반 칸 이하의 차이"에 해당합니다. 정수의 나눗셈의 나머지는 $0$ 이상 $N(\beta)$ 미만이므로, 나머지가 $N(\beta)$의 절반을 넘으면 몫에 $1$을 더해 나머지를 음수 쪽으로 옮깁니다. 이 옮기기가 없으면 어림이 깨질 수 있습니다(아래 반례).

(1)과 노름이 곱을 지킨다는 것으로 노름이 유클리드 함수가 되므로((2)), 유클리드 정역의 일반 정리가 모두 $\mathbb{Z}[i]$에 적용됩니다. 그래서 $\mathbb{Z}[i]$에서는 기약원이 곧 소원이고, 기약원 분해가 연관원과 순서를 빼고 하나로 정해집니다((3)).

## 증명

:::idea
$n = N(\beta)$로 두고 가우스 정수 $\alpha\overline{\beta}$의 두 정수 성분을 $n$으로 나눈다. 나머지를 $-n/2$와 $n/2$ 사이로 옮기면 나머지 $\rho$가 $4\rho^2 \le n^2$을 만족하고, $r = \alpha - \beta q$에 대하여 $r\overline{\beta}$의 성분이 바로 이 두 나머지이다. 노름이 곱을 지키는 것으로 $N(r) \cdot n$을 어림하고 $n$으로 약분한다. (2)–(4)는 유클리드 정역의 일반 정리를 노름에 적용한 것이다.
:::

:::hint
$\beta\overline{\beta} = \iota(n)$이므로 $(\alpha - \beta q)\overline{\beta} = \alpha\overline{\beta} - \iota(n) q$입니다. $q = q_1 + q_2 i$이면 오른쪽의 두 성분은 정수의 나눗셈의 나머지 꼴입니다.
:::

:::hint
정수 $u$를 양의 정수 $n$으로 나눈 나머지 $r$이 $2r > n$을 만족하면 $u = (q + 1)n + (r - n)$으로 바꿔 씁니다. 이때 $s = n - r$은 $0 < 2s < n$을 만족합니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)을 쓰고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을, 정수끼리의 합·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. "노름의 ($k$)"는 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 ($k$)이고, "가우스 정수의 ($k$)"는 [[gaussian-integers|가우스 정수]]의 ($k$)이다.

**보조 사실 (A).** *$n$이 양의 정수이고 $x$가 $0 \le x$, $2x \le n$인 정수이면 $4x^2 \le n^2$이다.* $x = 0$이면 $4x^2 = 0 \le n^2$이다(정렬 원리의 진술 앞머리의 계산과 (Z3): $n > 0$이므로 $n \cdot n \ge 0 \cdot n = 0$). $x > 0$이면 $2x > 0$이므로 $2x \le n$에 (Z3)을 $c = 2x$로 쓰면 $(2x)(2x) \le n(2x)$이고, $c = n$으로 쓰면 $(2x)n \le n \cdot n$이다. (Z6)에 의해 $4x^2 = (2x)^2 \le n^2$이다.

**보조 사실 (B).** *$n$이 양의 정수이고 $u$가 정수이면 $u = q_1 n + \rho$이고 $4\rho^2 \le n^2$인 정수 $q_1$, $\rho$가 있다.* [[division-theorem|나눗셈 정리]]에 의해 $u = q n + r$, $0 \le r < n$인 정수 $q$, $r$이 있다. $2r \le n$이면 $q_1 = q$, $\rho = r$로 두고 (A)를 쓴다. $2r > n$이면 $q_1 = q + 1$, $\rho = r - n$으로 둔다. $u = qn + r = (q + 1)n + (r - n)$이다. $s = n - r$로 두면 $r < n$이므로 (Z7)에 의해 $s > 0$이고, $n < 2r$이므로 (Z7)에 의해 $2s = 2n - 2r < 2n - n = n$이다. (A)에 의해 $4s^2 \le n^2$이고, $\rho = -s$이므로 $\rho^2 = (-s)^2 = s^2$이어서 $4\rho^2 \le n^2$이다.

**보조 사실 (C).** *$n$이 양의 정수이고 $x$, $y$가 정수이며 $nx \le ny$이면 $x \le y$이다.* $y < x$라 하자. (Z1)에 의해 $y + 1 \le x$이고, (Z3)에 의해 $n(y + 1) \le nx$이다. (Z7)과 $0 < n$에 의해 $ny < ny + n = n(y + 1)$이므로 (Z6)에 의해 $ny < nx$이다. 이것과 $nx \le ny$는 (L1)에 의해 동시에 성립하지 않는다. (Z5)에 의해 $x \le y$이다.

**1.** $\beta \ne 0$이므로 노름의 (3)에 의해 $n = N(\beta) \ge 1$이고, $n$은 양의 정수이다. 가우스 정수의 (4)에 의해 $\overline{\beta} \in \mathbb{Z}[i]$이고, 가우스 정수의 (2)에 의해 $\alpha\overline{\beta} \in \mathbb{Z}[i]$이므로, 가우스 정수의 (3)에 의해 $\alpha\overline{\beta} = u + vi$인 정수 $u$, $v$가 있다. (B)를 $u$와 $v$에 쓰면
$$
\begin{aligned}
u &= q_1 n + \rho_1, & 4\rho_1^2 &\le n^2, \\
v &= q_2 n + \rho_2, & 4\rho_2^2 &\le n^2
\end{aligned}
$$
인 정수 $q_1$, $q_2$, $\rho_1$, $\rho_2$가 있다. $q = q_1 + q_2 i$, $r = \alpha - \beta q$로 두면 $q, r \in \mathbb{Z}[i]$이고 $\alpha = \beta q + r$이다.

노름의 (1)에 의해 $\beta\overline{\beta} = \iota(n)$이다. 가우스 정수의 (5)에 의해 $\iota(n) = n + 0i$이고, 가우스 정수의 (1)에 의해 $\iota(n) q = (nq_1 - 0 \cdot q_2) + (nq_2 + 0 \cdot q_1)i = nq_1 + nq_2 i$이다. $\mathbb{Z}[i]$는 가환환이므로
$$
\begin{aligned}
r\overline{\beta}
&= \alpha\overline{\beta} - (\beta\overline{\beta}) q \\
&= (u + vi) - (nq_1 + nq_2 i) \\
&= (u - nq_1) + (v - nq_2)i \\
&= \rho_1 + \rho_2 i
\end{aligned}
$$
이다(가우스 정수의 (1)의 뺄셈 공식). 노름의 (2)에 의해 $N(r)N(\overline{\beta}) = N(r\overline{\beta}) = \rho_1^2 + \rho_2^2$이고 $N(\overline{\beta}) = N(\beta) = n$이다. 따라서 (Z7)을 두 번 쓰면
$$
\begin{aligned}
n \cdot (4N(r)) &= 4\rho_1^2 + 4\rho_2^2 \\
&\le n^2 + n^2 = n \cdot (2n)
\end{aligned}
$$
이고, (C)에 의해 $4N(r) \le 2n$이다. $2 \cdot (2N(r)) \le 2 \cdot n$에 (C)를 $2$로 쓰면 $2N(r) \le n = N(\beta)$이다.

$r \ne 0$이면 노름의 (3)에 의해 $N(r) \ge 1 > 0$이므로 (Z7)에 의해 $N(r) = N(r) + 0 < N(r) + N(r) = 2N(r)$이고, (Z6)에 의해 $N(r) < N(\beta)$이다.

**2.** 노름의 (3)에 의해 $0$이 아닌 가우스 정수의 노름은 $0$ 이상인 정수이므로 진술의 함수가 정해진다. (i): $\alpha \ne 0$, $\beta \ne 0$이면 노름의 (3)에 의해 $N(\alpha) \ge 1 > 0$이고 $N(\beta) \ge 1$이다. 가우스 정수의 (2)에 의해 $\mathbb{Z}[i]$는 정역이므로 $\alpha\beta \ne 0$이고, 노름의 (2)에 의해 $N(\alpha\beta) = N(\alpha)N(\beta)$이다. $1 \le N(\beta)$에 (Z3)을 $c = N(\alpha)$로 쓰면 $N(\alpha) = 1 \cdot N(\alpha) \le N(\beta)N(\alpha) = N(\alpha\beta)$이다. (ii)는 (1)이다. 두 조건이 [[euclidean-domain|유클리드 정역]]의 유클리드 함수의 조건 (i), (ii)이고, 가우스 정수의 (2)에 의해 $\mathbb{Z}[i]$는 정역이므로 $\mathbb{Z}[i]$는 유클리드 정역이다.

**3.** (2)와 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3), (4)에 의해 $\mathbb{Z}[i]$는 주 아이디얼 정역이고, 원소가 기약원인 것은 정확히 소원일 때이다. [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (1), (2)에 의해 $0$이 아니고 가역원이 아닌 가우스 정수는 기약원 분해를 갖고, $\mathbb{Z}[i]$는 유일 인수분해 정역이다.

**4.** (2)의 유클리드 함수에 [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (4)를 쓴다. 그 진술의 $a$, $c$, $d$가 여기의 $\alpha$, $\gamma$, $\delta$이다. $\gamma \mid \alpha$이고 $\alpha \ne 0$이므로 $\gamma \ne 0$이어서 $N(\gamma)$는 유클리드 함수의 값이다. $\blacksquare$
:::

## 예시와 반례

:::example[$23 + 4i$를 $4 + 3i$로 나누기]
$\alpha = 23 + 4i$, $\beta = 4 + 3i$로 둡니다. $n = N(\beta) = 16 + 9 = 25$이고 $\overline{\beta} = 4 - 3i$입니다. [[gaussian-integers|가우스 정수]]의 (1)로
$$
\begin{aligned}
\alpha\overline{\beta}
&= (92 + 12) + (-69 + 16)i \\
&= 104 - 53i
\end{aligned}
$$
입니다. $104 = 4 \cdot 25 + 4$이고 $2 \cdot 4 = 8 \le 25$이므로 $q_1 = 4$, $\rho_1 = 4$입니다. $-53 = (-3) \cdot 25 + 22$이고 $2 \cdot 22 = 44 > 25$이므로 몫에 $1$을 더해 $q_2 = -2$, $\rho_2 = 22 - 25 = -3$입니다. $q = 4 - 2i$이고 $\beta q = (16 + 6) + (-8 + 12)i = 22 + 4i$이므로 $r = \alpha - \beta q = 1$입니다. 확인하면 $r\overline{\beta} = 4 - 3i = \rho_1 + \rho_2 i$이고, $2N(r) = 2 \le 25 = N(\beta)$입니다.
:::

:::counterexample[$8 + 7i$를 $3 + 2i$로 나눌 때 몫의 성분을 내림하면]
$\alpha = 8 + 7i$, $\beta = 3 + 2i$로 둡니다. $N(\beta) = 13$이고 $\alpha\overline{\beta} = (24 + 14) + (-16 + 21)i = 38 + 5i$입니다. 두 성분을 $13$으로 나눈 몫을 정수의 나눗셈 그대로 쓰면 $38 = 2 \cdot 13 + 12$, $5 = 0 \cdot 13 + 5$이므로 $q = 2$이고, $r = \alpha - 2\beta = 2 + 3i$입니다. 그러면 $N(r) = 13 = N(\beta)$여서 $N(r) < N(\beta)$조차 성립하지 않습니다. 증명대로 $2 \cdot 12 = 24 > 13$인 첫째 성분의 몫에 $1$을 더하면 $q = 3$이고 $r = \alpha - 3\beta = -1 + i$이며, $2N(r) = 4 \le 13$입니다. (1)의 증명에서 나머지를 음수 쪽으로 옮기는 단계는 빼면 안 됩니다.
:::

## 확인 질문

:::check[(1)의 $q$, $r$은 하나로 정해지는가?]
아닙니다. (1)의 조건은 $2N(r) \le N(\beta)$이므로, 조건을 만족하는 쌍이 여럿일 수 있습니다. 예를 들어 $\alpha = 1$, $\beta = 1 + i$이면 $N(\beta) = 2$이고, $q = 0$, $r = 1$은 $2N(r) = 2 \le 2$를 만족합니다. $q = -i$, $r = 1 - (1 + i)(-i) = 1 - (1 - i) = i$도 $2N(r) = 2 \le 2$를 만족합니다. 정수의 나눗셈 정리에서처럼 나머지의 범위로 쌍이 하나로 정해지지는 않습니다.
:::

:::check[예시 '$23 + 4i$를 $4 + 3i$로 나누기'에서 $q = 5 - 2i$로 잡으면 (2)의 (ii)는 성립하는가? (1)의 어림은?]
(2)의 (ii)는 성립하지만 (1)의 어림은 성립하지 않습니다. $\beta q = (4 + 3i)(5 - 2i) = (20 + 6) + (-8 + 15)i = 26 + 7i$이므로 $r = (23 + 4i) - (26 + 7i) = -3 - 3i$이고 $N(r) = 18 < 25$입니다. 그러나 $2N(r) = 36 > 25$입니다. 유클리드 함수의 조건만 맞추려면 몫이 가장 가까운 교차점일 필요는 없습니다.
:::
