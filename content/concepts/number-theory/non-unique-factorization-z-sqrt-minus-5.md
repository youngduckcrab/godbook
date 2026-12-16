---
title: ℤ[√−5] 에서 6 의 두 분해
title_en: The Two Factorizations of 6 in ℤ[√−5]
aliases: ["6 = 2·3 = (1+√−5)(1−√−5)", 유일 인수분해가 깨지는 예, 기약원이지만 소원이 아닌 원소, non-unique factorization, "Z[sqrt(-5)] is not a UFD"]
kind: proposition
field: number-theory
msc: ["11R11", "13F15"]
level: undergrad
summary: d = −5 의 정수환 𝒪_{−5} 에서 노름이 2 나 3 인 원소가 없으므로 2, 3, 1 + √−5, 1 − √−5 가 모두 기약원이고 서로 연관원이 아니다. 따라서 6 = 2·3 = (1 + √−5)(1 − √−5) 는 본질적으로 다른 두 기약원 분해이고, 넷 가운데 어느 것도 소원이 아니며, 𝒪_{−5} 는 유일 인수분해 정역도 주 아이디얼 정역도 유클리드 정역도 아니다.
requires: [divisibility, prime-power-divisors, order-properties-of-reals, complex-field, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, principal-ideal-domain, euclidean-domain, euclidean-domain-is-a-pid, units-of-quadratic-integer-ring, norm-and-divisibility-in-quadratic-ring, existence-of-factorization-in-quadratic-ring]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, eg_quad_ring_UFD source/s_ring_integers.ptx:558–616"
    checked: original
    note: "eg_quad_ring_UFD 는 Z[√−5] 에서 (1) 가역원을 구하고, (2) 2, 3, 1 + √5 i, 1 − √5 i 가 서로 연관원이 아닌 기약원임을 보이고, (3) UFD 가 아님을 보이고, (4) 넷 가운데 어느 것도 소원이 아님을 보이라고 한다. 이 항목의 (1), (3), (4), (5), (6)의 앞부분과 같은 내용이다. 해답은 노름이 2 나 3 인 원소가 없다는 것을 'It is easy to see' 라고만 적고(600행), 기약성은 2 에 대해서만 보이고 나머지는 'the same argument' 라고 한다. 해답 (2)의 597행은 'Since O_K = {1, −1}' 이라고 적는데, 앞의 해답 (1)에 비추어 가역원의 군 O_K^* 를 뜻한다."
  - ref: macdonald-modern-algebra
    loc: "Domains 장, Principal Ideal Domains (PIDs) 절의 Principal Ideal Domains 소절, 연습문제 ex-in-zsqrt-5-2-irreducible-but-not-prime main.ptx:12696–12711; Qualifying Exams 부록, May 2017 의 Section II Problem 4 main.ptx:28646–28733, January 2014 의 Section III Problem 7 main.ptx:31072–31129"
    checked: original
    note: "12696행의 연습문제의 제목은 'In Z[√−5], 2 Prime but not Irreducible' 이고 본문(12699행)은 '2 is irreducible but not prime' 이다. 제목과 본문이 거꾸로 되어 있고, 해답은 본문대로 2 가 소원이 아님을 1 ± √−5 의 노름 6 과 4 를 비교해 보인다. 이 항목의 (5)에서 ι(2) 에 대한 부분과 같은 내용이다. 두 자격시험 문제는 Z[√−5] 가 UFD 가 아님을 보이라고 하고, 해답은 이 항목처럼 6 = 2·3 = (1 + √−5)(1 − √−5) 에서 2 가 기약원이지만 소원이 아님을 보인다. 두 해답(28708–28710행, 31109–31110행)은 2 = αβ 에서 'a² + 5b² = ±1, ±2, or ±4' 이고 그런 정수 a, b 가 없다고 적는데, a = ±1, b = 0 이면 1 이고 a = ±2, b = 0 이면 4 이므로 이 문장은 적힌 그대로는 거짓이다. 두 인수가 가역원이 아니라는 가정을 넣어 노름이 ±2 인 경우만 남겨야 하고, 이 항목의 (3)의 증명이 그렇게 한다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Motivation 절 alg-NT/dedekind.tex:5–14; The factoring algorithm 절의 Example [Factoring $6$ in the integers of $\\QQ(\\sqrt{-5})$] :404–416"
    checked: original
    note: "Motivation 절(12행)은 이 항목의 (4)의 등식 6 = 2·3 = (1 + √−5)(1 − √−5) 를 들어 원소의 유일 인수분해가 없다고 적고, 증명은 하지 않는다. 404–416행의 예는 같은 등식에서 시작해 주 아이디얼 (6) 을 소 아이디얼의 곱으로 쓰는 쪽으로 간다."
  - ref: stein-elementary-number-theory
    loc: "1.1.1절 Primes, Remark 1.1.7, p.3"
    checked: original
    note: "Remark 1.1.7 은 Z[√−5] 에서 6 = 2·3 = (1 + √−5)(1 − √−5) 를 들어 유일 인수분해가 깨진다고 적고, 인수들이 기약원이라는 것은 보이지 않는다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Example 3.1.13, p.47; 20장 Exercises, 연습문제 16, p.203"
    checked: original
    note: "Example 3.1.13 은 d = −6 에서 6 = −√−6·√−6 = 2·3 이 두 기약원 분해임을 노름이 2 인 원소가 없다는 것으로 보인다. 확인 질문 '$d = -6$에서 $\\iota(6)$의 두 분해는 본질적으로 다른가?' 와 같은 예이고 같은 논법이다. 연습문제 16 은 같은 d = −6 의 정수환에서 두 가지로 분해되는 원소를 찾게 한다."
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Example 18.10 (p.229); 18.4절 Exercises, 연습문제 16 (p.236)"
    checked: original
    note: "Example 18.10 은 Z[√3 i] 에서 4 = 2·2 = (1 − √3 i)(1 + √3 i) 가 서로 다른 두 기약원 분해라고 보인다. Z[√3 i] 는 d = −3 의 정수환이 아니라 그 안의 부분환이다. 예 'd = −3 의 정수환에서 4 의 두 곱' 은 같은 등식을 정수환 𝒪_{−3} 에서 본다. 연습문제 16 은 Z[√5 i] 가 유일 인수분해 정역이 아님을 보이게 한다. 이 항목의 (4)와 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 켤레 $\sigma_d$, 노름 $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 연관원, 기약원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, 기약원 분해와 "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이다. 유일 인수분해 정역, 주 아이디얼 정역, 유클리드 정역은 [[unique-factorization-domain|유일 인수분해 정역]], [[principal-ideal-domain|주 아이디얼 정역]], [[euclidean-domain|유클리드 정역]]의 것이다.

