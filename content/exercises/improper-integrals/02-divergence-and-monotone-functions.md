---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "2.4 L'Hospital's Rule, 연습문제 2.4.33, trench_real_analysis.tex:7417 — 문제 '2ⁿ 과 n³ 의 몫인 수열'과 같은 발상(지수와 거듭제곱의 몫의 무한대에서의 극한)"
  - ref: trench-real-analysis
    loc: "2.3 Differentiable Functions of One Variable, 연습문제 2.3.16, trench_real_analysis.tex:6635–6638 — 문제 '도함수가 (x²)⁻¹ 로 눌리는 함수의 무한대에서의 수렴'과 같은 발상(도함수의 어림으로 구간의 끝에서 함수가 수렴함을 보이기. 출처는 유계인 열린구간의 끝점에서 다룬다)"
  - ref: lebl-basic-analysis
    loc: "4.2절, Exercise 4.2.14 의 a) (p.170) — 문제 '도함수가 (x²)⁻¹ 로 눌리는 함수의 무한대에서의 수렴'과 같은 발상(도함수의 어림으로 끝에서의 극한을 얻기. 출처는 (0, 1) 위에서 도함수가 유계인 경우이다)"
  - ref: lebl-basic-analysis
    loc: "5.4절, Exercise 5.4.9 (p.213) — 문제 'x^{1/x} 의 ∞ 와 0⁺ 에서의 극한'의 3(로그로 n^{1/n} 의 극한을 구하기)과 같은 대상, 같은 발상"
  - ref: trench-real-analysis
    loc: "2.4 L'Hospital's Rule, 연습문제 2.4.44 의 (c), trench_real_analysis.tex:7490–7505 — 문제 'x^{1/x} 의 ∞ 와 0⁺ 에서의 극한'의 1 은 출처의 |f(x)|^{1/f(x)} 에서 f(x) = x 인 경우이다"
added: 2026-11-29
---

:::exercise[2ⁿ 과 n³ 의 몫인 수열]
$n$번째 항이 $x_n = 2^n\,(n^3)^{-1}$인 수열 $(x_n)$을 생각한다.

1. $n$번째 항이 $n^3\,(2^n)^{-1}$인 수열이 $0$으로 수렴함을 보여라.
2. $(x_n)$이 $\infty$로 발산함을 보여라.
3. $(x_n)$이 단조증가도 단조감소도 아님을 보여라.
:::

:::solution
아래에서 "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]], "거듭제곱 (n)"은 [[power-of-a-real-number|실수의 거듭제곱]], "실수 지수 (n)"은 [[real-power|양수의 실수 거듭제곱]]의 번호이고, (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. 자연수 $n$은 순서 (10)에 의해 양의 실수이므로 거듭제곱 (6)의 (i)에 의해 $0 < n^3$이고 $0 < 2^n$이며, $(x_n)$은 정해진다.

**1.** [[natural-logarithm|자연로그]]의 (6)에 의해 $0 < \ln 2$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)을 $p = 3$, $a = \ln 2$에 쓰면, $\mathbb{R}_{>0}$ 위에서 $h(x) = x^3\exp\bigl(-(\ln 2)x\bigr)$로 정한 함수 $h$는 $\infty$에서 $0$으로 수렴한다. 여기서 $x^3$은 실수 지수의 거듭제곱이다. $\mathbb{N} \subseteq \mathbb{R}_{>0}$이므로 [[limit-at-infinity|무한대에서의 극한]]의 (7)의 (ii)에 의해 $n$번째 항이 $h(n)$인 수열은 $0$으로 수렴한다.

$h(n)$을 계산한다. 실수 지수 (1)에 의해 실수 지수의 $n^3$은 거듭제곱의 $n^3$과 같다. (K1), (K9)에 의해 $-(\ln 2)n = -(n\ln 2)$이므로 [[laws-of-exponential-function|지수함수의 성질]]의 (2)에 의해 $\exp\bigl(-(\ln 2)n\bigr) = \exp(n\ln 2)^{-1}$이고, 실수 지수의 정의와 (1)에 의해 $\exp(n\ln 2) = 2^n$이다. 따라서 $h(n) = n^3\,(2^n)^{-1}$이고, 이 수열은 $0$으로 수렴한다.

