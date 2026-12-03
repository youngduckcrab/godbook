---
title: 상자 위의 리만 적분
title_en: Riemann Integral on a Box
aliases: [상자 위의 하적분, 상자 위의 상적분, 다중적분, n차원 리만 적분, 상자 위의 적분가능성 판정, Riemann integral on a box, multiple integral, lower and upper integrals on a box]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 위의 유계함수의 하적분과 상적분을 모든 분할의 하합의 상한과 상합의 하한으로, 둘이 같을 때 리만 적분가능과 리만 적분 ∫_R f 를 정의한다. 존재, 다르부 합 사이에 있다는 것, 값의 범위, 가까운 분할, 상수함수, 함수의 크기 비교, 적분가능성 판정(모든 ε 에 U − L < ε 인 분할), 두 함수에 한 분할, 값을 맞히는 판정, 더 큰 정의역의 약속을 함께 진술한다."
requires: [set, subset, function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, supremum-and-arithmetic, real-function-space, sum-over-a-finite-set, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, darboux-sums-on-a-box, refinement-and-darboux-sums-on-a-box, rationals-are-dense, dirichlet-function, sum-of-integers-and-squares]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.2 소절, Definition 10.1.3 과 Proposition 10.1.6 (p.93–95); 10.1.3 소절, Definition 10.1.7, Proposition 10.1.8, Example 10.1.9 (p.95), Proposition 10.1.12 와 그 뒤 문단 (p.96); 10.1.6 소절, Exercise 10.1.3, Exercise 10.1.11 (p.101–102)"
    checked: original
    note: "하적분과 상적분은 출처 Definition 10.1.3(p.93)의 하합의 상한과 상합의 하한이고, 리만 적분가능과 적분은 Definition 10.1.7(p.95)과 같은 정의이다. 출처는 적분가능한 함수 전체를 R(R) 로 쓰는데 이 항목은 그 집합에 기호를 두지 않는다. 출처는 적분 변수를 밝힐 때 ∫_R f(x) dx, ∫_R f(x_1, …, x_n) dx_1 ⋯ dx_n, ∫_R f(x) dV 를 쓰고, 이 항목은 그 가운데 ∫_R f(x) dx 만 쓴다. (2)의 가운데 부등식과 (3)의 첫 사슬은 출처 Proposition 10.1.6(p.94–95, (10.1))이고, 출처도 공통 세분으로 L(P, f) ≤ U(Q, f) 를 얻은 뒤 상한과 하한을 잡는다. (3)의 둘째 문장의 앞 부분은 Proposition 10.1.8(p.95)이다. (6)은 출처 Example 10.1.9(p.95, 상수함수는 적분가능하고 적분은 cV(R))와 같은 내용이다. (9)는 출처 Proposition 10.1.12(p.96)이고, 출처의 증명은 첫 방향에서 U(P, f) − L(Q, f) 의 하한이 0 이라는 것과 공통 세분을, 둘째 방향에서 상적분 − 하적분 ≤ U − L < ε 을 쓴다. 이 항목의 증명도 같은 두 단계를 (4), (5)로 나누어 쓴다. 더 큰 정의역의 약속은 출처 p.96 의 Proposition 10.1.12 뒤 문단(f : S → ℝ 의 제한 f|_R 이 적분가능하면 f 가 R 에서 적분가능하다고 하고 ∫_R f := ∫_R f|_R 로 쓴다)과 같다. 출처는 a_k = b_k 인 닫힌 직사각형에서도 적분을 정의하고 Exercise 10.1.3(p.101)은 그 적분이 0 임을 보이라고 묻는다. 이 항목은 비퇴화 상자에서만 정의한다. 반례 '첫째 좌표가 유리수인 점의 지시함수'는 출처 Exercise 10.1.11 의 (b)(p.102, x ∈ ℚ 이거나 y ∈ ℚ 이면 1 인 함수가 적분가능하지 않음을 보이라)와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.2 뒤 문단, trench_real_analysis.tex:31377–31383; Theorem 7.1.3, trench_real_analysis.tex:31532–31535; Definition 7.1.4, trench_real_analysis.tex:31602–31629; Theorem 7.1.7, 7.1.8, 7.1.10, 7.1.11, 7.1.12, trench_real_analysis.tex:31905–32004; Example 7.1.2, trench_real_analysis.tex:31692–31770; 7.1절 연습문제 2, trench_real_analysis.tex:32754–32764; 7.1절 연습문제 6, trench_real_analysis.tex:32821–32834"
    checked: original
    note: "Trench 는 직사각형 위의 적분을 Definition 7.1.2 에서 리만 합과 분할의 노름으로 정의하고, Definition 7.1.4 에서 하적분·상적분을 정의한 뒤 Theorem 7.1.8(적분가능하면 하적분, 상적분, 적분이 같다)과 Theorem 7.1.10(하적분과 상적분이 같으면 적분가능하고 적분이 그 값이다)을 증명 없이 연습문제 7.1.9, 7.1.11 로 남기고, Theorem 7.1.11 에서 적분가능인 것은 정확히 하적분과 상적분이 같을 때라고 묶는다. 이 항목은 다르부 합으로 정의하고 리만 합을 쓰지 않는다. Theorem 7.1.12 는 적분가능 ⇔ 모든 ε 에 S(P) − s(P) < ε 인 분할이 있다는 판정으로, 이 항목의 (9)와 같다. Theorem 7.1.3 은 비퇴화 직사각형 위에서 유계가 아닌 함수는 적분가능하지 않다는 것이고, 이 항목은 정의에 유계를 넣어 두었다. 줄 31377–31383 은 퇴화한 직사각형 위의 적분은 0 이라 적고 그 뒤로 직사각형을 비퇴화로 둔다. 이 항목이 비퇴화 상자에서만 정의하는 것과 같은 범위이다. 7.1절 연습문제 6(tex:32821–32834)은 x, y 가 유리수인지 무리수인지에 따라 값이 0, 1, 2, 3 인 함수의 하적분과 상적분을 묻고, 반례 '첫째 좌표가 유리수인 점의 지시함수'와 같은 발상이다. 예시 'ℝ³ 의 상자 위의 일차식의 적분'은 Example 7.1.2(tex:31692–31770, x + y 의 하적분과 상적분을 다르부 합으로 구한다)와 같은 발상이고, 7.1절 연습문제 2 의 (a)(tex:32758, [0, 2] × [1, 3] 위의 3x + 2y 의 적분을 정의로 구하라)도 일차식의 적분을 묻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 선택을 줄인 반례). 자기 검토에서 상수함수에서 거짓이던 문장 1건과 다른 항목 예시에 기대던 근거를 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피 $\operatorname{vol}$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할은 [[partition-of-a-box|상자의 분할]]의 것이며, 세분과 공통 세분은 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. $R$ 위의 함수와 그 유계, 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$와 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이다. 상한 $\sup$, 하한 $\inf$는 [[upper-bound-and-supremum]]의 것이고, 제한 $h|_R$는 [[adding-or-removing-an-element]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**하합의 집합과 상합의 집합.** $f : R \to \mathbb{R}$가 유계일 때, 실수 $t$ 가운데 "$t = L(\mathbf{P}, f)$인 $R$의 분할 $\mathbf{P}$가 있다"를 만족하는 것 전체의 집합을 $\{L(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$로 쓴다. $\{U(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$도 같은 뜻이다.

