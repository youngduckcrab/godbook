---
title: 지수·로그·거듭제곱의 무한대에서의 극한
title_en: Limits of Exponentials, Logarithms and Powers at Infinity
aliases: [지수함수의 극한, 로그함수의 극한, 거듭제곱의 극한, limits of exp and ln]
kind: theorem
field: real-analysis
msc: ["26A09"]
level: undergrad
summary: exp 는 ∞ 에서 ∞ 로 발산하고 −∞ 에서 0 으로 수렴하며, ln 은 ∞ 에서 ∞, 0 의 오른쪽에서 −∞ 로 발산한다. 실수 지수 p 에 대한 x^p 의 ∞ 와 0⁺ 에서의 극한, ln x 가 어떤 양의 거듭제곱보다 느리다는 것, x^p e^{−x} → 0, x^p ln x → 0, x^p e^{−1/x} → 0 을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, real-valued-function, cluster-point, interval, limit-at-infinity, one-sided-limit, function-diverges-to-infinity, limit-of-composition]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.4.1절 The logarithm, Proposition 5.4.1 (iii) 과 그 증명 (p.207–208); 5.4.2절 The exponential, Proposition 5.4.2 (iii) 과 그 증명 (p.209); 5.4.3절 Exercises, Exercise 5.4.7 (p.212), 5.4.11 a) (p.213); 5.5절 Proposition 5.5.2 와 그 증명 (p.214–215)
    checked: original
    note: "출처의 Proposition 5.4.1 (iii)(p.207)은 L(= ln) 이 lim_{x→0} L(x) = −∞, lim_{x→∞} L(x) = ∞ 를 만족한다는 것이고, Proposition 5.4.2 (iii)(p.209)은 E(= exp) 가 lim_{x→−∞} E(x) = 0, lim_{x→∞} E(x) = ∞ 를 만족한다는 것이다. 이 사이트에서는 그 내용이 laws-of-logarithm 의 (5)와 exponential-function 의 (4)에 '모든 M 에 대하여 K 가 있다' 꼴로 이미 진술되어 있고, 이 항목의 (1), (2)는 그것을 function-diverges-to-infinity 의 말로 다시 적은 것이다. Exercise 5.4.7(p.212)은 lim_{x→∞} ln(x)/x = 0 이고 이 항목의 (5)의 p = 1 이다. Exercise 5.4.11 a)(p.213)는 모든 m ∈ ℕ 에서 lim_{x→0+} e^{−1/x}/x^m = 0 이고, 이 항목의 (7)을 p = −m 에 쓴 것이다. 출처는 둘을 연습문제로 둔다. 이 항목은 (4)의 어림 ln x < x^q/q(자연로그의 어림 ln y ≤ y − 1 을 y = x^q 에 쓴 것)를 바탕으로 (5), (6)을 증명하고, 0⁺ 에서의 극한 (5)의 둘째 문장과 (7)은 x⁻¹ 을 안쪽에 넣은 합성으로 ∞ 에서의 극한에서 얻는다. 예시 'p-적분에 나오는 $x^{1-p}$'는 출처 Proposition 5.5.2(p.214–215, p-적분 판정)의 증명이 p > 1 이면 1/b^{p−1} 이 0 으로 간다는 것을 쓰는 것과 같은 대상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Infinite Limits, Example 2.1.13 (trench_real_analysis.tex:3588–3603); 2.4 L'Hospital's Rule, Example 2.4.6, 2.4.10 (tex:7134–7152, 7271–7283); 연습문제 2.4.23, 2.4.27, 2.4.33 (tex:7384, 7398, 7417); 4.1 Sequences of Real Numbers, Example 4.1.6 (tex:13251–13262)"
    checked: original
    note: "출처의 Example 2.1.13 은 e^x 와 e^{−x} 의 ∞ 에서의 극한을 써서 sinh 와 e^{−x}/x 의 극한을 구한다. 출처는 x log x → 0(x → 0+, Example 2.4.6), x^x → 1(x → 0+, Example 2.4.10)과 연습문제 2.4.23(x^α log x, x → 0+), 2.4.27((log x)^β/x, x → ∞), 2.4.33(e^x/x^α, x → ∞)을 로피탈의 법칙으로 다룬다. 이 항목은 로피탈의 법칙 없이 (4)의 어림과 합성의 극한으로 (5)–(7)을 증명한다. 확인 질문 '$0^+$에서 $x^x$는 어떻게 되는가?'는 Example 2.4.10 과 같은 극한을 같은 길(x^x = e^{x log x} 와 x log x → 0)로 구한다. 출처 4.1절 Example 4.1.6(tex:13251–13262)은 로피탈의 법칙으로 (log x)/x → 0 을 구해 수열 (log n)/n 의 극한을 얻으며, (5)의 p = 1 과 같은 극한이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]], $\exp$는 [[exponential-function]], 양수의 실수 거듭제곱 $x^p$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 극한의 자리, 자리에서 수렴한다는 것과 $\infty$·$-\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. $\mathbb{R}_{>0}$은 위로 유계가 아니고 $0$은 $(\mathbb{R}_{>0})_{>0} = \mathbb{R}_{>0}$의 집적점이므로, $\infty$와 $0^+$는 $\mathbb{R}_{>0}$의 자리이다. 아래에서 식으로 쓴 함수는 그 식이 정해지는 집합($\exp$를 쓰는 것은 $\mathbb{R}$, $\ln$이나 $x^p$를 쓰는 것은 $\mathbb{R}_{>0}$) 위의 함수이고, $p$, $q$, $a$는 실수이다.