**2.** 순서 (6)의 (i)과 (4)의 (i)에 의해 모든 $n$에서 $0 < x_n$이다. (K12)의 (vi)과 (K8)의 (iii)의 유일성($(a^{-1})^{-1} = a$)에 의해 $x_n^{-1} = (2^n)^{-1}\,n^3 = h(n)$이다. 1에 의해 $n$번째 항이 $x_n^{-1}$인 수열은 $0$으로 수렴하므로, [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (10)의 (iii)에 의해 $(x_n)$은 $\infty$로 발산한다.

**3.** 거듭제곱 (1)로 계산하면 $x_1 = 2 \cdot 1^{-1} = 2$이고 $x_2 = 4 \cdot 8^{-1} = 2^{-1}$이며, $2^{-1} < 2$이다. $x_2 < x_1$이므로 $(x_n)$은 [[sequence|수열]]의 뜻으로 단조증가가 아니다. 또 $(x_n)$이 단조감소라면 모든 $n$에서 $x_n \le x_1$이어서 위로 유계일 것인데, 2와 무한대로 발산하는 수열의 (3)에 의해 $(x_n)$은 위로 유계가 아니다. 따라서 단조감소도 아니다. 실제로 $x_4 = 16 \cdot 64^{-1} = 4^{-1}$이고 $x_5 = 32 \cdot 125^{-1}$이어서, 처음 몇 항은 줄어들다가 다시 커진다.
:::

:::exercise[(x + 1)/(x − 1)² 의 1 과 ∞ 에서의 거동]
$S = \{x \in \mathbb{R} : x \ne 1\}$ 위에서 $f(x) = (x + 1)\bigl((x - 1)^2\bigr)^{-1}$로 정한 $f : S \to \mathbb{R}$를 생각한다.

1. $f$가 $1$에서 $\infty$로 발산함을 보여라.
2. $f$가 $\infty$에서 $0$으로 수렴함을 보여라.
:::

:::solution
아래에서 "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 번호이고, (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. $x \in S$이면 (K12)의 (v)에 의해 $x - 1 \ne 0$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $(x - 1)^2 = (x - 1)(x - 1)$이며, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)에 의해 $0 < (x - 1)^2$이다. $u(x) = (x - 1)(x - 1)$, $v(x) = x + 1$로 $S$ 위의 함수 $u$, $v$를 정하면 $u$는 $S$의 어느 점에서도 $0$이 아니므로 $1/u : S \to \mathbb{R}$이고([[real-valued-function|실함수와 그 연산]]의 (5)), 모든 $x \in S$에서 $f(x) = \bigl((1/u)\,v\bigr)(x)$이다((K1)).

**1.** 열린구간 $(0, 1)$은 $S$의 부분집합이고 [[cluster-point|집적점]]의 (5)에 의해 $1$은 $(0, 1)$의 집적점이므로, 그 (4)에 의해 $1$은 $S$의 집적점, 곧 $S$의 자리이다. [[limit-of-a-function|함수의 극한]]의 (4)와 [[limit-laws-for-functions|함수의 극한의 성질]]의 (3), (4), (5)에 의해 $x - 1$은 $1$에서 $1 - 1 = 0$으로, $u$는 $0 \cdot 0 = 0$으로, $v$는 $1 + 1 = 2$로 수렴한다. $S$의 모든 원소에서 $0 < u(x)$이므로 자리 (1)의 (iii)에 의해 "$0 < u(x)$"가 $1$ 가까이에서 성립하고, 자리 (10)의 (ii)에 의해 $1/u$는 $1$에서 $\infty$로 발산한다. $v$는 $1$에서 양의 실수 $2$로 수렴하므로, 자리 (9)의 (iii)에 의해 $(1/u)\,v = f$는 $1$에서 $\infty$로 발산한다.

**2.** 실수 $M$에 대하여 $x = \max\{M, 1\} + 1$은 [[absolute-value|절댓값]]의 (10)과 순서의 성질 (2)의 (ii), (5)의 (ii)에 의해 $M < x$이고 $1 < x$이므로 $x \in S$이다. [[limit-at-infinity|무한대에서의 극한]]의 (1)에 의해 $S$는 위로 유계가 아니고, $\infty$는 $S$의 자리이다.

$w(x) = x - 1$로 정한 $w : S \to \mathbb{R}$를 생각하자. 자리 (11)의 (i)에 의해 항등함수 $i_S$는 $\infty$에서 $\infty$로 발산하고, 값이 $-1$인 상수함수는 자리 (12)의 (i)에 의해 $\infty$에서 수렴하므로, 자리 (9)의 (i)에 의해 $w$는 $\infty$에서 $\infty$로 발산한다. $S$의 어느 점에서도 $w(x) \ne 0$이므로 자리 (10)의 (i)에 의해 $1/w : S \to \mathbb{R}$는 $\infty$에서 $0$으로 수렴한다.

$x \in S$에서 (K3), (K8)의 (iii)으로 계산하면
$$
\begin{aligned}
&(x + 1)(x - 1)^{-1} \\
&\quad = \bigl((x - 1) + 2\bigr)(x - 1)^{-1} \\
&\quad = 1 + 2\,(x - 1)^{-1}
\end{aligned}
$$
이므로, 자리 (12)의 (i), (ii)에 의해 $x$에서의 값이 $(x + 1)(x - 1)^{-1}$인 함수는 $\infty$에서 $1 + 2 \cdot 0 = 1$로 수렴한다. (K12)의 (vi)에 의해 $f(x) = (x + 1)(x - 1)^{-1}(x - 1)^{-1}$이므로 $f$는 이 함수와 $1/w$의 곱이고, 자리 (12)의 (ii)에 의해 $f$는 $\infty$에서 $1 \cdot 0 = 0$으로 수렴한다.
:::

:::exercise[코시 조건을 옮겨 주는 부등식]
$S$를 $\mathbb{R}$의 부분집합, $\alpha$를 $S$의 극한의 자리, $f, g : S \to \mathbb{R}$를 실함수, $k$를 $0$ 이상인 실수라 하고, $S$의 모든 원소 $x$, $x'$에서
$$
\begin{aligned}
&|f(x) - f(x')| \\
&\quad \le k\,|g(x) - g(x')|
\end{aligned}
$$
라 하자.

1. $g$가 $\alpha$에서 수렴하면 $f$도 $\alpha$에서 수렴함을 보여라.
2. $f : (0, 1) \to \mathbb{R}$가 $(0, 1)$의 모든 $x$, $x'$에서 $|f(x) - f(x')| \le k\,|x - x'|$를 만족하면, $f$는 $0$에서 오른쪽에서, $1$에서 왼쪽에서 수렴함을 보여라.
:::

:::solution
자리의 조각 $N_\alpha(r)$과 코시 조건은 [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]]의 것이고, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**1.** 양의 실수 $\varepsilon$을 잡자. 순서 (5)의 (ii)와 (2)의 (iv)에 의해 $0 < k + 1$이므로 $\varepsilon' = \varepsilon\,(k + 1)^{-1}$은 순서 (6)의 (i)과 (4)의 (i)에 의해 양의 실수이다. $g$는 $\alpha$에서 수렴하므로 코시 판정법의 (2)에 의해 $\alpha$에서 코시 조건을 만족하고, 따라서 $r$이 있어 $N_\alpha(r)$의 모든 원소 $x$, $x'$에서 $|g(x) - g(x')| < \varepsilon'$이다.

이 $r$와 $N_\alpha(r)$의 원소 $x$, $x'$에 대하여, $0 \le k$이므로 순서 (4)의 (iii)에 의해 $k\,|g(x) - g(x')| \le k\varepsilon'$이다. 또 $k < k + 1$이고 $0 < \varepsilon'$이므로 순서 (4)의 (i)에 의해 $k\varepsilon' < (k + 1)\varepsilon' = \varepsilon$이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K8)의 (iii)). 가정과 순서 (1)의 (v)에 의해
$$
\begin{aligned}
&|f(x) - f(x')| \\
&\quad \le k\,|g(x) - g(x')| \\
&\quad \le k\varepsilon' < \varepsilon
\end{aligned}
$$
이다. 곧 $f$는 $\alpha$에서 코시 조건을 만족하고, 코시 판정법의 (2)에 의해 $\alpha$에서 수렴한다.

**2.** $S = (0, 1)$로 두면 $S_{>0} = S$이고 $S_{<1} = S$이며, [[cluster-point|집적점]]의 (5)에 의해 $0$과 $1$은 $S$의 집적점이다. 따라서 $0^+$와 $1^-$는 $S$의 자리이다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 자리의 정의). $g = i_S$를 항등함수라 하면 가정은 1의 부등식이다. [[one-sided-limit|한쪽 극한]]의 (5)의 (i)과 그 (8)의 오른쪽 판에 의해 $i_S$는 $0$에서 오른쪽에서 $0$으로, $1$에서 왼쪽에서 $1$로 수렴한다. 1을 $\alpha = 0^+$와 $\alpha = 1^-$에 쓰면 $f$는 $0$에서 오른쪽에서, $1$에서 왼쪽에서 수렴한다.
:::

:::exercise[도함수가 (x²)⁻¹ 로 눌리는 함수의 무한대에서의 수렴]
$D = \{x \in \mathbb{R} : 1 \le x\}$라 하자.

1. $f : D \to \mathbb{R}$가 미분가능한 함수이고 $D$의 모든 $x$에서 $|f'(x)| \le (x^2)^{-1}$이면, $f$는 $\infty$에서 수렴함을 보여라.
2. 1에서 $(x^2)^{-1}$을 $x^{-1}$로 바꾸면 결론이 성립하지 않을 수 있음을 자연로그의 제한으로 보여라.
:::

:::solution
아래에서 "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $D$는 [[interval|구간]]의 (2)에 의해 구간이다. $x \in D$이면 순서 (5)의 (ii)와 (1)의 (v)에 의해 $0 < x$이다. 실수 $M$에 대하여 $x = \max\{M, 1\} + 1$은 $D$의 원소이고 $M < x$이므로([[absolute-value|절댓값]]의 (10), 순서 (2)의 (ii)), [[limit-at-infinity|무한대에서의 극한]]의 (1)에 의해 $D$는 위로 유계가 아니다.

**1.** $r(x) = x^{-1}$로 정한 $r : D \to \mathbb{R}$는 항등함수 $i_D$에 대한 $1/i_D$이다. [[derivative|미분계수]]의 (1)에 의해 $i_D$는 미분가능하고 $i_D' = 1$이며, $D$의 어느 점에서도 $i_D(x) \ne 0$이므로, [[derivative-rules|미분 법칙]]의 (6)에 의해 $r$는 미분가능하고 $r'(x) = -(x^2)^{-1}$이다. 미분 법칙의 (6)에 의해 $G = f + r$와 $H = f - r$는 미분가능하고
$$
\begin{aligned}
G'(x) &= f'(x) - (x^2)^{-1}, \\
H'(x) &= f'(x) + (x^2)^{-1}
\end{aligned}
$$
이다. 가정과 절댓값의 (7)에 의해 $-(x^2)^{-1} \le f'(x) \le (x^2)^{-1}$이므로, 순서 (2)의 (i)에 의해 $G'(x) \le 0 \le H'(x)$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $G$는 단조감소이고 $H$는 단조증가이다.

$x \in D$이면 순서 (6)의 (i)에 의해 $0 < r(x)$이고, [[real-number-arithmetic|실수의 계산 법칙]]의 계산으로 $H(x) = G(x) - 2r(x)$이므로 순서 (2)의 (ii), (3)의 (i)에 의해 $H(x) < G(x)$이다. 또 $1 \le x$이고 $G$는 단조감소이므로 $G(x) \le G(1)$이다($x = 1$이면 같다). 따라서 $H(x) \le G(1)$이고, 집합 $H(D)$는 위로 유계이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $H$는 $\infty$에서 실수 $L = \sup H(D)$로 수렴한다.

$0 \notin D$이므로 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)에 의해 $r$는 $\infty$에서 $0$으로 수렴한다. 모든 $x \in D$에서 $f(x) = H(x) + r(x)$이므로([[real-valued-function|실함수와 그 연산]]의 (2)), 무한대에서의 극한의 성질의 (2)의 (i)에 의해 $f$는 $\infty$에서 $L + 0 = L$로 수렴한다.