**하적분과 상적분.** $f : R \to \mathbb{R}$가 유계일 때
$$
\begin{aligned}
&\underline{\int_R} f = \sup\{L(\mathbf{P}, f) : \\
&\qquad \mathbf{P}\text{는 } R\text{의 분할}\}, \\
&\overline{\int_R} f = \inf\{U(\mathbf{P}, f) : \\
&\qquad \mathbf{P}\text{는 } R\text{의 분할}\}
\end{aligned}
$$
을 각각 $f$의 $R$ 위의 **하적분**(lower integral)과 **상적분**(upper integral)이라 한다(아래 (1)에 의해 둘 다 있다). $f$가 유계가 아니면 정의하지 않는다.

**리만 적분.** $f : R \to \mathbb{R}$가 **리만 적분가능**(Riemann integrable)인 것은 정확히 $f$가 유계이고 $\underline{\int_R} f = \overline{\int_R} f$일 때이다. 줄여서 **적분가능**이라고도 한다. 이때 그 공통값을 $f$의 $R$ 위의 **리만 적분**(Riemann integral), 줄여서 **적분**이라 하고 $\int_R f$로 쓴다. $f$가 적분가능하지 않으면 이 기호를 쓰지 않는다. 유계가 아닌 함수는 적분가능하지 않다. 적분가능한 함수 전체의 집합에는 기호를 두지 않는다.

**적분 변수.** $\int_R f$를 $\int_R f(x)\,dx$로도 쓴다. 글자 $x$와 $dx$는 이 기호 안에서만 쓰는 이름이고 $x$는 $\mathbb{R}^n$의 점을 가리킨다. $R$의 각 점 $x$에서 정해지는 식을 써서 "$\int_R (x\text{에 대한 식})\,dx$"라 쓰면, $x$에서의 값이 그 식이 되게 정한 함수 $R \to \mathbb{R}$([[real-function-space]]의 (G))의 적분을 뜻한다. 이 기호의 아래첨자 $R$는 $\mathbb{R}^n$의 닫힌 상자이므로, 아래첨자가 곱집합 $I \times J$인 직사각형 위의 적분 $\int_{I \times J} f$, 위아래 끝이 실수인 $\int_a^b f$, 르베그 적분과 측도론 강의의 $\int_{[a, b]} g$, $\int_A f\,d\mu$와 다른 기호이다.

**더 큰 정의역.** $R \subseteq S \subseteq \mathbb{R}^n$이고 $h : S \to \mathbb{R}$라 하자. $h$가 $R$**에서 리만 적분가능**(적분가능)하다는 것은 정확히 제한 $h|_R : R \to \mathbb{R}$가 리만 적분가능하다는 것이고, 그때 $\int_R h$와 $\int_R h(x)\,dx$는 $\int_R h|_R$를 뜻한다. 하합, 상합, 하적분, 상적분도 $h|_R$의 것으로 읽는다.

다음이 성립한다. (1)–(5)와 (9), (10)에서 $f : R \to \mathbb{R}$는 유계이다.

