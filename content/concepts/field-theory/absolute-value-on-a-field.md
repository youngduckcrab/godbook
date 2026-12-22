---
title: 체 위의 절댓값
title_en: Absolute Value on a Field
aliases: [체의 절댓값, 자명한 절댓값, 자명하지 않은 절댓값, 절댓값이 정하는 거리, absolute value on a field, trivial absolute value]
kind: definition
field: field-theory
msc: ["12J05", "11S99"]
level: undergrad
summary: "체에서 실수로 가는 함수가 0 이상이고 0 에서만 0 이며 곱을 곱으로 보내고 삼각부등식을 만족할 때 그 체 위의 절댓값이라 한다. 1 과 −1 의 값은 1 이고, 역원과 거듭제곱의 값은 값의 역수와 거듭제곱이다. 0 이 아닌 모든 원소의 값이 1 인 것을 자명한 절댓값이라 하며 유한체에는 이것뿐이다. 두 원소의 차의 절댓값은 체 위의 거리이다."
requires: [field, ring, ring-basic-properties, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, integral-domain, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, real-power, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, rational-numbers-field, ring-homomorphism, subfield, order-of-a-finite-field, metric-space, metric-space-examples, topology-examples, recursion-theorem, function, square-root-exists]
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.1 Valuations, Definition 13.1.1 과 그 뒤의 설명, p.135; Definition 13.1.2 뒤의 문단과 Proposition 13.1.3, p.136; Proposition 13.1.3 의 증명 뒤의 문단과 Lemma 13.1.4, p.137; 14.1 Topology, Lemma 14.1.1 뒤의 문단, p.145; 18.1 Global Fields, Example 18.1.3, p.182"
    checked: original
    note: "출처의 Definition 13.1.1 은 valuation 이라는 이름으로, 이 항목의 조건 (i), (ii)와 'there is a constant C ≥ 1 such that |1 + a| ≤ C whenever |a| ≤ 1' 을 요구한다. 삼각부등식을 요구하지 않으므로 이 항목의 정의와 다르다. 출처는 C = 2 로 잡을 수 있으면 삼각부등식이 성립함을 Proposition 13.1.3 에서 증명하고, 14.1절에서는 삼각부등식을 만족하는 valuation 만 다룬다고 밝힌 뒤 a 와 b 사이의 거리를 |a − b| 로 정한다. 이 항목은 삼각부등식을 정의에 넣는다. |1| = 1, wⁿ = 1 이면 |w| = 1, |−a| = |a|, 유한체의 valuation 은 자명한 것뿐이라는 것((1)의 (i)과 (6))은 Definition 13.1.1 뒤의 설명에 있다. 반례 '실수의 제곱'의 함수는 Definition 13.1.2 뒤의 말(p.136)대로 valuation 의 거듭제곱이므로 출처의 뜻으로는 valuation 이다. 출처는 p.137 에서 복소수의 절댓값의 제곱도 valuation 이라 부르겠다고 적는다. (2)의 (i)의 왼쪽 부등식은 Lemma 13.1.4 이다. 예시 '켤레로 당긴 절댓값'은 Example 18.1.3 이 ℚ(√2) 를 실수체에 넣는 두 방법으로 얻는 두 절댓값과 같은 발상이다."
  - ref: semmes-p-adic-numbers
    loc: "p.1, 식 (1)–(3); p.2, 식 (11), (12)"
    checked: original
    note: "출처는 유리수 위의 함수 N 에 대하여 곱의 등식 (1)과 삼각부등식 (3)을 적고 N(1) = N(−1) = 1 을 식 (11), (12)로 적는다. 이 항목은 아무 체에서 정의한다. (4)의 유리수체의 보통 절댓값과 (3)의 (i)의 자명한 절댓값이 조건을 만족한다는 말도 p.1 에 있다. 뒤의 것에 출처는 이름을 붙이지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$를 [[field|체]]라 하자. $0$, $1$, $-x$, $x - y$, 곱 $xy$, 정수배 $n \cdot x$는 [[ring|환]]의 표기이고, 역원 $x^{-1}$은 [[field|가역원과 체]]의 것이다. $K$에서의 합의 기호 $\sum_{k=m}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, $K$의 원소의 거듭제곱 $x^n$($x \ne 0$이면 $n$은 정수, $x = 0$이면 $n \ge 0$)은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 실수의 순서는 [[real-order-axioms]]의 것이다. $0$ 이상인 정수 $n$에 대한 실수의 거듭제곱 $t^n$은 [[power-of-a-real-number|실수의 거듭제곱]], 양의 실수 $t$의 음의 정수 제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**절댓값.** 함수 $|\cdot| : K \to \mathbb{R}$의 $x$에서의 값을 $|x|$로 쓰자. $|\cdot|$이 $K$ 위의 **절댓값**(absolute value)인 것은 정확히 $K$의 모든 원소 $x$, $y$에 대하여 다음 세 조건이 모두 성립할 때이다.