**설정.** $d = -5$이다. $-5$는 제곱 인수가 없고 $-5 \equiv 3 \pmod 4$이다.

다음이 성립한다.

1. (원소와 노름, 가역원) $\mathcal{O}_{-5}$의 원소는 정수 $m$, $n$으로 $m + n\sqrt{-5}$라 쓰이고, 그 노름은 $\operatorname{Nm}_{-5}(m + n\sqrt{-5}) = m^2 + 5n^2$이다. $\mathcal{O}_{-5}^{\times} = \{1, -1\}$이다.
2. (노름이 $2$나 $3$인 원소는 없다) $\operatorname{Nm}_{-5}(\alpha) = 2$이거나 $\operatorname{Nm}_{-5}(\alpha) = 3$인 $\alpha \in \mathcal{O}_{-5}$는 없다. 또 $\mathcal{O}_{-5}$의 모든 원소의 노름은 $0$ 이상이다.
3. (네 기약원) $\iota(2)$, $\iota(3)$, $1 + \sqrt{-5}$, $1 - \sqrt{-5}$는 $\mathcal{O}_{-5}$의 기약원이고, 노름은 차례로 $4$, $9$, $6$, $6$이다. 이 넷 가운데 서로 다른 두 원소는 연관원이 아니다.
4. (두 분해) $\iota(6) = \iota(2)\,\iota(3) = (1 + \sqrt{-5})(1 - \sqrt{-5})$이다. 길이 $2$인 두 기약원의 열 $\iota(2), \iota(3)$과 $1 + \sqrt{-5}, 1 - \sqrt{-5}$는 둘 다 $\iota(6)$의 기약원 분해이고, 본질적으로 같지 않다.
5. (소원이 아니다) $\iota(2)$, $\iota(3)$, $1 + \sqrt{-5}$, $1 - \sqrt{-5}$는 어느 것도 $\mathcal{O}_{-5}$의 소원이 아니다. 예컨대 $\iota(2) \mid (1 + \sqrt{-5})(1 - \sqrt{-5})$이지만 $\iota(2) \nmid 1 + \sqrt{-5}$이고 $\iota(2) \nmid 1 - \sqrt{-5}$이다.
6. (유일 인수분해 정역이 아니다) $\mathcal{O}_{-5}$는 유일 인수분해 정역이 아니고, 주 아이디얼 정역이 아니며, 유클리드 정역이 아니다. 곧 $\mathcal{O}_{-5}$ 위에는 유클리드 함수가 없다.
:::

