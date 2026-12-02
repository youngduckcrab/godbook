---
title: 직사각형 위의 푸비니 정리
title_en: Fubini's Theorem on a Rectangle
aliases: [푸비니 정리, 이중적분의 푸비니 정리, 반복 적분, 반복적분, 적분 순서 바꾸기, Fubini's theorem, Fubini theorem on a rectangle, iterated integral]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 유계함수 f 에 대하여, x 마다 y 쪽 단면의 하적분과 상적분으로 만든 두 함수의 하합·상합은 f 의 하합과 상합 사이에 놓인다. 그래서 f 가 적분가능하면 두 함수는 적분가능하고 적분이 f 의 적분과 같으며, 단면이 모두 적분가능하면 반복 적분이 f 의 적분과 같다. 두 변수의 역할을 바꾼 꼴도 성립하고, 연속함수에서는 두 순서의 반복 적분이 같다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, interval, real-valued-function, bounded-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, lower-and-upper-integrals, riemann-integral, continuous-function-on-a-rectangle, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle, continuous-functions-on-a-rectangle-are-integrable, continuity-of-parameter-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, 단면 기호 f_x, f^y 와 Theorem 10.2.2 (Fubini version A) (p.104), Theorem 10.2.2 의 증명 (p.105–106), Theorem 10.2.3 (Fubini version B)와 그 뒤 문단 (p.106); 10.2.1소절 Exercises, Exercise 10.2.2, Exercise 10.2.3, Exercise 10.2.5 (p.107)"
    checked: original
    note: "(2)는 출처 Theorem 10.2.2(Fubini version A, p.104: R × S ⊂ ℝⁿ × ℝᵐ 위의 적분가능한 f 에 대해 g(x) = ∫̲_S f_x, h(x) = ∫̄_S f_x 는 R 위에서 적분가능하고 ∫_R g = ∫_R h = ∫_{R×S} f)의 n = m = 1 판이고, (4)의 (ii)는 Theorem 10.2.3(version B, p.106)의 같은 판이다. 출처는 단면을 f_x(y) := f(x, y), f^y(x) := f(x, y) 로 쓰지만(p.104), 이 항목은 아래첨자 x 를 쓰지 않고 u_x, w_y 를 이 항목 안의 이름으로 둔다. 출처의 증명(p.105)은 m_{i,j} 를 작은 직사각형 위의 하한, m_j(x) 를 y ∈ R′_j 위의 f_x 의 하한으로 두고 x ∈ R_i 이면 m_{i,j} ≤ m_j(x) 라는 것에서 Σ_j m_{i,j}V(R′_j) ≤ L(P′, f_x) ≤ g(x) 를 얻은 뒤, x 에 대한 하한을 잡아 L((P, P′), f) ≤ L(P, g) 로 가고, 상합 쪽 U((P, P′), f) ≥ U(P, h) 는 Exercise 10.2.2 로 남긴다. 이 항목의 (1)은 그 두 부등식을 f 가 적분가능하다는 가정 없이 진술하고, 상합 쪽도 증명한다. 부등식 m_{i,j} ≤ m_j(x) 는 darboux-sums-on-a-rectangle 의 (4)로, Σ_j m_j(x)Δy_j = L(Q, u_x) 는 같은 항목의 (10)으로 인용한다. Theorem 10.2.2 의 증명(p.105)은 g 와 h 가 유계라는 것을 적지 않고 그 다르부 합을 쓴다. 이 항목은 |f| ≤ β 에서 |g_L|, |g_U| ≤ β(d − c) 를 얻어 둔다. 출처는 L((P, P′), f) ≤ L(P, g) ≤ U(P, g) ≤ U(P, h) ≤ U((P, P′), f) 에서 U(P, g) − L(P, g) 를 작게 만들어 적분가능성을 얻고, 이 항목은 (1)의 하적분·상적분의 부등식 사슬에서 바로 등식을 얻는다. 출처는 version B 의 증명을 Exercise 10.2.3('Easy', p.107)으로 남기고, 이 항목은 (4)를 다르부 합의 다른 순서의 꼴(darboux-sums-on-a-rectangle 의 (5), (10)의 둘째 문장)로 증명한다. (5)는 Theorem 10.2.3 뒤 문단(p.106)의 'f_x 와 f^y 가 적분가능하면, 예컨대 f 가 연속이면, 두 순서의 반복 적분이 같다'를 진술로 올린 것이고, 연속함수의 단면이 적분가능하다는 것은 continuity-of-parameter-integral 의 (2)로 보인다. 출처의 Theorem 10.2.2 증명 가운데의 L((P, P′), f) ≤ Σ_{j=1}^N (inf_{x∈R_j} g(x))V(R_j) = L(P, g) 는 바로 앞 줄의 첨자 i 를 j 로 바꿔 쓴 것이다(그림 p.105). 예시 '$[0, 1] \\times [0, 2]$ 위의 $xy^2$'의 함수는 출처 Exercise 10.2.5(p.107: 연속인 g, h 에 대해 f(x, y) = g(x)h(y) 이면 ∫_R f = (∫_a^b g)(∫_c^d h))의 꼴이다. 이름 'Fubini' 는 출처 Theorem 10.2.2 의 각주(p.104)가 이탈리아 수학자 Guido Fubini(1879–1943)의 이름이라고 적는다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 반복 적분의 정의, trench_real_analysis.tex:33058–33083; Theorem 7.2.1 과 그 증명, trench_real_analysis.tex:33119–33230; Corollary 7.2.2, trench_real_analysis.tex:33250–33259; 연습문제 7.2.9, 7.2.10, trench_real_analysis.tex:34167–34200; 7.1절 연습문제 7.1.3, 7.1.30, trench_real_analysis.tex:32767–32808, 32995–33018"
    checked: original
    note: "Trench 의 Theorem 7.2.1 은 f 가 R = [a, b] × [c, d] 위에서 적분가능하고 모든 y 에서 F(y) = ∫_a^b f(x, y) dx 가 있으면 F 가 [c, d] 위에서 적분가능하고 ∫_c^d F(y) dy = ∫_R f 라는 정리로, 이 항목의 (4)의 (iii)과 같다. Trench 는 이 정리에 사람 이름을 붙이지 않는다(검색어 'Fubini' 0건). 증명은 F 의 리만 합 σ 가 f 의 하합과 상합 사이에 있다는 것과, 하합·상합이 리만 합의 하한·상한이라는 Theorem 3.1.4 를 쓰고, 값은 리만 합의 극한(‖P₂‖ < δ)으로 얻는다. 이 항목은 리만 합을 쓰지 않는다. 그 증명의 F(η_j) = Σ_{i=1}^r ∫^x_{x_{i−1}} f(x, η_j) dx 는 위끝이 x_i 여야 한다(trench:33151). Corollary 7.2.2(두 순서의 반복 적분이 같다, f 가 연속이면 가정이 성립한다)는 이 항목의 (5)와 같다. 반복 적분을 Trench 는 ∫_c^d dy ∫_a^b f(x, y) dx 로도 쓰는데(trench:33066–33068), 이 항목은 그 꼴을 쓰지 않는다. 연습문제 7.2.9 는 유계인 f 에 대해 ∫̲_R f ≤ ∫̲_a^b(∫̲_c^d f(x, y) dy) dx 와 ∫̄_R f ≥ ∫̄_a^b(∫̄_c^d f(x, y) dy) dx 를 묻고, 연습문제 7.2.10 은 그것으로 Theorem 7.2.1 의 일반화(적분가능한 f 에 대해 두 단면 적분이 적분가능하고 적분이 같다)를 보이라고 묻는다. 이 항목의 (1)의 하적분 사슬과 (2)가 이 두 연습문제의 내용이다. 연습문제 7.2.10 의 진술은 x 의 함수인 상적분을 ∫̄_a^b f(x, y) dy 로 적는다(위끝이 d 여야 한다). 예시 '$[0, 1] \\times [0, 2]$ 위의 $xy^2$'의 함수는 7.1절 연습문제 7.1.30 c)(∫_a^b f 와 ∫_c^d g 가 있으면 ∫_R f(x)g(y) d(x, y) 가 두 적분의 곱이다. 연습문제 7.1.3 은 그 '증명'을 리만 합으로 적고 비판하라고 묻는다)의 꼴이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 값 exp(1) − 2 와 반례의 하적분·상적분을 다시 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$I \times J$의 분할과 그 점은 [[partition-of-a-rectangle]]의 것이고, $I \times J$ 위의 함수와 그 유계, 직사각형 위의 다르부 합 $L(P, Q, f)$, $U(P, Q, f)$는 [[darboux-sums-on-a-rectangle]]의 것이며, 하적분·상적분과 적분 $\int_{I \times J} f$는 [[riemann-integral-on-a-rectangle]]의 것이다. 한 변수의 다르부 합 $L(P, g)$, $U(P, g)$, 하적분 $\underline{\int_a^b} g$, 상적분 $\overline{\int_a^b} g$, 리만 적분과 적분 변수를 쓴 적분은 [[darboux-sums]], [[lower-and-upper-integrals]], [[riemann-integral]]의 것이다. 닫힌 직사각형 위의 연속함수는 [[continuous-function-on-a-rectangle]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $f : I \times J \to \mathbb{R}$는 유계이다.

**단면과 그 하적분·상적분.** $x \in I$마다 $y$에서의 값이 $f(x, y)$인 함수 $J \to \mathbb{R}$를 $u_x$로, $y \in J$마다 $x$에서의 값이 $f(x, y)$인 함수 $I \to \mathbb{R}$를 $w_y$로 쓴다. 두 함수는 유계이다([[darboux-sums-on-a-rectangle]]의 (10)). 그래서
$$
\begin{gathered}
g_{\mathrm{L}}(x) = \underline{\int_c^d} u_x, \quad g_{\mathrm{U}}(x) = \overline{\int_c^d} u_x, \\
k_{\mathrm{L}}(y) = \underline{\int_a^b} w_y, \quad k_{\mathrm{U}}(y) = \overline{\int_a^b} w_y
\end{gathered}
$$
로 정한 함수 $g_{\mathrm{L}}, g_{\mathrm{U}} : I \to \mathbb{R}$와 $k_{\mathrm{L}}, k_{\mathrm{U}} : J \to \mathbb{R}$가 있다. $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$는 이 항목 안에서만 쓰는 이름이다.

**반복 적분.** 모든 $x \in I$에서 $u_x$가 리만 적분가능하면 [[riemann-integral]]의 적분 변수의 약속에 의해 $x$에서의 값이 $\int_c^d f(x, y)\,dy$인 함수 $I \to \mathbb{R}$가 정해지고, 이 함수가 리만 적분가능할 때 그 적분을
$$
\int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx
$$
로 쓴다. 모든 $y \in J$에서 $w_y$가 리만 적분가능할 때의 $\int_c^d \bigl( \int_a^b f(x, y)\,dx \bigr)\,dy$도 같은 뜻이다. 이것들을 $f$의 **반복 적분**(iterated integral)이라 한다. 괄호는 빼지 않는다. 어떤 $x$에서 $u_x$가 적분가능하지 않으면 $\int_a^b \bigl( \int_c^d f(x, y)\,dy \bigr)\,dx$를 정의하지 않는다.

1. (부등식) $g_{\mathrm{L}}$, $g_{\mathrm{U}}$는 유계이고 $I$의 모든 $x$에서 $g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x)$이며, $I \times J$의 모든 분할 $(P, Q)$에서
   $$
   \begin{aligned}
   L(P, Q, f) &\le L(P, g_{\mathrm{L}}), \\
   U(P, g_{\mathrm{U}}) &\le U(P, Q, f)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \underline{\int_{I \times J}} f &\le \underline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{L}} \\
   &\le \overline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_{I \times J}} f
   \end{aligned}
   $$
   이고 $\underline{\int_a^b} g_{\mathrm{L}} \le \underline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_a^b} g_{\mathrm{U}}$이다.