- (i) $0 \le |x|$이고, $|x| = 0$인 것은 정확히 $x = 0$일 때이다.
- (ii) $|xy| = |x|\,|y|$이다.
- (iii) $|x + y| \le |x| + |y|$이다.

한 체에 절댓값이 여럿 있을 수 있으므로, 둘 이상을 함께 다룰 때는 $|\cdot|_{\mathrm{a}}$, $|\cdot|_{\mathrm{b}}$처럼 아래첨자를 이름으로 붙인다. 실수 $t$의 절댓값을 뜻하는 [[absolute-value|절댓값]]의 $|t|$와 구별이 필요하면 어느 것인지 말로 밝힌다. 두 뜻은 $K = \mathbb{R}$에서 어긋나지 않는다(아래 (4)).

**자명한 절댓값.** $|0| = 0$이고 $x \ne 0$인 모든 $x \in K$에서 $|x| = 1$인 함수 $|\cdot| : K \to \mathbb{R}$를 $K$ 위의 **자명한 절댓값**(trivial absolute value)이라 한다. 아래 (3)에 의해 이것은 절댓값이다. 이것이 아닌 절댓값을 **자명하지 않은** 절댓값이라 한다.

다음이 성립한다. (1), (2), (6), (7)에서 $|\cdot|$은 $K$ 위의 절댓값이고 $x$, $y$, $z$는 $K$의 원소이다.

1. (부호, 역원, 거듭제곱)
   - (i) $|1| = |-1| = 1$이다. $|-x| = |x|$이고 $|x - y| = |y - x|$이다.
   - (ii) $x \ne 0$이면 $0 < |x|$이고 $|x^{-1}| = |x|^{-1}$이다. $y \ne 0$이면 $|xy^{-1}| = |x|\,|y|^{-1}$이다.
   - (iii) $n$이 $0$ 이상인 정수이면 $|x^n| = |x|^n$이다. $x \ne 0$이면 모든 정수 $n$에서 $|x^n| = |x|^n$이다.
2. (차와 유한 합)
   - (i) $\bigl|\,|x| - |y|\,\bigr| \le |x - y| \le |x| + |y|$이다. 맨 왼쪽의 바깥 막대는 실수의 절댓값이다.
   - (ii) $m$, $n$이 $m \le n$인 정수이고 $m \le k \le n$인 정수 $k$마다 $a_k \in K$가 정해져 있으며, 실수 $c$가 그 모든 $k$에서 $|a_k| \le c$를 만족하면
     $$
     \Bigl|\sum_{k=m}^{n} a_k\Bigr| \le (n - m + 1)\,c
     $$
     이다.
   - (iii) $0$ 이상인 정수 $n$에 대하여 $|n \cdot x| \le n\,|x|$이다. 특히 $|n \cdot 1| \le n$이다.
3. (자명한 절댓값)
   - (i) 자명한 절댓값은 $K$ 위의 절댓값이다. 따라서 모든 체는 절댓값을 갖는다.
   - (ii) $K$ 위의 절댓값 $|\cdot|$에 대하여 다음 세 조건은 서로 동치이다: $|\cdot|$이 자명하지 않다, $|a| > 1$인 $a \in K$가 있다, $0 < |b| < 1$인 $b \in K$가 있다.
