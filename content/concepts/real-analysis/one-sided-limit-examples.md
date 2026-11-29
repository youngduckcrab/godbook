---
title: 한쪽 극한과 무한대에서의 극한의 예
title_en: Examples of One-Sided Limits and Limits at Infinity
aliases: [제곱근의 오른쪽 극한, 두 제곱근의 차의 극한, examples of one-sided limits, examples of limits at infinity]
kind: proposition
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 제곱근 함수는 0 에서 오른쪽에서 0 으로 수렴하고 0 에서 연속이다. x(|x| + 1)⁻¹ 은 ∞ 에서 1, −∞ 에서 −1 로 수렴한다. √(x + 1) − √x 는 양수이면서 ∞ 에서 0 으로 수렴한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, interval, real-valued-function, cluster-point, continuous-function, one-sided-limit, limit-and-one-sided-limits, limit-at-infinity, limit-laws-at-infinity]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Limits at ±∞, Example 2.1.11, trench_real_analysis.tex:3448–3486, 연습문제 2.1.17, tex:4084–4094; 2.2 Continuity, Example 2.2.2, tex:4555–4572; 2.4 L'Hospital's Rule, 연습문제 2.4.13, tex:7356"
    checked: original
    note: "(1)은 출처 Example 2.2.2(tex:4555–4572)가 √x 에 대하여 0 ≤ x < ε² 이면 √x < ε 이라는 것으로 f(0+) = f(0) 을 보이는 것과 같은 대상, 같은 δ 이고, 같은 예의 뒷부분이 x₀ > 0 에서 √x − √x₀ 를 (x − x₀)/(√x + √x₀) 로 바꾸는 것은 (3)의 증명에서 두 제곱근의 합을 곱하는 것과 같은 발상이다. (2)는 출처 Example 2.1.11 과 연습문제 2.1.17 (b)가 2|x|/(1 + x) 의 ∞ 와 −∞ 에서의 극한이 2, −2 라고 하는 것과 같은 발상(절댓값 때문에 두 무한대에서 극한이 다르다)이다. (3)의 함수는 출처 2.4절 연습문제 2.4.13(tex:7356)이 ∞ 에서의 극한을 구하라고 하는 함수와 같다. 출처의 그 연습문제는 로피탈의 법칙의 절에 있고, 이 항목은 두 제곱근의 합을 곱하는 계산과 ε–K 로 직접 보인다. 예시 '√x 를 곱한 차'도 같은 함수에서 나온다."
  - ref: lebl-basic-analysis
    loc: 3.4.3절 Example 3.4.10 (p.142); 3.5.1절 Example 3.5.3 (p.145)
    checked: original
    note: "(2)는 출처 Example 3.5.3(p.145)이 1/(|x| + 1) 의 ∞ 와 −∞ 에서의 극한을 구하는 것과 같은 발상이다(분모에 |x| + 1 이 있다). (3)의 증명에서 √(x + 1) − √x 에 √(x + 1) + √x 를 곱하는 것은 출처 Example 3.4.10(p.142)이 √x 의 립시츠 연속을 보이며 √x − √y 를 (x − y)/(√x + √y) 로 바꾸는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
제곱근 $\sqrt{a}$($0 \le a$)는 [[square-root-exists]]의 것이고, 한쪽 극한과 그 기호는 [[one-sided-limit|한쪽 극한]]의 것이며, $\infty$와 $-\infty$에서의 극한과 그 기호는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. 연속은 [[continuous-function]]의 것이다. $D_0 = \{x \in \mathbb{R} : 0 \le x\}$로 쓴다.

1. (제곱근의 $0$에서의 극한) $s(x) = \sqrt{x}$로 정한 $s : D_0 \to \mathbb{R}$에 대하여, $0$은 $(D_0)_{<0}$의 집적점이 아니고 $(D_0)_{>0}$의 집적점이며, $\lim_{x \to 0^+} \sqrt{x} = 0$이다. 또 $s$는 $0$에서 $0$으로 수렴하고 $0$에서 연속이다.
2. (두 무한대에서 다른 극한) $f(x) = x(|x| + 1)^{-1}$로 정한 $f : \mathbb{R} \to \mathbb{R}$에 대하여 $\lim_{x \to \infty} f(x) = 1$이고 $\lim_{x \to -\infty} f(x) = -1$이다.
3. (두 제곱근의 차) $d(x) = \sqrt{x + 1} - \sqrt{x}$로 정한 $d : D_0 \to \mathbb{R}$에 대하여, 모든 $x \in D_0$에서 $d(x) = (\sqrt{x + 1} + \sqrt{x})^{-1}$이고 $0 < d(x)$이며, $0 < x$이면 $d(x) < (\sqrt{x})^{-1}$이다. 또 $\lim_{x \to \infty} d(x) = 0$이다.
:::

