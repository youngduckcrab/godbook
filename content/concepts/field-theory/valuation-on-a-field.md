---
title: 체의 값매김
title_en: Valuation on a Field
aliases: [값매김, 실수값 값매김, 부치환, 값군, p진 값매김, 자명한 값매김, valuation, valued field, value group, p-adic valuation, trivial valuation]
kind: definition
field: field-theory
msc: ["12J20", "12J25"]
level: undergrad
summary: 체의 0 이 아닌 원소마다 실수를 주어 곱은 합으로, 합은 두 값의 최소 이상으로 옮기는 함수를 값매김이라 한다. 합이 0 이면 최소가 두 번 이상 나온다는 것을 증명하고, 비아르키메데스 절댓값과 일대일로 대응함을 보인다.
requires: [field, ring, number-groups, group-homomorphism, subgroup, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, absolute-value, order-properties-of-reals, non-archimedean-absolute-value, absolute-value-on-a-field, exponential-function, laws-of-exponential-function, natural-logarithm, exponent-of-a-prime-in-a-rational-number, rational-numbers-field, prime-number, discrete-valuation-ring, injective-surjective-bijective]
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, 첫머리의 조건 (1), (2) (p.3), Example 2.1 (1) (p.3), (3) (p.4)"
    checked: original
    note: "출처는 체의 0 이 아닌 원소에서 실수로 가는 함수로 값매김을 정하고, 자명한 값매김과 유리수의 p진 값매김을 예로 든다. (3)과 (4)의 증명은 이 사이트에서 썼다."
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "1.2절 Non-archimedean norms, 식 (1.2.1)–(1.2.3)과 그 앞뒤 (p.2); 2.1절 Lemma 2.1.4의 증명 (p.4)"
    checked: original
    note: "출처는 0 의 값을 ∞ 로 두고, 비아르키메데스 노름과 값매김이 자연로그의 부호를 바꾼 것으로 일대일로 대응한다고 증명 없이 적는다. 이 항목의 (4)이다. (3)의 (iii)은 출처가 Lemma 2.1.4의 증명에서 절댓값의 말로 상기시키는 사실이다. 이 항목은 0 의 값을 정하지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $K^{\times} = K - \{0\}$이 그 곱셈군이라 하자. $K$에서의 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 두 실수의 최소 $\min\{a, b\}$는 [[absolute-value|절댓값]]의 것이다.

**값매김.** 함수 $\operatorname{val} : K^{\times} \to \mathbb{R}$가 **$K$의 값매김**(valuation)인 것은 정확히 모든 $a, b \in K^{\times}$에 대하여 다음 둘이 성립할 때이다.

- (i) $\operatorname{val}(ab) = \operatorname{val}(a) + \operatorname{val}(b)$이다.
- (ii) $a + b \ne 0$이면 $\operatorname{val}(a + b) \ge \min\{\operatorname{val}(a), \operatorname{val}(b)\}$이다.

$\operatorname{val}(0)$은 정하지 않는다. 다만 실수 $x$와 $z \in K$에 대하여 $\min\{x, \operatorname{val}(z)\}$라고 쓰면, $z = 0$일 때 이것은 $x$를 뜻한다. 값의 집합 $\Gamma = \{\operatorname{val}(a) : a \in K^{\times}\}$를 $\operatorname{val}$의 **값군**(value group)이라 한다. 모든 $a \in K^{\times}$에서 $\operatorname{val}(a) = 0$인 함수를 **자명한 값매김**이라 한다.

다음이 성립한다. (1)–(3)에서 $\operatorname{val}$은 $K$의 값매김이고 $a, b \in K^{\times}$이다.

