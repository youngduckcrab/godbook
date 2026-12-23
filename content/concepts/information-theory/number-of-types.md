---
title: 유형의 개수
title_en: The Number of Types
aliases: [유형의 개수 어림, number of types, type counting lemma]
kind: theorem
field: information-theory
msc: ["94A15", "05A10"]
level: undergrad
summary: 길이 n 인 기호열의 유형은 별과 막대로 셀 수 있고, n + 1 을 글자의 개수만큼 거듭제곱한 수를 넘지 않는다. 글자가 둘 이상이면 기호열의 개수는 n 과 함께 지수로 늘지만 유형의 개수는 n 의 거듭제곱 꼴로만 는다. 그래서 유형의 개수에 로그를 씌워 n 으로 나누면 0 에 가까워진다.
requires: [function, finite-set, number-of-elements-is-unique, number-of-functions, image-of-finite-set, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, archimedean-property, square-root-exists, natural-logarithm, laws-of-logarithm, limit-of-sequence, limit-is-unique, binomial-coefficient, multiset, number-of-multisets, entropy-of-a-finite-distribution, type-of-a-string]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "5절 Theorem 5.1 의 증명, (5.23)과 그 다음 문장 (p.44)"
    checked: original
    note: "(2)의 끝의 부등식이 (5.23)이다. 출처는 글자마다의 횟수가 0 부터 N 까지의 N + 1 가지 값만 가질 수 있다는 것으로 설명한다. 이 항목의 증명은 한 글자의 횟수가 나머지로 정해진다는 것까지 써서 지수를 하나 줄인 식을 함께 얻는다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/types.v:277 (type_counting), 294 (type_card_neq0)"
    checked: original
    note: "출처는 유형에 횟수의 함수를 대응시키는 것이 단사라는 것으로 (2)의 끝의 부등식을 증명하고(277행), 글자가 하나 이상이고 길이가 1 이상이면 유형이 있음을 증명한다(294행)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$-유형 전체의 집합 $\operatorname{PM}_n(A)$는 [[type-of-a-string|기호열의 유형과 유형류]]의 것이고, $C(m, j)$는 [[binomial-coefficient|이항계수]]이다. $\ln$은 [[natural-logarithm|자연로그]]이고 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $A$는 공집합이 아닌 유한집합이고 $n$은 자연수이다.

1. (정확한 개수)
   $$
   \begin{aligned}
   &|\operatorname{PM}_n(A)| \\
   &= C(n + |A| - 1, |A| - 1)
   \end{aligned}
   $$
   이다.
2. (어림)
   $$
   \begin{aligned}
   1 &\le |\operatorname{PM}_n(A)| \\
   &\le (n + 1)^{|A| - 1} \\
   &\le (n + 1)^{|A|}
   \end{aligned}
   $$
   이다.
3. (로그의 크기)
   $$
   \frac{|A| \ln(n + 1)}{n} < |A| \sqrt{\frac{8}{n}}
   $$
   이다. 따라서 $\delta$가 양의 실수이고 $n \ge 8|A|^2/\delta^2$이면 왼쪽은 $\delta$보다 작고,
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{|A| \ln(n + 1)}{n} = 0, \\
   &\lim_{n \to \infty} \frac{1}{n} \ln |\operatorname{PM}_n(A)| = 0
   \end{aligned}
   $$
   이다.
:::

:::english
The set $\operatorname{PM}_n(A)$ of all $n$-types is as in the entry on types and type classes, and $C(m, j)$ is the binomial coefficient. $\ln$ is the natural logarithm. $A$ is a nonempty finite set and $n$ is a natural number.

1. (Exact number)
   $$
   \begin{aligned}
   &|\operatorname{PM}_n(A)| \\
   &= C(n + |A| - 1, |A| - 1).
   \end{aligned}
   $$
2. (Estimate)
   $$
   \begin{aligned}
   1 &\le |\operatorname{PM}_n(A)| \\
   &\le (n + 1)^{|A| - 1} \\
   &\le (n + 1)^{|A|}.
   \end{aligned}
   $$
3. (Size of the logarithm)
   $$
   \frac{|A| \ln(n + 1)}{n} < |A| \sqrt{\frac{8}{n}}.
   $$
   Hence, if $\delta$ is a positive real number and $n \ge 8|A|^2/\delta^2$, the left side is less than $\delta$, and
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{|A| \ln(n + 1)}{n} = 0, \\
   &\lim_{n \to \infty} \frac{1}{n} \ln |\operatorname{PM}_n(A)| = 0.
   \end{aligned}
   $$
:::

## 직관

글자가 셋이고 길이가 $10$인 기호열은 $3^{10} = 59049$개입니다. 그런데 유형은 $66$개뿐입니다. 길이를 $100$으로 늘리면 기호열은 $48$자리 수로 적어야 할 만큼 많아지지만 유형은 $5151$개입니다.

유형으로 묶어 세는 방법은 이 차이에 기댑니다. 아주 많은 기호열이 얼마 안 되는 덩어리로 나뉘므로, 덩어리마다의 확률을 어림한 뒤 덩어리의 개수를 곱해도 손해가 작습니다. $\frac{1}{n}\ln$을 씌우는 눈금에서는 이 개수가 아예 보이지 않는다는 것이 (3)입니다.