:::english
In the ring of integers $\mathcal{O}_{-5} = \{m + n\sqrt{-5}\}$:

1. $\operatorname{Nm}_{-5}(m + n\sqrt{-5}) = m^2 + 5n^2$ and the units are $\pm 1$.
2. No element has norm $2$ or $3$.
3. $\iota(2)$, $\iota(3)$, $1 + \sqrt{-5}$, $1 - \sqrt{-5}$ are irreducible, of norms $4, 9, 6, 6$, and pairwise non-associate.
4. $\iota(6) = \iota(2)\iota(3) = (1 + \sqrt{-5})(1 - \sqrt{-5})$ are two factorizations into irreducibles that are not essentially equal.
5. None of these four irreducibles is prime.
6. $\mathcal{O}_{-5}$ is not a UFD, not a PID, and not a Euclidean domain.
:::

## 직관

정수에서는 기약인 수(소수)가 곱을 나누면 인수 하나를 나눕니다. 이 성질이 분해의 유일성을 만듭니다. $\mathcal{O}_{-5}$에서는 노름 $m^2 + 5n^2$이 $2$나 $3$이 될 수 없다는 작은 사실 때문에 이 성질이 깨집니다. $\iota(2)$를 더 쪼개려면 노름이 $2$인 인수가 필요한데 그런 원소가 없으므로 $\iota(2)$는 기약원입니다. 그런데 $\iota(2)$는 $(1 + \sqrt{-5})(1 - \sqrt{-5}) = \iota(6)$을 나누면서 두 인수 어느 쪽도 나누지 못합니다. 노름으로 보면 $4$는 $6$을 나누지 않기 때문입니다.

같은 $\iota(6)$이 노름이 $4 \cdot 9$로 갈리는 분해와 $6 \cdot 6$으로 갈리는 분해를 함께 가지므로, 두 분해의 인수를 연관원끼리 짝지을 수 없습니다. 노름의 곱이 어떻게 갈리는지가 분해의 "모양"을 기억하는 셈입니다.

## 증명

:::idea
(1)–(2)는 노름의 식 $m^2 + 5n^2$에서 바로 나온다. (3)은 가역원이 아닌 인수의 노름이 원래 노름의 $2$ 이상이고 그보다 작은 약수여야 한다는 것과 (2)를 합친다. (4)–(5)는 노름을 비교한다. (6)은 기약원이지만 소원이 아닌 원소가 있다는 것에서 나온다.
:::

:::proof
**(1)** $-5 \equiv 3 \pmod 4$이므로 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (i)에 의해 $\mathcal{O}_{-5}$는 정수 $m$, $n$에 대한 $m + n\sqrt{-5}$ 전체이다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_{-5}(m + n\sqrt{-5}) = m^2 - (-5)n^2 = m^2 + 5n^2$이다. $d = -5 \le -5$이므로 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (4)의 (iv)에 의해 $\mathcal{O}_{-5}^{\times} = \{1, -1\}$이다.