1. (기본 성질) $\operatorname{val}(1) = \operatorname{val}(-1) = 0$, $\operatorname{val}(-a) = \operatorname{val}(a)$, $\operatorname{val}(a^{-1}) = -\operatorname{val}(a)$이고, $0$ 이상인 정수 $k$에서 $\operatorname{val}(a^k) = k\operatorname{val}(a)$이다. $\Gamma$는 덧셈군 $\mathbb{R}$의 부분군이다.
2. (값이 다른 두 원소) $\operatorname{val}(a) \ne \operatorname{val}(b)$이면 $a + b \ne 0$이고 $\operatorname{val}(a + b) = \min\{\operatorname{val}(a), \operatorname{val}(b)\}$이다.
3. (유한 합) $n \ge 1$이고 $a_1, \dots, a_n \in K$ 가운데 $0$이 아닌 것이 있다고 하자. $a_i \ne 0$인 $i$에 걸친 $\operatorname{val}(a_i)$의 최소를 $\mu$라 하고 $s = \sum_{i=1}^{n} a_i$라 하자.
   - (i) $s \ne 0$이면 $\operatorname{val}(s) \ge \mu$이다.
   - (ii) $a_i \ne 0$이고 $\operatorname{val}(a_i) = \mu$인 $i$가 하나뿐이면 $s \ne 0$이고 $\operatorname{val}(s) = \mu$이다.
   - (iii) $s = 0$이면 $a_i \ne 0$이고 $\operatorname{val}(a_i) = \mu$인 $i$가 둘 이상이다.
4. (비아르키메데스 절댓값) $K$의 값매김 $\operatorname{val}$에
   $$
   \begin{aligned}
   |0| &= 0, \\
   |a| &= \exp(-\operatorname{val}(a)) \quad (a \ne 0)
   \end{aligned}
   $$
   인 함수를 대응시키는 것은 $K$의 값매김 전체에서 $K$ 위의 [[non-archimedean-absolute-value|비아르키메데스 절댓값]] 전체로 가는 [[injective-surjective-bijective|전단사]]이다. 그 역은 $|\cdot|$에 $a$에서의 값이 $-\ln|a|$인 함수를 대응시킨다. 자명한 값매김에는 자명한 절댓값이 대응한다.
5. (예)
   - (i) 자명한 값매김은 값매김이고 그 값군은 $\{0\}$이다.
   - (ii) $p$가 [[prime-number|소수]]일 때, $0$이 아닌 유리수 $x$에 [[exponent-of-a-prime-in-a-rational-number|유리수 x에서 p의 지수]]를 대응시키는 함수 $\operatorname{val}_p : \mathbb{Q}^{\times} \to \mathbb{R}$는 [[rational-numbers-field|유리수체]]의 값매김이고 값군은 $\mathbb{Z}$이다. 이것을 **$p$진 값매김**이라 한다. $x$가 $0$이 아닌 정수이면 $\operatorname{val}_p(x)$는 $p^k \mid x$인 정수 $k \ge 0$ 가운데 가장 큰 것이다.
   - (iii) 체의 [[discrete-valuation-ring|이산 값매김]]은 정확히 값군이 $\mathbb{Z}$인 값매김이다.
:::

:::english
Let $K$ be a field and $K^{\times} = K - \{0\}$ its multiplicative group. Sums in $K$ and the minimum $\min\{a, b\}$ of two real numbers have their usual meaning.

**Valuation.** A function $\operatorname{val} : K^{\times} \to \mathbb{R}$ is a **valuation** on $K$ if and only if for all $a, b \in K^{\times}$: (i) $\operatorname{val}(ab) = \operatorname{val}(a) + \operatorname{val}(b)$; (ii) if $a + b \ne 0$, then $\operatorname{val}(a + b) \ge \min\{\operatorname{val}(a), \operatorname{val}(b)\}$. The symbol $\operatorname{val}(0)$ is not defined; however, for real $x$ and $z \in K$ the expression $\min\{x, \operatorname{val}(z)\}$ means $x$ when $z = 0$. The set of values $\Gamma = \{\operatorname{val}(a) : a \in K^{\times}\}$ is the **value group** of $\operatorname{val}$. The function that is $0$ on all of $K^{\times}$ is the **trivial valuation**.

The following hold. In (1)–(3), $\operatorname{val}$ is a valuation on $K$ and $a, b \in K^{\times}$.