4. (예) $\mathbb{R}$에서 실수의 [[absolute-value|절댓값]], $\mathbb{C}$에서 [[modulus-of-complex-number|복소수의 절댓값]]은 절댓값이다. 이것을 각각 $\mathbb{R}$과 $\mathbb{C}$의 **보통 절댓값**이라 한다. [[rational-numbers-field|유리수체]] $\mathbb{Q}$에서 $x$의 값을 실수로서의 절댓값으로 정한 것도 절댓값이다. 이것을 $\mathbb{Q}$의 보통 절댓값이라 하고 $|\cdot|_{\infty}$로 쓴다. 여기서 $\infty$는 이름의 일부이고 수가 아니다.
5. (준동형으로 당기기) $F$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이며 $|\cdot|$이 $K$ 위의 절댓값이면, $x \in F$에서의 값이 $|\varphi(x)|$인 함수 $F \to \mathbb{R}$는 $F$ 위의 절댓값이다. 특히 $F$가 $K$의 [[subfield|부분체]]이면 $|\cdot|$을 $F$로 제한한 함수는 $F$ 위의 절댓값이다.
6. (1의 거듭제곱근과 유한체) $x^n = 1$인 자연수 $n$이 있으면 $|x| = 1$이다. $K$가 [[order-of-a-finite-field|유한체]]이면 $K$ 위의 절댓값은 자명한 절댓값뿐이다.
7. (거리)
   - (i) $d(x, y) = |x - y|$로 정한 $d : K \times K \to \mathbb{R}$는 $K$ 위의 [[metric-space|거리]]이다. 이것을 **$|\cdot|$이 정하는 거리**라 한다. $d(x, 0) = |x|$이고 $d(x + z, y + z) = d(x, y)$이며 $d(zx, zy) = |z|\,d(x, y)$이다.
   - (ii) 따로 밝히지 않으면 절댓값 $|\cdot|$이 주어진 체 $K$에는 이 거리와 그 거리위상([[topology-examples]])을 준다. $K$의 수열이 이 거리에서 수렴하거나 코시인 것을 "$|\cdot|$으로 수렴한다", "$|\cdot|$으로 코시이다"라고도 한다.
   - (iii) $\mathbb{R}$과 $\mathbb{C}$의 보통 절댓값이 정하는 거리는 각각 [[metric-space-examples]]의 (1)의 보통 거리와 [[complex-plane-as-metric-space|복소평면의 거리]]이다. 자명한 절댓값이 정하는 거리는 [[metric-space-examples]]의 (2)의 이산 거리이다.
:::

:::english
Let $K$ be a field. We use the ring notation $0$, $1$, $-x$, $x - y$, $xy$, $n \cdot x$, inverses $x^{-1}$, finite sums $\sum_{k=m}^{n}$ in $K$, and powers $x^n$ in $K$ ($n$ any integer if $x \ne 0$, $n \ge 0$ if $x = 0$). Powers of real numbers with exponent $n \ge 0$, and powers of positive real numbers with negative integer exponent, are the usual ones.

**Absolute value.** Write $|x|$ for the value of a function $|\cdot| : K \to \mathbb{R}$ at $x$. The function $|\cdot|$ is an **absolute value** on $K$ if and only if for all $x, y \in K$: (i) $0 \le |x|$, and $|x| = 0$ exactly when $x = 0$; (ii) $|xy| = |x|\,|y|$; (iii) $|x + y| \le |x| + |y|$.

A field may carry several absolute values; when two or more are considered together we attach subscripts as names, such as $|\cdot|_{\mathrm{a}}$ and $|\cdot|_{\mathrm{b}}$. When a distinction from the absolute value $|t|$ of a real number $t$ is needed, we say which is meant. The two meanings agree for $K = \mathbb{R}$ (see (4)).

**Trivial absolute value.** The function $|\cdot| : K \to \mathbb{R}$ with $|0| = 0$ and $|x| = 1$ for all $x \in K$ with $x \ne 0$ is called the **trivial absolute value** on $K$; it is an absolute value by (3). Any other absolute value is called **nontrivial**.

The following hold. In (1), (2), (6), (7), $|\cdot|$ is an absolute value on $K$ and $x, y, z \in K$.

1. (Signs, inverses, powers)
   - (i) $|1| = |-1| = 1$, $|-x| = |x|$ and $|x - y| = |y - x|$.
   - (ii) If $x \ne 0$ then $0 < |x|$ and $|x^{-1}| = |x|^{-1}$. If $y \ne 0$ then $|xy^{-1}| = |x|\,|y|^{-1}$.
   - (iii) $|x^n| = |x|^n$ for every integer $n \ge 0$. If $x \ne 0$, this holds for every integer $n$.
