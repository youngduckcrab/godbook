---
title: 다항함수의 몫의 어림
title_en: Estimates for Quotients of Polynomial Functions
aliases: [유리함수의 어림, 다항함수의 위 어림, 몫의 감소, decay of rational functions, upper bound for a polynomial]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "복소 다항함수가 절댓값이 1 이상인 곳에서 계수의 절댓값의 합과 |z| 의 거듭제곱의 곱 이하라는 위의 어림과, 영함수가 아닌 복소 다항함수가 충분히 먼 곳에서 0 이 아니고 최고차항의 절반 이상이라는 아래의 어림을 함께 진술한다. 이로부터 분모의 차수가 분자의 차수보다 m 이상 크면 충분히 먼 곳에서 몫의 절댓값이 상수를 |z| 의 m 제곱으로 나눈 것 이하라는 것을 증명하고, 실계수 다항함수의 몫에 같은 상수가 통한다는 것을 증명한다."
requires: [real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, prime-number, well-ordering-principle, finite-sum-of-reals, linearity-and-order-of-finite-sums, series-indexed-from-zero, real-valued-function, polynomial-function, coefficients-of-polynomial-function, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-polynomial-function, growth-of-complex-polynomial]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Taking Cauchy's Formulas to the Limit 절, Proposition polynomialestimate, source/sec_cauchytothelimit.ptx:19–55, Example ex_eximpropint, source/sec_cauchytothelimit.ptx:251–329; 3장 연습문제 ex_polynomiallimitaszgrows, source/exercises-chap3.ptx:188–199; 4장 연습문제 ex_pathtoinfty, source/exercises-chap4.ptx:687–702; 9장 연습문제 ex_improperintrationalfct, source/exercises-chap9.ptx:309–327"
    checked: original
    note: "출처 Proposition polynomialestimate(sec_cauchytothelimit.ptx:19–55)는 차수가 d 이고 최고차계수가 a_d 인 다항식 p 에 대하여 어떤 실수 R 이 있어 |z| ≥ R 이면 ½|a_d||z|^d ≤ |p(z)| ≤ 2|a_d||z|^d 라고 진술하고, |p(z)| 에서 a_d z^d 를 묶어 낸 나머지 인수가 z → ∞ 에서 1 로 간다는 연습문제 ex_polynomiallimitaszgrows(exercises-chap3.ptx:188–199)로 증명한다. 이 항목의 (2)는 그 왼쪽 부등식이다. (1)의 위의 어림은 상수가 2|a_d| 대신 계수의 절댓값의 합이고, |z| ≥ 1 인 모든 z 에서 성립한다. 출처 Example ex_eximpropint(sec_cauchytothelimit.ptx:251–329)는 위쪽 반원 위에서 |1/(z² + 1)| ≤ 1/(|z|² − 1) 로 어림하고, 연습문제 ex_pathtoinfty(exercises-chap4.ptx:687–702)는 C[0, r] 위의 ∫ dz/(z³ + 1) 의 위 어림이 r → ∞ 에서 0 으로 가게 하라고 한다. 연습문제 ex_improperintrationalfct(exercises-chap9.ptx:309–327)는 q 의 차수가 p 의 차수보다 2 이상 크다는 가정으로 ∫_{−∞}^{∞} p(x)/q(x) dx 를 유수로 나타내게 하며, (3)과 (4)의 m = 2 가 그 가정에서 나오는 어림이다."
  - ref: lebl-guide-complex-analysis
    loc: "1.3절, Exercise 1.3.9 (p.20); 5.3절 Residue theorem, Example 5.3.6 (p.134); 5.4.2 소절 Rouché's theorem, Example 5.4.5 (p.141)"
    checked: original
    note: "출처 Exercise 1.3.9(p.20)는 d ≥ 1, a_d ≠ 0 인 다항식 P 에 대하여 lim_{z→∞} P(z) = ∞ 를 보이게 하고, 그 힌트는 a_d = 1 일 때 |z| 가 크면 |P(z)| ≥ (1/2)|z|^d 임을 얻게 한다. 이것은 (2)에서 b = 1 인 꼴이다. 출처 Example 5.3.6(p.134)은 반지름 r 인 위쪽 반원 위에서 |1 + z²| ≥ r² − 1 이라 하고 그 반원 위의 1/(1 + z²) 의 적분을 rπ/(r² − 1) 이하로 어림한다. 예시 'z² + 4 의 역수'의 직접 어림 |z² + 4| ≥ |z|² − 4 는 이 어림과 같은 방법이다. 출처 Example 5.4.5(p.141)는 |z| = 46 + ε 에서 |12z³ + 24z² + 4z + 6| ≤ 46|z|³ 라고 어림한다. 46 은 계수의 절댓값의 합이고, 이것은 (1)을 이 다항함수에 쓴 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값 $|z|$는 [[modulus-of-complex-number]], 거듭제곱 $z^k$는 [[power-of-a-complex-number]], $0$부터의 합 $\sum_{k=0}^{d}$는 [[complex-finite-sum]]의 것이다. 복소 다항함수, 그 표현과 계수, 끝 번호, 영함수, 실계수 다항함수의 계수로 만든 복소 다항함수는 [[complex-polynomial-function|복소 다항함수]]의 것이고, 복소 다항함수의 차수 $\deg$와 최고차계수는 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수]]의 것이다. 실수의 순서, 절댓값, 거듭제곱은 [[real-order-axioms]], [[absolute-value]], [[power-of-a-real-number]]의 것이고, 실수의 $0$부터의 합은 [[series-indexed-from-zero]]의 것이다. 실계수 다항함수, 영함수 $o$, 차수는 [[polynomial-function|다항함수]]와 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이고, 실함수의 몫 $p/q$는 [[real-valued-function]]의 것이다. 양의 실수 $s$와 $0$ 이상인 정수 $m$에 대하여 $\frac{C}{s^m}$은 $C\,(s^m)^{-1}$이다.

