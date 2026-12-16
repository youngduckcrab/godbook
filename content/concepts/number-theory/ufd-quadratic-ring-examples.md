---
title: 분해의 예
title_en: Examples of Factorizations in Quadratic Rings of Integers
aliases: [이차 정수환의 분해의 예, 노름의 절댓값이 소수인 기약원, factorization examples, irreducibles of prime norm]
kind: proposition
field: number-theory
msc: ["11R11", "13F15"]
level: undergrad
summary: 유일 인수분해 정역인 네 정수환 𝒪_{−2}, 𝒪_{−3}, 𝒪_2, 𝒪_5 에서 노름의 절댓값이 소수인 원소로 정수 6, 14, 14, 55 를 기약원으로 분해하고, 그 분해가 본질적으로 하나뿐임을 보인다. 정수의 소수 3, 7, 11 이 노름의 절댓값이 소수인 두 원소의 곱으로 갈라지고, 2, 3, 5 가 한 기약원의 제곱과 가역원의 곱이 되며, d = −3 의 2 는 기약원으로 남는다.
requires: [prime-number, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, units-of-quadratic-integer-ring, norm-and-divisibility-in-quadratic-ring, norm-euclidean-quadratic-rings]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Domains 장, Principal Ideal Domains (PIDs) 절의 Principal Ideal Domains 소절, Example ex-prime-and-irreducible-elements main.ptx:12671–12693"
    checked: original
    note: "ex-prime-and-irreducible-elements 의 둘째 항목은 Z[i] 에서 노름이 소수인 원소는 기약원이라고 적고(1 + 2i 를 예로 든다), 셋째 항목은 13 = (2 + 3i)(2 − 3i) 가 Z[i] 에서 기약원이 아니라고 적는다. 이 항목이 노름이 소수인 원소로 정수의 소수를 쪼개는 것과 같은 발상이다."
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, th_norm_euc source/s_ring_integers.ptx:497–526"
    checked: original
    note: "th_norm_euc 의 (3)은 norm-Euclidean 인 O_K 에서 0 이 아니고 가역원이 아닌 원소의 기약원 분해가 있고 th_unique_factorization_gauss 의 뜻으로 유일하다고 진술한다. 이 항목의 (1)–(4)의 유일성 부분이 같은 결론을 네 d 에서 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 노름 유클리드 어림을 다시 계산하고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
이차 수체, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\mathcal{O}_d^{\times}$는 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 것이다. 연관원, 기약원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, 기약원 분해와 "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이다.

**설정.** $d$는 $-3$, $-2$, $2$, $5$ 가운데 하나이다. [[norm-euclidean-quadratic-rings|노름 유클리드인 이차 정수환]]의 (4)에 의해 이 네 $d$에서 $\mathcal{O}_d$는 [[unique-factorization-domain|유일 인수분해 정역]]이고, 기약원인 것은 정확히 소원일 때이다.

다음이 성립한다. 각 항목에 적은 원소는 모두 $\mathcal{O}_d$에 속한다.