**2.** [[natural-logarithm|자연로그]]의 (2)에 의해 $\ln$은 미분가능하고 $\ln'(x) = x^{-1}$이며, 미분계수의 (2)에 의해 제한 $f = \ln|_D$도 미분가능하고 $D$의 모든 $x$에서 $f'(x) = x^{-1}$이다. $0 < x^{-1}$이므로 절댓값의 (1)에 의해 $|f'(x)| = x^{-1} \le x^{-1}$이다. 그러나 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하고, $\infty$는 $D$의 자리이므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)에 의해 $f$도 $\infty$에서 $\infty$로 발산한다. 그 (5)에 의해 $f$는 $\infty$에서 수렴하지 않는다.
:::

:::exercise[x^{1/x} 의 ∞ 와 0⁺ 에서의 극한]
$\mathbb{R}_{>0}$ 위에서 $f(x) = x^{x^{-1}}$로 정한 $f : \mathbb{R}_{>0} \to \mathbb{R}$를 생각한다. 여기서 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. $f$가 $\infty$에서 $1$로 수렴함을 보여라.
2. $f$가 $0^+$에서 $0$으로 수렴함을 보여라.
3. $n$번째 항이 $n^{n^{-1}}$인 수열의 극한을 구하라.
:::

:::solution
아래에서 "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], "지수·로그 (n)"은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]], "합성 (n)"은 [[limit-of-composition|극한의 합성]]의 번호이다. 양수의 실수 거듭제곱의 정의에 의해 $f(x) = \exp(x^{-1}\ln x)$이다. $\varphi(x) = x^{-1}\ln x$로 정한 $\varphi : \mathbb{R}_{>0} \to \mathbb{R}$를 두면 $f = \exp \circ \varphi$이다. 지수·로그의 진술에 의해 $\infty$와 $0^+$는 $\mathbb{R}_{>0}$의 자리이다.

