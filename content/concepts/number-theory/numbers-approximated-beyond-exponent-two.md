---
title: 지수가 2 보다 크게 근사되는 수
title_en: Numbers Approximable with an Exponent Greater than Two
aliases: [리우빌 수는 영집합이다, 지수 2 보다 크게 근사되는 수의 영집합, Liouville numbers form a null set]
kind: theorem
field: number-theory
msc: ["11J83", "26A03"]
level: undergrad
summary: "2 보다 큰 어떤 지수로든 근사되는 실수 전체의 집합은 영집합이고, 따라서 리우빌 수 전체의 집합도 영집합이다. 덮개는 식으로 정한다. 그러므로 양 끝이 다른 모든 열린구간에, 지수 2 로는 근사되지만 2 보다 큰 어떤 지수로도 근사되지 않는 초월수가 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, real-power, p-series, floor-function, even-and-odd, rational-and-irrational-numbers, extended-nonnegative-reals, series-in-extended-nonnegative-reals, nonnegative-double-series, pairing-of-natural-numbers, sequence-of-sets, null-set-of-reals, algebraic-number, existence-of-transcendental-numbers, exponent-of-rational-approximation, liouville-number, liouville-constant, liouville-numbers-are-equinumerous-with-reals]
proof: full
sources:
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_Measure.lean:14–29 (파일의 설명 글), :37–74, setOfPred_liouvilleWith_subset_aux, :79–112, volume_iUnion_setOfPred_liouvilleWith, :117–127, ae_not_liouvilleWith, ae_not_liouville, volume_setOfPred_liouville, :132–135, disjoint_residual_ae; NumberTheory_Transcendental_Liouville_LiouvilleWith.lean:16–27"
    checked: original
    note: "(2)의 두 문장은 출처의 두 정리와 같은 내용이다. 출처는 르베그 측도가 0 이라고 말하고, 이 항목은 영 덮개열로 정한 영집합으로 말한다. 지수를 2 + 1/n 꼴로 낮추어 가산 개의 집합으로 나누는 것과, 분모 q 의 분수를 중심으로 하는 구간의 길이를 q 에 대해 더하는 것은 출처와 같다. 출처는 정수만큼 옮겨 0 과 1 사이의 수로 줄인 다음 정수 전체에 대해 합치고, 이 항목은 분모가 q 인 분수의 범위를 q 와 함께 넓혀 실수 전체를 한 번에 덮는다. 설명 글(LiouvilleWith)은 지수가 1 보다 크고 2 이하이면 조건이 무리수라는 것과 같다고 적는다. 예시 '크기와 길이' 처럼 측도로는 작은 집합이 다른 뜻에서는 크다는 것을, 출처는 측도와 위상(residual)을 견주어 disjoint_residual_ae 와 설명 글에 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"지수 $\mu$로 근사된다"는 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 것, 리우빌 수는 [[liouville-number|리우빌 수]]의 것, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이다. 영집합, 영 덮개열, 총길이는 [[null-set-of-reals|ℝ 의 영집합]]의 것이고, $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것, $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]의 것, $q^{\nu}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

실수 $\nu > 2$에 대하여, 모든 자연수 $N$에 대하여 $q \ge N$이고 $\bigl|x - p/q\bigr| < 1/q^{\nu}$인 자연수 $q$와 정수 $p$가 있는 실수 $x$ 전체의 집합을 $W_{\nu}$라 하자.

1. (식으로 정한 덮개) $\nu > 2$이고 $\delta = (\nu - 2)/2$라 하자. 자연수 $q$에 대하여 $K_q = \lfloor q^{1 + \delta} \rfloor$로 둔다. 자연수 $m$마다 $q = \kappa_1(m)$, $j = \kappa_2(m)$으로 두고, $j \le 2K_q + 1$이면 $p = j - 1 - K_q$에 대하여
   $$
   c_m = \frac{p}{q} - \frac{1}{q^{\nu}}, \qquad d_m = \frac{p}{q} + \frac{1}{q^{\nu}}
   $$
   로, $j > 2K_q + 1$이면 $c_m = d_m = 0$으로 정한다. 그러면 $\bigl((c_m), (d_m)\bigr)$은 $W_{\nu}$의 영 덮개열이고, 그 총길이는 $6 \sum_{q=1}^{\infty} \dfrac{1}{q^{1+\delta}}$ 이하이다. 따라서 $W_{\nu}$는 영집합이다.