1. ($d = -2$) $\sqrt{-2}$, $1 + \sqrt{-2}$, $1 - \sqrt{-2}$는 노름이 차례로 $2$, $3$, $3$인 기약원이고, $1 + \sqrt{-2}$와 $1 - \sqrt{-2}$는 연관원이 아니다. $\iota(2) = \sqrt{-2}\,(-\sqrt{-2})$이고 $\iota(3) = (1 + \sqrt{-2})(1 - \sqrt{-2})$이다. 열 $\sqrt{-2}, -\sqrt{-2}, 1 + \sqrt{-2}, 1 - \sqrt{-2}$는 $\iota(6)$의 기약원 분해이고, $\iota(6)$의 모든 기약원 분해는 이것과 본질적으로 같다.
2. ($d = -3$) $\iota(2)$는 노름이 $4$인 기약원이다. $\sqrt{-3}$, $2 + \sqrt{-3}$, $2 - \sqrt{-3}$은 노름이 차례로 $3$, $7$, $7$인 기약원이고, $2 + \sqrt{-3}$과 $2 - \sqrt{-3}$은 연관원이 아니다. $\iota(3) = \sqrt{-3}\,(-\sqrt{-3})$이고 $\iota(7) = (2 + \sqrt{-3})(2 - \sqrt{-3})$이다. 열 $\iota(2), 2 + \sqrt{-3}, 2 - \sqrt{-3}$은 $\iota(14)$의 기약원 분해이고, $\iota(14)$의 모든 기약원 분해는 이것과 본질적으로 같다.
3. ($d = 2$) $\sqrt{2}$, $3 + \sqrt{2}$, $3 - \sqrt{2}$는 노름이 차례로 $-2$, $7$, $7$인 기약원이고, $3 + \sqrt{2}$와 $3 - \sqrt{2}$는 연관원이 아니다. $\iota(2) = \sqrt{2}\,\sqrt{2}$이고 $\iota(7) = (3 + \sqrt{2})(3 - \sqrt{2})$이다. 열 $\sqrt{2}, \sqrt{2}, 3 + \sqrt{2}, 3 - \sqrt{2}$는 $\iota(14)$의 기약원 분해이고, $\iota(14)$의 모든 기약원 분해는 이것과 본질적으로 같다.
4. ($d = 5$) $\sqrt{5}$, $\frac{7 + \sqrt{5}}{2}$, $\frac{7 - \sqrt{5}}{2}$는 노름이 차례로 $-5$, $11$, $11$인 기약원이고, $\frac{7 + \sqrt{5}}{2}$와 $\frac{7 - \sqrt{5}}{2}$는 연관원이 아니다. $\iota(5) = \sqrt{5}\,\sqrt{5}$이고 $\iota(11) = \frac{7 + \sqrt{5}}{2} \cdot \frac{7 - \sqrt{5}}{2}$이다. 열 $\sqrt{5}, \sqrt{5}, \frac{7 + \sqrt{5}}{2}, \frac{7 - \sqrt{5}}{2}$는 $\iota(55)$의 기약원 분해이고, $\iota(55)$의 모든 기약원 분해는 이것과 본질적으로 같다.
5. (소원) (1)–(4)에 적은 기약원은 모두 그 $\mathcal{O}_d$의 소원이다.
:::

:::english
In the UFDs $\mathcal{O}_{-2}$, $\mathcal{O}_{-3}$, $\mathcal{O}_2$, $\mathcal{O}_5$:

1. $\iota(6) = \sqrt{-2}\,(-\sqrt{-2})\,(1 + \sqrt{-2})(1 - \sqrt{-2})$;
2. $\iota(14) = \iota(2)\,(2 + \sqrt{-3})(2 - \sqrt{-3})$, where $\iota(2)$ is irreducible;
3. $\iota(14) = \sqrt{2}\,\sqrt{2}\,(3 + \sqrt{2})(3 - \sqrt{2})$;
4. $\iota(55) = \sqrt{5}\,\sqrt{5}\,\frac{7 + \sqrt{5}}{2}\,\frac{7 - \sqrt{5}}{2}$.

Each is a factorization into irreducibles (the two conjugate factors are not associates), unique up to order and associates, and all these irreducibles are prime.
:::

## 직관

노름의 절댓값이 소수인 원소는 더 쪼갤 수 없습니다. 그래서 정수의 소수 $p$가 노름이 $\pm p$인 원소 $\pi$를 가지면 $\iota(p)$는 $\pi$와 그 켤레의 곱(과 가역원)으로 갈라집니다. $3$, $7$, $11$이 그렇게 갈라지는 예이고, 이 예들에서 두 인수는 서로 연관원이 아닙니다. 반면 $\pi$와 그 켤레가 연관원이면 $\iota(p)$는 한 기약원의 제곱에 가역원을 곱한 것이 됩니다. $d = -2, -3, 2, 5$의 $\sqrt{d}$가 그 예입니다. 노름이 $\pm p$인 원소가 없는 $p$는 $d = -3$의 $2$처럼 기약원으로 남습니다.

