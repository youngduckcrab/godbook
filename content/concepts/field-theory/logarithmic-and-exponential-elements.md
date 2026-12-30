---
title: 로그형 원소와 지수형 원소
title_en: Logarithmic and Exponential Elements
aliases: [로그형 원소, 지수형 원소, 초월적인 로그와 지수, 새 상수가 없는 확대, transcendental logarithm, transcendental exponential, no new constants]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 초월적인 원소 t 의 미분이 밑체에 속하면 로그형, t 의 로그 미분이 밑체에 속하면 지수형이라 한다. 상수가 늘어나지 않으면 t 의 다항식의 차수가 미분할 때 어떻게 변하는지 정해지고, 기약 다항식은 (지수형에서 t 를 빼면) 자기 미분을 나누지 않는다. 주어진 원소가 그런 원소인지는 밑체 안의 방정식으로 판정된다.
requires: [derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, algebraic-element-and-minimal-polynomial, irreducible-polynomial, degree-of-a-polynomial, characteristic-of-a-ring, finite-sums-in-a-ring, rational-functions-with-elementary-form]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "2절, Proposition 2.5, p. 6"
    checked: original
    note: "출처는 상수체가 같고 t 가 초월적이며 t′ 이나 t′/t 가 밑체에 속한다는 가정을 이 명제에서 둔다. 이 항목은 그 가정에 로그형, 지수형이라는 이름을 붙이고, 그런 원소를 붙인 체의 다항식이 미분할 때 어떻게 변하는지를 따로 증명한다."
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3절 The Risch Algorithm, p. 7; 3.2절 The Polynomial Part, pp. 9–10"
    checked: original
    note: "출처는 초등 확대를 만드는 원소를 logarithmic, exponential, algebraic 으로 나누고, 로그를 붙인 체의 다항식과 지수를 붙인 체의 음의 거듭제곱까지 든 합에 대해 적분의 꼴을 증명 없이 적은 뒤 계수를 비교해 구한다고 한다. (1)과 (2)는 그 계수 비교에 쓰는 식이다. 출처의 logarithmic 과 exponential 은 밑체의 원소 u 의 로그와 지수이고, 이 항목의 로그형과 지수형은 t′ 이나 t′/t 가 밑체에 속하는 초월적인 원소 모두이다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.2.3절, Definition 2.3, p.4; 2.4.5–2.4.6절의 각주 3 과 4, pp.20–21"
    checked: original
    note: "출처의 Definition 2.3 은 t′ 이나 t′/t 가 밑체에 속하고 t 가 초월적인 확대를 다룬다. 각주 3 은 밑체에 속하지 않는 적분이 초월적이라는 것, 각주 4 는 적분의 지수가 대수적이면 그 거듭제곱 가운데 밑체의 원소가 있다는 것을 적고 증명은 다른 문헌에 맡긴다. (3)의 (i)과 (ii)는 이것을 새 상수가 없다는 조건과 함께 적고 최소다항식을 미분해 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, 미분 부분환, 로그 미분은 [[derivation-of-a-ring|환의 미분]]의 것이고 $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이다. $K(t)$, $K[t]$, 유리함수체는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], 초월적과 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. $t$가 $K$ 위에서 초월적이면 $K(t)$는 $K$ 위의 $t$의 유리함수체이고, $K[t]$의 원소에 쓰는 차수, 최고차계수, 모닉, 기약, 나누어떨어짐은 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $L$이 $K$의 미분 확대체이며 $t \in L$이라 하자. $C = \operatorname{Const}(K)$로 둔다.

**로그형 원소와 지수형 원소.** $t$가 $K$ 위의 **로그형 원소**(logarithmic element)인 것은 정확히 $t$가 $K$ 위에서 초월적이고 $t' \in K$일 때이다. $t$가 $K$ 위의 **지수형 원소**(exponential element)인 것은 정확히 $t$가 $K$ 위에서 초월적이고 $\dfrac{t'}{t} \in K$일 때이다. 어느 경우에나 $K(t)$는 $L$의 미분 부분체이다. $\operatorname{Const}(K(t)) = C$일 때 **$K(t)$에 새 상수가 없다**고 한다.