1. (Basic properties) $\operatorname{val}(1) = \operatorname{val}(-1) = 0$, $\operatorname{val}(-a) = \operatorname{val}(a)$, $\operatorname{val}(a^{-1}) = -\operatorname{val}(a)$, and $\operatorname{val}(a^k) = k\operatorname{val}(a)$ for every integer $k \ge 0$. $\Gamma$ is a subgroup of the additive group $\mathbb{R}$.
2. (Two elements of different value) If $\operatorname{val}(a) \ne \operatorname{val}(b)$, then $a + b \ne 0$ and $\operatorname{val}(a + b) = \min\{\operatorname{val}(a), \operatorname{val}(b)\}$.
3. (Finite sums) Let $n \ge 1$ and let $a_1, \dots, a_n \in K$ be not all $0$. Let $\mu$ be the minimum of $\operatorname{val}(a_i)$ over the $i$ with $a_i \ne 0$, and let $s = \sum_{i=1}^{n} a_i$.
   - (i) If $s \ne 0$, then $\operatorname{val}(s) \ge \mu$.
   - (ii) If there is only one $i$ with $a_i \ne 0$ and $\operatorname{val}(a_i) = \mu$, then $s \ne 0$ and $\operatorname{val}(s) = \mu$.
   - (iii) If $s = 0$, then there are at least two $i$ with $a_i \ne 0$ and $\operatorname{val}(a_i) = \mu$.
4. (Non-archimedean absolute values) Assigning to a valuation $\operatorname{val}$ on $K$ the function with $|0| = 0$ and $|a| = \exp(-\operatorname{val}(a))$ for $a \ne 0$ is a bijection from the set of valuations on $K$ onto the set of non-archimedean absolute values on $K$. Its inverse assigns to $|\cdot|$ the function whose value at $a$ is $-\ln|a|$. The trivial valuation corresponds to the trivial absolute value.
5. (Examples)
   - (i) The trivial valuation is a valuation, with value group $\{0\}$.
   - (ii) For a prime $p$, the function $\operatorname{val}_p : \mathbb{Q}^{\times} \to \mathbb{R}$ assigning to a nonzero rational $x$ the exponent of $p$ in $x$ is a valuation on the field of rational numbers with value group $\mathbb{Z}$. It is called the **$p$-adic valuation**. If $x$ is a nonzero integer, $\operatorname{val}_p(x)$ is the largest integer $k \ge 0$ with $p^k \mid x$.
   - (iii) The discrete valuations on a field are exactly the valuations with value group $\mathbb{Z}$.
:::

## 직관

값매김은 원소가 얼마나 "작은지"를 재는 눈금입니다. 값이 클수록 작은 원소로 봅니다. $2$진 값매김에서는 $2$로 많이 나누어지는 수가 작은 수이고, $32$는 $3$보다 훨씬 작습니다. 음수를 허락하므로 $1/8$처럼 큰 수도 잴 수 있습니다.

돈의 단위에 견줄 수 있습니다. 백만 원 단위의 돈에 십 원짜리를 더해도 백만 원의 자리는 그대로입니다. 크기의 단위가 다른 두 원소를 더하면 큰 쪽의 단위가 남는다는 것이 (2)입니다. 단위가 같은 둘을 더하면 서로 지워져 더 작은 단위로 내려갈 수 있습니다. 그래서 (ii)는 등식이 아니라 부등식입니다.

(3)의 (iii)이 이 단원에서 가장 많이 쓰입니다. 여럿을 더해 $0$이 되려면 가장 큰 단위의 돈이 지워져야 하고, 지우려면 같은 단위의 상대가 적어도 하나 있어야 합니다. 열대 다항식의 근이 "최소를 주는 항이 둘 이상인 점"인 것과 같은 모양입니다. 방정식 $f(z) = 0$을 값매김으로 읽으면 열대 방정식이 나오는 까닭이 여기에 있습니다.

(4)는 새로운 대상을 만든 것이 아님을 말합니다. 절댓값은 곱을 곱으로 옮기고 값매김은 곱을 합으로 옮기는데, 지수함수가 둘을 이어 줍니다. 열대 연산에서는 곱이 덧셈이므로 값매김 쪽이 편합니다.

## 성질의 증명

:::proof
**(1)** (i)에 의해 $\operatorname{val}(1) = \operatorname{val}(1) + \operatorname{val}(1)$이므로 $\operatorname{val}(1) = 0$이다. $2\operatorname{val}(-1) = \operatorname{val}(1) = 0$이므로 $\operatorname{val}(-1) = 0$이고, $\operatorname{val}(-a) = \operatorname{val}(-1) + \operatorname{val}(a) = \operatorname{val}(a)$이다. $\operatorname{val}(a) + \operatorname{val}(a^{-1}) = \operatorname{val}(1) = 0$이다. $a^0 = 1$이고 $a^{k+1} = a^ka$이므로 거듭제곱의 식은 $k$에 대한 귀납법으로 나온다. (i)에 의해 $\operatorname{val}$은 곱셈군 $K^{\times}$에서 덧셈군 $\mathbb{R}$로의 [[group-homomorphism|군 준동형]]이고 $\Gamma$는 그 상이므로 부분군이다.