이 네 환은 유일 인수분해 정역이므로, 이렇게 찾은 분해가 순서와 가역원을 빼면 하나뿐입니다.

## 증명

:::idea
노름의 절댓값이 소수이면 기약원이고, 노름의 절댓값이 같은 두 원소가 연관원인지는 몫이 정수환에 드는지로 판정한다. 곱은 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$로 계산하고, 유일성은 $\mathcal{O}_d$가 유일 인수분해 정역이라는 데서 나온다.
:::

:::proof
**쓰는 사실.** 원소의 노름은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)의 $x^2 - dy^2$으로 계산한다. $\alpha \in \mathcal{O}_d$이면 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (5)에 의해 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$이고, [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의에 의해 $\sigma_d(x + y\sqrt{d}) = x - y\sqrt{d}$이다. 기약원이라는 것은 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (5)(노름의 절댓값이 [[prime-number|소수]]이면 기약원)로, 연관원이 아니라는 것은 같은 항목의 (9)(노름의 절댓값이 같으면 연관원인 것은 정확히 몫이 $\mathcal{O}_d$에 들 때)로 보인다. 몫이 $\mathcal{O}_d$에 드는지는 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)로 판정한다.

**원소가 $\mathcal{O}_d$에 속한다.** (1)–(3)의 원소는 정수 $m$, $n$에 대한 $m + n\sqrt{d}$이므로 이차 수체의 정수환의 꼴의 (1)의 (iii)에 의해 $\mathcal{O}_d$에 속한다. (4)에서 $\frac{1 + \sqrt{5}}{2}$를 $\theta$라 하면 $\frac{7 + \sqrt{5}}{2} = 3 + \theta$, $\frac{7 - \sqrt{5}}{2} = 4 - \theta$이므로 같은 항목의 (2)의 (ii)에 의해 $\mathcal{O}_5$에 속한다.

**(1)** $\operatorname{Nm}_{-2}(\sqrt{-2}) = 0 + 2 = 2$이고 $\operatorname{Nm}_{-2}(1 \pm \sqrt{-2}) = 1 + 2 = 3$이며, $2$와 $3$은 소수이므로 셋은 기약원이다. 쓰는 사실에 의해 $\sqrt{-2}\,(-\sqrt{-2}) = \sqrt{-2}\,\sigma_{-2}(\sqrt{-2}) = \iota(2)$이고 $(1 + \sqrt{-2})(1 - \sqrt{-2}) = \iota(3)$이다. 또 $-\sqrt{-2}$는 노름이 $2$이므로 기약원이다.

$1 + \sqrt{-2}$와 $1 - \sqrt{-2}$의 노름의 절댓값은 같다. 노름과 대각합의 (2)의 (iii)으로
$$
\begin{aligned}
\frac{1 - \sqrt{-2}}{1 + \sqrt{-2}} &= \frac{(1 - \sqrt{-2})^2}{3} \\
&= -\frac{1}{3} - \frac{2}{3}\sqrt{-2}
\end{aligned}
$$
이고 $-2 \equiv 2 \pmod 4$이며 $-\frac{1}{3}$은 정수가 아니므로 이차 수체의 정수환의 꼴의 (1)의 (i)에 의해 이 몫은 $\mathcal{O}_{-2}$에 들지 않는다. 따라서 둘은 연관원이 아니다.

$\iota(6) = \iota(2)\,\iota(3)$이므로 열 $\sqrt{-2}, -\sqrt{-2}, 1 + \sqrt{-2}, 1 - \sqrt{-2}$의 곱은 $\iota(6)$이고, 기약원의 열이므로 $\iota(6)$의 기약원 분해이다. $\mathcal{O}_{-2}$는 유일 인수분해 정역이므로, [[unique-factorization-domain|유일 인수분해 정역]]의 정의의 (ii)에 의해 $\iota(6)$의 모든 기약원 분해는 이것과 본질적으로 같다.