2. (적분가능한 함수: 첫째 순서) $f$가 리만 적분가능하면 $g_{\mathrm{L}}$과 $g_{\mathrm{U}}$는 리만 적분가능하고
   $$
   \int_a^b g_{\mathrm{L}} = \int_a^b g_{\mathrm{U}} = \int_{I \times J} f
   $$
   이다.
3. (단면이 적분가능할 때: 첫째 순서) $f$가 리만 적분가능하고 모든 $x \in I$에서 $u_x$가 리만 적분가능하면, $x$에서의 값이 $\int_c^d f(x, y)\,dy$인 함수는 $g_{\mathrm{L}}$과 같고, 리만 적분가능하며
   $$
   \int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx = \int_{I \times J} f
   $$
   이다.
4. (둘째 순서)
   - (i) $k_{\mathrm{L}}$, $k_{\mathrm{U}}$는 유계이고 $J$의 모든 $y$에서 $k_{\mathrm{L}}(y) \le k_{\mathrm{U}}(y)$이며, $I \times J$의 모든 분할 $(P, Q)$에서 $L(P, Q, f) \le L(Q, k_{\mathrm{L}})$이고 $U(Q, k_{\mathrm{U}}) \le U(P, Q, f)$이다. 따라서 (1)의 두 사슬에서 $a$, $b$를 $c$, $d$로, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$를 $k_{\mathrm{L}}$, $k_{\mathrm{U}}$로 바꾼 부등식이 성립한다.
   - (ii) $f$가 리만 적분가능하면 $k_{\mathrm{L}}$과 $k_{\mathrm{U}}$는 리만 적분가능하고 $\int_c^d k_{\mathrm{L}} = \int_c^d k_{\mathrm{U}} = \int_{I \times J} f$이다.
   - (iii) $f$가 리만 적분가능하고 모든 $y \in J$에서 $w_y$가 리만 적분가능하면, $y$에서의 값이 $\int_a^b f(x, y)\,dx$인 함수는 $k_{\mathrm{L}}$과 같고, 리만 적분가능하며 $\int_c^d \bigl( \int_a^b f(x, y)\,dx \bigr)\,dy = \int_{I \times J} f$이다.