(2)의 두 어림 가운데 앞의 것이 더 좋습니다. 하지만 지수를 $|A|$로 둔 거친 어림으로도 $\frac{1}{n}\ln$을 씌운 극한은 똑같이 $0$입니다.

## 증명

:::idea
$n$-유형은 합이 $n$인 횟수의 배열이므로 별과 막대로 센다. 어림은 글자 하나를 뺀 나머지의 횟수가 유형을 정한다는 것에서 나온다.
:::

:::hint
$\ln y < 2\sqrt{y}$는 $\ln \sqrt{y} \le \sqrt{y} - 1$에서 나온다.
:::

:::proof
$r = |A|$로 두자.

**(1)의 증명.** [[type-of-a-string|기호열의 유형과 유형류]]의 (2)에 의해 $\operatorname{PM}_n(A)$의 원소는 크기가 $n$인 $A$ 위의 중복집합만큼 있고, [[number-of-multisets|중복집합의 개수]]의 (3)에 의해 그 개수는 $C(n + r - 1, r - 1)$이다.

**(2)의 증명.** 같은 항목의 (4)의 (i)에 의해 $\operatorname{PM}_n(A)$는 공집합이 아니다. $a_1 \in A$를 하나 잡고 $A' = A - \{a_1\}$로 두자. $t \in \operatorname{PM}_n(A)$에, $a \in A'$에서의 값이 $n\,t(a)$인 함수 $A' \to \{0, 1, \dots, n\}$을 대응시키자. 두 $n$-유형에 같은 함수가 대응하면 $A'$에서 값이 같고, $t(a_1) = 1 - \sum_{a \in A'} t(a)$이므로 $a_1$에서도 같다. 곧 이 대응은 단사이다. [[number-of-functions|함수의 개수]]의 (3)에 의해 그런 함수는 $(n + 1)^{r - 1}$개이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 둘째 부등식이 성립한다($r = 1$이면 $A' = \emptyset$이고 함수는 하나이다). $n + 1 \ge 1$이므로 마지막 부등식이 성립한다.

**(3)의 증명.** $y > 0$이면 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln \sqrt{y} \le \sqrt{y} - 1 < \sqrt{y}$이고, [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln y < 2\sqrt{y}$이다. $n + 1 \le 2n$이므로
$$
\begin{aligned}
\frac{\ln(n + 1)}{n} &< \frac{2\sqrt{n + 1}}{n} \\
&\le \frac{2\sqrt{2n}}{n} = \sqrt{\frac{8}{n}}
\end{aligned}
$$
이다. 마지막 등식은 양쪽이 $0$ 이상이고 제곱이 $8/n$으로 같기 때문이다. $r$를 곱하면 첫 부등식이다. $n \ge 8r^2/\delta^2$이면 $8r^2/n \le \delta^2$이므로 $r\sqrt{8/n} \le \delta$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $8r^2/\delta^2$보다 큰 자연수가 있으므로 첫 극한이 성립한다. (2)와 로그의 성질의 (3), 자연로그의 (3)에 의해
$$
0 \le \frac{1}{n}\ln |\operatorname{PM}_n(A)| \le \frac{r \ln(n + 1)}{n}
$$
이므로 둘째 극한도 성립한다.
:::

## 예시와 반례

:::example[글자가 셋이고 길이가 10인 경우]
$|A| = 3$, $n = 10$이면 유형은 $C(12, 2) = 66$개입니다. (2)의 두 어림은 $11^2 = 121$과 $11^3 = 1331$입니다. 기호열은 $3^{10} = 59049$개입니다.
:::

:::example[글자가 둘인 경우]
$|A| = 2$이면 유형은 $C(n + 1, 1) = n + 1$개입니다. (2)의 둘째 부등식이 모든 $n$에서 등식입니다. 한 글자의 횟수가 $0$부터 $n$까지 어느 값이나 될 수 있고, 다른 글자의 횟수는 그것으로 정해집니다.
:::

:::counterexample[글자의 개수를 길이와 함께 늘리는 경우]
(3)의 극한은 $A$를 정해 두고 $n$만 키울 때의 말입니다. 길이마다 알파벳을 바꾸어 $|A_n| = n$으로 두면 유형은 $C(2n - 1, n - 1)$개이고, $n = 10$에서 $92378$개, $n = 20$에서 $68923264410$개입니다. $\frac{1}{n}\ln$을 씌운 값은 약 $1.143$과 $1.248$이어서 $0$으로 가까워지는 모습이 아닙니다.
:::

## 확인 질문

:::check[$|A| = 1$이면 (1)과 (2)는 무엇을 말하는가?]
$C(n, 0) = 1$이고 $(n + 1)^0 = 1$이므로 유형은 하나입니다.
:::

:::check[글자가 셋일 때 길이를 $n$에서 $2n$으로 늘리면 유형의 개수는 대략 몇 배가 되는가?]
유형의 개수는 $\frac{(n + 1)(n + 2)}{2}$이므로 $n$이 크면 대략 네 배입니다. 기호열의 개수는 $3^n$에서 $3^{2n}$으로, 곧 $3^n$배가 됩니다.
:::
