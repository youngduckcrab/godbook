---
title: 상자 위의 적분의 선형성과 단조성
title_en: Linearity and Monotonicity of the Integral on a Box
aliases: [상자 위의 적분의 선형성, 상자 위의 적분의 단조성, 다중적분의 선형성, linearity of the integral on a box, monotonicity of the integral on a box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 위에서 상수배와 합의 다르부 합·하적분·상적분을 원래 함수의 것과 비교하고, 적분가능한 함수의 상수배·합·차가 적분가능하며 적분이 선형이라는 것, 점마다 작거나 같은 함수의 적분은 작거나 같다는 것을 증명한다."
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, supremum-and-arithmetic, rational-and-irrational-numbers, rationals-are-dense, dirichlet-function, sum-of-integers-and-squares, sum-over-a-finite-set, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, darboux-sums-on-a-box, refinement-and-darboux-sums-on-a-box, riemann-integral-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.3 소절, Proposition 10.1.10, Proposition 10.1.11 (p.96); 10.1.6 소절, Exercise 10.1.2, Exercise 10.1.11 (p.101–102)"
    checked: original
    note: "(3)은 출처 Proposition 10.1.10(p.96, αf 와 f + g 가 적분가능하고 적분이 선형)이고, (4)는 Proposition 10.1.11(p.96, 단조성)이다. 출처는 두 명제의 증명이 1변수의 증명과 거의 같다고 적고 연습으로 남기며, Exercise 10.1.2(p.101)는 Proposition 10.1.10 을 증명하라고 묻는다. 출처의 Proposition 10.1.10 은 αf 와 f + g 를 진술하고, 이 항목은 f − g 를 함께 진술한다. 이 항목은 (1), (2)에서 분할마다의 다르부 합과 하적분·상적분의 비교를 먼저 진술하고 (3), (4)를 그것으로 증명한다. 반례 '두 좌표가 모두 유리수인 점의 지시함수'는 출처 Exercise 10.1.11 의 (b)(p.102, x ∈ ℚ 이거나 y ∈ ℚ 이면 1 인 함수가 적분가능하지 않음을 보이라)와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Properties of Multiple Integrals, Theorem 7.1.23, 7.1.24, 7.1.25, trench_real_analysis.tex:32530–32557; Example 7.1.1, trench_real_analysis.tex:31414–31530; 7.1절 연습문제 2, 6, 20, 21, 22, trench_real_analysis.tex:32754–32764, 32821–32834, 32922–32932"
    checked: original
    note: "Trench 의 Theorem 7.1.23(합), 7.1.24(상수배), 7.1.25(단조성)는 직사각형보다 넓은 유계집합 S 위의 적분에 대한 것이고, S 가 상자이면 이 항목의 (3), (4)와 같다. 출처는 증명을 연습문제 20–22 로 남기고, 20 과 22 에는 3.3절의 1변수 정리의 증명을 보라는 힌트가 있다. 예시 '한 좌표의 적분에서 일차식의 적분으로'의 앞 부분은 Example 7.1.1(tex:31414–31530, [a, b] × [c, d] 위의 x + y 의 적분을 분할의 합으로 구한다)과 같은 발상이고, 연습문제 2 의 (a)(tex:32758, [0, 2] × [1, 3] 위의 3x + 2y 의 적분)도 일차식의 적분이다. 반례 '두 좌표가 모두 유리수인 점의 지시함수'는 7.1절 연습문제 6(tex:32821–32834, x, y 가 유리수인지 무리수인지에 따라 값이 정해지는 함수의 하적분과 상적분)과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Thm 7.1.13 증명의 합 첨자 오식 원문 대조). 자기 검토에서 거짓이던 일반 문장 1건, 과장된 단원 글 2건, 출처 메모 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할과 공통 세분은 [[partition-of-a-box|상자의 분할]]과 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. $R$ 위의 함수의 합 $f + g$, 차 $f - g$, 상수배 $kf$, 유계와 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 하적분, 상적분, 리만 적분가능과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이며, $k$는 실수이다.

1. (상수배의 다르부 합과 하적분·상적분) $f : R \to \mathbb{R}$가 유계이면 $kf$도 유계이고, $R$의 모든 분할 $\mathbf{P}$에서 다음이 성립한다.
   - $0 < k$이면 $L(\mathbf{P}, kf) = k\,L(\mathbf{P}, f)$, $U(\mathbf{P}, kf) = k\,U(\mathbf{P}, f)$이고, $\underline{\int_R} kf = k \underline{\int_R} f$, $\overline{\int_R} kf = k \overline{\int_R} f$이다.
   - $k < 0$이면 $L(\mathbf{P}, kf) = k\,U(\mathbf{P}, f)$, $U(\mathbf{P}, kf) = k\,L(\mathbf{P}, f)$이고, $\underline{\int_R} kf = k \overline{\int_R} f$, $\overline{\int_R} kf = k \underline{\int_R} f$이다.
   - $k = 0$이면 다르부 합과 하적분, 상적분이 모두 $0$이다.
2. (합의 다르부 합과 하적분·상적분) $f, g : R \to \mathbb{R}$가 유계이면 $f + g$도 유계이고, $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   &L(\mathbf{P}, f) + L(\mathbf{P}, g) \\
   &\quad \le L(\mathbf{P}, f + g) \\
   &\quad \le U(\mathbf{P}, f + g) \\
   &\quad \le U(\mathbf{P}, f) + U(\mathbf{P}, g)
   \end{aligned}
   $$
   이며
   $$
   \begin{aligned}
   &\underline{\int_R} f + \underline{\int_R} g \le \underline{\int_R} (f + g), \\
   &\overline{\int_R} (f + g) \le \overline{\int_R} f + \overline{\int_R} g
   \end{aligned}
   $$
   이다.
3. (적분의 선형성) $f, g : R \to \mathbb{R}$가 리만 적분가능하면 $kf$, $f + g$, $f - g$도 리만 적분가능하고
   $$
   \begin{gathered}
   \int_R kf = k \int_R f, \\
   \int_R (f + g) = \int_R f + \int_R g, \\
   \int_R (f - g) = \int_R f - \int_R g
   \end{gathered}
   $$
   이다.
4. (적분의 크기 비교) $f, g : R \to \mathbb{R}$가 리만 적분가능하고 $R$의 모든 점 $p$에서 $f(p) \le g(p)$이면 $\int_R f \le \int_R g$이다. 특히 모든 점에서 $0 \le f(p)$이면 $0 \le \int_R f$이다.
:::

:::english
The closed boxes of $\mathbb{R}^n$ and the volume $\operatorname{vol}$, partitions of a box and common refinements, the sum $f + g$, the difference $f - g$ and the scalar multiple $kf$ of functions on $R$, boundedness, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, the lower and upper integrals, Riemann integrability and $\int_R f$ are those of the earlier entries. Below, $n$ is a natural number, $R$ is a nondegenerate closed box in $\mathbb{R}^n$, and $k$ is a real number.

1. (Darboux sums and lower and upper integrals of a scalar multiple) If $f : R \to \mathbb{R}$ is bounded, then so is $kf$, and for every partition $\mathbf{P}$ of $R$ the following hold.
   - If $0 < k$, then $L(\mathbf{P}, kf) = k\,L(\mathbf{P}, f)$, $U(\mathbf{P}, kf) = k\,U(\mathbf{P}, f)$, $\underline{\int_R} kf = k \underline{\int_R} f$ and $\overline{\int_R} kf = k \overline{\int_R} f$.
   - If $k < 0$, then $L(\mathbf{P}, kf) = k\,U(\mathbf{P}, f)$, $U(\mathbf{P}, kf) = k\,L(\mathbf{P}, f)$, $\underline{\int_R} kf = k \overline{\int_R} f$ and $\overline{\int_R} kf = k \underline{\int_R} f$.
   - If $k = 0$, then the Darboux sums and the lower and upper integrals are all $0$.
2. (Darboux sums and lower and upper integrals of a sum) If $f, g : R \to \mathbb{R}$ are bounded, then so is $f + g$, and for every partition $\mathbf{P}$ of $R$
   $$
   \begin{aligned}
   &L(\mathbf{P}, f) + L(\mathbf{P}, g) \\
   &\quad \le L(\mathbf{P}, f + g) \\
   &\quad \le U(\mathbf{P}, f + g) \\
   &\quad \le U(\mathbf{P}, f) + U(\mathbf{P}, g),
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\underline{\int_R} f + \underline{\int_R} g \le \underline{\int_R} (f + g), \\
   &\overline{\int_R} (f + g) \le \overline{\int_R} f + \overline{\int_R} g.
   \end{aligned}
   $$
3. (Linearity of the integral) If $f, g : R \to \mathbb{R}$ are Riemann integrable, then so are $kf$, $f + g$ and $f - g$, and
   $$
   \begin{gathered}
   \int_R kf = k \int_R f, \\
   \int_R (f + g) = \int_R f + \int_R g, \\
   \int_R (f - g) = \int_R f - \int_R g.
   \end{gathered}
   $$
4. (Comparison of integrals) If $f, g : R \to \mathbb{R}$ are Riemann integrable and $f(p) \le g(p)$ at every point $p$ of $R$, then $\int_R f \le \int_R g$. In particular, if $0 \le f(p)$ at every point, then $0 \le \int_R f$.
:::

## 직관

적분은 "값 × 부피"의 합을 어림한 것이므로, 함수를 $k$배 하면 적분도 $k$배이고 두 함수를 더하면 적분도 더해집니다. 다만 다르부 합에서는 조금 조심해야 합니다. 작은 상자 하나에서 $f + g$의 천장은 $f$의 천장과 $g$의 천장의 합보다 낮을 수 있습니다. 두 함수가 서로 다른 점에서 높아질 수 있기 때문입니다. 그래서 (2)는 등식이 아니라 부등식이고, 등식은 적분가능할 때 하적분과 상적분이 같다는 것으로 얻습니다((3)). 음수를 곱하면 천장과 바닥이 뒤바뀌므로 (1)에서 $k < 0$인 경우 하합과 상합이 자리를 바꿉니다.

$n = 1, 2$에서는 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1), (2)가 다르부 합, 하적분, 상적분, 적분값을 옮겨 주고, 함수를 옮기는 일($f(te_1) = g(t)$, $F(x, y) = f(\varphi(x, y))$)은 합과 상수배를 지킵니다. 그래서 이 항목의 (3), (4)를 옮겨 읽으면 구간 위의 [[linearity-of-the-integral|적분의 선형성]], [[monotonicity-of-the-integral|적분의 단조성]]과 직사각형 위의 [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]과 같은 등식과 부등식이 됩니다.