2. (Differences and finite sums)
   - (i) $\bigl|\,|x| - |y|\,\bigr| \le |x - y| \le |x| + |y|$, where the outer bars on the far left denote the absolute value of a real number.
   - (ii) If $m \le n$ are integers, $a_k \in K$ is given for each integer $k$ with $m \le k \le n$, and $c$ is a real number with $|a_k| \le c$ for all these $k$, then $\bigl|\sum_{k=m}^{n} a_k\bigr| \le (n - m + 1)\,c$.
   - (iii) $|n \cdot x| \le n\,|x|$ for every integer $n \ge 0$. In particular $|n \cdot 1| \le n$.
3. (The trivial absolute value)
   - (i) The trivial absolute value is an absolute value on $K$. Hence every field has an absolute value.
   - (ii) For an absolute value $|\cdot|$ on $K$ the following three conditions are equivalent: $|\cdot|$ is nontrivial; there is $a \in K$ with $|a| > 1$; there is $b \in K$ with $0 < |b| < 1$.
4. (Examples) The absolute value of real numbers on $\mathbb{R}$ and the modulus of complex numbers on $\mathbb{C}$ are absolute values, called the **usual absolute values** of $\mathbb{R}$ and $\mathbb{C}$. On the field $\mathbb{Q}$ of rational numbers, sending $x$ to its absolute value as a real number is also an absolute value. It is called the usual absolute value of $\mathbb{Q}$ and written $|\cdot|_{\infty}$. Here $\infty$ is part of the name, not a number.
5. (Pulling back along a homomorphism) If $F$ is a field, $\varphi : F \to K$ is a ring homomorphism with $\varphi(1) = 1$, and $|\cdot|$ is an absolute value on $K$, then the function $F \to \mathbb{R}$ with value $|\varphi(x)|$ at $x$ is an absolute value on $F$. In particular, if $F$ is a subfield of $K$, the restriction of $|\cdot|$ to $F$ is an absolute value on $F$.
6. (Roots of unity and finite fields) If $x^n = 1$ for some natural number $n$, then $|x| = 1$. If $K$ is a finite field, the only absolute value on $K$ is the trivial one.
7. (Metric)
   - (i) The function $d : K \times K \to \mathbb{R}$, $d(x, y) = |x - y|$, is a metric on $K$, called **the metric defined by $|\cdot|$**. It satisfies $d(x, 0) = |x|$, $d(x + z, y + z) = d(x, y)$ and $d(zx, zy) = |z|\,d(x, y)$.
   - (ii) Unless stated otherwise, a field $K$ with a given absolute value $|\cdot|$ carries this metric and its metric topology. If a sequence in $K$ converges, or is Cauchy, for this metric, we also say that it converges, or is Cauchy, with respect to $|\cdot|$.
   - (iii) The metrics defined by the usual absolute values of $\mathbb{R}$ and $\mathbb{C}$ are the standard metric of $\mathbb{R}$ and the metric of the complex plane. The metric defined by the trivial absolute value is the discrete metric.
:::

## 직관

실수의 절댓값은 "부호를 뗀 수"로 정의했지만, 실제로 극한을 다룰 때 쓴 것은 세 가지뿐입니다. $0$에서만 $0$이고, 곱을 곱으로 보내며, 삼각부등식을 만족한다는 것입니다. 이 세 가지만 뽑아 정의로 삼으면 부호도 순서도 없는 체에서도 원소의 크기를 말할 수 있습니다.

세 조건은 하는 일이 다릅니다. 조건 (i)과 (iii)은 $|x - y|$가 거리가 되게 합니다. 조건 (ii)는 이 거리가 체의 곱셈과 맞물리게 합니다. 원소 $z$를 곱하면 모든 거리가 똑같이 $|z|$배가 됩니다.

조건 (ii)는 생각보다 강합니다. $1 = 1 \cdot 1$이라는 등식 하나로 $|1|$이 정해지고, 거듭제곱하여 $1$이 되는 원소의 값도 모두 $1$로 정해집니다. 그래서 유한체에서는 자명한 절댓값 말고는 남는 것이 없습니다. 자명한 절댓값은 원소가 $0$인지 아닌지만 구별하는 절댓값입니다.

## 성질의 증명

