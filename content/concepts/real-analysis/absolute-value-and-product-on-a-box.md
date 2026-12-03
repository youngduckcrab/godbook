---
title: 상자 위의 절댓값과 곱의 적분가능성
title_en: Integrability of the Absolute Value and the Product on a Box
aliases: [상자 위의 절댓값 함수의 적분가능성, 상자 위의 곱의 적분가능성, 양의 부분과 음의 부분, 두 함수의 최대와 최소, absolute value of an integrable function on a box, product of integrable functions on a box, positive and negative parts]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 위에서 적분가능한 함수의 절댓값, 두 적분가능한 함수의 곱, 최대와 최소, 양의 부분과 음의 부분이 적분가능하다는 것을 작은 상자마다 상한과 하한의 차를 비교해 증명하고, 적분의 절댓값이 절댓값의 적분 이하라는 것을 함께 진술한다."
requires: [function, positive-and-negative-parts, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, real-function-space, rational-and-irrational-numbers, rationals-are-dense, dirichlet-function, sum-of-integers-and-squares, sum-over-a-finite-set, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.4.2 소절, Corollary 10.4.4 의 (i)–(iii) (p.121); 10.4.3 소절, Exercise 10.4.2, Exercise 10.4.6 (p.121), Exercise 10.4.7, Exercise 10.4.12 (p.122)"
    checked: original
    note: "(2)의 곱, (3)의 최대와 최소, (1)의 절댓값의 적분가능성은 출처 Corollary 10.4.4 의 (i)–(iii)(p.121)이다. 출처는 이 따름정리를 르베그 판정(Theorem 10.4.3) 바로 뒤에 두고 증명은 연습문제(10.4.2, 10.4.6, 10.4.7)에 있다고 적는다. Exercise 10.4.7(p.122)의 힌트는 f₊(x) = max(f(x), 0) 과 f₋(x) = max(−f(x), 0) 으로 |f| 를 나타내라는 것이다. 이 항목은 르베그 판정을 쓰지 않고, 작은 상자마다 두 점의 값의 차로 상한과 하한의 차를 비교해 (1)과 (2)를 먼저 증명한 뒤, (3)의 최대·최소와 양의 부분·음의 부분을 |f| 와 선형성으로 얻는다. 출처의 힌트와 순서가 거꾸로이다. 양의 부분과 음의 부분의 기호 f⁺, f⁻ 는 출처의 f₊, f₋ 를 위첨자로 쓴 것이다. 예시 '곱의 적분과 적분의 곱'은 출처 Exercise 10.4.12(p.122, [a, b] 위의 f 와 [c, d] 위의 g 가 적분가능하면 f(x)g(y) 의 적분이 두 적분의 곱이다)와 대상이 가깝다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Properties of Multiple Integrals, Theorem 7.1.26, 7.1.27, trench_real_analysis.tex:32559–32575; 7.1절 연습문제 6, 23, 24, 30, trench_real_analysis.tex:32821–32834, 32934–32941, 32995–33018; 3.3 Properties of the Integral, 연습문제 3, tex:10857–10858"
    checked: original
    note: "(1)의 적분가능성과 |∫ f| ≤ ∫|f| 는 Theorem 7.1.26 이고 (2)의 곱의 적분가능성은 Theorem 7.1.27 이다. 출처의 두 정리는 유계집합 S 위의 적분에 대한 것이고 S 가 상자이면 이 항목과 같은 진술이다. 출처는 증명을 연습문제 23, 24 로 남기고 3.3절의 1변수 정리(Theorem 3.3.5, 3.3.6)의 증명을 보라는 힌트를 준다. 반례 '부호만 바뀌는 함수'는 연습문제 6(tex:32821–32834, x, y 가 유리수인지 무리수인지에 따라 값이 정해지는 함수)과 같은 발상이다. 예시 '곱의 적분과 적분의 곱'은 연습문제 30(tex:32995–33018, ∫_a^b f 와 ∫_c^d g 가 있으면 [a, b] × [c, d] 위의 f(x)g(y) 의 적분은 두 적분의 곱이다)과 대상이 가깝고, 그 예시의 두 함수는 같은 좌표의 함수라서 곱의 적분이 적분의 곱과 다르다. 반례 '부호만 바뀌는 함수'는 3.3절 연습문제 3(tex:10857–10858, 'Can |f| be integrable on [a,b] if f is not?')이 묻는 것과 같은 물음이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(출처 연습문제 대조, 경계 경우 R₁∩R₂ = ∅). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할과 작은 상자 $R_\alpha$, 첨수 열의 집합 $\Lambda(\mathbf{P})$는 [[partition-of-a-box|상자의 분할]]의 것이다. $R$ 위의 함수의 합, 차, 상수배, 유계와 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 리만 적분가능과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 절댓값과 두 수의 최대 $\max\{s, t\}$, 최소 $\min\{s, t\}$는 [[absolute-value]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**새 함수.** 함수 $f, g : R \to \mathbb{R}$에 대하여 $|f|$, $fg$, $\max(f, g)$, $\min(f, g)$는 $x \in R$에서의 값이 각각 $|f(x)|$, $f(x)g(x)$, $\max\{f(x), g(x)\}$, $\min\{f(x), g(x)\}$인 함수 $R \to \mathbb{R}$이다([[real-function-space]]의 (G)로 정한 함수). $f^+ = \max(f, 0)$, $f^- = \max(-f, 0)$, 곧 $x$에서의 값이 $f(x)$의 양의 부분과 음의 부분([[positive-and-negative-parts|양의 부분과 음의 부분]])인 함수를 $f$의 양의 부분과 음의 부분이라 한다. 여기서 $0$은 값이 $0$인 상수함수이다.

1. (절댓값) $f : R \to \mathbb{R}$가 유계이면 $|f|$도 유계이고, $R$의 모든 분할 $\mathbf{P}$와 모든 $\alpha \in \Lambda(\mathbf{P})$에서 $M_\alpha(|f|) - m_\alpha(|f|) \le M_\alpha(f) - m_\alpha(f)$이며
   $$
   \begin{aligned}
   &U(\mathbf{P}, |f|) - L(\mathbf{P}, |f|) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f)
   \end{aligned}
   $$
   이다. $f$가 리만 적분가능하면 $|f|$도 리만 적분가능하고 $\bigl|\int_R f\bigr| \le \int_R |f|$이다.