2. (지수가 $2$보다 큰 근사) $2$보다 큰 어떤 $\mu$가 있어 지수 $\mu$로 근사되는 실수 전체의 집합은 영집합이다. 특히 리우빌 수 전체의 집합은 영집합이다.
3. (지수가 $2$를 넘지 않는 초월수) $a < b$인 모든 실수 $a$, $b$에 대하여, 열린구간 $(a, b)$에 지수 $2$로는 근사되고 $2$보다 큰 어떤 지수로도 근사되지 않는 초월수가 있다. 이런 수는 리우빌 수가 아니다. 따라서 리우빌 수가 아닌 초월수가 있다.
:::

:::english
For a real number $\nu > 2$ let $W_{\nu}$ be the set of all real numbers $x$ such that for every natural number $N$ there are a natural number $q$ and an integer $p$ with $q \ge N$ and $|x - p/q| < 1/q^{\nu}$.

1. (An explicit cover) Let $\nu > 2$ and $\delta = (\nu - 2)/2$. For a natural number $q$ put $K_q = \lfloor q^{1+\delta} \rfloor$. For each natural number $m$ let $q = \kappa_1(m)$ and $j = \kappa_2(m)$. If $j \le 2K_q + 1$, put $p = j - 1 - K_q$ and
   $$
   c_m = \frac{p}{q} - \frac{1}{q^{\nu}}, \qquad d_m = \frac{p}{q} + \frac{1}{q^{\nu}};
   $$
   if $j > 2K_q + 1$, put $c_m = d_m = 0$. Then $\bigl((c_m), (d_m)\bigr)$ is a null cover sequence of $W_{\nu}$, and its total length is at most $6 \sum_{q=1}^{\infty} 1/q^{1+\delta}$. Hence $W_{\nu}$ is a null set.
2. (Exponents greater than $2$) The set of all real numbers that are approximable with some exponent $\mu > 2$ is a null set. In particular, the set of all Liouville numbers is a null set.
3. (Transcendental numbers not beyond exponent $2$) For all real numbers $a < b$, the open interval $(a, b)$ contains a transcendental number that is approximable with exponent $2$ but with no exponent greater than $2$. Such a number is not a Liouville number. Hence there are transcendental numbers that are not Liouville numbers.
:::

## 직관

분모가 $q$인 분수마다 그 둘레에 반지름 $1/q^{\nu}$인 작은 우산을 씌운다고 해 봅시다. $0$과 $1$ 사이에는 분모가 $q$인 분수가 대략 $q$개 있으므로 우산의 폭을 모두 더하면 $q \cdot 2/q^{\nu} = 2/q^{\nu - 1}$ 정도입니다. $\nu > 2$이면 이것을 모든 $q$에 대해 더해도 유한합니다. 합이 유한하면 뒤쪽 $q$의 우산들만 더한 폭은 얼마든지 작습니다. 그런데 $W_{\nu}$의 수는 아무리 뒤쪽 $q$로 가도 어느 우산 아래에 있습니다. 그래서 $W_{\nu}$는 얼마든지 작은 폭으로 가려지는 집합, 곧 영집합입니다.

지수 $2$가 경계가 되는 것은 $\sum 1/q$이 발산하기 때문입니다. $\nu = 2$이면 우산의 폭의 합이 $\sum 2/q$ 정도여서 이 논증이 멈춥니다. 실제로 무리수는 모두 지수 $2$로 근사되므로 그 전체가 영집합일 수도 없습니다.

(1)의 $K_q$는 실수 전체를 한 번에 다루려는 장치입니다. $0$과 $1$ 사이만 볼 때와 달리 분모 $q$인 분수는 끝없이 많습니다. 그래서 $q$가 클수록 더 넓은 범위의 분수를 쓰되, 넓어지는 속도를 $\nu$의 여유 절반 안으로 잡아 합이 유한하게 유지되도록 했습니다.

[[liouville-numbers-are-equinumerous-with-reals|리우빌 수의 개수]]와 나란히 놓아 봅시다. 리우빌 수 전체는 실수 전체와 크기가 같고 양 끝이 다른 모든 열린구간에 들어 있지만, 길이로 재면 $0$입니다. 개수로 많다는 것과 길이로 크다는 것은 서로 다른 말입니다.

## 증명

:::idea
분모가 $q$인 구간들의 길이의 합은 $q^{1+\delta}$에 비례하는 개수에 $2/q^{\nu}$을 곱한 것이고, $\nu = 2 + 2\delta$이므로 $1/q^{1+\delta}$에 비례한다. 영집합의 정의는 "끝없이 많은 번호의 구간에 든다"는 꼴이고 $W_{\nu}$의 정의도 "얼마든지 큰 $q$에 대하여"라는 꼴이어서 둘이 바로 맞물린다. (2)는 $\nu = 2 + 1/k$에 (1)을 쓰고 합친다.
:::