:::proof
$|\cdot|$을 $K$ 위의 절댓값이라 하고, 정의의 세 조건을 (i), (ii), (iii)으로 부른다.

**(1).** (i) 체는 단위원을 갖는 환이므로 $1 \ne 0$이고([[ring-basic-properties|환의 기본 성질]]의 (7)), 조건 (i)에 의해 $|1| \ne 0$이다. 조건 (ii)에 의해 $|1|\,|1| = |1 \cdot 1| = |1| = |1| \cdot 1$이므로 [[real-number-arithmetic]]의 (K11)에 의해 $|1| = 1$이다. [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(-1)(-1) = 1$이므로 $|-1|\,|-1| = 1 = 1 \cdot 1$이고, $|-1|$과 $1$은 $0$ 이상이므로 [[order-properties-of-reals]]의 (7)의 (iv)에 의해 $|-1| = 1$이다. 같은 (6)에 의해 $-x = (-1)x$이므로 $|-x| = |-1|\,|x| = |x|$이고, $x - y = -(y - x)$이므로 $|x - y| = |y - x|$이다.

(ii) $x \ne 0$이면 조건 (i)에 의해 $0 \le |x|$이고 $|x| \ne 0$이므로 $0 < |x|$이다. $|x|\,|x^{-1}| = |x x^{-1}| = |1| = 1$이므로 (K8)의 (iii)에 의해 $|x^{-1}| = |x|^{-1}$이다. $y \ne 0$이면 조건 (ii)에 의해 $|xy^{-1}| = |x|\,|y^{-1}| = |x|\,|y|^{-1}$이다.

(iii) 먼저 $n \ge 0$일 때 $n$에 대한 귀납으로 보인다. $|x^0| = |1| = 1 = |x|^0$이다. $|x^n| = |x|^n$이면 [[finite-products-in-a-commutative-ring|거듭제곱]]의 (6)의 (i)과 [[power-of-a-real-number]]의 정의에 의해 $|x^{n+1}| = |x^n x| = |x|^n |x| = |x|^{n+1}$이다. 이제 $x \ne 0$이고 $n = -k$($k$는 자연수)라 하자. [[finite-products-in-a-commutative-ring|거듭제곱]]의 (8)에 의해 $x^{-k} = (x^k)^{-1}$이므로 (ii)와 앞의 경우에 의해 $|x^{-k}| = |x^k|^{-1} = (|x|^k)^{-1}$이고, [[real-power|양수의 실수 거듭제곱]]의 (2)에 의해 이것은 $|x|^{-k}$이다.

**(2).** (i) $x = (x - y) + y$이므로 조건 (iii)에 의해 $|x| \le |x - y| + |y|$, 곧 $|x| - |y| \le |x - y|$이다. $x$와 $y$를 바꾸면 (1)의 (i)에 의해 $|y| - |x| \le |y - x| = |x - y|$이다. 두 부등식에서 $-|x - y| \le |x| - |y| \le |x - y|$이므로 [[absolute-value]]의 (7)에 의해 왼쪽 부등식이 성립한다. 또 $|x - y| = |x + (-y)| \le |x| + |-y| = |x| + |y|$이다.

(ii) $m$을 고정하고 $n \ge m$에 대한 귀납으로 보인다. $n = m$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 합은 $a_m$이고 $|a_m| \le c = 1 \cdot c$이다. $n$에서 성립한다고 하고 $m \le k \le n + 1$에서 $|a_k| \le c$라 하자. 같은 항목의 (2)와 조건 (iii)에 의해
$$
\begin{aligned}
\Bigl|\sum_{k=m}^{n+1} a_k\Bigr| &\le \Bigl|\sum_{k=m}^{n} a_k\Bigr| + |a_{n+1}| \\
&\le (n - m + 1)c + c \\
&= \bigl((n + 1) - m + 1\bigr)c
\end{aligned}
$$
이다.

(iii) $n = 0$이면 $0 \cdot x = 0$이므로 양변이 $0$이다. $n \ge 1$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 $n \cdot x = \sum_{k=1}^{n} x$이므로 (ii)를 $c = |x|$로 쓰면 된다. $x = 1$이면 $|1| = 1$이다.

**(3).** (i) $|\cdot|$을 자명한 절댓값이라 하자. 조건 (i)은 정의에서 바로 나온다. 조건 (ii)를 보자. $x = 0$이거나 $y = 0$이면 $xy = 0$이고 양변이 $0$이다. 둘 다 $0$이 아니면 체는 [[integral-domain|정역]]이므로([[field|가역원과 체]]의 (3)) $xy \ne 0$이고 양변이 $1$이다. 조건 (iii)을 보자. $x + y = 0$이면 왼쪽이 $0$이고 오른쪽은 $0$ 이상이다. $x + y \ne 0$이면 $x$와 $y$ 가운데 적어도 하나는 $0$이 아니므로 오른쪽은 $1$ 이상이고 왼쪽은 $1$이다.

(ii) $|\cdot|$이 자명하지 않으면 $x \ne 0$이고 $|x| \ne 1$인 $x \in K$가 있다. $|x| > 1$이면 $a = x$로 둔다. $|x| < 1$이면 (1)의 (ii)에 의해 $|x^{-1}| = |x|^{-1}$이고 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 이것은 $1$보다 크므로 $a = x^{-1}$로 둔다. 어느 경우나 $|a| > 1$이다. $|a| > 1$이면 $a \ne 0$이고, $b = a^{-1}$로 두면 같은 (6)에 의해 $0 < |b| = |a|^{-1} < 1$이다. 끝으로 $0 < |b| < 1$인 $b$가 있으면 조건 (i)에 의해 $b \ne 0$이고 $|b| \ne 1$이므로 $|\cdot|$은 자명하지 않다.

**(4).** $\mathbb{R}$에서는 조건 (i), (ii), (iii)이 차례로 [[absolute-value]]의 (2), (4)와 [[triangle-inequality]]의 (1)이다. $\mathbb{C}$에서는 차례로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1), (3)과 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)이다. $\mathbb{Q}$의 경우는 $\mathbb{Q}$가 $\mathbb{R}$의 부분체이므로([[rational-numbers-field|유리수체]]의 (1)) 아래 (5)의 뒤 문장에서 나온다.