:::english
The square root $\sqrt{a}$ ($0 \le a$) is as in [[square-root-exists]]; one-sided limits and their symbols are as in [[one-sided-limit]]; limits at $\infty$ and $-\infty$ and their symbols are as in [[limit-at-infinity]]. Continuity is as in [[continuous-function]]. Write $D_0 = \{x \in \mathbb{R} : 0 \le x\}$.

1. (The square root at $0$) For $s : D_0 \to \mathbb{R}$ defined by $s(x) = \sqrt{x}$, the point $0$ is not a cluster point of $(D_0)_{<0}$ and is a cluster point of $(D_0)_{>0}$, and $\lim_{x \to 0^+} \sqrt{x} = 0$. Moreover $s$ converges to $0$ at $0$ and is continuous at $0$.
2. (Different limits at the two infinities) For $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x(|x| + 1)^{-1}$, we have $\lim_{x \to \infty} f(x) = 1$ and $\lim_{x \to -\infty} f(x) = -1$.
3. (Difference of two square roots) For $d : D_0 \to \mathbb{R}$ defined by $d(x) = \sqrt{x + 1} - \sqrt{x}$, we have $d(x) = (\sqrt{x + 1} + \sqrt{x})^{-1}$ and $0 < d(x)$ for every $x \in D_0$, and $d(x) < (\sqrt{x})^{-1}$ if $0 < x$. Moreover $\lim_{x \to \infty} d(x) = 0$.
:::

## 직관