:::hint[번호가 끝없이 많다는 것]
짝짓기 함수의 값은 두 성분보다 작지 않다. $q$가 $M$ 이상이면 $q$를 첫째 성분으로 갖는 번호는 어떤가?
:::

:::hint[(3)]
$(a, b)$ 안에서 영집합 둘을 덜어 낸다. 무엇이 남는가?
:::

:::proof
**쓰는 사실.** "실수 거듭제곱"은 [[real-power|양수의 실수 거듭제곱]], "합"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]], "순서"는 [[order-properties-of-reals|실수의 순서의 성질]]을 가리킨다. $\alpha > 0$이고 $q$가 자연수이면 $q^{\alpha} \ge 1$이고, $q$가 커지면 $q^{\alpha}$도 커진다(실수 거듭제곱의 (6)의 (ii), (4)의 (iv)). 짝짓기 함수 $\pi$는 원주율이 아니다.

**(1)의 증명.** 각 $m$에서 $c_m \le d_m$이다. 먼저 총길이를 어림한다. 자연수 $q$, $j$에 대하여 $j \le 2K_q + 1$이면 $l_{q,j} = 2/q^{\nu}$, 아니면 $l_{q,j} = 0$으로 두면 $d_m - c_m = l_{\kappa_1(m), \kappa_2(m)}$이다. [[nonnegative-double-series|0 이상인 이중급수]]의 (2)에 의해
$$
\sum_{m=1}^{\infty} (d_m - c_m) = \sum_{q=1}^{\infty} \sum_{j=1}^{\infty} l_{q,j}
$$
이다. 합의 (4)에 의해 안쪽 합은 $(2K_q + 1) \cdot 2/q^{\nu}$이다. $K_q \le q^{1+\delta}$이고 $1 \le q^{1+\delta}$이므로 $2K_q + 1 \le 3 q^{1+\delta}$이고, $1 + \delta - \nu = -(1 + \delta)$이므로 실수 거듭제곱의 (4)의 (ii)에 의해 안쪽 합은
$$
3 q^{1+\delta} \cdot \frac{2}{q^{\nu}} = \frac{6}{q^{1+\delta}}
$$
이하이다. $1 + \delta > 1$이므로 [[p-series|p-급수]]의 (1)에 의해 $1/q^{1+\delta}$의 급수는 수렴한다. 합의 (3)의 (i)과 (5)에 의해 총길이는 $6\sum_{q=1}^{\infty} 1/q^{1+\delta} < \infty$ 이하이다.

이제 $x \in W_{\nu}$이고 $M$이 자연수라 하자. $m \ge M$이고 $x \in [c_m, d_m)$인 자연수 $m$을 찾으면 된다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $N \ge M$이고 $N > (|x| + 1)^{1/\delta}$인 자연수 $N$이 있다. 실수 거듭제곱의 (6)의 (ii), (4)의 (iii)에 의해 $N^{\delta} > |x| + 1$이다. $x \in W_{\nu}$이므로 $q \ge N$이고 $|x - p/q| < 1/q^{\nu}$인 자연수 $q$와 정수 $p$가 있다. $1/q^{\nu} \le 1$이므로
$$
\frac{|p|}{q} < |x| + 1 < N^{\delta} \le q^{\delta}
$$
이고 $|p| < q^{1+\delta}$이다. $p$와 $-p$가 $q^{1+\delta}$ 이하인 정수이므로 바닥 함수의 (1)의 (i)에 의해 $-K_q \le p \le K_q$이다. $j = p + 1 + K_q$로 두면 $1 \le j \le 2K_q + 1$이고 $p = j - 1 - K_q$이다. $m = \pi(q, j)$로 두면 ℕ × ℕ 과 ℕ 의 전단사의 (1), (4)에 의해 $\kappa_1(m) = q$, $\kappa_2(m) = j$이고 $m \ge q \ge M$이다. $c_m = p/q - 1/q^{\nu} < x < p/q + 1/q^{\nu} = d_m$이므로 $x \in [c_m, d_m)$이다.

**(2)의 증명.** $E$를 $2$보다 큰 어떤 지수로든 근사되는 실수 전체의 집합이라 하고, 자연수 $k$에 대하여 $A_k = W_{2 + 1/k}$로 두자. $x \in E$이면 $x$는 어떤 $\mu > 2$를 지수로 근사된다. 아르키메데스 성질의 (3)에 의해 $1/k < \mu - 2$인 자연수 $k$가 있다. $\nu = 2 + 1/k < \mu$이므로 지수 μ 로 근사되는 수의 (2)에 의해 $x \in A_k$이다. 곧 $E \subseteq \bigcup_{k=1}^{\infty} A_k$이다.