**(2)** $\alpha = m + n\sqrt{-5}$라 하자. [[order-properties-of-reals|실수의 순서의 성질]]에 의해 $m^2 \ge 0$이고 $5n^2 \ge 0$이므로 $\operatorname{Nm}_{-5}(\alpha) = m^2 + 5n^2 \ge 0$이다. $n \ne 0$이면 $n^2 \ge 1$이므로 $m^2 + 5n^2 \ge 5$이다. $n = 0$이면 노름은 $m^2$이고, $|m| \le 1$이면 $m^2 \le 1$, $|m| \ge 2$이면 $m^2 \ge 4$이므로 $m^2$은 $2$도 $3$도 아니다. 따라서 노름이 $2$나 $3$인 원소는 없다.

**(3)** (1)의 식으로 $\operatorname{Nm}_{-5}(\iota(2)) = 4$, $\operatorname{Nm}_{-5}(\iota(3)) = 9$, $\operatorname{Nm}_{-5}(1 \pm \sqrt{-5}) = 1 + 5 = 6$이다.

$\alpha$가 이 넷 가운데 하나이고 $N = \operatorname{Nm}_{-5}(\alpha)$라 하자. $N \ge 2$이므로 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (3)에 의해 $\alpha$는 $0$이 아니고 가역원이 아니다. $\alpha$가 기약원이 아니라고 하자. 그러면 $\alpha = \gamma\delta$이고 $\gamma$, $\delta$가 둘 다 가역원이 아닌 $\gamma, \delta \in \mathcal{O}_{-5}$가 있다. $c = |\operatorname{Nm}_{-5}(\gamma)|$라 하면

- $\gamma \mid \alpha$이므로 노름과 나누어떨어짐의 (1)에 의해 $\operatorname{Nm}_{-5}(\gamma) \mid N$이고, 따라서 $c \mid N$이다.
- $\gamma \ne 0$이고 가역원이 아니므로 같은 항목의 (3)에 의해 $c \ge 2$이다.
- $\delta$가 가역원이 아니므로 같은 항목의 (4)의 (i)에 의해 $c < N$이다.

$N = 4 = 2^2$이면 [[prime-power-divisors|소수의 거듭제곱의 약수]]의 (3)에 의해 $4$의 양의 약수는 $1$, $2$, $4$이므로 $c = 2$이다. $N = 9 = 3^2$이면 같은 이유로 $c = 3$이다. $N = 6$이면 $2 \le c \le 5$이고 $4$와 $5$는 $6$을 나누지 않으므로 $c = 2$이거나 $c = 3$이다. 어느 경우든 (2)에 의해 노름이 $0$ 이상이므로 $\operatorname{Nm}_{-5}(\gamma) = c \in \{2, 3\}$이 되어 (2)에 어긋난다. 따라서 $\alpha$는 기약원이다.

연관원이 아님: 노름과 나누어떨어짐의 (2)에 의해 연관원끼리는 노름의 절댓값이 같다. 노름 $4$, $9$, $6$이 서로 다르므로 노름이 다른 두 원소는 연관원이 아니다. 남은 것은 $1 + \sqrt{-5}$와 $1 - \sqrt{-5}$이다. 둘이 연관원이면 (1)과 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $1 - \sqrt{-5} = u(1 + \sqrt{-5})$인 $u \in \{1, -1\}$이 있다. [[quadratic-field|이차 수체]]의 (2)에 의해 $x + y\sqrt{-5}$의 유리수 $x$, $y$는 하나로 정해지므로, $u = 1$이면 $\sqrt{-5}$의 계수 $-1 = 1$이, $u = -1$이면 상수 $1 = -1$이 되어 어긋난다. 따라서 넷 가운데 서로 다른 두 원소는 연관원이 아니다.

