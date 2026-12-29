---
title: 캡 집합 정리
title_en: Cap Set Theorem
aliases: [엘런버그–헤이스베이트 정리, 엘런버그-헤이스베이트 정리, Ellenberg–Gijswijt theorem, cap set problem, 캡 집합 문제]
kind: theorem
field: combinatorics
msc: ["11B30", "05D05", "11T06"]
level: undergrad
summary: 세 원소의 체 위의 n 차원 공간에서 세 항 등차수열이 없는 집합의 원소는 많아야 3·2.756ⁿ 개이다. 다항식 보조정리로 집합의 크기를 차수가 낮은 단항식의 개수로 누르고, 그 개수를 무게를 준 합으로 어림한다.
requires: [three-term-progression-free-sets, meshulam-theorem, cap-set-polynomial-lemma, exponent-vectors, field, vector-space-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, dimension-over-a-field, function-space-on-a-finite-set, number-of-elements-of-finite-vector-space, sum-over-a-finite-set, real-power, power-of-a-real-number, floor-function, mathematical-induction]
proof: full
sources:
  - ref: ellenberg-gijswijt-cap-sets
    loc: "Theorem 4, p. 2 와 그 증명, p. 3; Corollary 5, p. 3"
    checked: original
    note: "Theorem 4 는 임의의 유한체에서 합이 0 인 세 계수의 방정식에 대한 것이고, (1)은 원소가 셋인 체의 경우이다. 출처의 증명은 d 를 2(q − 1)n/3 으로 두고, 여기서는 d 를 4n/3 이하인 가장 큰 정수로 둔다. Corollary 5 는 크라메르의 정리로 o(2.756ⁿ) 을 얻는다. (2)는 극한을 쓰지 않고 모든 n 에서 성립하는 상수 3 의 부등식을 유한 합으로 증명한 것이다."
  - ref: zhang-roth-type-theorems
    loc: "3.4. Results in the Model Setting, p. 6; 4.3절, p. 12"
    checked: original
    note: "크루트, 레브, 파흐가 2016년에 다항식 방법을 들여오고 같은 해에 엘런버그와 헤이스베이트가 상한을 얻었다는 것을 적는다. 역사와 맥락의 근거이다. 4.3절에서 그 방법을 소개한다."
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, Conjecture 4.3, p. 8"
    checked: original
    note: "이 정리가 나오기 전의 글로, 세 원소의 체 위의 공간에서 최댓값이 3 보다 작은 수의 거듭제곱으로 눌린다는 것을 추측으로 적는다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Appetizers 의 cap-set 을 다루는 대목의 표, p. 66"
    checked: original
    note: "1차원부터 6차원까지의 정확한 최댓값 2, 4, 9, 20, 45, 112 를 적는다. 예시 '작은 차원에서의 수'의 실제 최댓값 2, 4, 9 와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합은 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 것이고, $\mathrm{m}_n(t)$는 [[cap-set-polynomial-lemma|캡 집합의 다항식 보조정리]]의 것이다. 곧 $\mathrm{m}_n(t)$는 $\alpha_1 + \dots + \alpha_n \le t$인 $\alpha \in \{0, 1, 2\}^n$의 개수이다.

$n$이 자연수이고 $A \subseteq (\mathbb{Z}_3)^n$에 세 항 등차수열이 없다고 하자.

1. (단항식의 개수로 누르기)
   $$
   |A| \le 3\,\mathrm{m}_n\Bigl(\frac{2n}{3}\Bigr)
   $$
   이다.
2. (지수적으로 작다) $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr) \le 2.756^n$이다. 따라서
   $$
   |A| \le 3 \cdot 2.756^n
   $$
   이다.
:::

:::english
For a real number $t$ let $\mathrm{m}_n(t)$ be the number of $\alpha \in \{0, 1, 2\}^n$ with $\alpha_1 + \dots + \alpha_n \le t$. Let $n$ be a positive integer and let $A \subseteq (\mathbb{Z}_3)^n$ contain no three-term arithmetic progression.