5. (두 순서가 같다) $f$가 리만 적분가능하고 모든 $x \in I$에서 $u_x$가, 모든 $y \in J$에서 $w_y$가 리만 적분가능하면
   $$
   \begin{aligned}
   \int_{I \times J} f &= \int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx \\
   &= \int_c^d \Bigl( \int_a^b f(x, y)\,dx \Bigr)\,dy
   \end{aligned}
   $$
   이다. 특히 $F : I \times J \to \mathbb{R}$가 연속함수이면 $F$는 이 가정을 만족하므로 $\int_{I \times J} F = \int_a^b \bigl( \int_c^d F(x, y)\,dy \bigr)\,dx = \int_c^d \bigl( \int_a^b F(x, y)\,dx \bigr)\,dy$이다.
:::

:::english
Partitions of $I \times J$ and their points are those of the entry on partitions of a rectangle; functions on $I \times J$, their boundedness and the Darboux sums $L(P, Q, f)$, $U(P, Q, f)$ on a rectangle are those of the entry on Darboux sums on a rectangle; and the lower and upper integrals and the integral $\int_{I \times J} f$ are those of the entry on the Riemann integral on a rectangle. One-variable Darboux sums $L(P, g)$, $U(P, g)$, lower integrals $\underline{\int_a^b} g$, upper integrals $\overline{\int_a^b} g$, the Riemann integral and integrals written with a variable of integration are those of the entries on Darboux sums, lower and upper integrals and the Riemann integral. Continuous functions on a closed rectangle are those of the entry on them. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $f : I \times J \to \mathbb{R}$ is bounded.