1. (지수함수) $\exp$는 $\infty$에서 $\infty$로 발산하고 $-\infty$에서 $0$으로 수렴한다.
2. (자연로그) $\ln$은 $\infty$에서 $\infty$로 발산하고 $0^+$에서 $-\infty$로 발산한다.
3. (거듭제곱) $0 < p$이면 $x^p$는 $\infty$에서 $\infty$로 발산하고 $0^+$에서 $0$으로 수렴한다. $p < 0$이면 $x^p$는 $\infty$에서 $0$으로 수렴하고 $0^+$에서 $\infty$로 발산한다. $p = 0$이면 $x^p$는 값이 $1$인 상수함수이다.
4. (로그의 어림) $0 < q$이면 모든 $x \in \mathbb{R}_{>0}$에서 $\ln x < q^{-1} x^q$이다.
5. (로그는 양의 거듭제곱보다 느리다) $0 < p$이면 $(\ln x)/x^p$는 $\infty$에서 $0$으로 수렴하고, $x^p \ln x$는 $0^+$에서 $0$으로 수렴한다. 특히 $(\ln x)/x$는 $\infty$에서, $x \ln x$는 $0^+$에서 $0$으로 수렴한다.
6. (지수는 어떤 거듭제곱보다 빠르다) 모든 실수 $p$에서 $x^p \exp(-x)$는 $\infty$에서 $0$으로 수렴한다. $0 < a$이면 $\exp(-ax)$와 $x^p \exp(-ax)$는 $\infty$에서 $0$으로 수렴한다.
7. ($0^+$에서의 $\exp(-x^{-1})$) 모든 실수 $p$에서 $x^p \exp(-x^{-1})$은 $0^+$에서 $0$으로 수렴한다.
:::

:::english
$\mathbb{R}_{>0}$ and $\ln$ are as in the entry on the natural logarithm, $\exp$ as in the entry on the exponential function, and real powers $x^p$ of positive numbers as in the entry on real powers. Places of limits, convergence at a place and divergence to $\infty$, $-\infty$ are as in the entry on functions diverging to infinity. Since $\mathbb{R}_{>0}$ is not bounded above and $0$ is a cluster point of $(\mathbb{R}_{>0})_{>0} = \mathbb{R}_{>0}$, both $\infty$ and $0^+$ are places of $\mathbb{R}_{>0}$. Functions written by formulas below are functions on the set where the formula is defined ($\mathbb{R}$ for those using only $\exp$, $\mathbb{R}_{>0}$ for those using $\ln$ or $x^p$), and $p$, $q$, $a$ are real numbers.

1. (Exponential) $\exp$ diverges to $\infty$ at $\infty$ and converges to $0$ at $-\infty$.
2. (Natural logarithm) $\ln$ diverges to $\infty$ at $\infty$ and diverges to $-\infty$ at $0^+$.
3. (Powers) If $0 < p$, then $x^p$ diverges to $\infty$ at $\infty$ and converges to $0$ at $0^+$. If $p < 0$, then $x^p$ converges to $0$ at $\infty$ and diverges to $\infty$ at $0^+$. If $p = 0$, then $x^p$ is the constant function with value $1$.
4. (A bound for the logarithm) If $0 < q$, then $\ln x < q^{-1} x^q$ for every $x \in \mathbb{R}_{>0}$.
5. (The logarithm is slower than positive powers) If $0 < p$, then $(\ln x)/x^p$ converges to $0$ at $\infty$, and $x^p \ln x$ converges to $0$ at $0^+$. In particular $(\ln x)/x$ converges to $0$ at $\infty$ and $x \ln x$ converges to $0$ at $0^+$.
6. (The exponential is faster than any power) For every real $p$, $x^p \exp(-x)$ converges to $0$ at $\infty$. If $0 < a$, then $\exp(-ax)$ and $x^p \exp(-ax)$ converge to $0$ at $\infty$.
7. ($\exp(-x^{-1})$ at $0^+$) For every real $p$, $x^p \exp(-x^{-1})$ converges to $0$ at $0^+$.
:::