**1.** 지수·로그 (5)를 $p = 1$에 쓰면 $(\ln x)/x^1$은 $\infty$에서 $0$으로 수렴하고, 양수의 실수 거듭제곱의 (1)에 의해 $x^1 = x$이므로 이것은 $\varphi$이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K1)). [[exponential-function|지수함수]]의 (2)에 의해 $\exp$는 $0$에서 연속이므로, 합성 (1)을 $B = \mathbb{R}$, $b = 0$에 쓰면 $f$는 $\infty$에서 $\exp(0) = 1$로 수렴한다(지수함수의 (1)).

**2.** $\mathbb{R}_{>0}$에서 $S_{>0} = S$이므로 자리 (11)의 (ii)에 의해 $x^{-1}$은 $0^+$에서 $\infty$로 발산한다. 지수·로그 (2)에 의해 $\ln$은 $0^+$에서 $-\infty$로 발산하고, 자리 (3)에 의해 $-\ln$은 $0^+$에서 $\infty$로 발산한다. 자리 (9)의 (iii)("$g$가 $\infty$로 발산하면 그런 $d$가 있다")에 의해 $x$에서의 값이 $x^{-1}\bigl(-\ln x\bigr)$인 함수는 $0^+$에서 $\infty$로 발산하고, (K9), (K12)의 (ii)에 의해 이 함수는 $-\varphi$이므로 자리 (3)에 의해 $\varphi$는 $0^+$에서 $-\infty$로 발산한다. 곧 $\varphi$는 $0^+$에서 $\mathbb{R}$의 자리 $-\infty$로 간다($\mathbb{R}$은 아래로 유계가 아니다). 지수·로그 (1)에 의해 $\exp$는 $-\infty$에서 $0$으로 수렴하므로, 합성 (2)의 (ii)에 의해 $f = \exp \circ \varphi$는 $0^+$에서 $0$으로 수렴한다.