**Sections and their lower and upper integrals.** For $x \in I$ write $u_x$ for the function $J \to \mathbb{R}$ whose value at $y$ is $f(x, y)$, and for $y \in J$ write $w_y$ for the function $I \to \mathbb{R}$ whose value at $x$ is $f(x, y)$. These functions are bounded ((10) of the entry on Darboux sums on a rectangle). So there are functions $g_{\mathrm{L}}, g_{\mathrm{U}} : I \to \mathbb{R}$ and $k_{\mathrm{L}}, k_{\mathrm{U}} : J \to \mathbb{R}$ defined by
$$
\begin{gathered}
g_{\mathrm{L}}(x) = \underline{\int_c^d} u_x, \quad g_{\mathrm{U}}(x) = \overline{\int_c^d} u_x, \\
k_{\mathrm{L}}(y) = \underline{\int_a^b} w_y, \quad k_{\mathrm{U}}(y) = \overline{\int_a^b} w_y.
\end{gathered}
$$
The names $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$ are used only in this entry.

**Iterated integrals.** If $u_x$ is Riemann integrable for every $x \in I$, the convention on variables of integration in the entry on the Riemann integral determines the function $I \to \mathbb{R}$ whose value at $x$ is $\int_c^d f(x, y)\,dy$, and when this function is Riemann integrable its integral is written
$$
\int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx.
$$
When $w_y$ is Riemann integrable for every $y \in J$, $\int_c^d \bigl( \int_a^b f(x, y)\,dx \bigr)\,dy$ has the analogous meaning. These are the **iterated integrals** of $f$. The parentheses are never omitted. If $u_x$ fails to be integrable for some $x$, then $\int_a^b \bigl( \int_c^d f(x, y)\,dy \bigr)\,dx$ is not defined.

1. (Inequalities) $g_{\mathrm{L}}$ and $g_{\mathrm{U}}$ are bounded, $g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x)$ for every $x$ in $I$, and for every partition $(P, Q)$ of $I \times J$
   $$
   \begin{aligned}
   L(P, Q, f) &\le L(P, g_{\mathrm{L}}), \\
   U(P, g_{\mathrm{U}}) &\le U(P, Q, f).
   \end{aligned}
   $$
   Consequently
   $$
   \begin{aligned}
   \underline{\int_{I \times J}} f &\le \underline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{L}} \\
   &\le \overline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_{I \times J}} f
   \end{aligned}
   $$
   and $\underline{\int_a^b} g_{\mathrm{L}} \le \underline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_a^b} g_{\mathrm{U}}$.
2. (Integrable functions: first order) If $f$ is Riemann integrable, then $g_{\mathrm{L}}$ and $g_{\mathrm{U}}$ are Riemann integrable and
   $$
   \int_a^b g_{\mathrm{L}} = \int_a^b g_{\mathrm{U}} = \int_{I \times J} f.
   $$
3. (Integrable sections: first order) If $f$ is Riemann integrable and $u_x$ is Riemann integrable for every $x \in I$, then the function whose value at $x$ is $\int_c^d f(x, y)\,dy$ equals $g_{\mathrm{L}}$, it is Riemann integrable, and
   $$
   \int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx = \int_{I \times J} f.
   $$