1. (Bound by a number of monomials)
   $$
   |A| \le 3\,\mathrm{m}_n\Bigl(\frac{2n}{3}\Bigr).
   $$
2. (Exponentially small) $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr) \le 2.756^n$, and therefore
   $$
   |A| \le 3 \cdot 2.756^n.
   $$
:::

## 직관

$A$에 등차수열이 없다는 것은 서로 다른 두 원소의 합 $a + b$가 $2 \cdot A = \{2 \cdot c : c \in A\}$에 결코 들어가지 않는다는 말입니다. 그러니 $2 \cdot A$ 밖에서 모두 $0$인 다항식을 하나 잡으면, 그 다항식은 $a + b$에서 $0$입니다. 다항식 보조정리의 가정이 저절로 채워집니다.

이제 두 가지를 견주어 봅니다. 차수를 $d$까지 허용한 다항식의 공간은 $\mathrm{m}_n(d)$차원이고, $2 \cdot A$ 밖에서 $0$이라는 조건은 $3^n - |A|$개입니다. $|A|$가 크면 조건을 만족하는 다항식이 많고, 그 가운데에는 $2 \cdot A$ 위에서 $0$이 아닌 값을 많이 갖는 것이 있습니다. 그런데 보조정리는 그런 값이 $2\,\mathrm{m}_n(d/2)$개를 넘지 못한다고 말합니다. 그래서 $|A|$가 클 수 없습니다.

$d$를 $\frac{4n}{3}$ 근처로 잡으면 나타나는 양이 모두 $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr)$ 이하입니다. 성분이 $0, 1, 2$인 벡터의 성분의 합은 평균이 $n$이므로, 합이 $\frac{2n}{3}$ 이하인 것은 전체 $3^n$개 가운데 지수적으로 작은 부분입니다.

## 증명

:::idea
$2 \cdot A$ 밖에서 $0$인 $\mathrm{S}_n(d)$의 다항식의 공간 $V$를 잡는다. $V$에는 $0$이 아닌 값이 $\dim V$개 이상인 다항식이 있고, 다항식 보조정리는 그 개수를 위에서 누른다.
:::

:::hint
함수의 부분공간 $W$에서 $0$이 아닌 값이 가장 많은 $f$를 고른다. 그 개수가 $\dim W$보다 작으면 그 자리들에서 모두 $0$인 $W$의 $0$이 아닌 원소 $g$가 있다. $f + g$를 본다.
:::

:::hint
(2)에서는 $x = \frac35$으로 두고 $\sum_{\alpha} x^{|\alpha|} = (1 + x + x^2)^n$을 쓴다. $|\alpha| \le \frac{2n}{3}$인 항은 모두 $x^{2n/3}$ 이상이다.
:::

:::proof
$F = \mathbb{Z}_3$, $D = \{2 \cdot a : a \in A\}$라 하자. $2 \cdot a = -a$이므로(세 항 등차수열이 없는 집합의 (6)) $a$를 $2 \cdot a$로 보내는 함수는 $F^n$의 전단사이고 $|D| = |A|$이다. $\mathrm{S}_n(d)$는 다항식 보조정리의 것이다.

**함수의 부분공간.** $X$가 유한집합이고 $W$가 [[function-space-on-a-finite-set|함수 공간]] $F^X$의 부분공간이면, $0$이 아닌 값이 $\dim_F W$개 이상인 $f \in W$가 있다. $W$의 원소 가운데 $f(x) \ne 0$인 $x$의 개수가 가장 많은 $f$를 잡고 $\Sigma = \{x \in X : f(x) \ne 0\}$이라 하자. $|\Sigma| < \dim_F W$라고 하면, $W$의 함수를 $\Sigma$로 제한하는 선형사상 $W \to F^\Sigma$의 핵에 $0$이 아닌 $g$가 있다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (5)). $x \in \Sigma$에서 $(f + g)(x) = f(x) \ne 0$이고, $g \ne 0$이므로 $g(x) \ne 0$인 $x$가 있는데 이 $x$는 $\Sigma$ 밖에 있어 $(f + g)(x) = g(x) \ne 0$이다. $f + g \in W$의 $0$이 아닌 값이 $f$보다 많으므로 모순이다.

