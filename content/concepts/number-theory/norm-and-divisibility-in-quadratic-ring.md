---
title: 노름과 나누어떨어짐
title_en: Norm and Divisibility in the Ring of Integers of a Quadratic Field
aliases: [노름과 약수, 노름으로 보는 기약원, 유리 소수의 기약성, norm and divisibility, norm criterion for irreducibility]
kind: proposition
field: number-theory
msc: ["11R11", "13F15"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 에서 α 가 β 를 나누면 노름도 나누고, 연관원의 노름은 부호만 다르다. 0 이 아닌 원소의 노름의 절댓값은 1 이상이고 1 인 것은 가역원뿐이며, 가역원이 아닌 인수를 떼어 내면 노름의 절댓값이 줄어든다. 노름의 절댓값이 소수이면 기약원이고, 유리 소수 p 를 옮긴 ι(p) 가 기약원인 것은 노름이 ±p 인 원소가 없을 때이다.
requires: [divisibility, prime-number, prime-power-divisors, absolute-value, order-properties-of-reals, field, polynomial-ring, divisibility-in-integral-domains, complex-field, squarefree-integer-for-quadratic-fields, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, units-of-quadratic-integer-ring]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, th_quad_ring_irr_fact 의 증명 source/s_ring_integers.ptx:537–556; eg_quad_ring_UFD 의 풀이 (2) :595–602"
    checked: original
    note: "th_quad_ring_irr_fact 의 증명은 α = βγ 에서 노름의 절댓값을 곱하고 노름의 절댓값이 1 인 원소가 가역원이라는 것(prop_quad_ring_units)을 써서, 인수가 둘 다 가역원이 아니면 두 노름의 절댓값이 |N_K(α)| 보다 작다는 것을 쓴다. 이 항목의 (4)의 (i)가 그 사실이다. eg_quad_ring_UFD 의 풀이 (2)는 ℤ[√−5] 에 노름이 2 나 3 인 원소가 없다는 것으로 2 가 기약원임을 보인다. 이 항목의 (4)를 쓰는 같은 길이다."
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Example 18.10 (p.229); 18.4절 Exercises, 연습문제 2 (p.235)"
    checked: original
    note: "Example 18.10 은 ℤ[√3 i] 에서 ν(a + b√3 i) = a² + 3b² 가 곱을 곱으로 보낸다는 것과 ν(z) = 1 인 원소가 가역원이라는 것으로, 2 를 가역원이 아닌 두 원소의 곱으로 쓰면 두 인수의 ν 가 2 여야 하는데 그런 원소가 없으므로 2 가 기약원이라고 보인다. 이 항목의 (4)를 쓰는 기약성 판정과 같은 길이고, 이 항목은 그것을 𝒪_d 의 노름 Nm_d 로 진술했다. 연습문제 2 는 ℤ[i] 에서 5, 1 + 3i, 6 + 8i, 2 를 기약원의 곱으로 나타내게 한다. 반례 '노름이 같은 2 + i 와 2 − i' 의 두 원소는 5 의 분해에 나오는 기약원이다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Example 3.1.13, p.47"
    checked: original
    note: "Example 3.1.13 은 ℚ(√−6) 의 정수환 ℤ[√−6] 에서 c² + 6d² = 2 의 정수해가 없으므로 노름이 2 인 원소가 없고, 그래서 √−6 이 기약원이라고 보인다. 노름이 6 인 원소의 인수의 노름이 2 와 3 이어야 한다는 데서 출발하는, 이 항목의 (4)를 쓰는 판정과 같은 길이다. 같은 예는 이 항목이 노름이 맞지 않으면 연관원이 아니라고 하는 (2)도 쓴다('√−6 is not a unit times 2 or times 3, since again the norms would not match up')."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Unique factorization works 절의 각주 alg-NT/dedekind.tex:334–342"
    checked: original
    note: "334–342행의 각주는 '두 더 작은 정수의 곱이 아니다'라는 정의는 기약원의 정의이고 소수의 올바른 정의는 p | bc 이면 p | b 이거나 p | c 라는 것이며, ℤ 에서는 둘이 같다고 적는다. 이 항목은 기약원과 소원을 환론 2 의 뜻으로 쓰고, (8)은 유리 소수 p 를 옮긴 ι(p) 가 𝒪_d 에서 기약원이 아닐 수 있다는 것을 노름으로 판정한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 환 $\mathcal{O}_d$에서의 나누어떨어짐 $\alpha \mid \beta$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 연관원, 기약원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 정수 사이의 $m \mid n$은 [[divisibility|나누어떨어짐]]의 것이고, 소수는 [[prime-number|소수]]의 것이다. 유리수 $q$의 절댓값 $|q|$는 $q$를 실수로 본 [[absolute-value|절댓값]]이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

다음이 성립한다. 아래에서 $\alpha, \beta, \gamma, \delta \in \mathcal{O}_d$이다.

1. (나누면 노름도 나눈다) $\mathcal{O}_d$에서 $\alpha \mid \beta$이면 정수 사이에서 $\operatorname{Nm}_d(\alpha) \mid \operatorname{Nm}_d(\beta)$이다.
2. (연관원의 노름) $\alpha$와 $\beta$가 연관원이면 $\operatorname{Nm}_d(\beta)$는 $\operatorname{Nm}_d(\alpha)$이거나 $-\operatorname{Nm}_d(\alpha)$이고, 따라서 $|\operatorname{Nm}_d(\alpha)| = |\operatorname{Nm}_d(\beta)|$이다.
3. (노름의 절댓값) $\alpha \ne 0$이면 $|\operatorname{Nm}_d(\alpha)|$는 자연수이고, $|\operatorname{Nm}_d(\alpha)| = 1$인 것은 정확히 $\alpha \in \mathcal{O}_d^{\times}$일 때이다. 따라서 $0$이 아니고 가역원이 아닌 $\alpha$에서는 $|\operatorname{Nm}_d(\alpha)| \ge 2$이다.
4. (인수의 노름) $\alpha \ne 0$이라 하자.
   - (i) $\alpha = \gamma\delta$이면 $|\operatorname{Nm}_d(\gamma)| \le |\operatorname{Nm}_d(\alpha)|$이다. 이때 $\delta$가 가역원이 아니면 $|\operatorname{Nm}_d(\gamma)| < |\operatorname{Nm}_d(\alpha)|$이다.
   - (ii) $\gamma \mid \alpha$이고 $|\operatorname{Nm}_d(\gamma)| = |\operatorname{Nm}_d(\alpha)|$이면 $\gamma$와 $\alpha$는 연관원이다.
   - (iii) $\gamma \mid \alpha$이고 $\gamma$와 $\alpha$가 연관원이 아니면 $|\operatorname{Nm}_d(\gamma)| < |\operatorname{Nm}_d(\alpha)|$이다.
5. (노름이 소수이면 기약원) $|\operatorname{Nm}_d(\alpha)|$가 소수이면 $\alpha$는 $\mathcal{O}_d$의 기약원이다.
6. (노름은 배수) $\alpha \mid \iota(\operatorname{Nm}_d(\alpha))$이다. 곧 $\iota(\operatorname{Nm}_d(\alpha)) = \alpha\,\sigma_d(\alpha)$이고 $\sigma_d(\alpha) \in \mathcal{O}_d$이다.
7. (정수끼리의 나누어떨어짐) 정수 $m$, $n$에 대하여 $\mathcal{O}_d$에서 $\iota(m) \mid \iota(n)$인 것은 정확히 정수 사이에서 $m \mid n$일 때이다. 특히 $\iota(m) \in \mathcal{O}_d^{\times}$인 것은 정확히 $m = 1$이거나 $m = -1$일 때이다.
8. (유리 소수) $p$가 소수라 하자.
   - (i) $\iota(p)$는 $0$이 아니고 가역원이 아니며 $\operatorname{Nm}_d(\iota(p)) = p^2$이다.
   - (ii) $\iota(p)$가 $\mathcal{O}_d$의 기약원인 것은 정확히 $\operatorname{Nm}_d(\pi) = p$이거나 $\operatorname{Nm}_d(\pi) = -p$인 $\pi \in \mathcal{O}_d$가 없을 때이다.
   - (iii) $\pi \in \mathcal{O}_d$의 노름이 $p$이거나 $-p$이면 $\pi$와 $\sigma_d(\pi)$는 기약원이고, $e = \operatorname{Nm}_d(\pi)\,p^{-1}$로 두면 $e$는 $1$이거나 $-1$이며
     $$
     \iota(p) = \iota(e)\,\pi\,\sigma_d(\pi)
     $$
     이다.
9. (몫으로 보는 판정) $\alpha \ne 0$이면, $\alpha \mid \beta$인 것은 정확히 $\mathbb{C}$에서의 몫 $\beta\alpha^{-1}$이 $\mathcal{O}_d$에 속할 때이다. $\alpha \ne 0$, $\beta \ne 0$이고 $|\operatorname{Nm}_d(\alpha)| = |\operatorname{Nm}_d(\beta)|$이면, $\alpha$와 $\beta$가 연관원인 것은 정확히 $\beta\alpha^{-1} \in \mathcal{O}_d$일 때이다.
:::

:::english
Let $d \ne 1$ be squarefree and $\alpha, \beta, \gamma, \delta \in \mathcal{O}_d$.

1. If $\alpha \mid \beta$ in $\mathcal{O}_d$, then $\operatorname{Nm}_d(\alpha) \mid \operatorname{Nm}_d(\beta)$ in $\mathbb{Z}$.
2. Associates have norms equal up to sign.
3. For $\alpha \ne 0$, $|\operatorname{Nm}_d(\alpha)|$ is a positive integer, equal to $1$ exactly when $\alpha$ is a unit.
4. If $\alpha = \gamma\delta \ne 0$, then $|\operatorname{Nm}_d(\gamma)| \le |\operatorname{Nm}_d(\alpha)|$, with strict inequality when $\delta$ is not a unit. A divisor of $\alpha$ with the same absolute norm is an associate of $\alpha$.
5. If $|\operatorname{Nm}_d(\alpha)|$ is a prime number, $\alpha$ is irreducible.
6. $\alpha$ divides $\operatorname{Nm}_d(\alpha) = \alpha\,\sigma_d(\alpha)$.
7. For integers $m$, $n$: $m \mid n$ in $\mathcal{O}_d$ iff $m \mid n$ in $\mathbb{Z}$.
8. For a prime $p$, the element $p$ is irreducible in $\mathcal{O}_d$ iff no element has norm $\pm p$; if $\operatorname{Nm}_d(\pi) = \pm p$, then $\pi$ and $\sigma_d(\pi)$ are irreducible and $p = \pm \pi\,\sigma_d(\pi)$.
9. For $\alpha \ne 0$: $\alpha \mid \beta$ iff $\beta/\alpha \in \mathcal{O}_d$; if moreover $\beta \ne 0$ and the absolute norms agree, $\alpha$ and $\beta$ are associates iff $\beta/\alpha \in \mathcal{O}_d$.
:::

## 직관

노름은 $\mathcal{O}_d$의 곱셈을 정수의 곱셈으로 옮기는 함수입니다. 그래서 $\mathcal{O}_d$에서 나누어떨어지는지를 묻기 전에 정수 사이의 질문으로 먼저 걸러 낼 수 있습니다. 노름이 나누지 않으면 원소도 나누지 않고, 노름의 절댓값이 같지 않으면 연관원이 아닙니다.

특히 기약원인지를 따질 때 쓸모가 있습니다. $\alpha$를 가역원이 아닌 두 원소의 곱으로 쓰면 두 인수의 노름의 절댓값은 모두 $2$ 이상이고 곱이 $|\operatorname{Nm}_d(\alpha)|$이므로, $|\operatorname{Nm}_d(\alpha)|$의 $1$도 자기 자신도 아닌 약수가 노름의 절댓값으로 나타나야 합니다. 노름의 절댓값이 소수이면 그런 약수가 없으므로 기약원이고, 유리 소수 $p$에서는 $p^2$의 그런 약수가 $p$뿐이므로 노름이 $\pm p$인 원소가 있는지만 보면 됩니다.

거꾸로 가는 것은 일반적으로 성립하지 않습니다. 노름이 $\operatorname{Nm}_d(\beta)$를 나누어도 $\alpha$가 $\beta$를 나누지 않을 수 있고, 노름의 절댓값이 소수가 아닌 기약원도 있습니다(아래 반례).

## 증명

:::idea
모두 노름의 곱셈성, 정수환의 원소의 노름이 정수라는 것, 노름이 $\pm 1$인 것이 가역원이라는 것에서 나온다. (8)의 (ii)는 $p^2$의 양의 약수가 $1$, $p$, $p^2$뿐이라는 것을 쓴다.
:::

:::proof
**쓰는 사실.** 노름의 곱셈성 $\operatorname{Nm}_d(\gamma\delta) = \operatorname{Nm}_d(\gamma)\operatorname{Nm}_d(\delta)$는 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (i)이고, $\mathcal{O}_d$의 원소의 노름이 정수라는 것은 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (4)이다. 실수 $x$, $y$에 대하여 $|xy| = |x|\,|y|$는 [[absolute-value|절댓값]]의 (4)이다. 정수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수의 부등식으로 읽는다.

**(1)** $\beta = \alpha\gamma$인 $\gamma \in \mathcal{O}_d$가 있다. $\operatorname{Nm}_d(\beta) = \operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\gamma)$이고 $\operatorname{Nm}_d(\gamma)$는 정수이므로 [[divisibility|나누어떨어짐]]의 정의에 의해 $\operatorname{Nm}_d(\alpha) \mid \operatorname{Nm}_d(\beta)$이다.