**(4)** [[complex-field|복소수체]]의 (2)에 의해 $\iota$가 환 준동형이므로 $\iota(2)\,\iota(3) = \iota(6)$이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의에 의해 $\sigma_{-5}(1 + \sqrt{-5}) = 1 - \sqrt{-5}$이고, [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (5)에 의해 $(1 + \sqrt{-5})(1 - \sqrt{-5}) = \iota(\operatorname{Nm}_{-5}(1 + \sqrt{-5})) = \iota(6)$이다. (3)에 의해 두 열은 기약원의 열이므로 둘 다 $\iota(6)$의 기약원 분해이다.

두 열이 본질적으로 같다면 [[factorization-into-irreducibles|기약원 분해]]의 "본질적으로 같다"의 정의에 의해 $\iota(2)$가 $1 + \sqrt{-5}$나 $1 - \sqrt{-5}$와 연관원이어야 한다. (3)에 의해 그렇지 않으므로 두 열은 본질적으로 같지 않다.

**(5)** 네 원소는 (3)에 의해 $0$이 아니고 가역원이 아니다. 각각에 대하여, 그 원소가 나누는 곱과 그 원소가 나누지 않는 두 인수를 찾는다.

- $\iota(2)$: (4)에 의해 $\iota(2) \mid \iota(6) = (1 + \sqrt{-5})(1 - \sqrt{-5})$이다. $1 \pm \sqrt{-5}$의 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]에 관한 좌표는 $(1, \pm 1)$이고 $2 \nmid 1$이므로, 그 항목의 (5)에 의해 $1 \pm \sqrt{-5} = \iota(2)\beta$인 $\beta \in \mathcal{O}_{-5}$는 없다. 곧 $\iota(2) \nmid 1 + \sqrt{-5}$이고 $\iota(2) \nmid 1 - \sqrt{-5}$이다.
- $\iota(3)$: 같은 곱을 나누고, $3 \nmid 1$이므로 같은 이유로 $1 \pm \sqrt{-5}$를 나누지 않는다.
- $1 + \sqrt{-5}$: (4)에 의해 $1 + \sqrt{-5} \mid \iota(2)\,\iota(3)$이다. $1 + \sqrt{-5} \mid \iota(2)$라면 노름과 나누어떨어짐의 (1)에 의해 $6 \mid 4$이고, $1 + \sqrt{-5} \mid \iota(3)$이라면 $6 \mid 9$이다. 둘 다 거짓이므로 $1 + \sqrt{-5}$는 $\iota(2)$도 $\iota(3)$도 나누지 않는다.
- $1 - \sqrt{-5}$: 노름이 $6$이므로 바로 앞과 같다.

어느 것이든 소원의 정의를 만족하지 않으므로 소원이 아니다.

**(6)** $\iota(2)$는 (3)에 의해 기약원이고 (5)에 의해 소원이 아니다. [[uniqueness-when-irreducibles-are-prime|기약원이 소원이면 분해는 유일하다]]의 (2)에 의해 유일 인수분해 정역의 기약원은 모두 소원이므로 $\mathcal{O}_{-5}$는 유일 인수분해 정역이 아니다. [[principal-ideal-domain|주 아이디얼 정역]]의 (6)에 의해 주 아이디얼 정역의 기약원은 모두 소원이므로 $\mathcal{O}_{-5}$는 주 아이디얼 정역이 아니다. $\mathcal{O}_{-5}$ 위에 유클리드 함수가 있다면 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]]의 (4)에 의해 기약원이 모두 소원이어야 하므로, 유클리드 함수는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −3 의 정수환에서 4 의 두 곱]
$d = -3$에서도 $\iota(4) = \iota(2)\,\iota(2) = (1 + \sqrt{-3})(1 - \sqrt{-3})$이고 노름은 $4 \cdot 4$와 $4 \cdot 4$로 갈립니다. 그러나 이 두 곱은 본질적으로 같은 분해입니다. $\rho = \frac{1 + \sqrt{-3}}{2}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (4)의 (iii)에 나오는 가역원이고
$$
\begin{aligned}
1 + \sqrt{-3} &= \iota(2)\,\rho, \\
1 - \sqrt{-3} &= \iota(2)\,\sigma_{-3}(\rho)
\end{aligned}
$$
이며 $\sigma_{-3}(\rho) = \rho^{-1}$도 가역원이므로, $1 \pm \sqrt{-3}$은 둘 다 $\iota(2)$와 연관원입니다. $\iota(2)$는 $\mathcal{O}_{-3}$의 기약원입니다. $d = -3 \equiv 1 \pmod 4$이고 $\frac{d - 1}{4} = -1$이므로 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)에 의해 원소 $m + n\frac{1 + \sqrt{-3}}{2}$의 노름은 $m^2 + mn + n^2$이고, 노름이 $2$이면 $4 \cdot 2 = (2m + n)^2 + 3n^2$인데 $n = 0$이면 $(2m)^2 = 8$, $n = \pm 1$이면 $(2m + n)^2 = 5$, $|n| \ge 2$이면 $3n^2 \ge 12 > 8$이 되어 어느 것도 될 수 없기 때문입니다. 그래서 $1 + \sqrt{-3}, 1 - \sqrt{-3}$은 기약원 분해 $\iota(2), \iota(2)$의 각 항에 가역원을 곱한 것일 뿐입니다.
:::