**3.** $\mathbb{N} \subseteq \mathbb{R}_{>0}$이므로 1과 [[limit-at-infinity|무한대에서의 극한]]의 (7)의 (ii)에 의해 $n$번째 항이 $f(n) = n^{n^{-1}}$인 수열은 $1$로 수렴한다.
:::

:::exercise[∞ 로 발산하는 함수와 0 으로 수렴하는 함수의 곱]
$\mathbb{R}_{>0}$ 위의 항등함수 $f(x) = x$는 $\infty$에서 $\infty$로 발산한다.

1. $\infty$에서 $0$으로 수렴하는 $\mathbb{R}_{>0}$ 위의 실함수 $g_1$, $g_2$, $g_3$, $g_4$로서, $fg_1$은 $\infty$에서 $1$로 수렴하고, $fg_2$는 $0$으로 수렴하며, $fg_3$은 $\infty$로 발산하고, $fg_4$는 $-\infty$로 발산하는 것을 찾아라.
2. 이 네 경우에 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (9)의 (iii)을 쓸 수 없는 까닭을 밝혀라.
:::

:::solution
아래에서 "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], "지수·로그 (n)"은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]], "실수 지수 (n)"은 [[real-power|양수의 실수 거듭제곱]]의 번호이다. $f$가 $\infty$에서 $\infty$로 발산하는 것은 자리 (11)의 (i)이다.