**(2)** $\beta = u\alpha$인 $u \in \mathcal{O}_d^{\times}$가 있다. [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (1)에 의해 $\operatorname{Nm}_d(u)$는 $1$이거나 $-1$이므로 $\operatorname{Nm}_d(\beta) = \operatorname{Nm}_d(u)\operatorname{Nm}_d(\alpha)$는 $\operatorname{Nm}_d(\alpha)$이거나 $-\operatorname{Nm}_d(\alpha)$이다. 절댓값의 (3)에 의해 두 절댓값은 같다.

**(3)** $\alpha \ne 0$이면 노름과 대각합의 (2)의 (ii)에 의해 $\operatorname{Nm}_d(\alpha) \ne 0$이고, 이것은 정수이므로 절댓값의 (1), (2)에 의해 $|\operatorname{Nm}_d(\alpha)|$는 $0$보다 큰 정수, 곧 자연수이다. 절댓값의 (1)에 의해 정수 $n$에 대하여 $|n| = 1$인 것은 정확히 $n$이 $1$이거나 $-1$일 때이므로, 정수환의 가역원의 (1)에 의해 $|\operatorname{Nm}_d(\alpha)| = 1$인 것은 정확히 $\alpha \in \mathcal{O}_d^{\times}$일 때이다. 마지막 문장은 [[prime-number|소수]]의 (Z1)에 의해 $1$이 아닌 자연수가 $2$ 이상이라는 것이다.

**(4)** (i) $\alpha = \gamma\delta \ne 0$이므로 $\gamma \ne 0$, $\delta \ne 0$이다. $a = |\operatorname{Nm}_d(\alpha)|$, $c = |\operatorname{Nm}_d(\gamma)|$, $e = |\operatorname{Nm}_d(\delta)|$로 두면 $a = ce$이고, (3)에 의해 $c \ge 1$, $e \ge 1$이다. 따라서 $c = c \cdot 1 \le ce = a$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)). $\delta$가 가역원이 아니면 (3)에 의해 $e \ge 2$이므로 $c < 2c \le ce = a$이다(같은 성질의 (4)의 (i), (iii)과 $0 < c$).