1. (위의 어림) 복소 다항함수 $p$가 표현 $p(z) = \sum_{k=0}^{d} a_k z^k$를 갖고 $A = \sum_{k=0}^{d} |a_k|$라 하자. 그러면 $0 \le A$이고, $|z| \ge 1$인 모든 복소수 $z$에서
   $$
   |p(z)| \le A\,|z|^d
   $$
   이다.
2. (아래 어림) $Q$가 영함수가 아닌 복소 다항함수이고 $e = \deg Q$, $b$가 $Q$의 최고차계수라 하자. 그러면 실수 $R_1 \ge 1$이 있어, $|z| \ge R_1$인 모든 복소수 $z$에서
   $$
   |Q(z)| \ge \tfrac{1}{2}|b|\,|z|^e
   $$
   이고 $Q(z) \ne 0$이다.
3. (몫의 어림) $m$을 $0$ 이상인 정수라 하자. $P$, $Q$가 복소 다항함수이고 $Q$는 영함수가 아니며, $P$가 영함수이거나 $\deg Q \ge \deg P + m$이라 하자. 그러면 실수 $R_0 \ge 1$과 $C \ge 0$이 있어, $|z| \ge R_0$인 모든 복소수 $z$에서 $Q(z) \ne 0$이고
   $$
   \Bigl|\frac{P(z)}{Q(z)}\Bigr| \le \frac{C}{|z|^m}
   $$
   이다.
4. (실계수 다항함수의 몫) $m$을 $0$ 이상인 정수라 하자. $p$, $q$가 실계수 다항함수이고 $q \ne o$이며, $p = o$이거나 $\deg q \ge \deg p + m$이라 하자. $P$, $Q$를 $p$, $q$의 계수로 만든 복소 다항함수라 하면, $P$, $Q$는 (3)의 가정을 만족한다. 또 실수 $R_0 \ge 1$과 $C \ge 0$이 $P$, $Q$에 대하여 (3)의 결론을 만족하면, $|x| \ge R_0$인 모든 실수 $x$에서 $q(x) \ne 0$이고
   $$
   \Bigl|\frac{p(x)}{q(x)}\Bigr| \le \frac{C}{|x|^m}
   $$
   이다.
:::

:::english
For a positive real $s$ and an integer $m \ge 0$, $\frac{C}{s^m}$ means $C\,(s^m)^{-1}$.