$t$가 $K$ 위에서 초월적일 때, 정수 $N \ge 0$과 $a_{-N}, \dots, a_N \in K$로 $\sum_{j=-N}^{N} a_jt^j$로 쓰이는 원소 전체를 $K[t, t^{-1}]$로 쓴다. 다음이 성립한다.

1. (로그형) $t$가 $K$ 위의 로그형 원소이고 $b = t'$이라 하자.
   - (i) $n \ge 0$, $a_0, \dots, a_n \in K$이고 $a_{n+1} = 0$으로 두면
     $$
     \begin{aligned}
     &\Bigl(\sum_{j=0}^{n} a_jt^j\Bigr)' \\
     &\quad = \sum_{j=0}^{n} \bigl(a_j' \\
     &\qquad\quad + (j+1) \cdot a_{j+1}b\bigr)t^j
     \end{aligned}
     $$
     이다. 따라서 $K[t]$는 $K(t)$의 미분 부분환이다.
   - (ii) $K(t)$에 새 상수가 없다고 하자. $f \in K[t]$의 차수가 $n \ge 1$이고 최고차계수가 $a$이면 $f' \ne 0$이고, $a \notin C$이면 $\deg f' = n$, $a \in C$이면 $\deg f' = n - 1$이다. 따라서 $f \in K[t]$이고 $f' \in K$이면 $f = ct + a_0$인 $c \in C$와 $a_0 \in K$가 있다.
   - (iii) $K(t)$에 새 상수가 없으면, $K[t]$의 모든 모닉 기약인 원소 $p$에서 $p \nmid p'$이다.