(ii) $\alpha = \gamma\delta$인 $\delta \in \mathcal{O}_d$가 있다. $\delta$가 가역원이 아니면 (i)에 의해 $|\operatorname{Nm}_d(\gamma)| < |\operatorname{Nm}_d(\alpha)|$가 되어 가정과 어긋난다. 따라서 $\delta \in \mathcal{O}_d^{\times}$이고 $\alpha = \delta\gamma$이므로 $\alpha$와 $\gamma$는 연관원이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 연관원은 대칭이다.

(iii) $\alpha = \gamma\delta$인 $\delta$가 있다. $\delta$가 가역원이면 $\alpha$와 $\gamma$가 연관원이 되므로 $\delta$는 가역원이 아니고, (i)에 의해 결론이 나온다.

**(5)** $p = |\operatorname{Nm}_d(\alpha)|$가 소수라 하자. $p \ne 0$이므로 노름과 대각합의 (2)의 (ii)에 의해 $\alpha \ne 0$이고, $p \ne 1$이므로 (3)에 의해 $\alpha$는 가역원이 아니다. $\alpha = \gamma\delta$라 하자. $c = |\operatorname{Nm}_d(\gamma)|$, $e = |\operatorname{Nm}_d(\delta)|$는 (3)에 의해 자연수이고 $p = ce$이므로 $c$는 $p$의 양의 약수이다. 소수의 정의에 의해 $c$는 $1$이거나 $p$이다. $c = 1$이면 (3)에 의해 $\gamma$가 가역원이다. $c = p$이면 $p = pe$에서 $e = 1$이고 $\delta$가 가역원이다. 따라서 정역의 나누어떨어짐과 기약원의 정의에 의해 $\alpha$는 기약원이다.