1. (Upper estimate) Let $p$ be a complex polynomial function with representation $p(z) = \sum_{k=0}^{d} a_k z^k$, and let $A = \sum_{k=0}^{d} |a_k|$. Then $0 \le A$ and $|p(z)| \le A\,|z|^d$ for every complex $z$ with $|z| \ge 1$.
2. (Lower estimate) Let $Q$ be a complex polynomial function that is not the zero function, with $e = \deg Q$ and leading coefficient $b$. Then there is a real number $R_1 \ge 1$ such that $|Q(z)| \ge \tfrac{1}{2}|b|\,|z|^e$ and $Q(z) \ne 0$ for every complex $z$ with $|z| \ge R_1$.
3. (Estimate for quotients) Let $m \ge 0$ be an integer. Let $P$, $Q$ be complex polynomial functions, $Q$ not the zero function, and suppose $P$ is the zero function or $\deg Q \ge \deg P + m$. Then there are real numbers $R_0 \ge 1$ and $C \ge 0$ such that for every complex $z$ with $|z| \ge R_0$, $Q(z) \ne 0$ and
   $$
   \Bigl|\frac{P(z)}{Q(z)}\Bigr| \le \frac{C}{|z|^m}.
   $$
4. (Quotients of real polynomial functions) Let $m \ge 0$ be an integer, let $p$, $q$ be real polynomial functions with $q \ne o$, and suppose $p = o$ or $\deg q \ge \deg p + m$. If $P$, $Q$ are the complex polynomial functions made from the coefficients of $p$, $q$, then $P$, $Q$ satisfy the hypotheses of (3). Moreover, if real numbers $R_0 \ge 1$ and $C \ge 0$ satisfy the conclusion of (3) for $P$, $Q$, then for every real $x$ with $|x| \ge R_0$, $q(x) \ne 0$ and
   $$
   \Bigl|\frac{p(x)}{q(x)}\Bigr| \le \frac{C}{|x|^m}.
   $$
:::

## 직관

$|z|$가 크면 다항함수는 최고차항처럼 행동합니다. [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수]]의 (1)은 그 아래쪽, 곧 $|p(z)|$가 최고차항의 절반보다 작아지지 않는다는 것을 주었습니다. (1)은 위쪽입니다. $|z| \ge 1$이면 $|z|^k \le |z|^d$이므로 각 항 $|a_k z^k|$가 $|a_k|\,|z|^d$ 이하이고, 그 합이 $A\,|z|^d$입니다. 상수 $A$는 최고차계수가 아니라 모든 계수의 절댓값의 합이어서 크지만, 지수가 $d$라는 것이 중요합니다.

(3)은 두 어림을 나눈 것입니다. 상수배를 빼고 보면 분자는 많아야 $|z|^{\deg P}$만큼, 분모는 적어도 $|z|^{\deg Q}$만큼 크므로 몫은 $|z|^{\deg P - \deg Q}$만큼 작아지고, $\deg Q \ge \deg P + m$이면 이것은 $|z|^{-m}$ 이하입니다. $m = 2$인 경우가 반지름이 $R$인 원호 위의 적분을 어림할 때 쓰입니다. 원호의 길이는 $R$에 비례하고 피적분함수는 $C/R^2$ 이하이므로, 적분은 $R$이 커지면 $0$에 가까워집니다.

$P$가 영함수이면 차수가 정의되지 않으므로 (3)의 가정에 따로 넣었습니다. 이 경우는 $C = 0$으로 결론이 바로 성립합니다. $m = 0$이면 (3)은 $\deg Q \ge \deg P$일 때 원판 밖에서 몫이 유계라는 것입니다.

(4)는 실수축 위에서 같은 상수가 통한다는 것입니다. 실계수 다항함수를 복소수 위에서 어림하면 그 상수가 실수 위의 어림에도 그대로 쓰이므로, 원호 위의 어림과 실수축 위의 어림을 같은 $R_0$, $C$로 할 수 있습니다.

## 증명

:::idea
(1)은 삼각부등식과 $|z|^k \le |z|^d$이다. (2)는 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수]]의 (1)의 (ii)를 차수와 최고차계수로 다시 적은 것이고, 차수가 $0$인 경우를 따로 본다. (3)은 (1)과 (2)를 나누고 $|z|^{\deg Q} \ge |z|^{\deg P}|z|^m$을 쓴다. (4)는 실계수 다항함수와 그 계수로 만든 복소 다항함수의 값과 차수가 맞는다는 것이다.
:::

:::hint
(3)에서 $P$가 영함수가 아니면 $C = 2A\,|b|^{-1}$로 둔다. 여기서 $A$는 끝 번호가 $\deg P$인 $P$의 표현에서 (1)의 수이고, $b$는 $Q$의 최고차계수이다.
:::