**(1)** $d \ge 0$이 정수라 하고
$$
\begin{aligned}
V = \{P \in \mathrm{S}_n(d) :\ &\text{모든 } x \in F^n - D \\
&\text{에서 } P(x) = 0\}
\end{aligned}
$$
이라 하자. $V$는 $P$를 $F^n - D$ 위의 함수로 보내는 선형사상 $\mathrm{S}_n(d) \to F^{F^n - D}$의 핵이므로, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)과 (4)의 (iii)에 의해
$$
\dim_F V \ge \mathrm{m}_n(d) - (3^n - |A|)
$$
이다. $P \in V$를 $D$ 위의 함수로 보내는 선형사상은 단사이다. $D$에서 모두 $0$이면 $F^n$ 전체에서 $0$이고, 다항식 보조정리의 (1)에 의해 $P = 0$이기 때문이다. 이 사상의 상은 $F^D$의 $\dim_F V$차원 부분공간이므로, 위의 사실에 의해 $D$에서 $0$이 아닌 값이 $\dim_F V$개 이상인 $P \in V$가 있다.

$a, b \in A$이고 $a \ne b$이면 $a + b \notin D$이다. $a + b = 2 \cdot c$인 $c \in A$가 있으면 $(a, b, c)$는 $a \ne b$이므로 자명하지 않은 해가 되기 때문이다. 따라서 $P(a + b) = 0$이고, 다항식 보조정리의 (2)에 의해 $P(2 \cdot a) \ne 0$인 $a \in A$는 $2\,\mathrm{m}_n\bigl(\frac{d}{2}\bigr)$개 이하이다. 이 개수는 $D$에서 $P$의 $0$이 아닌 값의 개수이므로 $\dim_F V \le 2\,\mathrm{m}_n\bigl(\frac{d}{2}\bigr)$이고
$$
\begin{aligned}
|A| &\le 2\,\mathrm{m}_n\Bigl(\frac{d}{2}\Bigr) + \bigl(3^n - \mathrm{m}_n(d)\bigr)
\end{aligned}
$$
이다.

[[floor-function|바닥 함수]]로 $d = \bigl\lfloor \frac{4n}{3} \bigr\rfloor$로 잡자. $\frac{d}{2} \le \frac{2n}{3}$이므로 $\mathrm{m}_n\bigl(\frac{d}{2}\bigr) \le \mathrm{m}_n\bigl(\frac{2n}{3}\bigr)$이다. 또 $d > \frac{4n}{3} - 1$이므로, 정수 $|\alpha|$가 $|\alpha| < 2n - d$이면 $|\alpha| \le 2n - d - 1 < \frac{2n}{3}$이다. 다항식 보조정리의 (1)의 마지막 등식에 의해 $3^n - \mathrm{m}_n(d) \le \mathrm{m}_n\bigl(\frac{2n}{3}\bigr)$이다. 세 항을 더하면 (1)이다.

**(2)** $x = \frac35$이라 하자. 모든 자연수 $n$에서
$$
\sum_{\alpha \in \{0, 1, 2\}^n} x^{|\alpha|} = (1 + x + x^2)^n = 1.96^n
$$
이다. $n = 1$이면 분명하다. $n \ge 2$이면 $\alpha$를 처음 $n - 1$개의 성분 $\alpha'$과 마지막 성분으로 나누어 $x^{|\alpha|} = x^{|\alpha'|}x^{\alpha_n}$으로 쓰고([[exponent-vectors|지수 벡터]]의 (7)) [[sum-over-a-finite-set|유한집합 위의 합]]의 (8)을 쓰면, 왼쪽은 $n - 1$에서의 합에 $1 + x + x^2$을 곱한 것이다. [[mathematical-induction|귀납법]]으로 등식이 나온다.