**(6)** 정수환의 (5)이다. $\sigma_d(\alpha) \in \mathcal{O}_d$이므로 $\alpha \mid \iota(\operatorname{Nm}_d(\alpha))$이다.

**(7)** $m \mid n$이면 $n = mc$인 정수 $c$가 있고, [[complex-field|복소수체]]의 (2)에 의해 $\iota(n) = \iota(m)\iota(c)$이며 정수환의 (2)에 의해 $\iota(c) \in \mathcal{O}_d$이다. 따라서 $\iota(m) \mid \iota(n)$이다.

거꾸로 $\iota(n) = \iota(m)\gamma$인 $\gamma \in \mathcal{O}_d$가 있다고 하자. $m = 0$이면 $\iota(n) = 0$이므로 복소수체의 (2)에 의해 $n = 0$이고 $0 \mid 0$이다. $m \ne 0$이면 $\iota(m) \ne 0$이고, 체 $\mathbb{C}$에서 $\gamma = \iota(n)\iota(m)^{-1} = \iota(n m^{-1})$이다(복소수체의 (2)의 (i)). $nm^{-1}$은 유리수이므로 $\gamma \in \mathcal{O}_d \cap \iota(\mathbb{Q})$이고, 정수환의 (2)에 의해 $\gamma = \iota(c)$인 정수 $c$가 있다. $\iota$는 단사이므로 $n = mc$이고 $m \mid n$이다.