2. (곱) $f, g : R \to \mathbb{R}$가 유계이고 실수 $B$, $C$가 $R$의 모든 점 $x$에서 $|f(x)| \le B$, $|g(x)| \le C$를 만족하면, $fg$는 유계이고 $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   &U(\mathbf{P}, fg) - L(\mathbf{P}, fg) \\
   &\quad \le C\,\bigl(U(\mathbf{P}, f) - L(\mathbf{P}, f)\bigr) \\
   &\qquad + B\,\bigl(U(\mathbf{P}, g) - L(\mathbf{P}, g)\bigr)
   \end{aligned}
   $$
   이다. $f$와 $g$가 리만 적분가능하면 $fg$도 리만 적분가능하다. 특히 $ff$, 곧 $x$에서의 값이 $f(x)^2$인 함수도 리만 적분가능하다.
3. (최대, 최소, 양의 부분과 음의 부분) $f, g : R \to \mathbb{R}$가 리만 적분가능하면 $\max(f, g)$, $\min(f, g)$, $f^+$, $f^-$는 리만 적분가능하다. 모든 점에서
   $$
   \begin{gathered}
   \max\{s, t\} = \tfrac{1}{2}\bigl(s + t + |s - t|\bigr), \\
   \min\{s, t\} = \tfrac{1}{2}\bigl(s + t - |s - t|\bigr)
   \end{gathered}
   $$
   ($s = f(x)$, $t = g(x)$)이고, $f = f^+ - f^-$, $|f| = f^+ + f^-$, $0 \le f^+$, $0 \le f^-$이다. 따라서 $\int_R f = \int_R f^+ - \int_R f^-$이고 $\int_R |f| = \int_R f^+ + \int_R f^-$이다.
:::

:::english
The closed boxes of $\mathbb{R}^n$ and the volume $\operatorname{vol}$, partitions of a box, the subboxes $R_\alpha$, the set of index sequences $\Lambda(\mathbf{P})$, sums, differences and scalar multiples of functions on $R$, boundedness, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ with $m_\alpha$, $M_\alpha$, Riemann integrability and $\int_R f$ are those of the earlier entries. The absolute value and the maximum $\max\{s, t\}$ and minimum $\min\{s, t\}$ of two numbers are the usual ones. Below, $n$ is a natural number and $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