$s = x^{2/3}$이라 하자. $0 < x < 1$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $|\alpha| \le \frac{2n}{3}$이면 $x^{|\alpha|} \ge x^{2n/3} = s^n$이다. 위 합에서 이런 $\alpha$의 항만 남기면
$$
\mathrm{m}_n\Bigl(\frac{2n}{3}\Bigr)\,s^n \le 1.96^n
$$
이다. $s^3 = x^2 = 0.36$이므로
$$
\begin{aligned}
\Bigl(\frac{1.96}{s}\Bigr)^3 &= \frac{7.529536}{0.36} < 20.916 \\
&< 20.933 < 2.756^3
\end{aligned}
$$
이고, $\frac{1.96}{s} < 2.756$이다. 따라서 $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr) \le 2.756^n$이고, (1)과 합하면 결론이 나온다.
:::

## 예시와 반례

:::example[작은 차원에서의 수]
$n = 1, 2, 3$에서 $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr)$은 $1, 3, 10$이고 (1)의 상한은 $3, 9, 30$입니다. 실제 최댓값은 $2, 4, 9$입니다. $n = 3$에서는 상한이 공간 전체의 원소의 개수 $27$보다도 큽니다. $n = 4$이면 상한은 $45$로 공간의 원소의 개수 $81$보다 작아집니다.
:::

:::example[메슐럼의 상한과 견주기]
[[meshulam-theorem|메슐럼의 정리]]의 상한 $\frac{2 \cdot 3^n}{n}$은 $3^n$을 $n$으로 나눈 크기이고, $3 \cdot 2.756^n$은 $3^n$에 $\bigl(\frac{2.756}{3}\bigr)^n$을 곱한 크기입니다. $n$이 크면 뒤의 것이 훨씬 작습니다. 계산해 보면 $n \le 51$에서는 메슐럼의 상한이 더 작고 $n = 52$에서 처음으로 순서가 바뀝니다.
:::

:::counterexample[원소가 많은 부분집합]
$A \subseteq (\mathbb{Z}_3)^n$이고 $|A| > 3 \cdot 2.756^n$이면 $A$에 세 항 등차수열이 있습니다. 거꾸로는 성립하지 않습니다. 원소가 셋인 부분군 $\{0, g, 2 \cdot g\}$는 아무리 $n$이 커도 $0 + 2 \cdot g = 2 \cdot g$이므로 그 자체로 세 항 등차수열입니다. 원소의 개수만으로 등차수열을 보장하는 문턱과 등차수열이 있는 가장 작은 집합은 다른 문제입니다.
:::

## 역사와 맥락

크루트, 레브, 파흐가 2016년에 이 종류의 문제에 다항식을 쓰는 방법을 처음 들여왔고, 같은 해에 엘런버그와 헤이스베이트가 그 방법으로 $(\mathbb{Z}_3)^n$의 상한을 얻었습니다(Zhang의 개관 3.4절).

## 확인 질문

:::check[$x = \frac35$ 대신 다른 수를 쓰면 어떻게 되나요?]
$0 < x < 1$인 어떤 $x$를 써도 $\mathrm{m}_n\bigl(\frac{2n}{3}\bigr) \le \bigl(\frac{1 + x + x^2}{x^{2/3}}\bigr)^n$을 얻습니다. 예컨대 $x = \frac12$이면 괄호 안이 약 $2.778$이고, $x = \frac35$이면 약 $2.7551$입니다. 엘런버그와 헤이스베이트의 논문은 가장 좋은 값이 $x = \frac{\sqrt{33} - 1}{8} \approx 0.593$이라고 적습니다.
:::

:::check[$A$가 캡 집합이라는 가정은 증명의 어디에서 쓰였나요?]
$a \ne b$이면 $a + b \notin D$라는 한 곳입니다. 이것이 $V$의 모든 다항식을 다항식 보조정리의 가정에 맞춥니다. 차원을 세는 부분과 (2)는 $A$에 대한 가정을 쓰지 않습니다.
:::