마지막 문장: [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $\iota(m)$이 가역원인 것은 정확히 $\iota(m) \mid 1 = \iota(1)$일 때이고, 방금 보인 것에 의해 정확히 $m \mid 1$일 때이며, 같은 항목의 (9)의 (i), (ii)와 (3)에 의해 이것은 $m$이 $1$이거나 $-1$일 때이다.

**(8)** (i) 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\iota(p)) = p^2$이다. $p^2 \ne 0$이고 $p^2 \ne 1$이므로($p \ge 2$이고 $p^2 \ge 4$), 노름과 대각합의 (2)의 (ii)와 (3)에 의해 $\iota(p)$는 $0$이 아니고 가역원이 아니다.

(iii) $\operatorname{Nm}_d(\pi) = \pm p$라 하자. $|\operatorname{Nm}_d(\pi)| = p$는 소수이므로 (5)에 의해 $\pi$는 기약원이고, 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\sigma_d(\pi)) = \operatorname{Nm}_d(\pi)$이며 $\sigma_d(\pi) \in \mathcal{O}_d$(정수환의 (3))이므로 $\sigma_d(\pi)$도 기약원이다. $e = \operatorname{Nm}_d(\pi)p^{-1}$은 $1$이거나 $-1$이고 $e\operatorname{Nm}_d(\pi) = e^2 p = p$이다. (6)과 복소수체의 (2)에 의해 $\iota(e)\,\pi\,\sigma_d(\pi) = \iota(e)\,\iota(\operatorname{Nm}_d(\pi)) = \iota(p)$이다.

(ii) 노름이 $\pm p$인 $\pi$가 있으면 (iii)에 의해 $\iota(p) = (\iota(e)\pi)\,\sigma_d(\pi)$이다. $\iota(e)\pi$와 $\sigma_d(\pi)$는 노름의 절댓값이 $p \ne 1$이므로 (3)에 의해 가역원이 아니고, 따라서 $\iota(p)$는 기약원이 아니다.

거꾸로 노름이 $\pm p$인 원소가 없다고 하자. (i)에 의해 $\iota(p)$는 $0$도 가역원도 아니다. $\iota(p) = \gamma\delta$이고 $\gamma$, $\delta$가 둘 다 가역원이 아니라고 하자. $c = |\operatorname{Nm}_d(\gamma)|$, $e = |\operatorname{Nm}_d(\delta)|$는 (3)에 의해 $2$ 이상인 자연수이고 $ce = p^2$이다. 따라서 $c$는 $p^2$의 양의 약수이고, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (3)에 의해 $c$는 $p^0 = 1$, $p^1 = p$, $p^2$ 가운데 하나이다. $c \ne 1$이고, $c = p^2$이면 $e = 1$이 되므로, $c = p$이다. 곧 $\operatorname{Nm}_d(\gamma) = \pm p$이어서 가정과 어긋난다. 따라서 $\gamma$나 $\delta$는 가역원이고, $\iota(p)$는 기약원이다.