## 직관

$\ln$과 $\exp$의 극한 (1), (2)는 이미 [[laws-of-logarithm|로그의 성질]]의 (5)와 [[exponential-function|지수함수]]의 (4)에 "모든 $M$에 대하여 $K$가 있다"는 꼴로 들어 있었습니다. 이 항목은 그것을 $\infty$로의 발산이라는 말로 다시 적고, 거기서 실수 거듭제곱 $x^p = \exp(p \ln x)$의 극한을 [[limit-of-composition|극한의 합성]]으로 얻습니다.

(5)와 (6)은 크기의 순서를 말합니다. $x$가 커질 때 $\ln x$는 어떤 양의 거듭제곱 $x^p$보다도 느리게 커지고, $\exp(x)$는 어떤 거듭제곱보다도 빠르게 커집니다. 열쇠는 (4)의 어림입니다. 자연로그의 어림 $\ln y \le y - 1$을 $y = x^q$에 쓰면 $q \ln x \le x^q - 1$이 되어, $\ln x$가 $x^q$의 상수배로 눌립니다. $q$를 $p$의 절반으로 잡으면 $(\ln x)/x^p$가 $x^{-p/2}$의 상수배로 눌려 $0$으로 갑니다.

$0^+$에서의 극한은 $x$ 대신 $t = x^{-1}$을 넣어 $\infty$에서의 극한으로 바꿉니다. $x$가 $0$의 오른쪽에서 $0$으로 갈 때 $t$는 $\infty$로 발산하기 때문입니다.

## 증명

:::idea
$x^p = \exp(p \ln x)$와 합성의 극한, 그리고 $\ln x < q^{-1}x^q$와 조임으로 증명한다. $0^+$에서의 극한은 $x^{-1}$을 안쪽에 넣어 $\infty$에서의 극한에서 얻는다.
:::

:::hint
(6)에서는 $x^p \exp(-x) = \exp(p \ln x - x)$이고, $1 < x$에서 $p \ln x - x < 2|p|x^{1/2} - x$이다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)"은 [[order-properties-of-reals]], [[absolute-value]]의 번호이고, "자리 (n)"은 [[function-diverges-to-infinity]], "합성 (n)"은 [[limit-of-composition]], "거듭제곱 (n)"은 [[real-power]], "로그 (n)"은 [[laws-of-logarithm]], "지수 (n)"은 [[exponential-function]]의 번호이다. 진술 첫 문단의 자리에 관한 말: 실수 $B$에 대하여 $\max\{B, 1\} + 1$은 양수이고 $B$보다 크므로(절댓값 (10), 순서 성질 (2), (5)) $B$는 $\mathbb{R}_{>0}$의 상계가 아니다. 또 [[cluster-point]]의 (5)에 의해 $0$은 $(0, 1)$의 집적점이고, $(0, 1) \subseteq \mathbb{R}_{>0}$이므로 그 (4)에 의해 $\mathbb{R}_{>0}$의 집적점이다.

**1의 증명.** 지수 (4)의 첫 문장은 실수 $M$마다 실수 $K$가 있어 $K < x$이면 $M < \exp(x)$라는 것이고, 자리 (2)의 (라)에 의해 $\exp$가 $\infty$에서 $\infty$로 발산한다는 것이다. 지수 (4)의 둘째 문장과 지수 (1)의 $0 < \exp(x)$, 절댓값 (1)에 의해 양의 실수 $\varepsilon$마다 $K$가 있어 $x < K$이면 $|\exp(x) - 0| < \varepsilon$이므로, $\exp$는 $-\infty$에서 $0$으로 수렴한다([[limit-at-infinity]]의 정의).

**2의 증명.** 로그 (5)는 실수 $M$마다 양의 실수 $K$가 있어 $K < x$이면 $M < \ln x$이고, 양의 실수 $\delta$가 있어 $0 < x < \delta$이면 $\ln x < M$이라는 것이다. 자리 (2)의 (라)와 (다)에 의해 이것이 두 발산이다.

