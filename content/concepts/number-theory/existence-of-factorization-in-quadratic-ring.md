---
title: 기약원 분해의 존재
title_en: Existence of Factorizations into Irreducibles in a Quadratic Ring of Integers
aliases: [정수환의 기약원 분해, 노름에 대한 귀납, 기약원 인수의 존재, existence of irreducible factorization, factorization in quadratic rings]
kind: theorem
field: number-theory
msc: ["11R11", "13F15"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 에서 0 이 아니고 가역원이 아닌 모든 원소는 기약원 분해를 갖는다. 증명은 노름의 절댓값에 대한 강한 귀납이고, 가역원이 아닌 인수를 떼면 노름의 절댓값이 줄어든다는 것을 쓴다. 따라서 𝒪_d 가 유일 인수분해 정역인 것은 정확히 모든 기약원이 소원일 때이고, 0 도 가역원도 아닌 원소는 늘 기약원 인수를 갖는다.
requires: [strong-induction, prime-number, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, squarefree-integer-for-quadratic-fields, ring-of-integers-of-quadratic-field, units-of-quadratic-integer-ring, norm-and-divisibility-in-quadratic-ring]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, th_quad_ring_irr_fact source/s_ring_integers.ptx:530–557, 그 앞 문단 :527–529; th_norm_euc :497–526"
    checked: original
    note: "th_quad_ring_irr_fact 는 0 이 아니고 가역원이 아닌 O_K 의 모든 원소가 기약원들의 곱이라고 진술하고, |N_K(α)| 에 대한 강한 귀납으로 증명한다. 이 항목의 (1)과 같은 진술, 같은 길이다. 출처의 귀납의 바탕은 {|N_K(α)|} − {1} 의 가장 작은 원소 n₀ 이고 이 항목은 2 에서 시작한다. 바로 앞 문단(527–529행)은 이 환들이 모두 UFD 는 아니지만 모두 기약원 분해를 갖는다고 적는다. 같은 문단은 'the factorization property described in (4) of th_norm_euc' 라고 적는데, th_norm_euc 의 목록(502–518행)은 (1)–(3)의 셋이고 분해의 존재와 유일성은 (3)이다. 같은 문단의 'norm-equivalent' 는 앞 문장들에 비추어 norm-Euclidean 의 뜻이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Unique factorization works 절의 Remark [Comparison between Dedekind domain and UFD] alg-NT/dedekind.tex:294–302"
    checked: original
    note: "294–302행의 remark 는 정역에서 소원과 기약원이 같으면 원소의 분해가 유일하다고 적고, 뇌터 조건은 소인수를 계속 떼어 내는 일이 유한 번에 끝나게 하는 것이라고 적는다. 이 항목은 그 '유한 번에 끝난다'를 노름의 절댓값에 대한 귀납으로 보이고((1)), 유일성 쪽은 환론 2 의 판정을 인용해 (2)로 진술했다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
정수환 $\mathcal{O}_d$와 $\operatorname{Nm}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 연관원, 기약원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, 기약원의 열, 기약원 분해와 그 길이, "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이며, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. 원소의 열의 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 정역이다.

다음이 성립한다.

1. (분해가 있다) $0$이 아니고 가역원이 아닌 모든 $\alpha \in \mathcal{O}_d$는 $\mathcal{O}_d$에서 기약원 분해를 갖는다.
2. (유일 인수분해 정역의 판정) $\mathcal{O}_d$가 유일 인수분해 정역인 것은 정확히 $\mathcal{O}_d$의 모든 기약원이 소원일 때이다.
3. (기약원 인수) $0$이 아니고 가역원이 아닌 모든 $\alpha \in \mathcal{O}_d$에 대하여 $\pi \mid \alpha$인 $\mathcal{O}_d$의 기약원 $\pi$가 있다.
:::

:::english
Let $d \ne 1$ be squarefree.

1. Every nonzero nonunit of $\mathcal{O}_d$ has a factorization into irreducibles.
2. Hence $\mathcal{O}_d$ is a unique factorization domain if and only if every irreducible element of $\mathcal{O}_d$ is prime.
3. Every nonzero nonunit of $\mathcal{O}_d$ is divisible by some irreducible element.
:::

## 직관

정수를 소수로 쪼갤 때 쪼갤수록 수가 작아지므로 언젠가 멈춥니다. $\mathcal{O}_d$의 원소에는 크기가 없지만 노름의 절댓값이 그 노릇을 합니다. 가역원이 아닌 두 원소의 곱으로 쓰면 두 인수의 노름의 절댓값은 원래 것보다 작은 자연수이므로, 쪼개기를 거듭해도 무한히 이어질 수 없습니다.

이것은 분해가 **있다**는 것만 말합니다. 분해가 하나뿐인지는 다른 문제이고, 환론 2 의 판정에 의해 그것은 기약원이 모두 소원인지와 같습니다. 그래서 정수환이 유일 인수분해 정역인지 물을 때는 기약원이 소원인지만 보면 됩니다. 일반적인 주 아이디얼 정역에서는 분해의 존재부터 따로 보여야 하지만, 정수환에서는 노름 덕분에 그 부분이 공짜입니다.

## 증명

:::idea
(1)은 $|\operatorname{Nm}_d(\alpha)|$에 대한 강한 귀납이다. 기약원이면 길이 $1$인 열이 분해이고, 아니면 가역원이 아닌 두 인수로 쪼개어 둘의 분해를 이어 붙인다. (2)는 (1)과 환론 2 의 판정, (3)은 (1)의 분해의 마지막 항이다.
:::

:::proof
**(1)** 자연수 $n \ge 2$마다 명제 $R_n$을 "$|\operatorname{Nm}_d(\alpha)| = n$인 $\mathcal{O}_d$의 모든 원소 $\alpha$가 기약원 분해를 갖는다"로 둔다. [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (3)에 의해 $0$이 아니고 가역원이 아닌 $\alpha$의 $|\operatorname{Nm}_d(\alpha)|$는 $2$ 이상인 자연수이고, 거꾸로 $|\operatorname{Nm}_d(\alpha)| \ge 2$이면 $\alpha$는 $0$이 아니고(노름이 $0$이 아니므로) 가역원이 아니다. 따라서 모든 $n \ge 2$에서 $R_n$이 참이면 (1)이 성립한다. [[strong-induction|강한 귀납법]]을 $m = 2$, $r = 0$으로 쓴다.

기초 단계: $|\operatorname{Nm}_d(\alpha)| = 2$이면 $2$는 [[prime-number|소수]]이므로 노름과 나누어떨어짐의 (5)에 의해 $\alpha$는 기약원이고, [[factorization-into-irreducibles|기약원 분해]]의 (5)에 의해 길이 $1$인 열 $\alpha$가 $\alpha$의 기약원 분해이다. 따라서 $R_2$가 참이다.

귀납 단계: $k \ge 2$이고 $R_2, \dots, R_k$가 모두 참이라 하자. $|\operatorname{Nm}_d(\alpha)| = k + 1$이라 하자. 위에서 본 것처럼 $\alpha$는 $0$이 아니고 가역원이 아니다.

- $\alpha$가 기약원이면 기초 단계와 같이 길이 $1$인 열 $\alpha$가 그 기약원 분해이다.
- $\alpha$가 기약원이 아니면, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 기약원의 정의에 의해 $\alpha = \gamma\delta$이고 $\gamma$, $\delta$가 둘 다 가역원이 아닌 $\gamma, \delta \in \mathcal{O}_d$가 있다. $\alpha \ne 0$이므로 $\gamma \ne 0$, $\delta \ne 0$이다. 노름과 나누어떨어짐의 (4)의 (i)에 의해 $|\operatorname{Nm}_d(\gamma)| < k + 1$이고, 같은 곳에서 $\gamma$와 $\delta$의 자리를 바꾸면 $|\operatorname{Nm}_d(\delta)| < k + 1$이다. 같은 항목의 (3)에 의해 두 수는 $2$ 이상이다. 따라서 두 수는 $2$ 이상 $k$ 이하이고([[prime-number|소수]]의 (Z1)), 귀납 가정에 의해 $\gamma$와 $\delta$는 기약원 분해를 갖는다. 기약원 분해의 (4)에 의해 두 분해를 이어 붙인 열은 $\gamma\delta = \alpha$의 기약원 분해이다.

어느 경우든 $R_{k+1}$이 참이다. 따라서 모든 $n \ge 2$에서 $R_n$이 참이다.

**(2)** [[uniqueness-when-irreducibles-are-prime|기약원이 소원이면 분해는 유일하다]]의 (3)에 의해, $\mathcal{O}_d$가 유일 인수분해 정역인 것은 정확히 "$0$이 아니고 가역원이 아닌 모든 원소가 기약원 분해를 갖는다"와 "모든 기약원이 소원이다"가 함께 성립할 때이다. 앞의 것은 (1)에 의해 늘 성립하므로 결론이 나온다.

**(3)** (1)에 의해 $\alpha = \pi_1 \cdots \pi_r$인 기약원의 열 $\pi_1, \dots, \pi_r$($r \ge 1$)이 있다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (2)에 의해 $\alpha = (\pi_1 \cdots \pi_{r-1})\,\pi_r$이므로 $\pi_r \mid \alpha$이고, $\pi_r$은 기약원이다. ($r = 1$이면 $\pi_1 \cdots \pi_{r-1}$은 빈 곱 $1$이다.) $\blacksquare$
:::

## 예시와 반례

:::example[d = −7 에서 8 의 분해]
$d = -7 \equiv 1 \pmod 4$이고 $\frac{1 + \sqrt{-7}}{2}$와 $\frac{1 - \sqrt{-7}}{2}$는 $\mathcal{O}_{-7}$의 원소입니다. 둘의 노름은 모두 $\frac{1 + 7}{4} = 2$이므로 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (5)에 의해 기약원이고, 그 (6)에 의해
$$
\frac{1 + \sqrt{-7}}{2} \cdot \frac{1 - \sqrt{-7}}{2} = \iota(2)
$$
입니다. 따라서 $\iota(8)$은 길이 $6$인 기약원의 열
$$
\begin{aligned}
&\tfrac{1 + \sqrt{-7}}{2}, \tfrac{1 + \sqrt{-7}}{2}, \tfrac{1 + \sqrt{-7}}{2}, \\
&\tfrac{1 - \sqrt{-7}}{2}, \tfrac{1 - \sqrt{-7}}{2}, \tfrac{1 - \sqrt{-7}}{2}
\end{aligned}
$$
의 곱입니다. $\iota(2)$ 자신은 $\mathcal{O}_{-7}$에서 기약원이 아니어서, 정수 $8 = 2 \cdot 2 \cdot 2$를 그대로 옮긴 길이 $3$인 열은 기약원 분해가 아닙니다.
:::

:::counterexample[기약원 분해가 없는 0 과 가역원]
(1)은 $0$과 가역원을 뺍니다. [[factorization-into-irreducibles|기약원 분해]]의 (2)에 의해 기약원의 열의 곱은 $0$도 가역원도 아니므로, $0$과 $\mathcal{O}_d$의 가역원은 어느 $d$에서든 기약원 분해를 갖지 않습니다. 예컨대 $d = -3$의 여섯 가역원이 그렇습니다.
:::

## 확인 질문

:::check[$d = -1$에서 $\iota(2) = (1 + i)(1 - i)$와 $\iota(2) = (-i)(1 + i)(1 + i)$는 다른 분해인가?]
본질적으로 같은 분해입니다. 뒤의 곱은 가역원 $-i$를 곱한 꼴이라 그대로는 기약원의 열의 곱이 아니지만, $-i$를 첫 인수에 곱하면 $(-i)(1 + i) = 1 - i$이므로 기약원 분해 $1 - i, 1 + i$가 됩니다. 두 자리를 바꾸는 전단사 $\sigma$로 짝지으면 각 항이 같은 원소와 짝지어지므로, 이것은 앞의 분해 $1 + i, 1 - i$와 본질적으로 같습니다.
:::

:::check[노름의 절댓값이 $1$인 원소에 (1)을 쓸 수 있는가?]
쓸 수 없습니다. [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (3)에 의해 그런 원소는 가역원이고, (1)은 가역원을 뺍니다. 귀납이 $|\operatorname{Nm}_d(\alpha)| = 2$에서 시작하는 것도 이 때문입니다.
:::