:::proof
"증가의 ($n$)"은 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수]]의 번호, "다항함수의 ($n$)"은 [[complex-polynomial-function|복소 다항함수]]의 번호이고, "합의 ($n$)"은 [[complex-finite-sum]]의 번호이다(그 (8)에 의해 (7)은 $0$부터의 합에도 쓴다). "순서의 ($n$)", "절댓값의 ($n$)", "실수의 거듭제곱의 ($n$)", "복소 거듭제곱의 ($n$)", "복소 절댓값의 ($n$)"은 [[order-properties-of-reals]], [[absolute-value]], [[power-of-a-real-number]], [[power-of-a-complex-number]], [[modulus-of-complex-number]]의 번호이다. 실수의 $0$부터의 합 $\sum_{k=0}^{K} x_k$는 [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합의 정의에 의해 $\sum_{j=1}^{K+1} x_{j-1}$이므로, [[linearity-and-order-of-finite-sums]]의 (8)에 의해 그 (1), (3), (6)을 쓸 수 있다. 이 셋을 "선형성·순서의 ($n$)"이라 쓴다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)로 다룬다.

먼저 쓸 사실 하나를 적는다. $|z| \ge 1$이고 $n$이 $0$ 이상인 정수이면, $0 \le 1 \le |z|$이므로 실수의 거듭제곱의 (6)의 (ii)와 (2)의 (iv)에 의해 $1 = 1^n \le |z|^n$이다. (가)

**1의 증명.** 복소 절댓값의 (1)에 의해 항 $|a_k|$가 모두 $0$ 이상이므로 선형성·순서의 (6)에 의해 $0 \le A$이다. $|z| \ge 1$이라 하자. 합의 (7)과 복소 절댓값의 (3), 복소 거듭제곱의 (4)에 의해
$$
|p(z)| = \Bigl|\sum_{k=0}^{d} a_k z^k\Bigr| \le \sum_{k=0}^{d} |a_k|\,|z|^k
$$
이다. $0 \le k \le d$이면 $n = d - k \ge 0$이므로 (가)에 의해 $1 \le |z|^n$이다. 실수의 거듭제곱의 (6)의 (i)에 의해 $0 \le |z|^k$이므로 순서의 (4)의 (iii)과 실수의 거듭제곱의 (2)의 (i)에 의해 $|z|^k = |z|^k \cdot 1 \le |z|^k |z|^n = |z|^d$이고, $0 \le |a_k|$이므로 같은 (4)의 (iii)에 의해 $|a_k|\,|z|^k \le |a_k|\,|z|^d$이다. 항별 비교(선형성·순서의 (3))와 상수배(같은 (1))에 의해
$$
\sum_{k=0}^{d} |a_k|\,|z|^k \le \sum_{k=0}^{d} |a_k|\,|z|^d = A\,|z|^d
$$
이다. 두 부등식을 이으면(순서의 (1)의 (v)) 결론을 얻는다.

**2의 증명.** 증가의 (3)에 의해 $b \ne 0$이고, 그 (3)의 (i)에 의해 $Q$는 끝 번호가 $e$이고 끝 계수가 $b$인 표현 $Q(z) = \sum_{k=0}^{e} b_k z^k$($b_e = b$)를 갖는다. 복소 절댓값의 (1)에 의해 $0 < |b|$이다.

$e = 0$이면 다항함수의 (1)의 (i)에 의해 $Q$는 모든 값이 $b_0 = b$인 상수함수이다. $R_1 = 1$로 두자. $|z| \ge 1$이면 실수의 거듭제곱의 정의에 의해 $|z|^0 = 1$이고, $0 \le \frac{1}{2}|b|$이므로 순서의 (2)의 (i)에 의해 $\frac{1}{2}|b| = 0 + \frac{1}{2}|b| \le \frac{1}{2}|b| + \frac{1}{2}|b| = |b| = |Q(z)|$이다.

$e \ge 1$이면 증가의 (1)의 (ii)를 이 표현에 쓴다. $C' = \sum_{k=0}^{e-1} |b_k|$, $R_1 = \max\{1, 2C'|b|^{-1}\}$로 두면 $|z| \ge R_1$인 모든 $z$에서 $|Q(z)| \ge \frac{1}{2}|b|\,|z|^e$이다. 절댓값의 (10)에 의해 $R_1 \ge 1$이다.

