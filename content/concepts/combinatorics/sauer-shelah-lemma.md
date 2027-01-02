---
title: 사우어–셸라흐 보조정리
title_en: Sauer–Shelah Lemma
aliases: [사우어의 보조정리, 사우어 셸라흐 보조정리, Sauer's lemma, Sauer–Shelah lemma, Vapnik–Chervonenkis lemma]
kind: theorem
field: combinatorics
msc: ["05D05", "68Q32"]
level: undergrad
summary: VC 차원이 d 이하인 가설류가 점 n 개 위에 남기는 무늬의 개수는 원소가 n 개인 집합의 부분집합 가운데 원소가 d 개 이하인 것의 개수를 넘지 않는다. 그래서 성장함수는 모든 n 에서 2ⁿ 이거나, 어느 곳부터는 n 의 거듭제곱으로 눌린다. 파조르 부등식에서 얻고, 이 한계가 실제로 나타나는 가설류를 든다.
requires: [shattering-and-growth-function, vc-dimension, binomial-coefficient, real-power, finite-sum-of-reals, number-of-functions, pajor-inequality, number-of-subsets-of-given-size, power-of-a-real-number, binomial-theorem, laws-of-exponential-function, infinite-subsets-of-naturals]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Lemma 6 과 증명, pp. 79–81"
    checked: original
    note: "Lemma 6 은 VC 차원이 d 인 가설류에 대하여 (1)의 부등식을 적고, 그 합이 n ≤ d 이면 2ⁿ 이하, n > d 이면 (en/d)^d 이하라고 적는다. 첫 부등식의 증명은 표의 열을 눌러 바꾸는 방법이고 이 항목은 파조르 부등식에서 얻는다. 둘째 부등식의 계산은 (2)의 증명과 같다(p. 81). 출처는 d = 0 을 따로 말하지 않는다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.2, Theorem 10 과 그 앞의 계산, p. 87"
    checked: original
    note: "Theorem 10 이 (1)이고 증명은 다른 책에 맡긴다. 앞의 계산에서 (2)의 부등식을 같은 방법으로 얻는다. Theorem 10 뒤에서 VC 차원이 무한하면 2^m, 유한하면 m 이 커질 때 다항식 꼴이라고 설명한다((3))."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Finset.card_shatterer_le_sum_vcDim, Shatter.lean:195–203"
    checked: original
    note: "부서지는 집합의 개수가 VC 차원까지의 이항계수의 합 이하라는 것이다. 파조르 부등식과 합치면 (1)의 집합 꼴이 된다. 이 항목의 증명의 길과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 가설류와 성장함수 $\operatorname{growth}_{\mathcal{H}}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]], VC 차원은 [[vc-dimension|VC 차원]]의 것이다. 이항계수 $C(n, i)$는 [[binomial-coefficient|이항계수]], 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이고, 합의 기호는 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

$X$가 공집합이 아닌 집합이고 $\mathcal{H}$가 $X$ 위의 공집합이 아닌 이진 가설류이며, $d$와 $n$이 $0$ 이상인 정수라 하자.

1. (**사우어–셸라흐 보조정리**, Sauer–Shelah lemma) $\operatorname{VCdim} \mathcal{H} \le d$이면
   $$
   \operatorname{growth}_{\mathcal{H}}(n) \le \sum_{i=0}^{d} C(n, i)
   $$
   이다. $i > n$인 항은 $0$이므로 오른쪽은 $i = 0$부터 $\min\{d, n\}$까지의 합과 같다.
2. (거듭제곱 꼴) $n \ge d \ge 1$이면
   $$
   \sum_{i=0}^{d} C(n, i) \le \Bigl(\frac{en}{d}\Bigr)^{d}
   $$
   이다. 따라서 $1 \le d$이고 $\operatorname{VCdim} \mathcal{H} \le d \le n$이면 $\operatorname{growth}_{\mathcal{H}}(n) \le (en/d)^d$이다. $\operatorname{VCdim} \mathcal{H} = 0$이면 $\operatorname{growth}_{\mathcal{H}}(n) = 1$이다.
3. (두 갈래) $\operatorname{VCdim} \mathcal{H} = \infty$이면 모든 $n$에서 $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$이다. $\operatorname{VCdim} \mathcal{H} = d < \infty$이면 $n \le d$에서 $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$이고, $n > d$에서 $\operatorname{growth}_{\mathcal{H}}(n) < 2^n$이며 (1)과 (2)의 한계가 성립한다.
4. (한계가 나타나는 가설류) $X$가 무한집합이거나 원소를 $\max\{n, d\}$개 이상 갖는 유한집합이라 하자. 값이 $1$인 점이 $d$개 이하인 함수 전체의 집합 $\mathcal{H}_{\le d}$의 VC 차원은 $d$이고
   $$
   \operatorname{growth}_{\mathcal{H}_{\le d}}(n) = \sum_{i=0}^{d} C(n, i)
   $$
   이다.
:::

:::english
Binary hypothesis classes and the growth function $\operatorname{growth}_{\mathcal{H}}$ are as in the entry on shattered sets and the growth function, and the VC dimension is as in the entry on it. The binomial coefficient $C(n, i)$, the number $e$ and the sign for finite sums are as in the entries on binomial coefficients, real powers and finite sums of real numbers.

Let $X$ be a nonempty set, $\mathcal{H}$ a nonempty binary hypothesis class on $X$, and $d$, $n$ integers with $d, n \ge 0$.

1. (**Sauer–Shelah lemma**) If $\operatorname{VCdim} \mathcal{H} \le d$, then
   $$
   \operatorname{growth}_{\mathcal{H}}(n) \le \sum_{i=0}^{d} C(n, i).
   $$
   Terms with $i > n$ are $0$, so the right-hand side equals the sum from $i = 0$ to $\min\{d, n\}$.
2. (Power form) If $n \ge d \ge 1$, then
   $$
   \sum_{i=0}^{d} C(n, i) \le \Bigl(\frac{en}{d}\Bigr)^{d}.
   $$
   Hence if $1 \le d$ and $\operatorname{VCdim} \mathcal{H} \le d \le n$, then $\operatorname{growth}_{\mathcal{H}}(n) \le (en/d)^d$. If $\operatorname{VCdim} \mathcal{H} = 0$, then $\operatorname{growth}_{\mathcal{H}}(n) = 1$.
3. (Dichotomy) If $\operatorname{VCdim} \mathcal{H} = \infty$, then $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$ for all $n$. If $\operatorname{VCdim} \mathcal{H} = d < \infty$, then $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$ for $n \le d$, while for $n > d$ we have $\operatorname{growth}_{\mathcal{H}}(n) < 2^n$ and the bounds in (1) and (2) hold.
4. (Classes attaining the bound) Let $X$ be infinite or a finite set with at least $\max\{n, d\}$ elements. The set $\mathcal{H}_{\le d}$ of all functions with value $1$ at no more than $d$ points has VC dimension $d$, and
   $$
   \operatorname{growth}_{\mathcal{H}_{\le d}}(n) = \sum_{i=0}^{d} C(n, i).
   $$
:::

## 직관

VC 차원이 $d$라는 말은 점 $d + 1$개를 어떻게 골라도 나타나지 않는 무늬가 하나는 있다는 말입니다. 겉보기에는 매우 약한 조건입니다. 점 $d + 1$개마다 무늬 $2^{d+1}$개 가운데 하나만 빠져도 되기 때문입니다. 그런데 점이 많아지면 이 작은 제약이 쌓여 무늬의 개수를 크게 줄입니다.

$d = 3$이고 $n = 100$이면 $2^{100}$은 31자리 수입니다. 한계 $C(100, 0) + C(100, 1) + C(100, 2) + C(100, 3)$은 $166751$입니다. VC 차원이 $d$로 정해져 있으면 무늬의 개수의 로그는 $n$에 비례해서 커지지 못하고 $d \ln n$에 상수를 더한 것 아래에 머뭅니다.

그래서 성장함수에는 중간이 없습니다. 끝까지 $2^n$이거나, VC 차원을 지난 뒤로는 $n$의 $d$제곱에 상수를 곱한 것 아래에 있습니다. $2^n$보다는 작지만 어떤 다항식보다도 빠르게 커지는 성장함수는 없습니다.

## 증명

:::idea
점 $n$개 위의 무늬를 번호 집합 $\{1, \dots, n\}$의 부분집합으로 바꾼다. 파조르 부등식에 의해 그 개수는 부서지는 번호 집합의 개수 이하이고, 부서지는 번호 집합은 원소가 $d$개를 넘지 않는다.
:::

:::hint
(2)에서는 $0 \le i \le d$일 때 $(d/n)^d \le (d/n)^i$임을 써서 합에 $(d/n)^i$을 넣고 이항정리를 쓰십시오.
:::

:::proof
**(1)의 증명.** $x_1, \dots, x_n$이 $X$의 원소의 열이라 하고 $A = \{1, \dots, n\}$이라 하자. $h \in \mathcal{H}$마다 $F_h = \{i \in A : h(x_i) = 1\}$이라 하고 $\mathcal{F} = \{F_h : h \in \mathcal{H}\}$라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 무늬 $(h(x_1), \dots, h(x_n))$과 부분집합 $F_h$는 일대일로 짝이 맞으므로 $|\mathcal{H}[x_1, \dots, x_n]| = |\mathcal{F}|$이다.

$\mathcal{F}$가 $I \subseteq A$를 부순다고 하자. $i, j \in I$이고 $i \ne j$이면 $F_h \cap I = \{i\}$인 $h$가 있다. 이 $h$에서 $h(x_i) = 1$이고 $h(x_j) = 0$이므로 $x_i \ne x_j$이다. 따라서 $D = \{x_i : i \in I\}$는 원소를 $|I|$개 갖는다. $y : D \to \{0, 1\}$이 함수이면 $B = \{i \in I : y(x_i) = 1\}$에 대하여 $F_h \cap I = B$인 $h$가 있고, 이 $h$는 $D$에서 $y$와 같다. 곧 $\mathcal{H}$는 $D$를 부순다. 따라서 $|I| \le \operatorname{VCdim} \mathcal{H} \le d$이다.

[[pajor-inequality|파조르 부등식]]의 (1)에 의해 $|\mathcal{F}|$는 $\mathcal{F}$가 부수는 집합의 개수 이하이고, 그것은 원소가 $d$개 이하인 $A$의 부분집합의 개수 이하이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 이 개수는 $\sum_{i=0}^{d} C(n, i)$이다. 이항계수의 (2)에 의해 $i > n$이면 $C(n, i) = 0$이다. 열을 마음대로 정했으므로 (1)이 나온다.

**(2)의 증명.** $n \ge d \ge 1$이면 $0 < d/n \le 1$이므로 $0 \le i \le d$에서 $(d/n)^d \le (d/n)^i$이다([[power-of-a-real-number|실수의 거듭제곱]]의 (6)). 이항계수는 $0$ 이상이므로 [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
&\Bigl(\frac{d}{n}\Bigr)^{d} \sum_{i=0}^{d} C(n, i) \\
&\quad \le \sum_{i=0}^{d} C(n, i) \Bigl(\frac{d}{n}\Bigr)^{i} \\
&\quad \le \sum_{i=0}^{n} C(n, i) \Bigl(\frac{d}{n}\Bigr)^{i} \\
&\quad = \Bigl(1 + \frac{d}{n}\Bigr)^{n}
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (3)에 의해 $(1 + d/n)^n \le \exp(d/n)^n = \exp(d) = e^d$이다. 양변에 $(n/d)^d$를 곱하면 부등식이 나온다. 둘째 문장은 (1)에서 나온다. $\operatorname{VCdim} \mathcal{H} = 0$이면 (1)에서 $d = 0$으로 두어 $\operatorname{growth}_{\mathcal{H}}(n) \le C(n, 0) = 1$을 얻고, 부서지는 집합과 성장함수의 (2)에 의해 $1$ 이상이다.

**(3)의 증명.** VC 차원의 (1)의 (i)과 (ii)에 의해, $\operatorname{VCdim} \mathcal{H} = \infty$이면 모든 $n$에서 값이 $2^n$이고, $\operatorname{VCdim} \mathcal{H} = d$이면 값이 $2^n$인 것은 정확히 $n \le d$일 때이다. 값은 늘 $2^n$ 이하이므로 $n > d$에서는 $2^n$보다 작다.

**(4)의 증명.** [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (1)의 (v)에 의해 $X$에는 원소를 $d$개 갖는 부분집합 $D$와 원소를 $n$개 갖는 부분집합 $E$가 있다. $D$의 부분집합은 모두 원소가 $d$개 이하이므로, $y : D \to \{0, 1\}$을 $D$ 밖에서 $0$으로 늘린 함수는 $\mathcal{H}_{\le d}$의 원소이다. 곧 $D$는 부서진다. 원소를 $d + 1$개 갖는 집합에서 모두 $1$인 함수는 $\mathcal{H}_{\le d}$에 없으므로 그런 집합은 부서지지 않는다. 따라서 VC 차원은 $d$이다.

$E$의 원소를 늘어놓은 열 위의 무늬는 $1$이 $d$개 이하인 열 전체이다. 원소가 $d$개 이하인 $B \subseteq E$마다 $B$에서만 $1$인 함수가 $\mathcal{H}_{\le d}$에 있고, $\mathcal{H}_{\le d}$의 함수가 $E$에서 $1$인 점은 $d$개 이하이기 때문이다. 그 개수는 $\sum_{i=0}^{d} C(n, i)$이므로 성장함수의 값은 이 수 이상이고, (1)에 의해 이 수 이하이다.
:::

## 예시와 반례

:::example[두 한계를 견주기]
$d = 2$, $n = 10$이면 (1)의 한계는 $1 + 10 + 45 = 56$입니다. (2)의 한계는 $(5e)^2 \approx 184.7$입니다. 모든 무늬의 개수 $2^{10} = 1024$보다 둘 다 작습니다. (2)는 계산하기 쉽지만 (1)보다 느슨합니다.
:::

:::counterexample[n 이 d 보다 작을 때의 거듭제곱 꼴]
(2)의 조건 $n \ge d$는 뺄 수 없습니다. $d = 10$이고 $n = 1$이면 $(en/d)^d = (e/10)^{10}$은 $0.00001$보다 작지만 $C(1, 0) + C(1, 1) = 2$입니다.
:::

:::counterexample[거듭제곱 꼴이 아무것도 말해 주지 않는 경우]
$n = d \ge 1$이면 (2)의 한계는 $e^d$이고 이것은 $2^d$보다 큽니다. 이때 부서지는 집합과 성장함수의 (2)가 주는 한계 $2^n$이 더 좋습니다. (2)는 $n$이 $d$보다 충분히 클 때 쓸모가 있습니다.
:::

## 확인 질문

:::check[VC 차원이 1 인 가설류가 서로 다른 점 5 개 위에 무늬를 7 개 남길 수 있는가?]
남길 수 없습니다. (1)에서 $d = 1$, $n = 5$로 두면 무늬는 $1 + 5 = 6$개 이하입니다.
:::

:::check[어떤 가설류가 점 4 개 위에 무늬를 12 개 남긴다. VC 차원에 관하여 무엇을 말할 수 있는가?]
$3$ 이상입니다. VC 차원이 $2$ 이하이면 (1)에 의해 무늬가 $1 + 4 + 6 = 11$개 이하여야 합니다.
:::