**(2)** $\operatorname{val}(a) < \operatorname{val}(b)$라 하자. $\operatorname{val}(-b) = \operatorname{val}(b) \ne \operatorname{val}(a)$이므로 $a \ne -b$이고 $a + b \ne 0$이다. (ii)에 의해 $\operatorname{val}(a + b) \ge \operatorname{val}(a)$이다. $\operatorname{val}(a + b) > \operatorname{val}(a)$라고 하면, $a = (a + b) + (-b)$에 (ii)를 써서 $\operatorname{val}(a) \ge \min\{\operatorname{val}(a + b), \operatorname{val}(b)\} > \operatorname{val}(a)$가 되어 모순이다. 따라서 $\operatorname{val}(a + b) = \operatorname{val}(a)$이다. $\operatorname{val}(b) < \operatorname{val}(a)$이면 $a$와 $b$를 바꾸어 같은 논증을 한다.

**(3)** 먼저 다음을 보인다. $c$가 실수이고 $b_1, \dots, b_m \in K$($m \ge 0$)의 각각이 $0$이거나 $\operatorname{val}(b_i) \ge c$이면, 그 합도 $0$이거나 값매김이 $c$ 이상이다. $m = 0$이면 합이 $0$이다. $m - 1$개의 합 $t$에서 성립한다고 하자. $t + b_m = 0$이거나, $t = 0$이거나, $b_m = 0$이면 바로 나온다. 그 밖에는 (ii)에 의해 $\operatorname{val}(t + b_m) \ge \min\{\operatorname{val}(t), \operatorname{val}(b_m)\} \ge c$이다.

(i)은 이것을 $c = \mu$로 $a_1, \dots, a_n$에 쓴 것이다. (ii)에서 하나뿐인 번호를 $l$이라 하고, $l$이 아닌 번호에 걸친 $a_i$의 합을 $b$라 하자. $s = a_l + b$이다. $i \ne l$이고 $a_i \ne 0$인 것이 없으면 $b = 0$이고 $s = a_l$이다. 있으면 그런 $i$에 걸친 $\operatorname{val}(a_i)$의 최소를 $c$라 하자. $c > \mu$이고, 위의 사실에 의해 $b = 0$이거나 $\operatorname{val}(b) \ge c > \mu = \operatorname{val}(a_l)$이다. 앞의 경우에는 $s = a_l$이고, 뒤의 경우에는 (2)에 의해 $s \ne 0$이고 $\operatorname{val}(s) = \mu$이다. $\mu$는 최소이므로 $\operatorname{val}(a_i) = \mu$인 $i$는 적어도 하나 있다. 하나뿐이면 (ii)에 의해 $s \ne 0$이므로, $s = 0$이면 둘 이상이다. 이것이 (iii)이다.

**(4)** $\operatorname{val}$이 값매김이고 $|\cdot|$이 적힌 함수라 하자. $\exp$의 값은 양수이므로([[exponential-function|지수함수]]의 (1)) $|a| \ge 0$이고 $|a| = 0$인 것은 정확히 $a = 0$일 때이다. $a, b \ne 0$이면 [[laws-of-exponential-function|지수함수의 성질]]의 (1)에 의해 $|ab| = |a|\,|b|$이고, $a$나 $b$가 $0$이면 두 쪽이 모두 $0$이다. $a$, $b$, $a + b$가 모두 $0$이 아니면 (ii)와 $\exp$의 순증가(지수함수의 (2))에 의해
$$
\begin{aligned}
|a + b| &= \exp(-\operatorname{val}(a + b)) \\
&\le \max\{|a|, |b|\}
\end{aligned}
$$
이다. $a = 0$이거나 $b = 0$이거나 $a + b = 0$이면 이 부등식은 분명하다. $\max\{|a|, |b|\} \le |a| + |b|$이므로 $|\cdot|$은 [[absolute-value-on-a-field|체 위의 절댓값]]이고 비아르키메데스이다.