**(9)** $\alpha \ne 0$이면 체 $\mathbb{C}$에서 $\beta = \alpha\gamma$인 것은 정확히 $\gamma = \beta\alpha^{-1}$일 때이므로([[field|가역원과 체]]의 (5)), $\beta = \alpha\gamma$인 $\gamma \in \mathcal{O}_d$가 있는 것은 정확히 $\beta\alpha^{-1} \in \mathcal{O}_d$일 때이다.

$\alpha$, $\beta$가 $0$이 아니고 노름의 절댓값이 같다고 하자. 연관원이면 정역의 나누어떨어짐과 기약원의 (2)에 의해 $\alpha \mid \beta$이므로 $\beta\alpha^{-1} \in \mathcal{O}_d$이다. 거꾸로 $\beta\alpha^{-1} \in \mathcal{O}_d$이면 $\alpha \mid \beta$이고, (4)의 (ii)에서 $\gamma$를 $\alpha$로, $\alpha$를 $\beta$로 두면 $\alpha$와 $\beta$는 연관원이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 의 연관원 1 + 3√2 와 7 + 4√2]
$d = 2$에서 $1 + \sqrt{2}$의 노름은 $1 - 2 = -1$이므로 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (1)에 의해 가역원입니다. $(1 + 3\sqrt{2})(1 + \sqrt{2}) = 7 + 4\sqrt{2}$이므로 $1 + 3\sqrt{2}$와 $7 + 4\sqrt{2}$는 연관원입니다. 노름은 각각 $1 - 18 = -17$과 $49 - 32 = 17$이어서 부호가 다릅니다. (2)는 노름의 절댓값이 같다는 것까지만 말합니다. $17$은 소수이므로 (5)에 의해 둘 다 기약원입니다.
:::

:::counterexample[d = −1 에서 노름이 9 인 기약원 3]
$d = -1$이면 $\operatorname{Nm}_{-1}(\iota(3)) = 9$는 소수가 아닙니다. 그러나 $a^2 + b^2 = 3$인 정수 $a$, $b$는 없으므로($a^2$, $b^2$은 $0$, $1$이거나 $4$ 이상) 노름이 $\pm 3$인 가우스 정수가 없고, (8)의 (ii)에 의해 $\iota(3)$은 $\mathcal{O}_{-1}$의 기약원입니다. (5)의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[노름이 같은 2 + i 와 2 − i]
$d = -1$에서 $2 + i$와 $2 - i$의 노름은 둘 다 $5$입니다. 그러나 몫은
$$
\frac{2 - i}{2 + i} = \frac{(2 - i)^2}{5} = \frac{3}{5} - \frac{4}{5}i
$$
이고 그 대각합 $\frac{6}{5}$이 정수가 아니므로 $\mathcal{O}_{-1}$에 들지 않습니다. (9)에 의해 $2 + i$는 $2 - i$를 나누지 않고, 둘은 연관원이 아닙니다. 노름이 같다고 연관원인 것은 아니며, 노름이 나누어떨어진다고 원소가 나누어떨어지는 것도 아닙니다((1)의 거꾸로).
:::

## 확인 질문

:::check[$d = 3$에서 $\iota(2)$는 기약원인가?]
아닙니다. $1 + \sqrt{3}$의 노름은 $1 - 3 = -2$이므로 (8)의 (ii)에 의해 $\iota(2)$는 기약원이 아닙니다. (8)의 (iii)에서 $e = -1$이고, 실제로 $-(1 + \sqrt{3})(1 - \sqrt{3}) = -(1 - 3) = 2$입니다.
:::

:::check[$\alpha \mid \beta$이고 $\beta \mid \alpha$이면 $\alpha$와 $\beta$의 노름은 같은가?]
절댓값만 같습니다. 정역에서 이 조건은 연관원이라는 것과 같고([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)), (2)에 의해 노름은 같거나 부호만 다릅니다. 위의 예시 'd = 2 의 연관원 1 + 3√2 와 7 + 4√2' 처럼 부호가 다를 수 있습니다.
:::