(1)의 제곱근 함수는 $0$의 왼쪽에 정의역이 없어서, $0$에서의 극한은 오른쪽 극한뿐입니다. 이것은 [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 "한쪽만 집적점일 때"의 예입니다.

(2)의 함수는 $|x|$가 커질수록 $x$와 $|x| + 1$이 거의 같아지므로, 오른쪽 끝에서는 $1$에, 왼쪽 끝에서는 $-1$에 다가갑니다. 같은 식이라도 $\infty$와 $-\infty$에서 극한이 다를 수 있습니다.

(3)은 둘 다 한없이 커지는 두 수의 차입니다. $\sqrt{x + 1}$과 $\sqrt{x}$는 각각 어떤 수보다도 커지지만 서로 점점 가까워집니다. 그 차를 직접 다루기 어려울 때 합을 곱해 역수의 꼴로 바꾸는 것이 증명의 요점입니다.

## 증명

:::idea
(1)은 $\delta = \varepsilon\varepsilon$으로 직접, (2)는 $x$의 부호에 따라 식을 $x^{-1}$로 바꾸어 무한대에서의 극한의 성질로, (3)은 $(\sqrt{x + 1} - \sqrt{x})(\sqrt{x + 1} + \sqrt{x}) = 1$로 보인다.
:::

:::hint
(2)에서 $0 < x$이면 $f(x) = (1 + x^{-1})^{-1}$이고, $x < 0$이면 $f(x) = (x^{-1} - 1)^{-1}$입니다.
:::

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이다. "순서 성질 (6)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "제곱근 (2)"는 [[square-root-exists]]의 번호, "한쪽 (1)"은 [[one-sided-limit]]의 번호(오른쪽 판은 그 항목의 (8)), "두 한쪽 (4)"는 [[limit-and-one-sided-limits]]의 번호, "무한 (6)"은 [[limit-at-infinity]]의 번호, "성질 (2)"는 [[limit-laws-at-infinity]]의 번호이다. 다음을 먼저 본다.

- (ㄱ) $0 \le a$이면 $\sqrt{a}\sqrt{a} = a$이고 $0 \le \sqrt{a}$이며, $0 < a$이면 $0 < \sqrt{a}$이다(제곱근 (1)). $0 \le a$, $0 \le b$이면 $a < b$인 것은 정확히 $\sqrt{a} < \sqrt{b}$일 때이고, $\sqrt{a a} = a$이다(제곱근 (2)). 특히 $\sqrt{0} = \sqrt{0 \cdot 0} = 0$이다.

**1의 증명.** $(D_0)_{<0}$은 $0 \le x$이고 $x < 0$인 $x$의 집합이므로 순서 성질 (1)의 (i)에 의해 공집합이고, 집적점을 갖지 않는다. 열린구간 $(0, 1)$은 $D_0$의 부분집합이므로 한쪽 (2)의 (ii)의 오른쪽 판에 의해 $0$은 $(D_0)_{>0}$의 집적점이다.

양수 $\varepsilon$에 대하여 $\delta = \varepsilon\varepsilon$으로 두면 순서 성질 (5)의 (i)에 의해 $\delta$는 양수이다. $x \in D_0$이고 $0 < x < \delta$이면 (ㄱ)에 의해 $0 < \sqrt{x} < \sqrt{\varepsilon\varepsilon} = \varepsilon$이고, [[absolute-value|절댓값]]의 (1)에 의해 $|\sqrt{x} - 0| = \sqrt{x} < \varepsilon$이다. 한쪽 (1)의 오른쪽 판에 의해 $s$는 $0$에서 오른쪽에서 $0$으로 수렴한다. $0$은 $(D_0)_{>0}$의 집적점이고 $(D_0)_{<0}$의 집적점이 아니므로 두 한쪽 (4)의 오른쪽 판에 의해 $s$는 $0$에서 $0$으로 수렴한다. $0 \in D_0$이고 (ㄱ)에 의해 $s(0) = 0$이므로 두 한쪽 (5)에 의해 $s$는 $0$에서 연속이다.

**2의 증명.** 모든 실수 $x$에서 [[absolute-value|절댓값]]의 (2)와 순서 성질 (2)에 의해 $0 < |x| + 1$이므로 $f$는 정해진다. $A = \{x \in \mathbb{R} : 0 < x\}$, $B = \{x \in \mathbb{R} : x < 0\}$으로 두면 $A$는 위로, $B$는 아래로 유계가 아니고 둘 다 $0$을 원소로 갖지 않는다(실수 $M$에 대하여 $\max\{M, 0\} + 1 \in A$, $\min\{M, 0\} - 1 \in B$이다).

$x \in A$이면 절댓값 (1)에 의해 $|x| = x$이고, (K3), (K8)의 (iii)에 의해 $x(x + 1)^{-1} = \bigl(x^{-1}(x + 1)\bigr)^{-1} = (1 + x^{-1})^{-1}$이다. 성질 (4)에 의해 $A$ 위의 $x^{-1}$은 $\infty$에서 $0$으로 수렴하고, 무한 (5)와 성질 (2)의 (i)에 의해 $1 + x^{-1}$은 $1$로 수렴하며, 성질 (2)의 (iii)에 의해 그 역수는 $1^{-1} = 1$로 수렴한다($A$의 모든 원소에서 $1 + x^{-1} > 0$이므로 몫의 정의역은 $A$ 전체이다). 실함수의 같음([[real-valued-function]]의 (2), (6))에 의해 이 함수는 $f|_A$이므로, 무한 (6)의 (iii)을 $a = 0$으로 쓰면 $\lim_{x \to \infty} f(x) = 1$이다.

$x \in B$이면 절댓값 (1)에 의해 $|x| = -x$이고, 같은 계산으로 $x(1 - x)^{-1} = \bigl(x^{-1}(1 - x)\bigr)^{-1} = (x^{-1} - 1)^{-1}$이다. 성질 (4)에 의해 $B$ 위의 $x^{-1}$은 $-\infty$에서 $0$으로 수렴한다. 값이 $-1$인 상수함수는 모든 $x \in B$에서 차가 $0$이므로 정의에 의해 $-\infty$에서 $-1$로 수렴하고, 성질 (5)의 (iii)이 말하는 (2)의 (i), (iii)의 $-\infty$ 판에 의해 $x^{-1} - 1$은 $-1$로, 그 역수는 $(-1)^{-1} = -1$로 수렴한다($B$의 모든 원소에서 $x^{-1} - 1 < 0$이므로 몫의 정의역은 $B$ 전체이다). 이 함수는 $f|_B$이므로 무한 (9)의 (iv)를 $a = 0$으로 쓰면 $\lim_{x \to -\infty} f(x) = -1$이다.

**3의 증명.** $x \in D_0$이면 $0 \le x < x + 1$이고, (ㄱ)에 의해 $0 \le \sqrt{x}$, $0 < \sqrt{x + 1}$이므로 $p = \sqrt{x + 1} + \sqrt{x}$는 양수이다(순서 성질 (2)의 (iv)). (K1)–(K3), (K12)로 전개하고 (ㄱ)을 쓰면
$$
\begin{aligned}
&\bigl(\sqrt{x + 1} - \sqrt{x}\bigr)\, p \\
&\quad = \sqrt{x + 1}\sqrt{x + 1} - \sqrt{x}\sqrt{x} \\
&\quad = (x + 1) - x = 1
\end{aligned}
$$
이므로 (K8)의 (iii)에 의해 $d(x) = p^{-1}$이고, 순서 성질 (6)의 (i)에 의해 $0 < d(x)$이다. $0 < x$이면 $0 < \sqrt{x}$이고 $\sqrt{x} < \sqrt{x} + \sqrt{x + 1} = p$이므로(순서 성질 (2)의 (ii)) 순서 성질 (6)의 (ii)에 의해 $d(x) = p^{-1} < (\sqrt{x})^{-1}$이다.

$D_0$은 위로 유계가 아니다(실수 $M$에 대하여 $\max\{M, 0\} + 1 \in D_0$이다). 양수 $\varepsilon$에 대하여 $K = \varepsilon^{-1}\varepsilon^{-1}$로 두면 $K$는 양수이다. $x \in D_0$이고 $K < x$이면 (ㄱ)에 의해 $\varepsilon^{-1} = \sqrt{K} < \sqrt{x}$이고, 순서 성질 (6)의 (ii)와 (K8)의 (iii)에 의해 $(\sqrt{x})^{-1} < \varepsilon$이다. 따라서 $|d(x) - 0| = d(x) < (\sqrt{x})^{-1} < \varepsilon$이고, $\lim_{x \to \infty} d(x) = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[√x 를 곱한 차]
(3)의 $d$에 $\sqrt{x}$를 곱한 $e(x) = \sqrt{x}\, d(x)$는 $\infty$에서 $2^{-1}$로 수렴합니다. $A = \{x \in \mathbb{R} : 0 < x\}$에서 (3)과 계산 법칙에 의해 $e(x) = \sqrt{x}\,(\sqrt{x + 1} + \sqrt{x})^{-1} = (q(x) + 1)^{-1}$입니다. 여기서 $q(x) = \sqrt{x + 1}\,(\sqrt{x})^{-1} = \sqrt{1 + x^{-1}}$입니다([[square-root-exists]]의 (2)의 $\sqrt{ab} = \sqrt{a}\sqrt{b}$를 $a = x$, $b = 1 + x^{-1}$에 씁니다).

$0 < t$이면 $1 < 1 + t$이고, [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $1 + t = (1 + t) \cdot 1 \le (1 + t)(1 + t)$이므로, [[square-root-exists]]의 (2)(순서와 $\sqrt{aa} = a$)에 의해 $1 = \sqrt{1 \cdot 1} \le \sqrt{1 + t} \le \sqrt{(1 + t)(1 + t)} = 1 + t$입니다. $t = x^{-1}$로 두면 모든 $x \in A$에서 $1 \le q(x) \le 1 + x^{-1}$입니다. 값이 $1$인 상수함수는 [[limit-at-infinity]]의 (5)에 의해, $1 + x^{-1}$은 [[limit-laws-at-infinity]]의 (4)와 (2)의 (i)에 의해 $\infty$에서 $1$로 수렴하므로, 같은 항목의 (3)의 (iii)(조임)에 의해 $q$도 $1$로 수렴하고, (2)의 (i), (iii)에 의해 $e|_A = (q + 1)^{-1}$은 $(1 + 1)^{-1} = 2^{-1}$로 수렴합니다. [[limit-at-infinity]]의 (6)의 (iii)에 의해 $e$도 그렇습니다. $d$는 $0$으로 가지만, $\sqrt{x}$배 하면 $0$이 아닌 수로 갑니다.
:::

## 확인 질문

:::check[제곱근 함수의 0 에서의 오른쪽 극한을 x⁻¹ 로 옮기면 어떤 극한이 되는가?]
$\lim_{x \to \infty} \sqrt{x^{-1}} = 0$이 됩니다. [[limit-laws-at-infinity]]의 (1)의 (iv)를 $U = D_0$, $v = s$에 쓰면, $S' = \{x : 0 < x,\ x^{-1} \in D_0\} = \{x : 0 < x\}$ 위에서 $w(x) = \sqrt{x^{-1}}$로 정한 함수가 $\infty$에서 $0$으로 수렴하는 것은 정확히 $s$가 $0$에서 오른쪽에서 $0$으로 수렴할 때이고, 뒤의 것은 (1)입니다.
:::

:::check[(2)의 함수는 1 과 같은 값을 갖는가?]
갖지 않습니다. 모든 실수 $x$에서 $x \le |x| < |x| + 1$이고([[absolute-value|절댓값]]의 (6)) $0 < |x| + 1$이므로 [[order-properties-of-reals]]의 (6)의 (iv)에 의해 $f(x) = x(|x| + 1)^{-1} < 1$입니다. 극한 $1$은 함숫값이 되지 않고, $\infty$에서의 극한은 그 수가 값으로 나오는지와 상관없습니다.
:::