2. (지수형) $t$가 $K$ 위의 지수형 원소이고 $b = \dfrac{t'}{t}$이라 하자.
   - (i) $K[t, t^{-1}]$의 원소를 $\sum_{j=-N}^{N} a_jt^j$로 쓸 때 계수는 하나로 정해지고($N$을 늘려 붙인 계수는 $0$이다),
     $$
     \begin{aligned}
     &\Bigl(\sum_{j=-N}^{N} a_jt^j\Bigr)' \\
     &\quad = \sum_{j=-N}^{N} \bigl(a_j' + j \cdot ba_j\bigr)t^j
     \end{aligned}
     $$
     이다. $K[t]$와 $K[t, t^{-1}]$은 $K(t)$의 미분 부분환이다. $f \in K(t)$가 $K[t, t^{-1}]$의 원소인 것은 정확히 $f$가 $t$가 아닌 모든 모닉 기약 $q \in K[t]$에서 [[order-at-an-irreducible-polynomial|극이 없을]] 때이다.
   - (ii) $K(t)$에 새 상수가 없다고 하자. $a \in K$, $a \ne 0$이고 $j$가 $0$이 아닌 정수이면 $a' + j \cdot ba \ne 0$이다. 따라서 $f \in K[t, t^{-1}]$이고 $f' \in K$이면 $f \in K$이다.
   - (iii) $K(t)$에 새 상수가 없으면, $K[t]$의 $t$가 아닌 모든 모닉 기약인 원소 $p$에서 $p \nmid p'$이다. $t$는 $t'$을 나눈다.
3. (판정) 여기서는 $t \in L$이 초월적이라고 가정하지 않는다.
   - (i) $b = t' \in K$라 하자. $t$가 $K$ 위에서 초월적이고 $K(t)$에 새 상수가 없는 것은 정확히 $a' = b$인 $a \in K$가 없을 때이다.
   - (ii) $t \ne 0$이고 $b = \dfrac{t'}{t} \in K$라 하자. $t$가 $K$ 위에서 초월적이고 $K(t)$에 새 상수가 없는 것은 정확히 $\dfrac{a'}{a} = n \cdot b$인 정수 $n \ge 1$과 $a \in K$, $a \ne 0$이 없을 때이다.
:::

:::english
Let $K$ be a differential field of characteristic $0$, $L$ a differential extension field of $K$ and $t \in L$. Put $C = \operatorname{Const}(K)$. If $t$ is transcendental over $K$, then $K(t)$ is the field of rational functions in $t$ over $K$, and degree, leading coefficient, monic, irreducible and divisibility for elements of $K[t]$ are those of polynomials.

**Logarithmic and exponential elements.** $t$ is a **logarithmic element** over $K$ exactly when $t$ is transcendental over $K$ and $t' \in K$. $t$ is an **exponential element** over $K$ exactly when $t$ is transcendental over $K$ and $\dfrac{t'}{t} \in K$. In either case $K(t)$ is a differential subfield of $L$. When $\operatorname{Const}(K(t)) = C$ we say that **$K(t)$ has no new constants**.

When $t$ is transcendental over $K$, $K[t, t^{-1}]$ denotes the set of all elements of the form $\sum_{j=-N}^{N} a_jt^j$ with an integer $N \ge 0$ and $a_{-N}, \dots, a_N \in K$. The following hold.

1. (Logarithmic) Let $t$ be a logarithmic element over $K$ and $b = t'$.
   - (i) If $n \ge 0$, $a_0, \dots, a_n \in K$ and $a_{n+1} = 0$, then
     $$
     \begin{aligned}
     &\Bigl(\sum_{j=0}^{n} a_jt^j\Bigr)' \\
     &\quad = \sum_{j=0}^{n} \bigl(a_j' \\
     &\qquad\quad + (j+1) \cdot a_{j+1}b\bigr)t^j.
     \end{aligned}
     $$
     Hence $K[t]$ is a differential subring of $K(t)$.
   - (ii) Suppose $K(t)$ has no new constants. If $f \in K[t]$ has degree $n \ge 1$ and leading coefficient $a$, then $f' \ne 0$, and $\deg f' = n$ if $a \notin C$, while $\deg f' = n - 1$ if $a \in C$. Hence if $f \in K[t]$ and $f' \in K$, then $f = ct + a_0$ for some $c \in C$ and $a_0 \in K$.
   - (iii) If $K(t)$ has no new constants, then $p \nmid p'$ for every monic irreducible element $p$ of $K[t]$.
2. (Exponential) Let $t$ be an exponential element over $K$ and $b = \dfrac{t'}{t}$.
   - (i) The coefficients of an element of $K[t, t^{-1}]$ written as $\sum_{j=-N}^{N} a_jt^j$ are uniquely determined (coefficients added by enlarging $N$ are $0$), and
     $$
     \begin{aligned}
     &\Bigl(\sum_{j=-N}^{N} a_jt^j\Bigr)' \\
     &\quad = \sum_{j=-N}^{N} \bigl(a_j' + j \cdot ba_j\bigr)t^j.
     \end{aligned}
     $$
     $K[t]$ and $K[t, t^{-1}]$ are differential subrings of $K(t)$. An element $f \in K(t)$ belongs to $K[t, t^{-1}]$ exactly when $f$ has no pole at any monic irreducible $q \in K[t]$ other than $t$.
   - (ii) Suppose $K(t)$ has no new constants. If $a \in K$, $a \ne 0$ and $j$ is a nonzero integer, then $a' + j \cdot ba \ne 0$. Hence if $f \in K[t, t^{-1}]$ and $f' \in K$, then $f \in K$.
   - (iii) If $K(t)$ has no new constants, then $p \nmid p'$ for every monic irreducible element $p$ of $K[t]$ other than $t$. The element $t$ divides $t'$.
3. (Criterion) Here $t \in L$ is not assumed to be transcendental.
   - (i) Let $b = t' \in K$. Then $t$ is transcendental over $K$ and $K(t)$ has no new constants exactly when there is no $a \in K$ with $a' = b$.
   - (ii) Let $t \ne 0$ and $b = \dfrac{t'}{t} \in K$. Then $t$ is transcendental over $K$ and $K(t)$ has no new constants exactly when there are no integer $n \ge 1$ and $a \in K$, $a \ne 0$, with $\dfrac{a'}{a} = n \cdot b$.
:::

## 직관

$x^2$을 미분하면 차수가 하나 내려가지만 $(\log x)^2$과 $(e^x)^2$은 그렇지 않습니다. 로그를 변수 $t$로 보고 다항식을 미분하면, 최고차계수가 상수일 때만 차수가 내려갑니다. $x\,t$의 미분은 $t + 1$이고 차수가 그대로입니다. 지수를 변수로 보면 $t^j$의 미분은 다시 $t^j$에 밑체의 원소를 곱한 것이어서, 차수별로 칸이 나뉜 채 칸마다 따로 미분됩니다. (1)과 (2)는 이 두 가지 움직임을 적은 것입니다.

두 경우에 똑같이 필요한 것은 "새 상수가 없다"는 가정입니다. 차수가 두 단계 이상 떨어지거나 어떤 다항식의 미분이 $0$이 되려면 계수들 사이에 우연한 관계가 있어야 하는데, 그런 관계가 있으면 밑체에 없던 상수가 만들어집니다. 증명은 이 말을 거꾸로 읽습니다. 상수가 늘지 않으면 우연한 관계도 없습니다.

(3)은 그 가정을 확인하는 방법입니다. 로그라면 "밑체에서 이미 적분되는가", 지수라면 "몇 제곱하면 밑체의 원소의 상수배가 되는가"만 보면 됩니다. 새 원소를 붙이기 전에 밑체 안에서만 따질 수 있습니다.

## 증명

:::idea
로그형에서는 $a' = b$인 $a \in K$가 없다는 것, 지수형에서는 $\frac{a'}{a} = n \cdot b$인 $n \ge 1$과 $a$가 없다는 것만으로 (1)과 (2)를 모두 얻는다. 그 조건은 새 상수가 없다는 가정에서 나오고, 거꾸로 $p \nmid p'$에서 새 상수가 없다는 것이 나온다.
:::

:::hint
$a' = b = t'$이면 $t - a$는 무엇입니까? $\frac{a'}{a} = n \cdot b$이면 $t^na^{-1}$은 무엇입니까?
:::

:::hint
$p$가 모닉이면 $p'$의 $t^n$의 계수는 로그형에서 $0$이고 지수형에서 $n \cdot b$입니다. 로그형에서는 그다음 계수를, 지수형에서는 상수항을 보십시오.
:::

:::proof
$K$의 표수가 $0$이므로 정수 $m \ne 0$에서 $m \cdot 1$은 $K$의 가역원이고, 미분 상수의 (1)의 (i)에 의해 $m \cdot 1$과 그 역원은 $C$에 속한다. $t' \in K$이거나 $t' = bt$, $b \in K$이므로 유리함수체의 미분의 (5)의 (ii)에 의해 $K(t)$는 $L$의 미분 부분체이다. $t$가 초월적이면 $K(t)$의 미분은 $t' \in K[t]$인 미분이다.

**1의 (i).** $F = \sum_{j=0}^{n} a_jX^j$로 두면 환의 미분의 (5)의 (i)에 의해 $F(t)' = F^{\delta}(t) + F'(t)b$이다. $F'(t) = \sum_{j=0}^{n} (j+1) \cdot a_{j+1}t^j$이므로 식을 얻는다.

**2의 (i).** $\sum_{j=-N}^{N} a_jt^j = \sum_{j=-N}^{N} \tilde{a}_jt^j$이면 $t^N$을 곱한 등식은 $t$의 다항식의 등식이고, $t$가 초월적이므로 계수가 같다. 환의 미분의 (2)의 (ii)에 의해 모든 정수 $j$에서 $(t^j)' = j \cdot t^{j-1}t' = j \cdot bt^j$이다. 여기서 식을 얻는다. $K[t]$와 $K[t, t^{-1}]$은 $1$을 원소로 갖는 부분환이고, 식에 의해 미분에 닫혀 있다. $K[t, t^{-1}]$은 $at^{-m}$($a \in K[t]$, $m \ge 0$) 꼴의 원소 전체이다. 따라서 마지막 말은 $f = 0$이면 양쪽이 다 참이고, $f \ne 0$이면 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (2)의 (iii)을 $p = t$에 쓴 것이다.

**3에서 새 상수가 없으면 $a$가 없다.** (i) $t$가 초월적이고 새 상수가 없는데 $a \in K$가 $a' = b$라 하자. $(t - a)' = 0$이므로 $t - a \in C \subseteq K$이고 $t \in K$이다. $t$가 초월적이라는 것에 모순이다. (ii) $\frac{a'}{a} = n \cdot b$, $n \ge 1$, $a \in K$, $a \ne 0$이라 하자. 환의 미분의 (3)에 의해 $t^na^{-1}$의 로그 미분은 $n \cdot b - \frac{a'}{a} = 0$이므로 $t^na^{-1}$은 $K(t)$의 상수이고 $C$에 속한다. 그러면 $c = t^n \in K$이고 $t$는 $X^n - c$의 근이 되어 모순이다.

이제 다음 두 조건을 생각한다.

- (ㄱ) $a' = b$인 $a \in K$가 없다.
- (ㄴ) $\frac{a'}{a} = n \cdot b$인 정수 $n \ge 1$과 $a \in K$, $a \ne 0$이 없다.

방금 보인 것에 의해, 로그형 원소 $t$에 대해 새 상수가 없으면 (ㄱ)이, 지수형 원소 $t$에 대해 새 상수가 없으면 (ㄴ)이 성립한다. (1)의 (ii), (iii)은 (ㄱ)만으로, (2)의 (ii), (iii)은 (ㄴ)만으로 증명한다.

**1의 (ii).** 로그형이고 (ㄱ)이 성립한다고 하자. $f = \sum_{j=0}^{n} a_jt^j$, $n \ge 1$, $a_n = a \ne 0$이다. (i)에 의해 $f'$의 $t^n$의 계수는 $a'$이고 $t^{n-1}$의 계수는 $a_{n-1}' + n \cdot ab$이며 $n$보다 높은 차수의 항은 없다. $a \notin C$이면 $a' \ne 0$이므로 $\deg f' = n$이다. $a \in C$이면 $t^n$의 계수는 $0$이다. 이때 $a_{n-1}' + n \cdot ab = 0$이면 $c = -(n \cdot a)^{-1} \in C$에 대하여 $(ca_{n-1})' = ca_{n-1}' = b$가 되어 (ㄱ)에 어긋난다. 따라서 $\deg f' = n - 1$이다.

$f \in K[t]$이고 $f' \in K$라 하자. $f$가 $0$이거나 차수가 $0$이면 $c = 0$, $a_0 = f$이다. 차수가 $n \ge 1$이면 $f'$은 $0$이 아니고 차수가 $0$이어야 하므로 $n = 1$이고 최고차계수는 $C$에 속한다.

**1의 (iii).** $p$의 차수를 $n \ge 1$이라 하자. 최고차계수 $1$은 $C$에 속하므로 (ii)에 의해 $p' \ne 0$이고 $\deg p' = n - 1 < \deg p$이다. 따라서 $p \nmid p'$이다.

**2의 (ii).** (ㄴ)이 성립한다고 하자. $a' + j \cdot ba = 0$이면 $\frac{a'}{a} = (-j) \cdot b$이고, 환의 미분의 (3)에 의해 $a^{-1}$의 로그 미분은 $j \cdot b$이다. $j < 0$이면 앞의 등식이, $j > 0$이면 뒤의 등식이 (ㄴ)에 어긋난다. $f = \sum_{j=-N}^{N} a_jt^j$이고 $f' \in K$이면, (i)과 계수의 유일성에 의해 $j \ne 0$인 모든 $j$에서 $a_j' + j \cdot ba_j = 0$이므로 $a_j = 0$이다. 따라서 $f = a_0 \in K$이다.

**2의 (iii).** $t' = bt$이므로 $t \mid t'$이다. $p = \sum_{j=0}^{n} a_jt^j$가 모닉 기약이고 $p \ne t$라 하자. $n \ge 1$, $a_n = 1$이다. $t \mid p$이면 [[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)에 의해 $p = t$이므로 $t \nmid p$이고, 따라서 $a_0 \ne 0$이다. (i)에 의해 $p'$은 $0$이거나 차수가 $n$ 이하이고, $t^n$의 계수는 $n \cdot b$, 상수항은 $a_0'$이다. $p \mid p'$이라 하면 차수를 비교해 $p' = ep$인 $e \in K$가 있고, $t^n$의 계수에서 $e = n \cdot b$이다. 상수항에서 $a_0' = n \cdot ba_0$이므로 (ㄴ)에 어긋난다.

**3에서 $a$가 없으면 $t$는 초월적이다.** $t$가 $K$ 위에서 대수적이라 하고 $m = X^n + a_{n-1}X^{n-1} + \cdots + a_0$이 그 최소다항식이라 하자. $n \ge 1$이다. 환의 미분의 (5)의 (i)에 의해 $0 = m(t)' = m^{\delta}(t) + m'(t)t'$이다.

(i) $g = m^{\delta} + bm' \in K[X]$이면 $g(t) = 0$이다. $m^{\delta}$와 $m'$은 $0$이거나 차수가 $n$보다 작으므로 $g$도 그렇다. 대수적 원소와 최소다항식의 (3)의 (ii)에 의해 $g = 0$이다. $X^{n-1}$의 계수에서 $a_{n-1}' + n \cdot b = 0$이므로 $a = -(n \cdot 1)^{-1}a_{n-1} \in K$가 $a' = b$를 만족한다. $n = 1$이면 $a = -a_0 = t$이다.

(ii) $g = m^{\delta} + bXm' - (n \cdot b)m \in K[X]$이면 $t' = bt$이고 $m(t) = 0$이므로 $g(t) = 0$이다. $g$의 $X^n$의 계수는 $0 + n \cdot b - n \cdot b = 0$이므로 $g$는 $0$이거나 차수가 $n$보다 작고, 따라서 $g = 0$이다. 상수항에서 $a_0' = n \cdot ba_0$이다. $a_0 = 0$이면 $X \mid m$이고 $m$이 기약이므로 $m = X$, 곧 $t = 0$이 되어 가정에 어긋난다. 그래서 $a_0 \ne 0$이고 $a = a_0$이 $\frac{a'}{a} = n \cdot b$를 만족한다.

두 경우 모두 $a$가 없다는 조건에 어긋나므로 $t$는 초월적이다.

**3에서 $a$가 없으면 새 상수가 없다.** 이제 $t$는 로그형 원소이고 (ㄱ)이 성립하거나, 지수형 원소이고 (ㄴ)이 성립한다. $f \in \operatorname{Const}(K(t))$, $f \ne 0$이라 하자. $p$가 모닉 기약이고 지수형일 때는 $p \ne t$라 하면, 위에서 증명한 (1)의 (iii)과 (2)의 (iii)에 의해 $p \nmid p'$이다. $\operatorname{ord}_p(f) \ne 0$이면 기약 다항식에서의 차수와 로그 미분의 (3)의 (ii)에 의해 $f' \ne 0$이므로 모순이다. 따라서 그런 모든 $p$에서 $\operatorname{ord}_p(f) = 0$이다.

(i) 로그형이면 같은 항목의 (2)의 (ii)에 의해 $f \in K$이다. (ii) 지수형이면 같은 항목의 (2)의 (iii)에 의해 $f = at^m$인 $a \in K$, $a \ne 0$과 정수 $m$이 있다. $0 = f' = (a' + m \cdot ba)t^m$이고, $m \ne 0$이면 (2)의 (ii)의 증명에 의해 괄호가 $0$이 아니므로 $m = 0$이고 $f = a \in K$이다. 두 경우 모두 $f \in K \cap \operatorname{Const}(K(t)) = C$이다. 거꾸로 $C \subseteq \operatorname{Const}(K(t))$이므로 둘은 같다.
:::

## 예시와 반례

:::example[유리함수체 위의 로그와 지수]
$K = \mathbb{C}(z)$, $z' = 1$이라 합시다. $t' = \dfrac{1}{z}$이면, $\dfrac{1}{z}$의 $0$에서의 유수는 $1$이고 $a'$의 유수는 언제나 $0$이므로([[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)) $a' = \dfrac{1}{z}$인 $a \in K$가 없습니다. (3)의 (i)에 의해 $t$는 로그형 원소이고 새 상수가 없습니다.

$\dfrac{t'}{t} = 1$이면 $\dfrac{a'}{a} = n$, $n \ge 1$인 $a \in K$가 있는지 보면 됩니다. $n$은 어디에서도 극이 없으므로 기약 다항식에서의 차수와 로그 미분의 (4)와 (5)의 (ii)에 의해 $a$의 모든 차수가 $0$이고, 같은 항목의 (2)의 (ii)에 의해 $a \in \mathbb{C}$입니다. 그러면 $\dfrac{a'}{a} = 0 \ne n$입니다. 그래서 $t$는 지수형 원소이고 새 상수가 없습니다.
:::

:::example[차수가 그대로인 경우와 내려가는 경우]
위의 로그형 원소 $t$에서 $(zt^2)' = t^2 + 2t$입니다. 최고차계수 $z$가 상수가 아니어서 차수가 $2$ 그대로입니다. $(t^2)' = \dfrac{2}{z}t$는 최고차계수가 상수여서 차수가 하나 내려갑니다. $f = t^2 + a_1t$로 바꾸어도 $f'$의 $t$의 계수 $\dfrac{2}{z} + a_1'$이 $0$이 될 수 없으므로 두 단계 내려가는 일은 없습니다.
:::

:::counterexample[새 상수가 있으면 기약 다항식이 자기 미분을 나눌 수 있다]
$K = \mathbb{C}(z)$ 위의 $t$의 유리함수체에 $\dfrac{t'}{t} = \dfrac{1}{2z}$인 미분을 줍시다. $t$는 지수형 원소이지만 $\dfrac{z'}{z} = 2 \cdot \dfrac{1}{2z}$이므로 (3)의 (ii)에 의해 새 상수가 있습니다. 실제로 $\dfrac{t^2}{z}$의 로그 미분이 $0$입니다. $p = t^2 - z$는 $z$가 $\mathbb{C}(z)$에서 제곱이 아니므로 기약인데
$$
p' = \frac{t^2}{z} - 1 = \frac{1}{z}\,p
$$
이므로 $p \mid p'$입니다. (2)의 (iii)의 결론이 거짓이 됩니다. $z$가 제곱이 아닌 것은 제곱의 $0$에서의 차수가 짝수이고 $z$의 차수는 $1$이기 때문입니다.
:::

## 확인 질문

:::check[t′ = 0 이고 t 가 K 위에서 초월적이면 t 는 로그형인가, 지수형인가?]
둘 다입니다. $t' = 0 \in K$이고 $\dfrac{t'}{t} = 0 \in K$입니다. 다만 $t$ 자신이 새 상수이므로 (1)의 (ii), (iii)과 (2)의 (ii), (iii)을 쓸 수 없습니다. (3)으로 보아도 $a = 0$이 $a' = 0$을, $a = 1$이 $\dfrac{a'}{a} = 0$을 만족합니다.
:::

:::check[위의 로그형 원소 t 에 대해 u′ = 1/(2z) 인 u 를 K(t) 안에서 찾으면 어떤 꼴뿐인가?]
$u = \dfrac{1}{2}t + c$($c \in \mathbb{C}$)뿐입니다. $\Bigl(u - \dfrac{1}{2}t\Bigr)' = 0$이고 $K(t)$의 상수는 $\mathbb{C}$의 원소뿐이기 때문입니다. $u \in K[t]$인 경우에는 (1)의 (ii)의 꼴과도 맞습니다.
:::