두 경우 모두 $|z| \ge R_1$이면 $|z| \ge 1$(순서의 (1)의 (v))이므로 (가)에 의해 $1 \le |z|^e$이고 $0 < |z|^e$이다. 순서의 (8)에 의해 $0 < \frac{1}{2}$이므로 순서의 (4)의 (i)을 두 번 쓰면 $0 < \frac{1}{2}|b|\,|z|^e \le |Q(z)|$이다. 복소 절댓값의 (1)에 의해 $Q(z) \ne 0$이다.

**3의 증명.** (2)의 $R_1$을 $Q$에 대해 잡고 $R_0 = R_1$로 두자. $|z| \ge R_0$이면 (2)에 의해 $Q(z) \ne 0$이고, 위에서 본 것처럼 $|z| \ge 1$이며, (가)에 의해 $0 < 1 \le |z|^m$이다.

$P$가 영함수이면 $C = 0$으로 둔다. $|z| \ge R_0$이면 $P(z)/Q(z) = 0$이므로 $|P(z)/Q(z)| = 0 = 0 \cdot (|z|^m)^{-1}$이다.

$P$가 영함수가 아니면 $d = \deg P$로 두고, 증가의 (3)의 (i)에 의해 끝 번호가 $d$인 $P$의 표현 $P(z) = \sum_{k=0}^{d} a_k z^k$를 잡아 (1)의 $A = \sum_{k=0}^{d} |a_k|$를 둔다. $e = \deg Q$, $b$를 $Q$의 최고차계수라 하고 $C = 2A\,|b|^{-1}$로 두면, $0 \le A$, $0 < |b|^{-1}$(순서의 (6)의 (i))이므로 순서의 (4)의 (iv)에 의해 $0 \le C$이다. $|z| \ge R_0$이라 하자.

가정 $e \ge d + m$에서 $n = e - d - m$은 $0$ 이상인 정수이고, (가)에 의해 $1 \le |z|^n$이다. 실수의 거듭제곱의 (2)의 (i)과 순서의 (4)의 (iii)에 의해
$$
|z|^e = |z|^d\,|z|^m\,|z|^n \ge |z|^d\,|z|^m
$$
이다. (2)와 순서의 (4)의 (iii)에 의해
$$
|Q(z)| \ge \tfrac{1}{2}|b|\,|z|^e \ge \tfrac{1}{2}|b|\,|z|^d\,|z|^m
$$
이고, 오른쪽은 (가)와 순서의 (4)의 (i)에 의해 양수이다. 양수 $s \le t$에서 $t^{-1} \le s^{-1}$이므로(같으면 같고, $s < t$이면 순서의 (6)의 (ii)) $|Q(z)|^{-1} \le \bigl(\frac{1}{2}|b|\,|z|^d\,|z|^m\bigr)^{-1}$이다. 복소 절댓값의 (3)과 (4), (1), 그리고 순서의 (11)의 (i)에 의해
$$
\begin{aligned}
\Bigl|\frac{P(z)}{Q(z)}\Bigr| &= |P(z)|\,|Q(z)|^{-1} \\
&\le A\,|z|^d \cdot \bigl(\tfrac{1}{2}|b|\,|z|^d\,|z|^m\bigr)^{-1} \\
&= 2A\,|b|^{-1}\,(|z|^m)^{-1}
\end{aligned}
$$
이다. 마지막 등식은 $|z|^d \ne 0$이므로 $|z|^d (|z|^d)^{-1} = 1$이라는 것에서 나온다. 곧 $|P(z)/Q(z)| \le C/|z|^m$이다.

**4의 증명.** 증가의 (4)에 의해 $Q$가 영함수인 것은 정확히 $q = o$일 때이므로 $Q$는 영함수가 아니고, $p = o$이면 $P$는 영함수이다. $p \ne o$이면 같은 (4)에 의해 $\deg P = \deg p$이고 $\deg Q = \deg q$이므로 $\deg Q \ge \deg P + m$이다. 따라서 $P$, $Q$는 (3)의 가정을 만족한다.