**1.** $g_1(x) = x^{-1}$, $g_2(x) = x^{-2}$, $g_3(x) = x^{-1/2}$, $g_4(x) = -x^{-1/2}$로 둔다(실수 지수의 거듭제곱. 실수 지수 (2)에 의해 $x^{-1}$은 역수와 같다). 지수·로그 (3)을 음수 $p = -1$, $-2$, $-2^{-1}$에 쓰면 $g_1$, $g_2$, $g_3$은 $\infty$에서 $0$으로 수렴하고, 자리 (12)의 (ii)의 상수배($k = -1$)에 의해 $g_4$도 $0$으로 수렴한다.

실수 지수 (1)에 의해 $x = x^1$이고, 실수 지수 (4)의 (ii)의 $a^{x+y} = a^x a^y$에 의해 $\mathbb{R}_{>0}$의 모든 $x$에서
$$
\begin{aligned}
f(x)g_1(x) &= x^0 = 1, \\
f(x)g_2(x) &= x^{-1}, \\
f(x)g_3(x) &= x^{1/2}
\end{aligned}
$$
이다(실수 지수 (1)의 $x^0 = 1$). 따라서 $fg_1$은 값이 $1$인 상수함수여서 자리 (12)의 (i)에 의해 $1$로 수렴하고, $fg_2 = g_1$은 $0$으로 수렴하며, 지수·로그 (3)을 $p = 2^{-1} > 0$에 쓰면 $fg_3$은 $\infty$로 발산한다. $fg_4 = -(fg_3)$이므로([[real-number-arithmetic|실수의 계산 법칙]]의 (K9), (K12)의 (ii)) 자리 (3)에 의해 $fg_4$는 $-\infty$로 발산한다.

**2.** 자리 (9)의 (iii)은 양의 실수 $d$가 있어 "$d \le g(x)$"가 $\infty$ 가까이에서 성립할 것을 요구한다. 그런데 $g$가 $\infty$에서 $0$으로 수렴하고 $d$가 양의 실수이면, 자리 (12)의 (v)에 의해 "$g(x) < d$"가 $\infty$ 가까이에서 성립한다. "$d \le g(x)$"도 $\infty$ 가까이에서 성립한다면 자리 (1)의 (i)에 의해 둘이 함께 $\infty$ 가까이에서 성립하고, 자리 (1)의 (ii)에 의해 $d \le g(x)$이고 $g(x) < d$인 $x$가 있어야 하는데, 이것은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i)에 어긋난다. 따라서 $0$으로 수렴하는 어떤 $g$에도 그런 $d$는 없고, 1의 네 결과가 보여 주듯이 "$\infty$로 발산하는 함수와 $0$으로 수렴하는 함수의 곱"은 그것만으로 어디로 가는지 정해지지 않는다.
:::