**New functions.** For functions $f, g : R \to \mathbb{R}$, the functions $|f|$, $fg$, $\max(f, g)$, $\min(f, g) : R \to \mathbb{R}$ have values $|f(x)|$, $f(x)g(x)$, $\max\{f(x), g(x)\}$, $\min\{f(x), g(x)\}$ at $x \in R$. The functions $f^+ = \max(f, 0)$ and $f^- = \max(-f, 0)$, whose values at $x$ are the positive and negative parts of the number $f(x)$, are called the positive part and the negative part of $f$. Here $0$ is the constant function with value $0$.

1. (Absolute value) If $f : R \to \mathbb{R}$ is bounded, then so is $|f|$, and for every partition $\mathbf{P}$ of $R$ and every $\alpha \in \Lambda(\mathbf{P})$ we have $M_\alpha(|f|) - m_\alpha(|f|) \le M_\alpha(f) - m_\alpha(f)$ and
   $$
   \begin{aligned}
   &U(\mathbf{P}, |f|) - L(\mathbf{P}, |f|) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f).
   \end{aligned}
   $$
   If $f$ is Riemann integrable, then so is $|f|$, and $\bigl|\int_R f\bigr| \le \int_R |f|$.
2. (Product) If $f, g : R \to \mathbb{R}$ are bounded and real numbers $B$, $C$ satisfy $|f(x)| \le B$, $|g(x)| \le C$ at every point $x$ of $R$, then $fg$ is bounded and for every partition $\mathbf{P}$ of $R$
   $$
   \begin{aligned}
   &U(\mathbf{P}, fg) - L(\mathbf{P}, fg) \\
   &\quad \le C\,\bigl(U(\mathbf{P}, f) - L(\mathbf{P}, f)\bigr) \\
   &\qquad + B\,\bigl(U(\mathbf{P}, g) - L(\mathbf{P}, g)\bigr).
   \end{aligned}
   $$
   If $f$ and $g$ are Riemann integrable, then so is $fg$. In particular $ff$, the function with value $f(x)^2$ at $x$, is Riemann integrable.
3. (Maximum, minimum, positive and negative parts) If $f, g : R \to \mathbb{R}$ are Riemann integrable, then $\max(f, g)$, $\min(f, g)$, $f^+$ and $f^-$ are Riemann integrable. At every point
   $$
   \begin{gathered}
   \max\{s, t\} = \tfrac{1}{2}\bigl(s + t + |s - t|\bigr), \\
   \min\{s, t\} = \tfrac{1}{2}\bigl(s + t - |s - t|\bigr)
   \end{gathered}
   $$
   (with $s = f(x)$, $t = g(x)$), and $f = f^+ - f^-$, $|f| = f^+ + f^-$, $0 \le f^+$, $0 \le f^-$. Hence $\int_R f = \int_R f^+ - \int_R f^-$ and $\int_R |f| = \int_R f^+ + \int_R f^-$.
:::

## 직관

적분가능성은 작은 상자마다 천장과 바닥의 차(진동)가 작아질 수 있느냐의 문제입니다. 절댓값을 씌우면 두 값의 차가 커지지 않습니다(역삼각부등식). 그래서 $|f|$의 진동은 $f$의 진동 이하이고, $f$에서 상합과 하합을 가깝게 만든 분할이 $|f|$에서도 통합니다. 곱은 "한쪽을 바꾸고 다른 쪽을 바꾸는" 두 걸음으로 차를 나누면, 진동이 두 함수의 진동에 각자 다른 함수의 크기를 곱한 것 이하가 됩니다.

최대와 최소는 절댓값과 덧셈으로 쓸 수 있으므로 (1)과 선형성에서 바로 나옵니다. 양의 부분 $f^+$는 $f$가 $0$ 위로 솟은 부분만 남긴 것이고 음의 부분 $f^-$는 $0$ 아래로 내려간 깊이입니다. 둘 다 $0$ 이상이므로, 0 이상인 함수에 대한 정리를 일반 함수에 옮길 때 $f = f^+ - f^-$로 나누어 쓸 수 있습니다.