거꾸로 $|\cdot|$이 비아르키메데스 절댓값이면 $a \ne 0$에서 $|a| > 0$이므로 $w(a) = -\ln|a|$로 함수 $w : K^{\times} \to \mathbb{R}$가 정해진다. $\exp(-w(a)) = |a|$이다. $\exp(-w(ab)) = |a|\,|b| = \exp(-w(a) - w(b))$이고 $\exp$가 단사이므로 (i)이 성립한다. $a + b \ne 0$이면 $\exp(-w(a + b)) \le \max\{\exp(-w(a)), \exp(-w(b))\}$이고, $\exp$가 순증가이므로 $-w(a + b) \le \max\{-w(a), -w(b)\} = -\min\{w(a), w(b)\}$이다. 이것이 (ii)이다. 두 대응은 $\ln(\exp(y)) = y$와 $\exp(\ln u) = u$(지수함수의 (1))에 의해 서로 역이다. $\operatorname{val} = 0$이면 $a \ne 0$에서 $|a| = \exp(0) = 1$이다.

**(5)** (i) $0 = 0 + 0$이고 $0 \ge \min\{0, 0\}$이다. (ii) 값매김의 조건은 유리수에서 소수의 지수의 (3)의 (i)과 (4)의 (i)이다. 값은 정수이고 정수 $k \ge 0$에서 $p^k$의 지수는 $k$, $1/p^k$의 지수는 $-k$이므로(같은 항목의 (2)) 값군은 $\mathbb{Z}$이다. 마지막 말은 같은 항목의 (1)의 (iii)이다. (iii) 이산 값매김은 (i), (ii)를 만족하고 $\mathbb{Z}$로의 전사인 함수이므로 정의가 같다.
:::

## 예시와 반례

:::example[값이 같은 두 수의 합]
$\operatorname{val}_3(6) = \operatorname{val}_3(12) = 1$인데 $\operatorname{val}_3(6 + 12) = \operatorname{val}_3(18) = 2$입니다. 값이 같으면 합의 값이 더 커질 수 있습니다. 한편 $\operatorname{val}_3(6 + 15) = \operatorname{val}_3(21) = 1$이므로 언제나 커지는 것은 아닙니다. 값이 다른 $6$과 $9$의 합 $15$에서는 (2)대로 $\operatorname{val}_3(15) = 1$입니다.
:::

:::example[합이 0 인 네 유리수]
$\frac{1}{4} + \frac{3}{4} + 2 - 3 = 0$입니다. $\operatorname{val}_2$의 값은 차례로 $-2$, $-2$, $1$, $0$이고 최소 $-2$가 두 번 나옵니다. $\operatorname{val}_3$의 값은 차례로 $0$, $1$, $0$, $1$이고 최소 $0$이 역시 두 번 나옵니다. 어느 값매김으로 보든 (3)의 (iii)이 성립해야 합니다.
:::

:::counterexample[보통 절댓값의 로그]
$\mathbb{Q}^{\times}$에서 $w(a) = -\ln|a|_{\infty}$로 두면 조건 (i)은 성립하지만 (ii)는 성립하지 않습니다. $w(1) = 0$인데 $w(1 + 1) = -\ln 2 < 0$입니다. 보통 절댓값이 비아르키메데스가 아니라는 것과 같은 말입니다.
:::

:::counterexample[계수의 최소만 보면]
$a_1 + a_2 + a_3 = 0$일 때 최소가 두 번 나온다는 것에서, 세 값이 모두 같다거나 최소가 아닌 값도 되풀이된다는 결론은 나오지 않습니다. $1 + 3 - 4 = 0$에서 $\operatorname{val}_2$의 값은 $0$, $0$, $2$입니다.
:::

## 확인 질문

:::check[값군이 {0} 이 아닌 값매김의 값군은 유한집합일 수 있을까요?]
없습니다. $\operatorname{val}(a) = r \ne 0$이면 (1)에 의해 $\operatorname{val}(a^k) = kr$이 모두 값군에 속하고, $k = 0, 1, 2, \dots$에서 서로 다릅니다.
:::

:::check[양의 정수 k 에서 a 의 k 제곱이 1 이면 val(a) 는 얼마일까요?]
$0$입니다. $k\operatorname{val}(a) = \operatorname{val}(1) = 0$이고 $k \ne 0$입니다. 그래서 값매김은 $1$의 거듭제곱근을 구별하지 못합니다.
:::