**(2)** $d = -3 \equiv 1 \pmod 4$이고 $\frac{d - 1}{4} = -1$이므로 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)에 의해 좌표가 $(m, n)$인 원소의 노름은 $m^2 + mn + n^2$이다. $\operatorname{Nm}_{-3}(\alpha) = 2$인 $\alpha$가 있다면 $8 = 4(m^2 + mn + n^2) = (2m + n)^2 + 3n^2$인데, $n = 0$이면 $(2m)^2 = 8$, $n = \pm 1$이면 $(2m + n)^2 = 5$, $|n| \ge 2$이면 $3n^2 \ge 12 > 8$이므로 어느 것도 될 수 없다. 노름과 대각합의 (5)에 의해 노름은 $0$ 이상이므로 노름이 $\pm 2$인 원소는 없다. $\iota(2)$의 노름은 $4$이고, $\iota(2) = \gamma\delta$이고 $\gamma$, $\delta$가 둘 다 가역원이 아니라면 노름과 나누어떨어짐의 (1), (3), (4)의 (i)에 의해 $|\operatorname{Nm}_{-3}(\gamma)|$는 $4$의 약수이면서 $2$ 이상이고 $4$보다 작은 수, 곧 $2$여야 한다. 그런 원소가 없으므로 $\iota(2)$는 기약원이다.

$\operatorname{Nm}_{-3}(\sqrt{-3}) = 3$이고 $\operatorname{Nm}_{-3}(2 \pm \sqrt{-3}) = 4 + 3 = 7$이므로 셋(과 $-\sqrt{-3}$)은 기약원이다. 쓰는 사실에 의해 $\sqrt{-3}\,(-\sqrt{-3}) = \iota(3)$이고 $(2 + \sqrt{-3})(2 - \sqrt{-3}) = \iota(7)$이다. 몫은
$$
\begin{aligned}
\frac{2 - \sqrt{-3}}{2 + \sqrt{-3}} &= \frac{(2 - \sqrt{-3})^2}{7} \\
&= \frac{1}{7} - \frac{4}{7}\sqrt{-3}
\end{aligned}
$$
이고 $2 \cdot \frac{1}{7}$이 정수가 아니므로 이차 수체의 정수환의 꼴의 (1)의 (iii)에 의해 $\mathcal{O}_{-3}$에 들지 않는다. 따라서 둘은 연관원이 아니다. $\iota(14) = \iota(2)\,\iota(7)$이므로 열 $\iota(2), 2 + \sqrt{-3}, 2 - \sqrt{-3}$은 $\iota(14)$의 기약원 분해이고, (1)과 같은 이유로 $\iota(14)$의 모든 기약원 분해는 이것과 본질적으로 같다.

**(3)** $\operatorname{Nm}_2(\sqrt{2}) = -2$, $\operatorname{Nm}_2(3 \pm \sqrt{2}) = 9 - 2 = 7$이므로 셋은 기약원이다. $\sigma_2(\sqrt{2}) = -\sqrt{2}$이므로 쓰는 사실에 의해 $\sqrt{2}\,(-\sqrt{2}) = \iota(-2)$이고, 양변에 $-1$을 곱하면 $\sqrt{2}\,\sqrt{2} = \iota(2)$이다. 또 $(3 + \sqrt{2})(3 - \sqrt{2}) = \iota(7)$이다. 몫은
$$
\begin{aligned}
\frac{3 - \sqrt{2}}{3 + \sqrt{2}} &= \frac{(3 - \sqrt{2})^2}{7} \\
&= \frac{11}{7} - \frac{6}{7}\sqrt{2}
\end{aligned}
$$
이고 $2 \equiv 2 \pmod 4$이며 $\frac{11}{7}$은 정수가 아니므로 $\mathcal{O}_2$에 들지 않는다. 나머지는 (1)과 같다.