4. (Second order)
   - (i) $k_{\mathrm{L}}$ and $k_{\mathrm{U}}$ are bounded, $k_{\mathrm{L}}(y) \le k_{\mathrm{U}}(y)$ for every $y$ in $J$, and for every partition $(P, Q)$ of $I \times J$ we have $L(P, Q, f) \le L(Q, k_{\mathrm{L}})$ and $U(Q, k_{\mathrm{U}}) \le U(P, Q, f)$. Consequently the two chains of (1) hold with $a$, $b$ replaced by $c$, $d$ and $g_{\mathrm{L}}$, $g_{\mathrm{U}}$ replaced by $k_{\mathrm{L}}$, $k_{\mathrm{U}}$.
   - (ii) If $f$ is Riemann integrable, then $k_{\mathrm{L}}$ and $k_{\mathrm{U}}$ are Riemann integrable and $\int_c^d k_{\mathrm{L}} = \int_c^d k_{\mathrm{U}} = \int_{I \times J} f$.
   - (iii) If $f$ is Riemann integrable and $w_y$ is Riemann integrable for every $y \in J$, then the function whose value at $y$ is $\int_a^b f(x, y)\,dx$ equals $k_{\mathrm{L}}$, it is Riemann integrable, and $\int_c^d \bigl( \int_a^b f(x, y)\,dx \bigr)\,dy = \int_{I \times J} f$.
5. (The two orders agree) If $f$ is Riemann integrable, $u_x$ is Riemann integrable for every $x \in I$ and $w_y$ is Riemann integrable for every $y \in J$, then
   $$
   \begin{aligned}
   \int_{I \times J} f &= \int_a^b \Bigl( \int_c^d f(x, y)\,dy \Bigr)\,dx \\
   &= \int_c^d \Bigl( \int_a^b f(x, y)\,dx \Bigr)\,dy.
   \end{aligned}
   $$
   In particular, if $F : I \times J \to \mathbb{R}$ is a continuous function, then $F$ satisfies these hypotheses, so $\int_{I \times J} F = \int_a^b \bigl( \int_c^d F(x, y)\,dy \bigr)\,dx = \int_c^d \bigl( \int_a^b F(x, y)\,dx \bigr)\,dy$.
:::

## 직관

직사각형 위의 적분은 지붕 아래의 부피로 생각할 수 있습니다. 부피를 재는 다른 방법은 지붕을 $x$마다 세로로 잘라 단면의 넓이 $\int_c^d f(x, y)\,dy$를 구하고, 그 넓이를 $x$에 대해 더하는 것입니다. 푸비니 정리는 지붕이 적분가능하고 모든 단면의 넓이가 정해지면 두 방법이 같은 값을 준다고 말합니다.

증명은 다르부 합으로 이 그림을 그대로 따라갑니다. 작은 직사각형 위의 바닥 $m_{i,j}$는 그 안의 세로 선분 위의 바닥보다 높지 않으므로, 한 줄의 바닥을 높이로 쌓은 넓이 $\sum_j m_{i,j}\Delta y_j$는 그 줄 안의 어느 $x$에서도 단면의 하합 이하이고, 단면의 하적분 이하입니다. 그래서 $f$의 하합은 "단면의 하적분"이라는 함수의 하합 이하입니다. 상합 쪽은 부등호가 거꾸로입니다.

단면이 적분가능하지 않은 $x$가 있을 수 있어서, (1)과 (2)는 단면의 적분 대신 늘 있는 하적분과 상적분을 씁니다. 그런 $x$가 있어도 $f$가 적분가능하면 두 함수의 적분은 같은 값 $\int_{I \times J} f$입니다. 거꾸로 (3)처럼 반복 적분을 쓰려면 모든 $x$에서 단면이 적분가능해야 하고, 반복 적분이 있다는 것만으로 $f$가 적분가능하다는 것은 이 항목이 말하지 않습니다.

## 증명

:::idea
분할 $(P, Q)$의 $i$번째 띠에서 $x$를 하나 잡으면, 띠의 작은 직사각형의 하한은 그 $x$를 지나는 세로 선분 위의 하한 이하이다. 그 선분 위의 하한들로 만든 합은 단면 $u_x$의 하합이므로 $g_{\mathrm{L}}(x)$ 이하이고, $x$에 대한 하한으로 넘어가면 $L(P, Q, f) \le L(P, g_{\mathrm{L}})$이다. 상합도 같은 방식이다. 나머지는 하적분과 상적분의 부등식 사슬이다.
:::