(1)의 거꾸로, 곧 "$|f|$가 적분가능하면 $f$도"는 성립하지 않을 수 있습니다(아래 반례). 1차원의 [[absolute-value-is-integrable|절댓값 함수의 적분가능성]]과 [[product-is-integrable|곱의 적분가능성]]과 같은 길입니다.

## 증명

:::idea
같은 작은 상자의 두 점에서 $\bigl||f(p)| - |f(q)|\bigr| \le |f(p) - f(q)| \le M_\alpha(f) - m_\alpha(f)$이고, 진동의 동치([[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (3))로 $|f|$의 천장과 바닥의 차가 그 이하입니다. 곱은 $f(p)g(p) - f(q)g(q) = (f(p) - f(q))g(p) + f(q)(g(p) - g(q))$로 나눕니다. (3)은 최대·최소를 절댓값과 선형 결합으로 쓴 것입니다.
:::

:::hint
$|f(p) - f(q)| \le M_\alpha(f) - m_\alpha(f)$는 진동의 동치를 $r = M_\alpha(f) - m_\alpha(f)$에 써서 얻습니다.
:::

:::hint
(2)의 적분가능성: 두 함수에서 함께 상합과 하합이 가까운 분할은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (11)이 줍니다.
:::

:::proof
"다르부 ($n$)", "적분 ($n$)", "선형 ($n$)", "합 ($n$)", "상자 분할 ($n$)", "절댓값 ($n$)"은 각각 [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[linearity-and-monotonicity-on-a-box]], [[sum-over-a-finite-set]], [[partition-of-a-box]], [[absolute-value]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 작은 상자 $R_\alpha$의 부피를 $v_\alpha$로 쓴다. 상자 분할 (2)에 의해 $0 < v_\alpha$이다. 다르부 (5)에 의해 상합과 하합의 차는 $\sum_\alpha (M_\alpha - m_\alpha) v_\alpha$이다.

**작은 사실 (가).** $h : R \to \mathbb{R}$가 유계이고 $p, q \in R_\alpha$이면 $|h(p) - h(q)| \le M_\alpha(h) - m_\alpha(h)$이다. $r = M_\alpha(h) - m_\alpha(h)$로 두면 다르부 (3)의 (i)이 등호로 성립하므로 같은 (3)의 (iii)이 성립하기 때문이다. 또 실수 $B$가 모든 점에서 $|h(x)| \le B$를 만족하면 절댓값 (2)에 의해 $0 \le B$이다($R$는 공집합이 아니다, [[closed-box-in-rn]]의 (1)).

**1의 증명.** 다르부 (1)의 (iv)에 의해 모든 점에서 $|f(x)| \le \beta$인 실수 $\beta$가 있고, 절댓값 (1), (2)에 의해 $\bigl||f(x)|\bigr| = |f(x)| \le \beta$이므로 같은 (iv)에 의해 $|f|$는 유계이다. $p, q \in R_\alpha$이면 [[triangle-inequality|삼각부등식]]의 (2)와 (가)에 의해
$$
\begin{aligned}
\bigl||f(p)| - |f(q)|\bigr| &\le |f(p) - f(q)| \\
&\le M_\alpha(f) - m_\alpha(f)
\end{aligned}
$$
이다. $R_\alpha$는 공집합이 아니므로 다르부 (3)을 $|f|$, $D = R_\alpha$, $r = M_\alpha(f) - m_\alpha(f)$에 쓰면 ((iii)에서 (i)로) $M_\alpha(|f|) - m_\alpha(|f|) \le M_\alpha(f) - m_\alpha(f)$이다. 양변에 $v_\alpha > 0$을 곱하고(순서 (4)의 (iii)) 합 (4)의 (ii)로 더하면 다르부 합의 부등식이 나온다.

$f$가 적분가능하면 적분 (9)의 (i)에 의해 모든 양수 $\varepsilon$마다 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$인 분할이 있고, 방금의 부등식과 순서 (1)의 (v)에 의해 같은 분할에서 $|f|$의 차도 $\varepsilon$보다 작으므로 같은 (9)의 (i)에 의해 $|f|$는 적분가능하다. 절댓값 (6)에 의해 모든 점에서 $-|f(x)| \le f(x) \le |f(x)|$이다. 선형 (3)에 의해 $(-1)|f|$는 적분가능하고 적분은 $-\int_R |f|$이며, 선형 (4)에 의해 $-\int_R |f| \le \int_R f \le \int_R |f|$이다. 절댓값 (7)에 의해 $\bigl|\int_R f\bigr| \le \int_R |f|$이다.

**2의 증명.** (가)에 의해 $0 \le B$, $0 \le C$이다. 모든 점에서 절댓값 (4)와 순서 (11)의 (i)에 의해 $|f(x)g(x)| = |f(x)|\,|g(x)| \le BC$이므로 다르부 (1)의 (iv)에 의해 $fg$는 유계이다. $p, q \in R_\alpha$이면 (K3), (K12)로
$$
\begin{aligned}
&f(p)g(p) - f(q)g(q) \\
&\quad = (f(p) - f(q))\,g(p) \\
&\qquad + f(q)\,(g(p) - g(q))
\end{aligned}
$$
이고, [[triangle-inequality|삼각부등식]]의 (1), 절댓값 (4), (가), 순서 (11)의 (i)에 의해
$$
\begin{aligned}
&|f(p)g(p) - f(q)g(q)| \\
&\quad \le C\,(M_\alpha(f) - m_\alpha(f)) \\
&\qquad + B\,(M_\alpha(g) - m_\alpha(g))
\end{aligned}
$$
이다. 이 오른쪽을 $r_\alpha$라 하면 다르부 (3)을 $fg$, $D = R_\alpha$, $r = r_\alpha$에 써서 $M_\alpha(fg) - m_\alpha(fg) \le r_\alpha$이다. $v_\alpha$를 곱해 더하면 합 (4)의 (i), (ii)와 다르부 (5)에 의해 진술의 부등식이 나온다.

$f$, $g$가 적분가능하다고 하자. 양수 $\varepsilon$이 주어지면 $\eta = \varepsilon/(B + C + 1)$은 양수이고(순서 (6)의 (i), (4)의 (i)), 적분 (11)에 의해 $f$와 $g$의 상합과 하합의 차가 함께 $\eta$보다 작은 분할 $\mathbf{P}$가 있다. 방금의 부등식, 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, fg) - L(\mathbf{P}, fg) \\
&\quad \le (B + C)\,\eta \\
&\quad < (B + C + 1)\,\eta = \varepsilon
\end{aligned}
$$
이다($0 < \eta$, 순서 (2)의 (iv)). 적분 (9)의 (i)에 의해 $fg$는 적분가능하다. $ff$는 $g = f$인 경우이다.

**3의 증명.** 실수 $s$, $t$에서 $t \le s$이면 절댓값 (1)에 의해 $|s - t| = s - t$이므로 $\tfrac{1}{2}(s + t + |s - t|) = s$, $\tfrac{1}{2}(s + t - |s - t|) = t$이고, $s < t$이면 $|s - t| = t - s$이므로 두 값은 $t$, $s$이다. 절댓값 (10)에 의해 $\max\{s, t\}$는 둘 가운데 작지 않은 것, $\min\{s, t\}$는 크지 않은 것이므로 두 등식이 성립한다(순서 (1)의 (iv)). 따라서 [[function]]의 함수의 같음에 의해
$$
\begin{aligned}
\max(f, g) &= \tfrac{1}{2}\bigl(f + g + |f - g|\bigr), \\
\min(f, g) &= \tfrac{1}{2}\bigl(f + g - |f - g|\bigr)
\end{aligned}
$$
이다. 선형 (3)에 의해 $f + g$와 $f - g$가 적분가능하고, (1)에 의해 $|f - g|$가 적분가능하며, 다시 선형 (3)에 의해 두 함수가 적분가능하다. 값이 $0$인 상수함수는 적분 (6)에 의해 적분가능하고 $-f$는 선형 (3)에 의해 적분가능하므로, $f^+ = \max(f, 0)$과 $f^- = \max(-f, 0)$도 적분가능하다.

점마다: $0 \le f(x)$이면 $f^+(x) = f(x)$, $f^-(x) = 0$이고, $f(x) < 0$이면 $f^+(x) = 0$, $f^-(x) = -f(x)$이다(절댓값 (10)의 최대의 정의, 순서 (3)의 (ii)). 어느 경우나 절댓값 (1)에 의해 $f^+(x) - f^-(x) = f(x)$, $f^+(x) + f^-(x) = |f(x)|$이고, 절댓값 (10)에 의해 $0 \le f^+(x)$, $0 \le f^-(x)$이다. 마지막 두 적분의 등식은 선형 (3)이다. $\blacksquare$
:::

## 예시와 반례

:::example[곱의 적분과 적분의 곱]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 1)$이 정하는 상자 $R$ 위의 $f(x) = x_1$을 봅시다. (2)에 의해 $ff$는 적분가능합니다. 값을 $m$등분 균등 분할로 구하면, $(i, j)$번째 작은 상자에서 $x_1$은 $\tfrac{i - 1}{m}$과 $\tfrac{i}{m}$ 사이이고 그 값들이 꼭짓점에서 나오므로 $f$의 하한·상한은 그 두 수, $ff$의 하한·상한은 그 제곱입니다($0$ 이상인 수의 제곱은 순서를 지킵니다, [[order-properties-of-reals]]의 (7)). 부피는 $\tfrac{1}{m^2}$이고 $j$에 관한 합은 $m$개이므로 [[sum-of-integers-and-squares]]의 (1)–(4)에 의해
$$
\begin{aligned}
U(\mathbf{P}, f) &= \frac{m + 1}{2m}, \\
U(\mathbf{P}, ff) &= \frac{(m + 1)(2m + 1)}{6m^2}
\end{aligned}
$$
이고, 같은 계산으로 $L(\mathbf{P}, f) = \tfrac{m - 1}{2m}$, $L(\mathbf{P}, ff) = \tfrac{(m - 1)(2m - 1)}{6m^2}$입니다. 모든 $m$에서 $L(\mathbf{P}, f) \le \tfrac{1}{2} \le U(\mathbf{P}, f)$, $L(\mathbf{P}, ff) \le \tfrac{1}{3} \le U(\mathbf{P}, ff)$이고 두 차 $\tfrac{1}{m}$은 얼마든지 작아지므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $\int_R f = \tfrac{1}{2}$, $\int_R ff = \tfrac{1}{3}$입니다. 곱의 적분 $\tfrac{1}{3}$은 적분의 곱 $\tfrac{1}{4}$과 다릅니다.
:::

:::counterexample[부호만 바뀌는 함수]
$(0, 0)$과 $(1, 1)$이 정하는 상자 $R$ 위에서 첫째 좌표가 유리수이면 $g(x) = 1$, 무리수이면 $g(x) = -1$로 둡니다. $|g|$는 값이 $1$인 상수함수이므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 적분가능합니다.

$g$는 적분가능하지 않습니다. 어떤 분할의 작은 상자도 첫째 변이 양의 길이를 가지므로 그 사이에 유리수와 무리수가 있고([[rationals-are-dense]]의 (2), [[dirichlet-function|디리클레 함수]]의 (1)), 작은 상자의 한 점의 첫째 좌표만 그 수로 바꾼 점들은 다시 그 작은 상자에 듭니다. 그래서 모든 작은 상자에서 $m_\alpha(g) = -1$, $M_\alpha(g) = 1$이고 모든 분할에서 $U(\mathbf{P}, g) - L(\mathbf{P}, g) = 2$입니다. (1)의 거꾸로는 이 함수에서 성립하지 않습니다.
:::

## 확인 질문

:::check[적분가능한 $f$에서 $\int_R f^+ = 3$이고 $\int_R f^- = 1$이면 $\int_R f$와 $\int_R |f|$는 얼마인가?]
(3)에 의해 $\int_R f = 3 - 1 = 2$이고 $\int_R |f| = 3 + 1 = 4$입니다. (1)의 부등식 $|2| \le 4$와도 맞습니다.
:::

:::check[적분가능한 $f$, $g$에서 $x$에서의 값이 $f(x)^2 + g(x)^2$인 함수는 적분가능한가?]
그렇습니다. (2)에 의해 $ff$와 $gg$가 적분가능하고, [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 그 합도 적분가능합니다.
:::