:::counterexample[d = −5 에서 노름이 9·9 로 갈리는 9 의 두 분해]
분해가 본질적으로 같으면 짝지어진 인수의 노름의 절댓값이 같으므로 노름이 갈리는 모양도 같습니다. 그 역은 성립하지 않습니다. $\mathcal{O}_{-5}$에서 $\iota(9) = \iota(3)\,\iota(3)$이고, 또 $(2 + \sqrt{-5})(2 - \sqrt{-5}) = \iota(4 + 5) = \iota(9)$입니다. 두 곱 모두 노름이 $9 \cdot 9$로 갈립니다. $2 \pm \sqrt{-5}$는 노름이 $9$이므로 (3)의 증명과 같은 논법으로 기약원이고, 가역원이 $\pm 1$뿐이며 $2 \pm \sqrt{-5} \ne \pm 3$이므로 $\iota(3)$과 연관원이 아닙니다. 따라서 두 기약원 분해 $\iota(3), \iota(3)$과 $2 + \sqrt{-5}, 2 - \sqrt{-5}$는 노름이 같게 갈리지만 본질적으로 같지 않습니다.
:::

## 확인 질문

:::check[$d = -6$에서 $\iota(6)$의 두 분해는 본질적으로 다른가?]
다릅니다. $-6 \equiv 2 \pmod 4$이므로 원소는 $m + n\sqrt{-6}$이고 노름은 $m^2 + 6n^2$입니다. $n \ne 0$이면 노름이 $6$ 이상이고 $n = 0$이면 $m^2$이므로, 노름이 $2$나 $3$인 원소는 없습니다. 그래서 (3)의 증명과 같은 논법으로 노름이 $4$, $9$, $6$인 $\iota(2)$, $\iota(3)$, $\sqrt{-6}$은 기약원입니다. $\iota(6) = \iota(2)\,\iota(3) = (-\sqrt{-6})\,\sqrt{-6}$이고, $-\sqrt{-6}$은 $\sqrt{-6}$과 연관원인 기약원입니다. $\iota(2)$의 노름 $4$는 $\sqrt{-6}$의 노름 $6$과 다르므로 $\iota(2)$는 $\pm\sqrt{-6}$과 연관원이 아니고, 두 분해는 본질적으로 같지 않습니다.
:::

:::check[$\mathcal{O}_{-5}$에서 $0$이 아니고 가역원이 아닌 원소는 늘 기약원 분해를 갖는가?]
갖습니다. [[existence-of-factorization-in-quadratic-ring|기약원 분해의 존재]]의 (1)은 모든 $d$에서 성립합니다. $\mathcal{O}_{-5}$에서 깨지는 것은 분해가 있다는 것이 아니라 분해가 하나뿐이라는 것이고, 그 항목의 (2)에 비추어 보면 (5)의 기약원이 소원이 아니라는 것과 같은 이야기입니다.
:::