:::hint
[[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (4)를 $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 쓰면 $x \in A$에서 $m_{i,j} \le \varphi_j(x)$이다. 같은 항목의 (10)은 $\sum_j \varphi_j(x)\,\Delta y_j$가 무엇인지 알려 준다.
:::

:::hint
$f$가 적분가능하면 (1)의 사슬의 양 끝이 같으므로 사이의 모든 수가 같다.
:::

:::proof
"직사각형 다르부 ($n$)"은 [[darboux-sums-on-a-rectangle]]의 번호이고, "직사각형 적분 ($n$)"은 [[riemann-integral-on-a-rectangle]]의 번호이며, "하·상 ($n$)"은 [[lower-and-upper-integrals]]의 번호이고, "합 ($n$)"은 [[linearity-and-order-of-finite-sums]]의 번호이며, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이다. $(P, Q)$는 점이 $x_0, \dots, x_n$, $y_0, \dots, y_m$인 $I \times J$의 분할이고, $\varphi_j$, $\Phi_j$, $\psi_i$, $\Psi_i$는 직사각형 다르부 (8)의 함수이다. [[partition-of-a-rectangle]]의 (1)과 순서 (3)의 (i)에 의해 모든 $i$, $j$에서 $0 < \Delta x_i$, $0 < \Delta y_j$이다.

**1의 증명.** *유계와 크기.* 직사각형 다르부 (1)의 (iv)에 의해 모든 점에서 $|f(p)| \le \beta$인 실수 $\beta$가 있다. [[absolute-value]]의 (7)에 의해 모든 $x \in I$, $y \in J$에서 $-\beta \le u_x(y) \le \beta$이므로, 하·상 (3)에 의해 $-\beta(d - c) \le g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x) \le \beta(d - c)$이다. 다시 [[absolute-value]]의 (7)에 의해 $|g_{\mathrm{L}}(x)| \le \beta(d - c)$, $|g_{\mathrm{U}}(x)| \le \beta(d - c)$이므로 [[bounded-function]]의 정의에 의해 두 함수는 유계이고, 가운데 부등식이 $g_{\mathrm{L}} \le g_{\mathrm{U}}$이다.

*하합.* $1 \le i \le n$인 $i$를 고정하고 $c_i = \sum_{j=1}^{m} m_{i,j}\Delta y_j$로 둔다. $x \in [x_{i-1}, x_i]$이면, 직사각형 다르부 (4)를 $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 쓰면 그 항목의 $\varphi(x) = \inf f(\{x\} \times B)$는 $\varphi_j(x)$이므로 모든 $j$에서 $m_{i,j} = \inf f(A \times B) \le \varphi_j(x)$이다. 순서 (4)의 (iii)과 합 (3)에 의해 $c_i \le \sum_{j=1}^{m} \varphi_j(x)\,\Delta y_j$이고, 직사각형 다르부 (10)에 의해 오른쪽은 $L(Q, u_x)$이며, 하·상 (2)에 의해 $L(Q, u_x) \le g_{\mathrm{L}}(x)$이다. 곧 $c_i$는 $[x_{i-1}, x_i]$의 모든 $x$에서 $c_i \le g_{\mathrm{L}}(x)$를 만족하므로, [[darboux-sums]]의 (1)에 의해 $c_i \le m_i(g_{\mathrm{L}})$이다. 직사각형 다르부 (5)의 첫째 꼴, 순서 (4)의 (iii), 합 (3)에 의해
$$
\begin{aligned}
L(P, Q, f) &= \sum_{i=1}^{n} c_i\,\Delta x_i \\
&\le \sum_{i=1}^{n} m_i(g_{\mathrm{L}})\,\Delta x_i \\
&= L(P, g_{\mathrm{L}})
\end{aligned}
$$
이다.

*상합.* $C_i = \sum_{j=1}^{m} M_{i,j}\Delta y_j$로 둔다. $x \in [x_{i-1}, x_i]$이면 직사각형 다르부 (4)의 $\Phi(x) = \sup f(\{x\} \times B)$는 $\Phi_j(x)$이므로 $\Phi_j(x) \le \sup f(A \times B) = M_{i,j}$이다. 같은 까닭으로 $\sum_{j=1}^{m} \Phi_j(x)\,\Delta y_j \le C_i$이고, 직사각형 다르부 (10)에 의해 왼쪽은 $U(Q, u_x)$이며, 하·상 (2)에 의해 $g_{\mathrm{U}}(x) \le U(Q, u_x)$이다. 곧 $[x_{i-1}, x_i]$의 모든 $x$에서 $g_{\mathrm{U}}(x) \le C_i$이므로 [[darboux-sums]]의 (1)에 의해 $M_i(g_{\mathrm{U}}) \le C_i$이고, 직사각형 다르부 (5)의 상합의 첫째 꼴과 합 (3)에 의해 $U(P, g_{\mathrm{U}}) \le \sum_{i=1}^{n} C_i\,\Delta x_i = U(P, Q, f)$이다.

*사슬.* 모든 분할 $(P, Q)$에서 하·상 (2)에 의해 $L(P, Q, f) \le L(P, g_{\mathrm{L}}) \le \underline{\int_a^b} g_{\mathrm{L}}$이므로, $\underline{\int_a^b} g_{\mathrm{L}}$은 집합 $\{L(P, Q, f) : (P, Q)\text{는 } I \times J\text{의 분할}\}$의 상계이고, [[upper-bound-and-supremum]]의 상한의 정의(가장 작은 상계)에 의해 $\underline{\int_{I \times J}} f \le \underline{\int_a^b} g_{\mathrm{L}}$이다. 같은 방식으로 $\overline{\int_a^b} g_{\mathrm{U}} \le U(P, g_{\mathrm{U}}) \le U(P, Q, f)$이므로 $\overline{\int_a^b} g_{\mathrm{U}}$는 상합의 집합의 하계이고, 하한의 정의에 의해 $\overline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_{I \times J}} f$이다. 하·상 (2)에 의해 $\underline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{L}}$이고 $\underline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_a^b} g_{\mathrm{U}}$이며, $g_{\mathrm{L}} \le g_{\mathrm{U}}$이므로 하·상 (7)에 의해 $\overline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{U}}$이고 $\underline{\int_a^b} g_{\mathrm{L}} \le \underline{\int_a^b} g_{\mathrm{U}}$이다. 이것들을 순서 (1)의 (v)로 이으면 (1)의 두 사슬이다.