자연수 $k$, $m$에 대하여 $c(k, m)$, $d(k, m)$을 $\nu = 2 + 1/k$일 때 (1)의 식이 주는 $c_m$, $d_m$으로 정한다. (1)에 의해 각 $k$에서 이 두 실수열의 쌍은 $A_k$의 영 덮개열이다. 덮개열의 족이 식으로 주어졌으므로 ℝ 의 영집합의 (4)에 의해 $\bigcup_{k=1}^{\infty} A_k$는 영집합이고, (2)에 의해 $E$도 영집합이다.

리우빌 수의 (2)에 의해 리우빌 수는 지수 $3$으로 근사되므로 $E$에 속한다. ℝ 의 영집합의 (2)에 의해 리우빌 수 전체의 집합은 영집합이다.

**(3)의 증명.** $S$를 실수인 대수적 수 전체의 집합이라 하자. [[existence-of-transcendental-numbers|초월수의 존재]]의 (3)에 의해 $S$는 영집합이고, ℝ 의 영집합의 (5)에 의해 $S \cup E$는 영집합이다. $a < a' < b$인 실수 $a'$을 잡으면([[order-properties-of-reals|실수의 순서의 성질]]의 (8)) $[a', b) \subseteq (a, b)$이고, ℝ 의 영집합의 (7)에 의해 $[a', b)$를 포함하는 집합은 영집합이 아니므로 $[a', b)$는 $S \cup E$에 포함되지 않는다. 따라서 $S \cup E$에 속하지 않는 $x \in (a, b)$가 있다. $x$는 초월수이고 $2$보다 큰 어떤 지수로도 근사되지 않는다. 대수적 수와 초월수의 (3)의 (iii)에 의해 $x$는 무리수이므로 지수 μ 로 근사되는 수의 (5)의 (ii)에 의해 지수 $2$로 근사된다. $x$는 지수 $3$으로 근사되지 않으므로 리우빌 수의 (2)에 의해 리우빌 수가 아니다.
:::

## 예시와 반례

:::example[ν = 4 일 때의 덮개]
$\nu = 4$이면 $\delta = 1$이고 $K_q = q^2$입니다. $q = 1$에서는 $p = -1, 0, 1$을 중심으로 폭 $2$인 구간 셋, $q = 2$에서는 $p = -4, \dots, 4$에 대하여 $p/2$를 중심으로 폭 $1/8$인 구간 아홉 개를 씁니다. 이 둘의 길이의 합은 $6$과 $9/8$입니다. 총길이는 $6 \sum_{q=1}^{\infty} 1/q^2$ 이하이고, p-급수의 (2)에 의해 이 값은 $12$ 이하입니다.
:::

:::example[크기와 길이]
리우빌 수 전체의 집합은 세 가지로 잴 수 있습니다. 원소의 많고 적음으로는 $\mathbb{R}$과 같습니다. 놓인 자리로는 양 끝이 다른 모든 열린구간에 들어 있습니다([[liouville-constant|리우빌 상수]]의 (4)). 길이로는 영집합입니다. 유리수 전체의 집합은 뒤의 둘을 똑같이 만족하지만 가산이므로 첫째에서 갈립니다.
:::

:::counterexample[지수 2 로 바꾼 (2)]
지수 $2$로 근사되는 실수 전체의 집합은 영집합이 아닙니다. 이 집합은 지수 μ 로 근사되는 수의 (5)에 의해 무리수 전체의 집합과 같습니다. 이것이 영집합이라면 영집합인 $\mathbb{Q}$와의 합집합 $\mathbb{R}$도 ℝ 의 영집합의 (5)에 의해 영집합이 되어 그 (7)에 어긋납니다.
:::

## 확인 질문

:::check[√2 는 지수 2 로 근사되고 2 보다 큰 지수로는 근사되지 않는다. (3)이 말하는 수인가?]
아닙니다. 지수에 관한 두 조건은 만족하지만(지수 μ 로 근사되는 수의 예시 '√2 의 지수') $\sqrt{2}$는 대수적 수입니다. (3)은 두 조건을 만족하는 초월수가 있다는 것이고, 이런 초월수의 예를 하나 짚어 주지는 않습니다.
:::

:::check[총길이가 1/100 보다 작은 열린구간들로 리우빌 수를 모두 가릴 수 있는가?]
있습니다. (2)와 ℝ 의 영집합의 (1)의 (ii)에 의해 모든 양수 $\varepsilon$에 대하여 길이의 합이 $\varepsilon$보다 작은 열린구간의 열로 리우빌 수 전체를 덮을 수 있습니다. 유리수가 촘촘히 있어도 유리수 전체가 그렇게 덮이는 것과 같습니다.
:::