1. (존재) 두 집합 $\{L(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$과 $\{U(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$은 공집합이 아니고 유계이다. 따라서 하적분과 상적분이 있다.
2. (다르부 합 사이) $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   L(\mathbf{P}, f) &\le \underline{\int_R} f \le \overline{\int_R} f \\
   &\le U(\mathbf{P}, f)
   \end{aligned}
   $$
   이다. $f$가 적분가능하면 모든 분할에서 $L(\mathbf{P}, f) \le \int_R f \le U(\mathbf{P}, f)$이다.
3. (값의 범위로 누르기) 실수 $m$, $M$이 $R$의 모든 점 $p$에서 $m \le f(p) \le M$을 만족하면
   $$
   \begin{aligned}
   m \operatorname{vol}(R) &\le \underline{\int_R} f \le \overline{\int_R} f \\
   &\le M \operatorname{vol}(R)
   \end{aligned}
   $$
   이다. $f$가 적분가능하면 $m \operatorname{vol}(R) \le \int_R f \le M \operatorname{vol}(R)$이고, 실수 $\beta$가 모든 점에서 $|f(p)| \le \beta$를 만족하면 $\bigl|\int_R f\bigr| \le \beta \operatorname{vol}(R)$이다.
4. (가까운 분할) 모든 양수 $\varepsilon$에 대하여 $\underline{\int_R} f - \varepsilon < L(\mathbf{P}_1, f)$인 $R$의 분할 $\mathbf{P}_1$과 $U(\mathbf{P}_2, f) < \overline{\int_R} f + \varepsilon$인 $R$의 분할 $\mathbf{P}_2$가 있다. 또 $\mathbf{P}_1$과 $\mathbf{P}_2$의 모든 공통 세분 $\mathbf{S}$에서 두 부등식 $\underline{\int_R} f - \varepsilon < L(\mathbf{S}, f)$와 $U(\mathbf{S}, f) < \overline{\int_R} f + \varepsilon$이 함께 성립한다.
5. (차를 누르기) $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   0 &\le \overline{\int_R} f - \underline{\int_R} f \\
   &\le U(\mathbf{P}, f) - L(\mathbf{P}, f)
   \end{aligned}
   $$
   이다.
6. (상수함수) $f$가 값이 $k$인 상수함수이면 $f$는 적분가능하고 $\int_R f = k \operatorname{vol}(R)$이다.
7. (함수의 크기 비교) $f, g : R \to \mathbb{R}$가 유계이고 $R$의 모든 점 $p$에서 $f(p) \le g(p)$이면, 모든 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f) \le L(\mathbf{P}, g)$이고 $U(\mathbf{P}, f) \le U(\mathbf{P}, g)$이며, $\underline{\int_R} f \le \underline{\int_R} g$이고 $\overline{\int_R} f \le \overline{\int_R} g$이다.
8. (사이에 끼인 수) $f : R \to \mathbb{R}$가 적분가능하고 실수 $r$이 $R$의 모든 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f) \le r \le U(\mathbf{P}, f)$를 만족하면 $r = \int_R f$이다.
9. (적분가능성 판정)
   - (i) $f$가 적분가능한 것은 정확히 모든 양수 $\varepsilon$에 대하여 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$인 $R$의 분할 $\mathbf{P}$가 있을 때이다.
   - (ii) $f$가 적분가능한 것은 정확히 모든 양수 $\varepsilon$에 대하여 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$인 $R$의 분할 $\mathbf{P}$가 있을 때이다.
   - (iii) (세분해도 유지) 양수 $\varepsilon$과 분할 $\mathbf{P}$가 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$을 만족하면, $\mathbf{P}$의 모든 세분 $\mathbf{P}'$에서도 $U(\mathbf{P}', f) - L(\mathbf{P}', f) < \varepsilon$이다.
10. (값을 맞히는 판정) 실수 $r$에 대하여, 모든 양수 $\varepsilon$마다
    $$
    \begin{gathered}
    L(\mathbf{P}, f) \le r \le U(\mathbf{P}, f), \\
    U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon
    \end{gathered}
    $$
    을 만족하는 $R$의 분할 $\mathbf{P}$가 있으면, $f$는 적분가능하고 $\int_R f = r$이다. 여기서 $f$가 적분가능하다는 것은 가정하지 않는다.
11. (두 함수에 한 분할) $f, g : R \to \mathbb{R}$가 적분가능하면, 모든 양수 $\varepsilon$에 대하여 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$과 $U(\mathbf{P}, g) - L(\mathbf{P}, g) < \varepsilon$이 함께 성립하는 $R$의 분할 $\mathbf{P}$가 있다. 그런 분할의 모든 세분에서도 두 부등식이 함께 성립한다.
12. (더 큰 정의역의 함수) $R \subseteq S_1$, $R \subseteq S_2$이고 $h_1 : S_1 \to \mathbb{R}$, $h_2 : S_2 \to \mathbb{R}$가 $R$의 모든 점 $x$에서 $h_1(x) = h_2(x)$를 만족하면, $h_1$이 $R$에서 적분가능한 것은 정확히 $h_2$가 $R$에서 적분가능할 때이고, 그때 $\int_R h_1 = \int_R h_2$이다. $S = R$이면 $h|_R = h$이므로 위의 정의와 같다.
:::

:::english
Closed boxes in $\mathbb{R}^n$ and their volume $\operatorname{vol}$, partitions of a box, refinements and common refinements, functions on $R$ and their boundedness, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ with $m_\alpha$, $M_\alpha$, $\sup$, $\inf$ and restrictions $h|_R$ are as in the corresponding entries. Below, $n$ is a natural number and $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

**Sets of lower and upper sums.** For bounded $f : R \to \mathbb{R}$, the set of all real numbers $t$ for which "there is a partition $\mathbf{P}$ of $R$ with $t = L(\mathbf{P}, f)$" holds is written $\{L(\mathbf{P}, f) : \mathbf{P} \text{ a partition of } R\}$, and likewise $\{U(\mathbf{P}, f) : \mathbf{P} \text{ a partition of } R\}$.

**Lower and upper integrals.** For bounded $f : R \to \mathbb{R}$,
$$
\begin{aligned}
&\underline{\int_R} f = \sup\{L(\mathbf{P}, f) : \\
&\qquad \mathbf{P} \text{ a partition of } R\}, \\
&\overline{\int_R} f = \inf\{U(\mathbf{P}, f) : \\
&\qquad \mathbf{P} \text{ a partition of } R\}
\end{aligned}
$$
are called the **lower integral** and **upper integral** of $f$ over $R$ (both exist by (1) below). They are not defined if $f$ is not bounded.

**Riemann integral.** $f : R \to \mathbb{R}$ is **Riemann integrable** exactly when $f$ is bounded and $\underline{\int_R} f = \overline{\int_R} f$; we also say simply **integrable**. The common value is then called the **Riemann integral**, or simply the **integral**, of $f$ over $R$ and is written $\int_R f$. This symbol is not used when $f$ is not integrable. An unbounded function is not integrable. No symbol is introduced for the set of all integrable functions.

**Variable of integration.** $\int_R f$ is also written $\int_R f(x)\,dx$. The letter $x$ and $dx$ are names used only inside this symbol, and $x$ denotes a point of $\mathbb{R}^n$. Writing "$\int_R (\text{an expression in } x)\,dx$" with an expression defined at each point $x$ of $R$ means the integral of the function $R \to \mathbb{R}$ whose value at $x$ is that expression. Since the subscript $R$ of this symbol is a closed box in $\mathbb{R}^n$, it differs from the integral $\int_{I \times J} f$ over a rectangle with a product as subscript, from $\int_a^b f$ with real endpoints, and from $\int_{[a, b]} g$ and $\int_A f\,d\mu$ of the course on Lebesgue integration and measure theory.

**Larger domains.** Let $R \subseteq S \subseteq \mathbb{R}^n$ and $h : S \to \mathbb{R}$. $h$ is **Riemann integrable on $R$** (integrable on $R$) exactly when the restriction $h|_R : R \to \mathbb{R}$ is Riemann integrable, and then $\int_R h$ and $\int_R h(x)\,dx$ mean $\int_R h|_R$. Lower and upper sums and lower and upper integrals are likewise read as those of $h|_R$.

The following hold. In (1)–(5), (9) and (10), $f : R \to \mathbb{R}$ is bounded.

1. (Existence) The sets $\{L(\mathbf{P}, f) : \mathbf{P} \text{ a partition of } R\}$ and $\{U(\mathbf{P}, f) : \mathbf{P} \text{ a partition of } R\}$ are nonempty and bounded. Hence the lower and upper integrals exist.
2. (Between Darboux sums) For every partition $\mathbf{P}$ of $R$,
   $$
   \begin{aligned}
   L(\mathbf{P}, f) &\le \underline{\int_R} f \le \overline{\int_R} f \\
   &\le U(\mathbf{P}, f).
   \end{aligned}
   $$
   If $f$ is integrable, then $L(\mathbf{P}, f) \le \int_R f \le U(\mathbf{P}, f)$ for every partition.
3. (Bounding by the range of values) If real numbers $m$, $M$ satisfy $m \le f(p) \le M$ for every point $p$ of $R$, then
   $$
   \begin{aligned}
   m \operatorname{vol}(R) &\le \underline{\int_R} f \le \overline{\int_R} f \\
   &\le M \operatorname{vol}(R).
   \end{aligned}
   $$
   If $f$ is integrable, then $m \operatorname{vol}(R) \le \int_R f \le M \operatorname{vol}(R)$, and if a real number $\beta$ satisfies $|f(p)| \le \beta$ at every point, then $\bigl|\int_R f\bigr| \le \beta \operatorname{vol}(R)$.
4. (Nearby partitions) For every positive $\varepsilon$ there are a partition $\mathbf{P}_1$ of $R$ with $\underline{\int_R} f - \varepsilon < L(\mathbf{P}_1, f)$ and a partition $\mathbf{P}_2$ of $R$ with $U(\mathbf{P}_2, f) < \overline{\int_R} f + \varepsilon$. Moreover, for every common refinement $\mathbf{S}$ of $\mathbf{P}_1$ and $\mathbf{P}_2$ the two inequalities $\underline{\int_R} f - \varepsilon < L(\mathbf{S}, f)$ and $U(\mathbf{S}, f) < \overline{\int_R} f + \varepsilon$ hold together.
5. (Bounding the difference) For every partition $\mathbf{P}$ of $R$,
   $$
   \begin{aligned}
   0 &\le \overline{\int_R} f - \underline{\int_R} f \\
   &\le U(\mathbf{P}, f) - L(\mathbf{P}, f).
   \end{aligned}
   $$
6. (Constant functions) If $f$ is the constant function with value $k$, then $f$ is integrable and $\int_R f = k \operatorname{vol}(R)$.
7. (Comparing functions) If $f, g : R \to \mathbb{R}$ are bounded and $f(p) \le g(p)$ at every point $p$ of $R$, then $L(\mathbf{P}, f) \le L(\mathbf{P}, g)$ and $U(\mathbf{P}, f) \le U(\mathbf{P}, g)$ for every partition $\mathbf{P}$, and $\underline{\int_R} f \le \underline{\int_R} g$, $\overline{\int_R} f \le \overline{\int_R} g$.
8. (A number squeezed in between) If $f : R \to \mathbb{R}$ is integrable and a real number $r$ satisfies $L(\mathbf{P}, f) \le r \le U(\mathbf{P}, f)$ for every partition $\mathbf{P}$ of $R$, then $r = \int_R f$.
9. (Integrability criterion)
   - (i) $f$ is integrable exactly when for every positive $\varepsilon$ there is a partition $\mathbf{P}$ of $R$ with $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$.
   - (ii) $f$ is integrable exactly when for every positive $\varepsilon$ there is a partition $\mathbf{P}$ of $R$ with $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$.
   - (iii) (Preserved under refinement) If a positive $\varepsilon$ and a partition $\mathbf{P}$ satisfy $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$, then $U(\mathbf{P}', f) - L(\mathbf{P}', f) < \varepsilon$ for every refinement $\mathbf{P}'$ of $\mathbf{P}$.
10. (A criterion that also identifies the value) If a real number $r$ is such that for every positive $\varepsilon$ there is a partition $\mathbf{P}$ of $R$ with
    $$
    \begin{gathered}
    L(\mathbf{P}, f) \le r \le U(\mathbf{P}, f), \\
    U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon,
    \end{gathered}
    $$
    then $f$ is integrable and $\int_R f = r$. Here integrability of $f$ is not assumed.
11. (One partition for two functions) If $f, g : R \to \mathbb{R}$ are integrable, then for every positive $\varepsilon$ there is a partition $\mathbf{P}$ of $R$ for which $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$ and $U(\mathbf{P}, g) - L(\mathbf{P}, g) < \varepsilon$ hold together, and both inequalities hold for every refinement of such a partition.
12. (Functions on larger domains) If $R \subseteq S_1$, $R \subseteq S_2$ and $h_1 : S_1 \to \mathbb{R}$, $h_2 : S_2 \to \mathbb{R}$ satisfy $h_1(x) = h_2(x)$ at every point $x$ of $R$, then $h_1$ is integrable on $R$ exactly when $h_2$ is, and then $\int_R h_1 = \int_R h_2$. If $S = R$, then $h|_R = h$, so this agrees with the definition above.
:::

## 직관

하합은 그래프 아래를 안쪽에서, 상합은 바깥쪽에서 어림합니다. 분할을 바꾸어 가며 안쪽 어림을 가장 크게 하려 한 한계가 하적분이고, 바깥쪽 어림을 가장 작게 하려 한 한계가 상적분입니다. 둘이 만나면 그 수를 적분이라 합니다. 1차원과 직사각형에서 한 것과 같은 정의이고, 바뀐 것은 작은 상자를 첨수 열로 부르는 것뿐입니다.

(9)의 판정은 "어떤 분할에서 바깥쪽 어림과 안쪽 어림의 차가 얼마든지 작아질 수 있다"는 것이 적분가능과 같다는 말입니다. 하적분과 상적분을 직접 구하지 않아도 분할 하나씩을 찾으면 되므로, 적분가능성을 보일 때 이 판정을 씁니다. (10)은 거기에 더해 어림 사이에 늘 있는 수가 적분값이라는 것을 함께 줍니다.

## 증명

:::idea
(1)과 (2)는 [[refinement-and-darboux-sums-on-a-box|세분과 상자 위의 다르부 합]]의 (2), 곧 아무 두 분할에서 한쪽의 하합이 다른 쪽의 상합 이하라는 것을 집합의 상한·하한에 쓴 것이다. (9)–(11)은 (4)의 공통 세분과 (5)의 부등식에서 나온다.
:::

:::hint
(2)의 가운데 부등식: 하합의 집합의 모든 원소가 상합의 집합의 모든 원소 이하이다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (5)를 쓴다.
:::

:::hint
(9)의 (i)의 첫 방향: (4)를 $\varepsilon/2$에 쓴 공통 세분에서 상합과 하합이 모두 적분값에 $\varepsilon/2$보다 가깝다.
:::

:::proof
"다르부 ($n$)", "세분 다르부 ($n$)", "세분 ($n$)", "상자 분할 ($n$)", "합 ($n$)"은 각각 [[darboux-sums-on-a-box]], [[refinement-and-darboux-sums-on-a-box]], [[refinement-of-a-box-partition]], [[partition-of-a-box]], [[sum-over-a-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호, (K…)는 [[real-number-arithmetic]]의 진술이다. 하합의 집합을 $\mathcal{L}_f$, 상합의 집합을 $\mathcal{U}_f$로 줄여 쓰고, 하적분과 상적분을 $\underline{T}$, $\overline{T}$로 줄여 쓴다. 상한과 하한의 정의는 [[upper-bound-and-supremum]]의 것이다.

**1의 증명.** 상자 분할 (6)에 의해 가장 간단한 분할이 $R$의 분할이므로 $\mathcal{L}_f$와 $\mathcal{U}_f$는 공집합이 아니다. 다르부 (1)의 (i)을 $D = R$에 쓰면 $m = \inf f(R)$, $M = \sup f(R)$가 있고 모든 점에서 $m \le f(p) \le M$이다. 다르부 (4)에 의해 모든 분할에서 $m \operatorname{vol}(R) \le L(\mathbf{P}, f) \le U(\mathbf{P}, f) \le M \operatorname{vol}(R)$이므로, $m \operatorname{vol}(R)$과 $M \operatorname{vol}(R)$은 두 집합의 하계와 상계이다. [[least-upper-bound-property]]의 (U)에 의해 $\sup \mathcal{L}_f$가 있고, [[infimum-exists]]의 (4)에 의해 $\inf \mathcal{U}_f$가 있다.

**2의 증명.** 세분 다르부 (2)에 의해 $\mathcal{L}_f$의 모든 원소는 $\mathcal{U}_f$의 모든 원소 이하이다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (5)에 의해 $\sup \mathcal{L}_f \le \inf \mathcal{U}_f$이다. $L(\mathbf{P}, f) \in \mathcal{L}_f$이므로 $L(\mathbf{P}, f) \le \sup \mathcal{L}_f$이고, $U(\mathbf{P}, f) \in \mathcal{U}_f$이므로 $\inf \mathcal{U}_f \le U(\mathbf{P}, f)$이다. 순서 (1)의 (v)로 이으면 사슬이 나온다. $f$가 적분가능하면 $\int_R f$는 하적분이자 상적분이므로 둘째 문장이 나온다.

**3의 증명.** 다르부 (4)에 의해 모든 분할에서 $m \operatorname{vol}(R) \le L(\mathbf{P}, f)$이고 $U(\mathbf{P}, f) \le M \operatorname{vol}(R)$이다. 그래서 $M \operatorname{vol}(R)$은 $\mathcal{L}_f$의 상계이므로(모든 하합은 그 분할의 상합 이하이다) 상한의 정의에 의해 $\underline{T} \le M \operatorname{vol}(R)$이고, 같은 방식으로 $m \operatorname{vol}(R)$은 $\mathcal{U}_f$의 하계이므로 $m \operatorname{vol}(R) \le \overline{T}$이다. 가장 간단한 분할 $\mathbf{P}_0$에서 (2)에 의해 $m \operatorname{vol}(R) \le L(\mathbf{P}_0, f) \le \underline{T}$이고 $\overline{T} \le U(\mathbf{P}_0, f) \le M \operatorname{vol}(R)$이다. 이것과 (2)의 가운데 부등식을 이으면 첫 사슬이 나온다. $f$가 적분가능하면 적분은 하적분이자 상적분이므로 둘째 문장의 앞 부분이 나온다. 모든 점에서 $|f(p)| \le \beta$이면 [[absolute-value]]의 (7)에 의해 $-\beta \le f(p) \le \beta$이므로, 방금 보인 것을 $m = -\beta$, $M = \beta$에 쓰면 (K9)에 의해 $-(\beta \operatorname{vol}(R)) \le \int_R f \le \beta \operatorname{vol}(R)$이고, 같은 (7)에 의해 $\bigl|\int_R f\bigr| \le \beta \operatorname{vol}(R)$이다.

**4의 증명.** [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (6)에 의해 $\underline{T} - \varepsilon < t$인 $t \in \mathcal{L}_f$가 있고, $\mathcal{L}_f$의 정의에 의해 $t = L(\mathbf{P}_1, f)$인 분할 $\mathbf{P}_1$이 있다. 같은 (6)의 하한 쪽에 의해 $U(\mathbf{P}_2, f) < \overline{T} + \varepsilon$인 분할 $\mathbf{P}_2$가 있다. $\mathbf{S}$가 공통 세분이면 세분 다르부 (1)의 (ii)에 의해 $L(\mathbf{P}_1, f) \le L(\mathbf{S}, f)$이고 $U(\mathbf{S}, f) \le U(\mathbf{P}_2, f)$이므로, 순서 (1)의 (v)에 의해 두 부등식이 $\mathbf{S}$에서 성립한다. 세분 (2)에 의해 공통 세분이 하나 있다.

**5의 증명.** (2)의 가운데 부등식과 순서 (3)의 (i)에 의해 $0 \le \overline{T} - \underline{T}$이다. (2)에 의해 $\overline{T} \le U(\mathbf{P}, f)$이고 $L(\mathbf{P}, f) \le \underline{T}$이므로, 순서 (3)의 (iii)과 (2)의 (iii)에 의해 둘째 부등식이 나온다.

**6의 증명.** 상수함수 $f$는 $f(R) = \{k\}$이므로 $k$를 상계이자 하계로 가져 유계이다. 다르부 (6)에 의해 모든 분할에서 $L(\mathbf{P}, f) = U(\mathbf{P}, f) = k \operatorname{vol}(R)$이므로 $\mathcal{L}_f = \mathcal{U}_f = \{k \operatorname{vol}(R)\}$이고, [[upper-bound-and-supremum]]의 (2)에 의해 $\underline{T} = \overline{T} = k \operatorname{vol}(R)$이다.

**7의 증명.** 분할의 $\alpha$번째 작은 상자 $R_\alpha$를 $D$로 두고 다르부 (2)의 (iii)을 쓰면 $m_\alpha(f) \le m_\alpha(g)$이고 $M_\alpha(f) \le M_\alpha(g)$이다. 상자 분할 (2)에 의해 $0 < \operatorname{vol}(R_\alpha)$이므로 순서 (4)의 (iii)에 의해 항마다 부등식이 성립하고, 합 (4)의 (ii)에 의해 $L(\mathbf{P}, f) \le L(\mathbf{P}, g)$이다. $U$도 같다. 이어서 모든 분할에서 (2)에 의해 $L(\mathbf{P}, f) \le L(\mathbf{P}, g) \le \underline{\int_R} g$이므로 $\underline{\int_R} g$는 $\mathcal{L}_f$의 상계이고, 상한의 정의에 의해 $\underline{\int_R} f \le \underline{\int_R} g$이다. 또 $\overline{\int_R} f \le U(\mathbf{P}, f) \le U(\mathbf{P}, g)$이므로 $\overline{\int_R} f$는 $\mathcal{U}_g$의 하계이고, 하한의 정의에 의해 $\overline{\int_R} f \le \overline{\int_R} g$이다.

**8의 증명.** $r$은 $\mathcal{L}_f$의 상계이므로 $\underline{T} \le r$이고, $\mathcal{U}_f$의 하계이므로 $r \le \overline{T}$이다. $f$가 적분가능하므로 양 끝이 $\int_R f$이고, 순서 (1)의 (ii)에 의해 $r = \int_R f$이다.

**9의 증명.** (i)의 첫 방향: $f$가 적분가능하면 $\underline{T} = \overline{T}$이고 이 수를 $T$라 하자. 양수 $\varepsilon$이 주어지면 순서 (8)에 의해 $\varepsilon/2$는 양수이다. (4)를 $\varepsilon/2$에 쓰면 $T - \varepsilon/2 < L(\mathbf{S}, f)$와 $U(\mathbf{S}, f) < T + \varepsilon/2$가 함께 성립하는 분할 $\mathbf{S}$가 있다. 순서 (3)의 (iii)과 (2)의 (iv)에 의해 $U(\mathbf{S}, f) - L(\mathbf{S}, f) < (T + \varepsilon/2) - (T - \varepsilon/2) = \varepsilon$이다(실수의 계산).

(i)의 둘째 방향: 모든 양수 $\varepsilon$에 대하여 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$인 분할이 있으면, (5)에 의해 $0 \le \overline{T} - \underline{T} < \varepsilon$이므로 모든 양수 $\varepsilon$에서 $\overline{T} - \underline{T} \le \varepsilon$이다. 순서 (9)에 의해 $\overline{T} - \underline{T} = 0$이고, (K12)의 (v)에 의해 $\overline{T} = \underline{T}$이다. $f$는 유계이므로 적분가능하다.

(ii): $U - L < \varepsilon$이면 $U - L \le \varepsilon$이므로 (i)의 첫 방향에서 "$\le \varepsilon$"인 분할이 나온다. 거꾸로 모든 양수 $\varepsilon$에 대하여 "$\le \varepsilon$"인 분할이 있으면, 양수 $\varepsilon$마다 순서 (8)에 의해 $0 < \varepsilon/2 < \varepsilon$이고 $\varepsilon/2$에 대한 분할은 $U - L \le \varepsilon/2 < \varepsilon$을 만족하므로(순서 (1)의 (v)) (i)의 둘째 방향에 의해 $f$는 적분가능하다.

(iii): 세분 다르부 (3)에 의해 $U(\mathbf{P}', f) - L(\mathbf{P}', f) \le U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$이고, 순서 (1)의 (v)에 의해 결론이 나온다.

**10의 증명.** 가정에 의해 모든 양수 $\varepsilon$마다 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$인 분할이 있으므로 (9)의 (ii)에 의해 $f$는 적분가능하다. $T = \int_R f$라 하자. 양수 $\varepsilon$이 주어지면 가정의 분할 $\mathbf{P}$에서 $L(\mathbf{P}, f) \le r \le U(\mathbf{P}, f)$이고, (2)에 의해 $L(\mathbf{P}, f) \le T \le U(\mathbf{P}, f)$이다. 순서 (3)의 (iii)과 (2)의 (iii)에 의해 $r - T \le U(\mathbf{P}, f) - L(\mathbf{P}, f)$이고 $T - r \le U(\mathbf{P}, f) - L(\mathbf{P}, f)$이다. (K12)의 (iv)와 (K9)에 의해 $T - r = -(r - T)$이므로 [[absolute-value]]의 (7)에 의해 $|r - T| \le U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$이다. 모든 양수 $\varepsilon$에서 이러하므로 순서 (9)에 의해 $|r - T| \le 0$이고, [[absolute-value]]의 (2)와 순서 (1)의 (ii)에 의해 $|r - T| = 0$, 곧 $r = T$이다((K12)의 (v)).

**11의 증명.** (9)의 (i)의 첫 방향을 $f$와 $g$에 각각 쓰면 $U(\mathbf{P}_1, f) - L(\mathbf{P}_1, f) < \varepsilon$인 분할 $\mathbf{P}_1$과 $U(\mathbf{P}_2, g) - L(\mathbf{P}_2, g) < \varepsilon$인 분할 $\mathbf{P}_2$가 있다. 세분 (2)에 의해 둘의 공통 세분 $\mathbf{P}$가 있고, (9)의 (iii)을 두 번 쓰면 두 부등식이 $\mathbf{P}$에서 성립한다. $\mathbf{P}$의 세분은 세분 (1)(추이)에 의해 $\mathbf{P}_1$과 $\mathbf{P}_2$의 세분이므로 같은 (iii)으로 다시 성립한다.

**12의 증명.** $R$의 모든 점에서 $h_1|_R$과 $h_2|_R$의 값이 같으므로 두 제한은 같은 함수 $R \to \mathbb{R}$이다([[function]]). 정의에 의해 둘 다 그 함수의 적분가능성과 적분을 말한다. $S = R$이면 제한의 정의에 의해 $h|_R = h$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 의 상자 위의 일차식의 적분]
$\mathbb{R}^3$에서 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 상자 $R$ 위의 $f(x) = x_1 + x_2 + x_3$을 $m$등분 균등 분할 $\mathbf{P}$로 봅시다. $(i, j, k)$번째 작은 상자에서 좌표마다 $\tfrac{i - 1}{m} \le x_1 \le \tfrac{i}{m}$ 등이므로, 그 위의 하한은 $\tfrac{(i - 1) + (j - 1) + (k - 1)}{m}$이고 상한은 $\tfrac{i + j + k}{m}$입니다(꼭짓점에서 그 값이 나옵니다). 그래서 $M_\alpha - m_\alpha = \tfrac{3}{m}$이고, 작은 상자의 부피의 합이 $1$이므로 $U(\mathbf{P}, f) - L(\mathbf{P}, f) = \tfrac{3}{m}$입니다. 합의 선형성과 [[partition-of-a-box|상자의 분할]]의 (1)의 (iii)으로 첨수 열 위의 합을 좌표마다 나누고 $\sum_{i=1}^{m} i = \tfrac{m(m + 1)}{2}$([[sum-of-integers-and-squares]]의 (1))를 쓰면
$$
\begin{aligned}
U(\mathbf{P}, f) &= \frac{1}{m^3} \cdot \frac{1}{m} \cdot 3 m^2 \\
&\qquad \cdot \frac{m(m + 1)}{2} \\
&= \frac{3}{2} + \frac{3}{2m}
\end{aligned}
$$
이고 $L(\mathbf{P}, f) = \tfrac{3}{2} - \tfrac{3}{2m}$입니다. 모든 $m$에서 $L \le \tfrac{3}{2} \le U$이고 $U - L = \tfrac{3}{m}$은 $m$을 크게 하면 얼마든지 작아지므로, (10)에 의해 $f$는 적분가능하고 $\int_R f = \tfrac{3}{2}$입니다.
:::

:::counterexample[첫째 좌표가 유리수인 점의 지시함수]
같은 상자 $R$ 위에서 첫째 좌표가 유리수인 점에서 $1$, 무리수인 점에서 $0$인 함수 $f$를 봅시다. 어떤 분할의 작은 상자 $R_\alpha$도 첫째 변이 $t_{1,\alpha(1)-1} < t_{1,\alpha(1)}$인 두 수 사이이므로, 그 사이의 유리수 $r$([[rationals-are-dense]]의 (2))와 무리수 $z$([[dirichlet-function|디리클레 함수]]의 (1))가 있습니다. $R_\alpha$의 한 점의 첫째 좌표만 $r$로, 또 $z$로 바꾼 두 점은 다시 $R_\alpha$에 들고 값이 $1$과 $0$입니다. 그래서 모든 작은 상자에서 $m_\alpha = 0$, $M_\alpha = 1$이고, 모든 분할에서 $L(\mathbf{P}, f) = 0$, $U(\mathbf{P}, f) = 1$입니다. 하적분은 $0$, 상적분은 $1$이고 $f$는 유계이지만 적분가능하지 않습니다.
:::

## 확인 질문

:::check[비퇴화 닫힌 상자 $R$의 부피가 $5$이고 $f$가 $R$의 모든 점에서 $-1 \le f(x) \le 2$이면 하적분과 상적분은 어느 범위에 있는가?]
(3)에 의해 $-5 \le \underline{\int_R} f \le \overline{\int_R} f \le 10$입니다. $f$가 적분가능하면 적분도 이 범위에 있습니다.
:::

:::check[어떤 분할 $\mathbf{P}$에서 $U(\mathbf{P}, f) - L(\mathbf{P}, f) = 0$이면 $f$는 적분가능한가?]
그렇습니다. (5)에 의해 $0 \le \overline{\int_R} f - \underline{\int_R} f \le 0$이므로 하적분과 상적분이 같습니다. 이때 $\int_R f = L(\mathbf{P}, f)$입니다((2)에 의해 $L(\mathbf{P}, f) \le \int_R f \le U(\mathbf{P}, f) = L(\mathbf{P}, f)$).
:::