**2의 증명.** $r = \int_{I \times J} f$로 두면 직사각형 적분의 정의에 의해 $\underline{\int_{I \times J}} f = \overline{\int_{I \times J}} f = r$이다. (1)의 첫째 사슬은 $r \le \underline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{L}} \le \overline{\int_a^b} g_{\mathrm{U}} \le r$이 되고, 순서 (1)의 (ii)와 (v)에 의해 이 네 수는 모두 $r$이다. 또 $r \le \underline{\int_a^b} g_{\mathrm{L}} \le \underline{\int_a^b} g_{\mathrm{U}} \le \overline{\int_a^b} g_{\mathrm{U}} = r$이므로 $\underline{\int_a^b} g_{\mathrm{U}} = r$이다. $g_{\mathrm{L}}$, $g_{\mathrm{U}}$는 유계이고 하적분과 상적분이 같으므로 [[riemann-integral]]의 정의에 의해 리만 적분가능하고 적분이 $r$이다.

**3의 증명.** 모든 $x \in I$에서 $u_x$가 적분가능하면 [[riemann-integral]]의 정의에 의해 $g_{\mathrm{L}}(x) = g_{\mathrm{U}}(x) = \int_c^d u_x = \int_c^d f(x, y)\,dy$이다. 그래서 $x$에서의 값이 $\int_c^d f(x, y)\,dy$인 함수는 $g_{\mathrm{L}}$이고, (2)에 의해 적분가능하며 그 적분 $\int_a^b \bigl( \int_c^d f(x, y)\,dy \bigr)\,dx$는 $\int_{I \times J} f$이다.

**4의 증명.** (i) 유계와 크기: 1의 증명의 첫 문단에서 $u_x$를 $w_y$로, $d - c$를 $b - a$로 바꾸면 된다. 곧 모든 $y \in J$, $x \in I$에서 $-\beta \le w_y(x) \le \beta$이고 하·상 (3)에 의해 $-\beta(b - a) \le k_{\mathrm{L}}(y) \le k_{\mathrm{U}}(y) \le \beta(b - a)$이다.

하합: $1 \le j \le m$인 $j$를 고정하고 $s_j = \sum_{i=1}^{n} m_{i,j}\Delta x_i$로 둔다. $y \in [y_{j-1}, y_j]$이면 직사각형 다르부 (4)를 $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 쓸 때 그 항목의 $\psi(y) = \inf f(A \times \{y\})$는 $\psi_i(y)$이므로 모든 $i$에서 $m_{i,j} \le \psi_i(y)$이다. 순서 (4)의 (iii)과 합 (3)에 의해 $s_j \le \sum_{i=1}^{n} \psi_i(y)\,\Delta x_i$이고, 직사각형 다르부 (10)의 둘째 문장에 의해 오른쪽은 $L(P, w_y)$이며, 하·상 (2)에 의해 $L(P, w_y) \le k_{\mathrm{L}}(y)$이다. [[darboux-sums]]의 (1)을 $[c, d]$의 분할 $Q$와 $k_{\mathrm{L}}$에 쓰면 $s_j \le m_j(k_{\mathrm{L}})$이고, 직사각형 다르부 (5)의 둘째 꼴과 합 (3)에 의해 $L(P, Q, f) = \sum_{j=1}^{m} s_j\,\Delta y_j \le L(Q, k_{\mathrm{L}})$이다.