**(5).** $x \in F$이고 $x \ne 0$이면 $\varphi(x)\varphi(x^{-1}) = \varphi(1) = 1$이므로 $\varphi(x) \ne 0$이다($\varphi(x) = 0$이면 왼쪽이 $0$이다). 또 $\varphi(0) = 0$이다([[ring-homomorphism|환 준동형]]의 (1)). 따라서 $|\varphi(x)| = 0$인 것은 정확히 $x = 0$일 때이다. 나머지는
$$
\begin{aligned}
|\varphi(xy)| &= |\varphi(x)\varphi(y)| \\
&= |\varphi(x)|\,|\varphi(y)|, \\
|\varphi(x + y)| &= |\varphi(x) + \varphi(y)| \\
&\le |\varphi(x)| + |\varphi(y)|
\end{aligned}
$$
이다. $F$가 $K$의 부분체이면 [[subfield|부분체]]의 (3)의 (iii)에 의해 포함 함수가 $1$을 $1$로 보내는 환 준동형이고, 그것으로 당긴 것이 제한이다.

**(6).** $x^n = 1$이고 $n \ge 1$이면 (1)에 의해 $|x|^n = |x^n| = 1 = 1^n$이다. $|x|$와 $1$은 $0$ 이상이므로 [[power-of-a-real-number]]의 (6)의 (iii)에 의해 $|x| = 1$이다. $K$가 유한체이고 $q = |K|$가 원소의 개수이면, $1 \in K^{\times}$이고 $K^{\times}$의 원소는 $q - 1$개이므로 $q - 1$은 자연수이고, [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $0$이 아닌 모든 $x \in K$에서 $x^{q-1} = 1$이다. 따라서 그런 모든 $x$에서 $|x| = 1$이다.

**(7).** (i) [[recursion-theorem|재귀 정리]]의 (1)에 의해 $d$는 [[function|함수]]이다. [[metric-space]]의 네 조건을 본다. $0 \le |x - y|$이다. $|x - y| = 0$인 것은 정확히 $x - y = 0$, 곧 $x = y$일 때이다. $|x - y| = |y - x|$는 (1)의 (i)이다. $x - z = (x - y) + (y - z)$이므로 조건 (iii)에 의해 $|x - z| \le |x - y| + |y - z|$이다. 또 $|x - 0| = |x|$이고, $(x + z) - (y + z) = x - y$이며, $|zx - zy| = |z(x - y)| = |z|\,|x - y|$이다.

(ii)는 약속이다. (iii) 앞의 두 거리는 정의하는 식이 $|x - y|$로 같다. $|\cdot|$이 자명한 절댓값이면 $x = y$일 때 $|x - y| = 0$이고 $x \ne y$일 때 $x - y \ne 0$이므로 $|x - y| = 1$이다. 이것이 이산 거리이다.
:::

## 예시와 반례

:::example[켤레로 당긴 절댓값]
$F = \{a + b\sqrt{2} : a, b \in \mathbb{Q}\}$는 $\mathbb{R}$의 [[subfield|부분체]]입니다. $a$, $b$가 둘 다 $0$은 아니면 $\sqrt{2}$가 무리수이므로([[square-root-exists]]의 (3)) $a^2 - 2b^2 \ne 0$이고, $a + b\sqrt{2}$의 역원은 $(a - b\sqrt{2})(a^2 - 2b^2)^{-1}$이기 때문입니다. 같은 까닭으로 $F$의 원소를 $a + b\sqrt{2}$로 쓰는 방법은 하나뿐입니다.

$\varphi(a + b\sqrt{2}) = a - b\sqrt{2}$로 정한 $\varphi : F \to \mathbb{R}$는 합을 합으로 보내고, 두 원소의 곱
$$
\begin{aligned}
&(a + b\sqrt{2})(c + d\sqrt{2}) \\
&\quad = (ac + 2bd) + (ad + bc)\sqrt{2}
\end{aligned}
$$
를 $(ac + 2bd) - (ad + bc)\sqrt{2} = (a - b\sqrt{2})(c - d\sqrt{2})$로 보내므로 환 준동형입니다. 그래서 $F$에는 $\mathbb{R}$의 보통 절댓값을 제한한 $|\cdot|_{\mathrm{a}}$와 $\varphi$로 당긴 $|\cdot|_{\mathrm{b}}$가 있습니다. $u = 1 + \sqrt{2}$에서 $|u|_{\mathrm{a}} = 1 + \sqrt{2} > 1$이지만 $|u|_{\mathrm{b}} = \sqrt{2} - 1 < 1$이므로 두 절댓값은 다릅니다. $\mathbb{Q}$의 원소에서는 두 값이 같습니다.
:::

:::counterexample[실수의 제곱]
$f(x) = x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$는 조건 (i)과 (ii)를 만족하지만 절댓값이 아닙니다. $f(1 + 1) = 4$이고 $f(1) + f(1) = 2$이므로 조건 (iii)이 깨집니다.
:::

:::counterexample[1에서 자른 보통 절댓값]
$f(x) = \min\{1, |x|\}$로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅시다. $f$는 조건 (i)을 만족합니다. 조건 (iii)도 만족합니다. $|x| \ge 1$이거나 $|y| \ge 1$이면 오른쪽이 $1$ 이상이고, 아니면 오른쪽이 $|x| + |y|$이기 때문입니다. 그러나 $f(2)f(2^{-1}) = 2^{-1}$이고 $f(2 \cdot 2^{-1}) = 1$이므로 조건 (ii)가 깨집니다. $f(x - y)$는 $\mathbb{R}$ 위의 거리이지만 $f$는 절댓값이 아닙니다.
:::

## 확인 질문

:::check[$|x|_{\mathrm{a}} = 2|x|_{\infty}$로 정한 함수는 $\mathbb{Q}$ 위의 절댓값일까요?]
아닙니다. (1)의 (i)에 의해 절댓값의 $1$에서의 값은 $1$이어야 하는데, 이 함수의 $1$에서의 값은 $2$입니다. 조건 (i)과 (iii)은 만족하고 조건 (ii)만 깨집니다.
:::

:::check[절댓값에서 $|x| = |y|$이면 $x = y$이거나 $x = -y$일까요?]
그렇지 않은 절댓값이 있습니다. $\mathbb{C}$의 보통 절댓값에서 $|i| = |1| = 1$이지만 $i$는 $1$도 $-1$도 아닙니다. 자명한 절댓값에서는 $0$이 아닌 원소의 값이 모두 같습니다. 보통 절댓값을 준 $\mathbb{R}$에서는 그렇습니다.
:::