## 증명

:::idea
(1)과 (2)는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (2)를 작은 상자마다 쓰고 첨수 열의 집합 위에서 더한 것입니다. 하적분의 부등식은 두 분할의 공통 세분을 거쳐 상한을 두 번 넘겨 받습니다. (3)과 (4)는 적분가능할 때 하적분과 상적분이 같다는 것으로 마칩니다.
:::

:::hint
(1)에서 $k < 0$이면 작은 상자마다 $m_\alpha(kf) = k\,M_\alpha(f)$입니다. 하합의 집합은 상합의 집합의 $k$배이고, [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (3)을 씁니다.
:::

:::hint
(2)의 하적분: 두 분할 $\mathbf{P}_1$, $\mathbf{P}_2$의 공통 세분 $\mathbf{S}$에서 $L(\mathbf{P}_1, f) + L(\mathbf{P}_2, g) \le L(\mathbf{S}, f + g)$입니다. $\mathbf{P}_2$를 고정하고 $\mathbf{P}_1$에 대해 상한을 잡은 뒤, $\mathbf{P}_2$에 대해 상한을 잡습니다.
:::

:::proof
"상자 분할 ($n$)", "세분 ($n$)", "다르부 ($n$)", "세분 다르부 ($n$)", "적분 ($n$)", "합 ($n$)"은 각각 [[partition-of-a-box]], [[refinement-of-a-box-partition]], [[darboux-sums-on-a-box]], [[refinement-and-darboux-sums-on-a-box]], [[riemann-integral-on-a-box]], [[sum-over-a-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 함수 $h$의 하합의 집합을 $\mathcal{L}_h$, 상합의 집합을 $\mathcal{U}_h$로 줄여 쓴다(적분 항목의 두 집합). 분할의 $\alpha$번째 작은 상자를 $R_\alpha$, 그 부피를 $v_\alpha = \operatorname{vol}(R_\alpha)$로 쓴다. 상자 분할 (2)에 의해 $0 < v_\alpha$이다.

**1의 증명.** 다르부 (2)에 의해 $kf$는 유계이다. $0 < k$이면 다르부 (2)의 (ii)를 $D = R_\alpha$에 써서 $m_\alpha(kf) = k\,m_\alpha(f)$이고 $M_\alpha(kf) = k\,M_\alpha(f)$이다. $k < 0$이면 같은 (ii)에 의해 $m_\alpha(kf) = k\,M_\alpha(f)$이고 $M_\alpha(kf) = k\,m_\alpha(f)$이다. 합 (4)의 (i)(상수배)과 (K2)에 의해 $0 < k$일 때 $L(\mathbf{P}, kf) = \sum_{\alpha} k\,m_\alpha(f)\,v_\alpha = k\,L(\mathbf{P}, f)$이고, 나머지 세 등식도 같다.

하적분과 상적분: $0 < k$이면, 실수 $t$에 대하여 $t \in \mathcal{L}_{kf}$인 것은 정확히 $t = L(\mathbf{P}, kf) = k\,L(\mathbf{P}, f)$인 분할이 있을 때이므로 $\mathcal{L}_{kf} = k\,\mathcal{L}_f$이다([[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 집합 $kA$). 적분 (1)에 의해 $\mathcal{L}_f$는 공집합이 아니고 유계이므로 같은 항목의 (2)에 의해 $\sup \mathcal{L}_{kf} = k \sup \mathcal{L}_f$이다. 같은 방식으로 $\mathcal{U}_{kf} = k\,\mathcal{U}_f$이고 $\inf \mathcal{U}_{kf} = k \inf \mathcal{U}_f$이다. $k < 0$이면 같은 논법으로 $\mathcal{L}_{kf} = k\,\mathcal{U}_f$, $\mathcal{U}_{kf} = k\,\mathcal{L}_f$이고, 같은 항목의 (3)에 의해 $\sup \mathcal{L}_{kf} = k \inf \mathcal{U}_f$, $\inf \mathcal{U}_{kf} = k \sup \mathcal{L}_f$이다.

$k = 0$이면 (K9)에 의해 모든 점에서 $(kf)(p) = 0 \cdot f(p) = 0$이므로 $kf$는 값이 $0$인 상수함수이고, 다르부 (6)과 적분 (6)에 의해 다르부 합과 하적분, 상적분이 모두 $0 \cdot \operatorname{vol}(R) = 0$이다.

**2의 증명.** 다르부 (2)에 의해 $f + g$는 유계이다. 분할 $\mathbf{P}$와 $\alpha$마다 다르부 (2)의 (i)을 $D = R_\alpha$에 쓰면 $m_\alpha(f) + m_\alpha(g) \le m_\alpha(f + g)$이고 $M_\alpha(f + g) \le M_\alpha(f) + M_\alpha(g)$이다. 양변에 $v_\alpha > 0$을 곱하고(순서 (4)의 (iii), (K3)) 합 (4)의 (ii)와 (i)을 쓰면 첫째와 셋째 부등식이 나오고, 가운데 부등식은 다르부 (5)이다(차가 $0$ 이상).

하적분의 부등식: $\mathbf{P}_1$, $\mathbf{P}_2$를 $R$의 분할이라 하고, 세분 (2)의 공통 세분 $\mathbf{S}$($k$번째 값이 $(P_1)_k \cup (P_2)_k$)를 잡자. 세분 다르부 (1)의 (ii), 방금 보인 부등식, 적분 (2)에 의해
$$
\begin{aligned}
&L(\mathbf{P}_1, f) + L(\mathbf{P}_2, g) \\
&\quad \le L(\mathbf{S}, f) + L(\mathbf{S}, g) \\
&\quad \le L(\mathbf{S}, f + g) \le \underline{\int_R} (f + g)
\end{aligned}
$$
이다(순서 (2)의 (iii)과 (1)의 (v)). $T = \underline{\int_R} (f + g)$로 두자. $\mathbf{P}_2$를 고정하면 순서 (2)의 (ii)에 의해 모든 $\mathbf{P}_1$에서 $L(\mathbf{P}_1, f) \le T - L(\mathbf{P}_2, g)$이므로, 이 수는 $\mathcal{L}_f$의 상계이고 상한의 정의([[upper-bound-and-supremum]])에 의해 $\underline{\int_R} f \le T - L(\mathbf{P}_2, g)$, 곧 $L(\mathbf{P}_2, g) \le T - \underline{\int_R} f$이다. 이것이 모든 $\mathbf{P}_2$에서 성립하므로 같은 방식으로 $\underline{\int_R} g \le T - \underline{\int_R} f$이고, 순서 (2)의 (ii)에 의해 첫 부등식이 나온다. 상적분의 부등식은 부등호를 뒤집어 같은 논법을 쓴다: 공통 세분에서 $\overline{\int_R} (f + g) \le U(\mathbf{S}, f + g) \le U(\mathbf{P}_1, f) + U(\mathbf{P}_2, g)$이고, 하한의 정의를 두 번 쓴다.

**3의 증명.** $f$, $g$가 적분가능하면 하적분과 상적분이 같고 그 값이 적분이다. $kf$: $0 < k$이면 (1)에 의해 $\underline{\int_R} kf = k \int_R f = \overline{\int_R} kf$이고, $k < 0$이면 (1)에 의해 두 값이 모두 $k \int_R f$이며, $k = 0$이면 두 값이 모두 $0 = 0 \cdot \int_R f$이다((K9)). $kf$는 유계이므로 적분가능하고 $\int_R kf = k \int_R f$이다. $f + g$: (2)와 적분 (2)의 가운데 부등식에 의해
$$
\begin{aligned}
\int_R f + \int_R g &\le \underline{\int_R} (f + g) \\
&\le \overline{\int_R} (f + g) \\
&\le \int_R f + \int_R g
\end{aligned}
$$
이므로 순서 (1)의 (ii)와 (v)에 의해 세 수가 같고, $f + g$는 적분가능하며 적분은 두 적분의 합이다. $f - g$: (K9)와 뺄셈의 정의에 의해 모든 점에서 $(f - g)(p) = f(p) + (-1)g(p)$이므로 [[function]]의 함수의 같음에 의해 $f - g = f + (-1)g$이다. 방금 보인 것을 $(-1)g$와 $f$에 쓰면 $f - g$는 적분가능하고 $\int_R (f - g) = \int_R f + (-1)\int_R g = \int_R f - \int_R g$이다.

**4의 증명.** 적분 (7)에 의해 $\underline{\int_R} f \le \underline{\int_R} g$이고, 두 함수가 적분가능하므로 이것은 $\int_R f \le \int_R g$이다. "특히"는 $f$ 대신 값이 $0$인 상수함수, $g$ 대신 $f$를 쓰고 적분 (6)($\int_R 0 = 0 \cdot \operatorname{vol}(R) = 0$)을 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[한 좌표의 적분에서 일차식의 적분으로]
$\mathbb{R}^2$에서 $(0, 0)$과 $(2, 1)$이 정하는 상자 $R$ 위의 $g(x) = x_1$을 $m$등분 균등 분할로 봅시다. $(i, j)$번째 작은 상자에서 첫째 좌표는 $\tfrac{2(i - 1)}{m}$과 $\tfrac{2i}{m}$ 사이이고 그 두 값이 꼭짓점에서 나오므로 하한과 상한이 이 둘이며, 부피는 $\tfrac{2}{m^2}$입니다. [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)과 [[sum-of-integers-and-squares]]의 (1)에 의해
$$
\begin{aligned}
U(\mathbf{P}, g) &= \frac{2}{m^2} \cdot \frac{2}{m} \\
&\qquad \cdot \frac{m(m + 1)}{2} \cdot m \\
&= 2 + \frac{2}{m}
\end{aligned}
$$
이고 $L(\mathbf{P}, g) = 2 - \tfrac{2}{m}$입니다. 모든 $m$에서 $L \le 2 \le U$이고 $U - L = \tfrac{4}{m}$은 얼마든지 작아지므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $\int_R g = 2$입니다.

이제 $f(x) = 3x_1 - 1$은 다르부 합을 다시 계산하지 않아도 됩니다. 값이 $1$인 상수함수의 적분은 같은 항목의 (6)에 의해 $\operatorname{vol}(R) = 2$이므로, (3)에 의해 $f$는 적분가능하고 $\int_R f = 3 \cdot 2 - 2 = 4$입니다. 또 $R$에서 $x_1 \le 2$이므로 $f \le 5$이고, (4)에 의해 $\int_R f \le 5 \cdot 2 = 10$이어야 하는데 실제로 $4 \le 10$입니다.
:::

:::counterexample[두 좌표가 모두 유리수인 점의 지시함수]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 1)$이 정하는 상자 $R$ 위에서, $x_1$과 $x_2$가 모두 유리수이면 $f(x) = 1$, 아니면 $f(x) = 0$으로 두고 $g = 1 - f$(값이 $1$인 상수함수에서 $f$를 뺀 것)로 둡니다. $f + g$는 값이 $1$인 상수함수이므로 $\underline{\int_R} (f + g) = 1$입니다([[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)).

어떤 분할의 작은 상자 $R_\alpha$도 두 변이 양의 길이를 가지므로, 첫째 변과 둘째 변 사이에 각각 유리수가 있고([[rationals-are-dense]]의 (2)) 첫째 변 사이에 무리수가 있습니다([[dirichlet-function|디리클레 함수]]의 (1)). 그래서 $R_\alpha$에는 $f$의 값이 $1$인 점과 $0$인 점이 모두 있고 $m_\alpha(f) = 0$, $M_\alpha(f) = 1$, $m_\alpha(g) = 0$, $M_\alpha(g) = 1$입니다. 모든 분할에서 $L(\mathbf{P}, f) = L(\mathbf{P}, g) = 0$이므로
$$
\begin{aligned}
&\underline{\int_R} f + \underline{\int_R} g = 0 \\
&\quad < 1 = \underline{\int_R} (f + g)
\end{aligned}
$$
입니다. (2)의 하적분의 부등식은 등식이 아닐 수 있습니다. 이때 $f$와 $g$는 적분가능하지 않고(상합은 모두 $1$) $f + g$는 적분가능합니다.
:::

## 확인 질문

:::check[$\int_R f = 2$이고 $\operatorname{vol}(R) = 3$이면 $\int_R (f - 1)$은 얼마인가? 여기서 $f - 1$은 $p$에서의 값이 $f(p) - 1$인 함수이다.]
$-1$입니다. 값이 $1$인 상수함수의 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 $3$이고, (3)에 의해 $\int_R (f - 1) = 2 - 3$입니다.
:::

:::check[유계함수 $f$와 분할 $\mathbf{P}$에서 $L(\mathbf{P}, -2f)$를 $f$의 다르부 합으로 나타내면?]
$-2\,U(\mathbf{P}, f)$입니다. (1)의 $k < 0$인 경우입니다. $-2f$의 바닥은 $f$의 천장에 $-2$를 곱한 것입니다.
:::