**(4)** $\operatorname{Nm}_5(\sqrt{5}) = -5$, $\operatorname{Nm}_5\bigl(\frac{7 \pm \sqrt{5}}{2}\bigr) = \frac{49 - 5}{4} = 11$이므로 셋은 기약원이다. (3)과 같이 $\sqrt{5}\,\sqrt{5} = \iota(5)$이고, 쓰는 사실에 의해 $\frac{7 + \sqrt{5}}{2} \cdot \frac{7 - \sqrt{5}}{2} = \iota(11)$이다. 몫은
$$
\begin{aligned}
\frac{7 - \sqrt{5}}{7 + \sqrt{5}} &= \frac{(7 - \sqrt{5})^2}{44} \\
&= \frac{27}{22} - \frac{7}{22}\sqrt{5}
\end{aligned}
$$
이고 $2 \cdot \frac{27}{22} = \frac{27}{11}$이 정수가 아니므로 이차 수체의 정수환의 꼴의 (1)의 (iii)에 의해 $\mathcal{O}_5$에 들지 않는다. 나머지는 (1)과 같다.

**(5)** 설정에서 본 것처럼 네 $\mathcal{O}_d$에서 기약원은 소원이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 2 에서 ι(2) 의 다른 모양의 곱]
$\mathcal{O}_2$에서 $(2 + \sqrt{2})(2 - \sqrt{2}) = \iota(4 - 2) = \iota(2)$이기도 합니다. 그러나 이 곱은 (3)의 $\sqrt{2}, \sqrt{2}$와 본질적으로 같은 분해입니다. $1 + \sqrt{2}$와 $-1 + \sqrt{2}$는 노름이 $1 - 2 = -1$이므로 [[units-of-quadratic-integer-ring|정수환의 가역원]]의 (1)에 의해 가역원이고
$$
\begin{aligned}
2 + \sqrt{2} &= \sqrt{2}\,(1 + \sqrt{2}), \\
2 - \sqrt{2} &= \sqrt{2}\,(-1 + \sqrt{2})
\end{aligned}
$$
이어서, $2 \pm \sqrt{2}$는 둘 다 $\sqrt{2}$와 연관원입니다.
:::

:::counterexample[d = −2 에서 기약원이 아닌 ι(3)]
정수의 소수를 옮긴 원소가 정수환에서도 기약원인 것은 아닙니다. (1)에서 $\iota(3) = (1 + \sqrt{-2})(1 - \sqrt{-2})$이고 두 인수는 노름이 $3$이어서 가역원이 아니므로, $\iota(3)$은 $\mathcal{O}_{-2}$의 기약원이 아닙니다. [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (8)의 (ii)와 맞추어 보면, 노름이 $\pm 3$인 원소 $1 + \sqrt{-2}$가 있기 때문입니다.
:::

## 확인 질문

:::check[$d = 5$에서 $\iota(2)$는 소원인가?]
그렇습니다. $\mathcal{O}_5$의 원소의 노름은 좌표 $(m, n)$에 대해 $m^2 + mn - n^2$이고, 노름이 $\pm 2$이면 $(2m + n)^2 - 5n^2 = \pm 8$입니다. 정수의 제곱을 $5$로 나눈 나머지는 $0$, $1$, $4$뿐인데 $\pm 8$을 $5$로 나눈 나머지는 $3$이거나 $2$이므로 그런 원소는 없습니다. 그래서 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (8)의 (ii)에 의해 $\iota(2)$는 기약원이고, $\mathcal{O}_5$에서 기약원은 소원입니다.
:::

:::check[(1)의 분해에서 $-\sqrt{-2}$를 $\sqrt{-2}$로 바꾼 열은 $\iota(6)$의 분해인가?]
아닙니다. $\sqrt{-2}\,\sqrt{-2} = \iota(-2)$이므로 열 $\sqrt{-2}, \sqrt{-2}, 1 + \sqrt{-2}, 1 - \sqrt{-2}$의 곱은 $\iota(-6)$입니다. $\iota(6)$의 분해로 만들려면 한 항에 가역원 $-1$을 곱해야 하고, 그렇게 얻은 열은 (1)의 열과 본질적으로 같습니다.
:::