상합: $S_j = \sum_{i=1}^{n} M_{i,j}\Delta x_i$로 두면 $y \in [y_{j-1}, y_j]$에서 직사각형 다르부 (4)에 의해 $\Psi_i(y) \le M_{i,j}$이므로 $U(P, w_y) = \sum_{i=1}^{n} \Psi_i(y)\,\Delta x_i \le S_j$이고(직사각형 다르부 (10)), $k_{\mathrm{U}}(y) \le U(P, w_y)$(하·상 (2))이다. 따라서 [[darboux-sums]]의 (1)에 의해 $M_j(k_{\mathrm{U}}) \le S_j$이고, 직사각형 다르부 (5)의 상합의 둘째 꼴에 의해 $U(Q, k_{\mathrm{U}}) \le \sum_{j=1}^{m} S_j\,\Delta y_j = U(P, Q, f)$이다.

사슬: 1의 증명의 마지막 문단에서 $L(P, g_{\mathrm{L}})$, $U(P, g_{\mathrm{U}})$를 $L(Q, k_{\mathrm{L}})$, $U(Q, k_{\mathrm{U}})$로, $\int_a^b$를 $\int_c^d$로 바꾸면, 쓰는 근거(하·상 (2), (7), 상한·하한의 정의, 순서 (1)의 (v))가 그대로 통한다.

(ii)와 (iii): 2의 증명과 3의 증명을 (i)의 사슬과 $w_y$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$, $\int_c^d$로 그대로 되풀이한다. 곧 $r = \int_{I \times J} f$이면 (i)의 사슬에 의해 $\underline{\int_c^d} k_{\mathrm{L}}$, $\overline{\int_c^d} k_{\mathrm{L}}$, $\underline{\int_c^d} k_{\mathrm{U}}$, $\overline{\int_c^d} k_{\mathrm{U}}$는 모두 $r$이므로 두 함수는 적분가능하고 적분이 $r$이며, 모든 $w_y$가 적분가능하면 $k_{\mathrm{L}}(y) = \int_a^b w_y = \int_a^b f(x, y)\,dx$이다.

**5의 증명.** 앞 문장은 (3)과 (4)의 (iii)이다. $F$가 연속함수이면 [[continuous-functions-on-a-rectangle-are-integrable|직사각형 위의 연속함수의 적분가능성]]의 (1)에 의해 $F$는 유계이고 리만 적분가능하며, [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 모든 단면 $u_x$, $w_y$가 리만 적분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[$[0, 1] \times [0, 2]$ 위의 $xy^2$]
$F(x, y) = xy^2$은 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 연속이므로 (5)를 쓸 수 있습니다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)의 상수배로 두 순서를 계산하면
$$
\begin{aligned}
&\int_0^1 \Bigl( \int_0^2 xy^2\,dy \Bigr)\,dx \\
&\quad = \int_0^1 \frac{8x}{3}\,dx = \frac{4}{3}, \\
&\int_0^2 \Bigl( \int_0^1 xy^2\,dx \Bigr)\,dy \\
&\quad = \int_0^2 \frac{y^2}{2}\,dy = \frac{4}{3}
\end{aligned}
$$
이고, (5)에 의해 $\int_{[0, 1] \times [0, 2]} xy^2\,d(x, y) = 4/3$입니다.
:::

## 확인 질문

:::check[$f$가 적분가능하지만 어떤 $x_0$에서 $u_{x_0}$가 적분가능하지 않을 때, (2)의 $g_{\mathrm{L}}$과 $g_{\mathrm{U}}$는 같은 함수인가?]
그렇지 않습니다. [[riemann-integral]]의 정의에 의해 $u_{x_0}$가 적분가능하지 않다는 것은 $\underline{\int_c^d} u_{x_0} \ne \overline{\int_c^d} u_{x_0}$, 곧 $g_{\mathrm{L}}(x_0) \ne g_{\mathrm{U}}(x_0)$라는 뜻입니다. 그래도 (2)에 의해 두 함수의 적분은 같습니다.
:::

:::check[$f$가 적분가능하고 함수 $h : I \to \mathbb{R}$가 모든 $x \in I$에서 $g_{\mathrm{L}}(x) \le h(x) \le g_{\mathrm{U}}(x)$를 만족하면, $h$도 적분가능하고 적분이 $\int_{I \times J} f$인가?]
그렇습니다. $h$는 유계인 두 함수 사이에 있어 유계이고, [[lower-and-upper-integrals|하적분과 상적분]]의 (7)과 (2)에 의해 $\underline{\int_a^b} g_{\mathrm{L}} \le \underline{\int_a^b} h \le \overline{\int_a^b} h \le \overline{\int_a^b} g_{\mathrm{U}}$입니다. 양 끝은 (2)에 의해 모두 $\int_{I \times J} f$이므로 $h$의 하적분과 상적분이 같고, $h$는 적분가능하며 적분이 $\int_{I \times J} f$입니다.
:::