**3의 증명.** 거듭제곱의 정의에 의해 $x^p = \exp(p \ln x)$이므로, $u(x) = p \ln x$로 정한 $u : \mathbb{R}_{>0} \to \mathbb{R}$와 $\exp$의 합성이 $x^p$이다. $0 < p$이면 (2)와 자리 (9)의 (ii)에 의해 $u$는 $\infty$에서 $\infty$로 발산하고, 자리 (3)으로 옮기면 $-\ln$이 $0^+$에서 $\infty$로 발산하므로 $p(-\ln)$도 그렇고 $u = -(p(-\ln))$은 $0^+$에서 $-\infty$로 발산한다. 따라서 $u$는 $\infty$에서 자리 $\infty$로, $0^+$에서 자리 $-\infty$로 간다. 합성 (2)의 (iii)과 (1)에 의해 $x^p$는 $\infty$에서 $\infty$로 발산하고, 합성 (2)의 (ii)와 (1)에 의해 $0^+$에서 $0$으로 수렴한다. $p < 0$이면 자리 (9)의 (ii)의 $k < 0$ 경우로 $u$는 $\infty$에서 $-\infty$로, $0^+$에서 $\infty$로 발산하고(앞과 같은 꼴), 같은 합성으로 결론이 나온다. $p = 0$이면 거듭제곱 (1)에 의해 $x^0 = 1$이다.

**4의 증명.** $x \in \mathbb{R}_{>0}$이고 $0 < q$이면 거듭제곱 (4)의 (i)에 의해 $x^q \in \mathbb{R}_{>0}$이고 $\ln(x^q) = q \ln x$이다. [[natural-logarithm|자연로그]]의 (6)을 $x^q$에 쓰면 $q \ln x \le x^q - 1 < x^q$이고, 순서 성질 (6)의 (i)에 의해 $0 < q^{-1}$이므로 순서 성질 (4)의 (i)에 의해 $\ln x < q^{-1} x^q$이다.