$R_0 \ge 1$과 $C \ge 0$이 (3)의 결론을 만족한다 하고, $x$를 $|x| \ge R_0$인 실수라 하자. 복소 절댓값의 (5)에 의해 $|\iota(x)| = |x| \ge R_0$이므로 $Q(\iota(x)) \ne 0$이고 $|P(\iota(x))/Q(\iota(x))| \le C/|\iota(x)|^m = C/|x|^m$이다. 다항함수의 (7)의 (ii)에 의해 $Q(\iota(x)) = \iota(q(x))$이므로 $\iota(q(x)) \ne 0 = \iota(0)$이고, 따라서 $q(x) \ne 0$이다. 같은 (7)의 (ii)와 [[complex-field]]의 (2)의 (i)에 의해
$$
\frac{P(\iota(x))}{Q(\iota(x))} = \frac{\iota(p(x))}{\iota(q(x))} = \iota\Bigl(\frac{p(x)}{q(x)}\Bigr)
$$
이고, 복소 절댓값의 (5)에 의해 그 절댓값은 $|p(x)/q(x)|$이다. 따라서 $|p(x)/q(x)| \le C/|x|^m$이다. $\blacksquare$
:::

## 예시와 반례

:::example[z² + 4 의 역수]
$P(z) = 1$, $Q(z) = z^2 + 4$로 두면 $\deg Q = 2 = \deg P + 2$이므로 (3)을 $m = 2$로 쓸 수 있습니다. 증명의 식을 따라가면 $Q$의 표현 $4 + 0z + 1z^2$에서 $C' = |4| + |0| = 4$, $b = 1$, $R_1 = \max\{1, 8\} = 8$이고, $P$의 표현에서 $A = 1$이므로 $C = 2$입니다. 곧 $|z| \ge 8$이면
$$
\Bigl|\frac{1}{z^2 + 4}\Bigr| \le \frac{2}{|z|^2}
$$
입니다. 직접 어림하면 더 가까운 곳부터 성립합니다. 삼각부등식에서 $|z^2 + 4| \ge |z|^2 - 4$이고, $|z|^2 \ge 8$이면 $|z|^2 - 4 \ge \frac{1}{2}|z|^2$이므로 $|z| \ge \sqrt{8}$에서 같은 부등식이 나옵니다. (3)은 그런 $R_0$, $C$가 있다는 것만 말하고 가장 작은 $R_0$을 주지는 않습니다. $p(x) = 1$, $q(x) = x^2 + 4$에 (4)를 쓰면 $|x| \ge 8$인 실수 $x$에서 $(x^2 + 4)^{-1} \le 2x^{-2}$입니다.
:::

:::counterexample[차수의 차가 1 인 z/(z² + 1)]
$P(z) = z$, $Q(z) = z^2 + 1$이면 $\deg Q = \deg P + 1$이므로 (3)은 $m = 1$까지만 씁니다. $m = 2$로는 결론이 거짓입니다. $R_0 \ge 1$과 $C \ge 0$이 $|z| \ge R_0$에서 $|P(z)/Q(z)| \le C/|z|^2$를 만족한다고 하고, 실수 $x = R_0 + 2C$를 생각합시다. $x \ge 1$이므로 $x^2 + 1 \le 2x^2$이고
$$
\Bigl|\frac{P(x)}{Q(x)}\Bigr| = \frac{x}{x^2 + 1} \ge \frac{x}{2x^2} = \frac{1}{2x}
$$
입니다. $\frac{1}{2x} \le \frac{C}{x^2}$이면 양변에 $2x^2$을 곱해 $x \le 2C$가 되는데, $x = R_0 + 2C \ge 1 + 2C > 2C$이므로 모순입니다.
:::

## 확인 질문

:::check[P 가 영함수이면 (3)의 C 로 무엇을 잡으면 되는가?]
$C = 0$입니다. $|z| \ge R_0$에서 $Q(z) \ne 0$이기만 하면 $P(z)/Q(z) = 0$이므로 $|P(z)/Q(z)| = 0 \le 0/|z|^m$입니다. $R_0$은 (2)에서 $Q$에 대해 잡은 $R_1$로 둡니다.
:::

:::check[P(z) = z³, Q(z) = z⁵ − 2 이면 (3)을 쓸 수 있는 가장 큰 m 은?]
$\deg Q = 5$, $\deg P = 3$이므로 $\deg Q \ge \deg P + m$인 가장 큰 $m$은 $2$입니다. 그래서 $|z|$가 충분히 크면 $|z^3/(z^5 - 2)| \le C/|z|^2$인 $C$가 있습니다.
:::