**5의 증명.** $0 < p$라 하고 $q = p 2^{-1}$로 둔다(순서 성질 (8)에 의해 양수). $1 < x$이면 [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < \ln x$이고, (4)에 의해 $\ln x < q^{-1} x^q$이다. 거듭제곱 (4)의 (i), (ii)에 의해 $0 < x^p$이고 $x^q (x^p)^{-1} = x^{q - p} = x^{-q}$이므로, 양변에 $(x^p)^{-1}$을 곱하면 $0 < (\ln x)/x^p < q^{-1} x^{-q}$이다. (3)에 의해 $x^{-q}$는 $\infty$에서 $0$으로 수렴하고 자리 (12)의 (ii)에 의해 $q^{-1} x^{-q}$도 그렇다. 자리 (12)의 (i)의 상수 $0$과 자리 (12)의 (vii)(조임, "$1 < x$"는 충분히 큰 $x$에서 성립한다)에 의해 $(\ln x)/x^p$는 $\infty$에서 $0$으로 수렴한다.

$0^+$에서: $t(x) = x^{-1}$로 정한 $t : \mathbb{R}_{>0} \to \mathbb{R}_{>0}$는 자리 (11)의 (ii)에 의해 $0^+$에서 $\infty$로 발산하므로 $0^+$에서 자리 $\infty$로 간다. $G(s) = -(\ln s)/s^p$로 정한 $G : \mathbb{R}_{>0} \to \mathbb{R}$는 방금 보인 것과 자리 (12)의 (ii)에 의해 $\infty$에서 $0$으로 수렴한다. $x \in \mathbb{R}_{>0}$에서 로그 (2)에 의해 $\ln(x^{-1}) = -\ln x$이고, 거듭제곱 (2), (4)의 (iii), (ii)에 의해 $(x^{-1})^p = x^{-p} = (x^p)^{-1}$이므로 $G(t(x)) = \ln x \cdot x^p$이다. 합성 (2)의 (ii)에 의해 $x^p \ln x$는 $0^+$에서 $0$으로 수렴한다. "특히"는 $p = 1$이고 거듭제곱 (1)에 의해 $x^1 = x$이다.

**6의 증명.** $x \in \mathbb{R}_{>0}$에서 거듭제곱의 정의와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $x^p \exp(-x) = \exp(p \ln x - x)$이다. $1 < x$이면 $0 < \ln x$이고 (4)를 $q = 2^{-1}$에 쓰면 $\ln x < 2x^{1/2}$이므로, 절댓값 (6)과 순서 성질 (4)에 의해 $p \ln x \le |p| \ln x \le 2|p| x^{1/2}$이고 $p \ln x - x \le v(x)$이다. 여기서 $v(x) = 2|p|x^{1/2} - x$이다. 거듭제곱 (4)의 (ii)에 의해 $x = x^{1/2} x^{1/2}$이므로 $v(x) = -\bigl(x^{1/2}(x^{1/2} - 2|p|)\bigr)$이다. (3)에 의해 $x^{1/2}$은 $\infty$에서 $\infty$로 발산하고, 자리 (9)의 (i)에 의해 $x^{1/2} - 2|p|$도 그렇고, 자리 (9)의 (iii)("특히")에 의해 곱도 그렇다. 자리 (3)에 의해 $v$는 $\infty$에서 $-\infty$로 발산한다. 합성 (2)의 (ii)와 (1)에 의해 $\exp \circ v$는 $\infty$에서 $0$으로 수렴한다. 지수 (2)(순증가)와 지수 (1)에 의해 $1 < x$이면 $0 < x^p \exp(-x) \le \exp(v(x))$이므로, 자리 (12)의 (vii)에 의해 $x^p \exp(-x)$는 $\infty$에서 $0$으로 수렴한다.

$0 < a$이면 자리 (11)의 (i)과 (9)의 (ii)에 의해 $-ax$는 $\infty$에서 $-\infty$로 발산하므로, 합성 (2)의 (ii)와 (1)에 의해 $\exp(-ax)$는 $\infty$에서 $0$으로 수렴한다. 또 $w(x) = ax$로 정한 $w : \mathbb{R}_{>0} \to \mathbb{R}_{>0}$는 자리 (11)의 (i)과 (9)의 (ii)에 의해 $\infty$에서 $\infty$로 발산하므로 $\infty$에서 자리 $\infty$로 간다. 앞 문단에 의해 $s^p \exp(-s)$는 $\infty$에서 $0$으로 수렴하므로, 합성 (2)의 (ii)에 의해 $(ax)^p \exp(-ax)$가 $\infty$에서 $0$으로 수렴한다. 거듭제곱 (4)의 (iv), (ii)에 의해 $(ax)^p = a^p x^p$이고 $a^{-p} a^p = 1$이므로 $x^p \exp(-ax) = a^{-p}(ax)^p \exp(-ax)$이고, 자리 (12)의 (ii)에 의해 $0$으로 수렴한다.

**7의 증명.** 5의 증명의 $t$는 $0^+$에서 자리 $\infty$로 간다. $H(s) = s^{-p} \exp(-s)$로 정한 $H : \mathbb{R}_{>0} \to \mathbb{R}$는 (6)을 $-p$에 써서 $\infty$에서 $0$으로 수렴한다. 거듭제곱 (2), (4)의 (iii)에 의해 $(x^{-1})^{-p} = x^p$이므로 $H(t(x)) = x^p \exp(-x^{-1})$이고, 합성 (2)의 (ii)에 의해 이것은 $0^+$에서 $0$으로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[p-적분에 나오는 $x^{1-p}$]
실수 $p$에 대하여 $x^{1-p}$는 (3)에 의해, $p < 1$이면 $\infty$에서 $\infty$로 발산하고 $0^+$에서 $0$으로 수렴하며, $1 < p$이면 $\infty$에서 $0$으로 수렴하고 $0^+$에서 $\infty$로 발산합니다. $p = 1$이면 $x^0 = 1$입니다. 같은 $p$에 대하여 $\infty$와 $0^+$에서 하는 일이 서로 반대입니다.
:::

:::counterexample[(5)에서 $p = 0$]
$p = 0$이면 $x^0 = 1$이므로 $(\ln x)/x^0 = \ln x$이고, (2)에 의해 이것은 $\infty$에서 $\infty$로 발산합니다. (5)의 가정 $0 < p$는 뺄 수 없습니다. 지수가 아무리 작아도 양수이기만 하면 $x^p$가 결국 $\ln x$를 이깁니다.
:::

## 확인 질문

:::check[$0^+$에서 $x^x$는 어떻게 되는가?]
$1$로 수렴합니다. $x^x = \exp(x \ln x)$이고, (5)에 의해 $x \ln x$는 $0^+$에서 $0$으로 수렴합니다. $\exp$는 $0$에서 연속이므로([[exponential-function|지수함수]]의 (2)) [[limit-of-composition|극한의 합성]]의 (1)에 의해 $x^x$는 $0^+$에서 $\exp(0) = 1$로 수렴합니다.
:::
