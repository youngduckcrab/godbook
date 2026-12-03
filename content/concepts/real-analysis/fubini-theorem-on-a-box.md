---
title: 상자 위의 푸비니 정리
title_en: Fubini's Theorem on a Box
aliases: [ℝⁿ 의 푸비니 정리, 이어 붙인 상자 위의 푸비니 정리, Fubini theorem for boxes, Fubini's theorem in R^n]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "이어 붙인 상자 R ⌢ S 위의 유계함수에 대하여, 단면의 하적분과 상적분으로 만든 함수의 다르부 합이 원래 함수의 다르부 합 사이에 있다는 것을 보이고, 함수가 리만 적분가능하면 그 두 함수가 적분가능하고 적분이 원래 적분과 같다는 것(두 순서 모두)을 증명한다. 단면이 모두 적분가능하면 반복 적분이 원래 적분과 같다. n = m = 1 이면 직사각형 위의 푸비니 정리와 같은 말이고, ℝⁿ⁺ᵐ 의 비퇴화 닫힌 상자는 정확히 한 쌍 (R, S) 의 R ⌢ S 로 쓰인다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, interval, real-function-space, sum-over-a-finite-set, euclidean-metric-on-rn, metric-space-examples, continuous-map, continuity-in-metric-spaces, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, continuous-functions-on-a-box-are-integrable, riemann-integral, partition-of-a-rectangle, riemann-integral-on-a-rectangle, fubini-theorem-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, 단면 f_x, f^y 의 표기와 Theorem 10.2.2, 그 증명 (p.104–106); Theorem 10.2.3 과 그 뒤 문단 (p.106); 10.2.1 소절, Exercise 10.2.2, Exercise 10.2.3 (p.107)"
    checked: original
    note: "출처 Theorem 10.2.2(Fubini version A)는 닫힌 직사각형 R × S ⊂ ℝⁿ × ℝᵐ 위의 적분가능한 f 에 대하여, f_x 의 하적분 g(x) 와 상적분 h(x) 가 R 위에서 적분가능하고 그 적분이 ∫_{R×S} f 와 같다고 진술한다. 이 항목의 (2)가 그것이다. 출처는 ℝⁿ⁺ᵐ = ℝⁿ × ℝᵐ 으로 보고 좌표를 '(x, y) 로 쓴다(Write the coordinates … as (x, y))' 고 적어 넘어가지만, 이 사이트는 둘을 같은 것으로 보지 않으므로 이어 붙인 벡터 x ⌢ y 와 이어 붙인 상자 R ⌢ S 를 쓰고, 모든 상자가 그 꼴이라는 것을 (7)로 증명한다. 출처의 증명은 분할 (P, P′) 의 작은 직사각형 R_i × R′_j 에서 m_{i,j} ≤ m_j(x) 로 L((P, P′), f) ≤ L(P, g) 를 보이고, 상합 쪽의 부등식 U((P, P′), f) ≥ U(P, h) 는 Exercise 10.2.2 로 남긴다. 이 항목의 (1)은 두 부등식을 모두 증명한다. Theorem 10.2.3(version B, 다른 순서)의 증명은 Exercise 10.2.3('Easy')으로 남겨져 있고, 이 항목의 (4)가 그것을 증명한다. 그 뒤 문단의 '두 단면이 다 적분가능하면(예컨대 f 가 연속이면) 두 반복 적분이 같다'는 이 항목의 (5)이다. Theorem 10.2.2 바로 뒤의 문장(p.104, 'If f_x is integrable for all x, for example when f is continuous')은 이 항목의 (3)이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Theorem 7.2.1, Corollary 7.2.2, trench_real_analysis.tex:33119–33259; Theorem 7.2.3 과 그 증명, trench_real_analysis.tex:33318–33451; 7.2절 연습문제 2, 9, 10, trench_real_analysis.tex:34044–34071, 34167–34198"
    checked: original
    note: "Trench 의 Theorem 7.2.3 은 I_1 × ⋯ × I_n 위의 적분가능한 f 에 대하여 앞 p 개 좌표에 대한 적분 F_p 가 모든 점에서 있으면 F_p 가 나머지 좌표의 상자 위에서 적분가능하고 적분이 ∫_R f 와 같다고 진술한다. 앞 p 개 좌표를 R, 나머지를 S 로 보면 이 항목의 (4)의 (iii)이다. 출처의 증명은 리만 합과 분할의 노름으로 하고, 이 항목은 다르부 합으로 한다. Theorem 7.2.1(tex:33119)은 그 n = 2 인 경우([a, b] × [c, d] 위에서 x 에 대한 적분 F(y) 가 모든 y 에서 있으면 ∫_c^d F = ∫_R f)이고, Corollary 7.2.2(tex:33250)는 두 단면의 적분이 모두 있으면(특히 f 가 연속이면) 두 반복 적분이 같다는 것으로 이 항목의 (5)의 n = m = 1 인 경우이다. 7.2절 연습문제 9(tex:34167–34181)는 [a, b] × [c, d] 위의 유계함수에서 하적분 ≤ (단면의 하적분)의 하적분, 상적분 ≥ (단면의 상적분)의 상적분을 보이라고 하고 (1)과 같은 꼴의 부등식이다. 연습문제 10(tex:34185–34198)은 그것으로 적분가능한 f 의 단면의 상적분·하적분이 적분가능하고 적분이 ∫_R f 라는 것을 보이라고 하며 (2)의 n = m = 1 인 경우이다. 연습문제 2(tex:34044–34071)는 세 변수에서 한 변수 또는 두 변수를 먼저 적분하는 Theorem 7.2.3 의 경우들을 묻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(단면이 적분가능하지 않은 반례의 경계, 맞바꾸기 기호 σ → ω). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 이어 붙인 벡터 $x \frown y$, $te_1$, 전단사 $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)–(4)의 것이다. 상자의 분할, 작은 상자, 이어 붙인 분할 $\mathbf{P} \frown \mathbf{Q}$는 [[partition-of-a-box|상자의 분할]]의 것이고, 유계, 다르부 합은 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이며, 하적분 $\underline{\int_R} f$, 상적분 $\overline{\int_R} f$, 리만 적분가능, $\int_R f$와 적분 변수를 쓴 $\int_R f(x)\,dx$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 아래에서 $n$, $m$은 자연수이고, $R \subseteq \mathbb{R}^n$과 $S \subseteq \mathbb{R}^m$은 비퇴화 닫힌 상자이며, $f : R \frown S \to \mathbb{R}$는 유계이다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (8)에 의해 $R \frown S$는 $\mathbb{R}^{n+m}$의 비퇴화 닫힌 상자이다.

**단면과 그 하적분·상적분.** $x \in R$마다 $y$에서의 값이 $f(x \frown y)$인 함수 $S \to \mathbb{R}$를 $u_x$로, $y \in S$마다 $x$에서의 값이 $f(x \frown y)$인 함수 $R \to \mathbb{R}$를 $w_y$로 쓴다. 아래 (1)에 의해 이 함수들은 유계이다. 그래서
$$
\begin{gathered}
g_{\mathrm{L}}(x) = \underline{\int_S} u_x, \quad g_{\mathrm{U}}(x) = \overline{\int_S} u_x, \\
k_{\mathrm{L}}(y) = \underline{\int_R} w_y, \quad k_{\mathrm{U}}(y) = \overline{\int_R} w_y
\end{gathered}
$$
로 정한 함수 $g_{\mathrm{L}}, g_{\mathrm{U}} : R \to \mathbb{R}$와 $k_{\mathrm{L}}, k_{\mathrm{U}} : S \to \mathbb{R}$가 있다. $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$는 이 항목 안에서만 쓰는 이름이다.

**반복 적분.** 모든 $x \in R$에서 $u_x$가 리만 적분가능하면 적분 변수의 약속에 의해 $x$에서의 값이 $\int_S f(x \frown y)\,dy$인 함수 $R \to \mathbb{R}$가 정해지고, 이 함수가 리만 적분가능할 때 그 적분을
$$
\int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx
$$
로 쓴다. 모든 $y \in S$에서 $w_y$가 리만 적분가능할 때의 $\int_S \bigl( \int_R f(x \frown y)\,dx \bigr)\,dy$도 같은 뜻이다. 이것들을 **반복 적분**(iterated integral)이라 하고, 괄호는 빼지 않는다. 어떤 $x$에서 $u_x$가 적분가능하지 않으면 $\int_R \bigl( \int_S f(x \frown y)\,dy \bigr)\,dx$를 정의하지 않는다.

1. (부등식) $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$는 유계이고 $R$의 모든 $x$에서 $g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x)$이다. $R$의 모든 분할 $\mathbf{P}$와 $S$의 모든 분할 $\mathbf{Q}$에서
   $$
   \begin{aligned}
   L(\mathbf{P} \frown \mathbf{Q}, f) &\le L(\mathbf{P}, g_{\mathrm{L}}), \\
   U(\mathbf{P}, g_{\mathrm{U}}) &\le U(\mathbf{P} \frown \mathbf{Q}, f)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \underline{\int_{R \frown S}} f &\le \underline{\int_R} g_{\mathrm{L}} \le \overline{\int_R} g_{\mathrm{L}} \\
   &\le \overline{\int_R} g_{\mathrm{U}} \le \overline{\int_{R \frown S}} f
   \end{aligned}
   $$
   이고 $\underline{\int_R} g_{\mathrm{L}} \le \underline{\int_R} g_{\mathrm{U}} \le \overline{\int_R} g_{\mathrm{U}}$이다.
2. (적분가능한 함수: 첫째 순서) $f$가 리만 적분가능하면 $g_{\mathrm{L}}$과 $g_{\mathrm{U}}$는 리만 적분가능하고
   $$
   \int_R g_{\mathrm{L}} = \int_R g_{\mathrm{U}} = \int_{R \frown S} f
   $$
   이다.
3. (단면이 적분가능할 때: 첫째 순서) $f$가 리만 적분가능하고 모든 $x \in R$에서 $u_x$가 리만 적분가능하면, $x$에서의 값이 $\int_S f(x \frown y)\,dy$인 함수는 $g_{\mathrm{L}}$과 같고, 리만 적분가능하며
   $$
   \begin{aligned}
   &\int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx \\
   &\quad = \int_{R \frown S} f
   \end{aligned}
   $$
   이다.
4. (둘째 순서)
   - (i) $k_{\mathrm{L}}$, $k_{\mathrm{U}}$는 유계이고 $S$의 모든 $y$에서 $k_{\mathrm{L}}(y) \le k_{\mathrm{U}}(y)$이며, 모든 $\mathbf{P}$, $\mathbf{Q}$에서 $L(\mathbf{P} \frown \mathbf{Q}, f) \le L(\mathbf{Q}, k_{\mathrm{L}})$이고 $U(\mathbf{Q}, k_{\mathrm{U}}) \le U(\mathbf{P} \frown \mathbf{Q}, f)$이다. 따라서 (1)의 두 사슬에서 $R$를 $S$로, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$를 $k_{\mathrm{L}}$, $k_{\mathrm{U}}$로 바꾼 부등식이 성립한다.
   - (ii) $f$가 리만 적분가능하면 $k_{\mathrm{L}}$과 $k_{\mathrm{U}}$는 리만 적분가능하고 $\int_S k_{\mathrm{L}} = \int_S k_{\mathrm{U}} = \int_{R \frown S} f$이다.
   - (iii) $f$가 리만 적분가능하고 모든 $y \in S$에서 $w_y$가 리만 적분가능하면, $y$에서의 값이 $\int_R f(x \frown y)\,dx$인 함수는 $k_{\mathrm{L}}$과 같고, 리만 적분가능하며 $\int_S \bigl( \int_R f(x \frown y)\,dx \bigr)\,dy = \int_{R \frown S} f$이다.
5. (두 순서가 같다) $f$가 리만 적분가능하고 모든 $x \in R$에서 $u_x$가, 모든 $y \in S$에서 $w_y$가 리만 적분가능하면
   $$
   \begin{aligned}
   &\int_{R \frown S} f \\
   &\quad = \int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx \\
   &\quad = \int_S \Bigl( \int_R f(x \frown y)\,dx \Bigr)\,dy
   \end{aligned}
   $$
   이다. 특히 $R \frown S$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 부분공간 거리를 줄 때 $f$가 연속이면, $f$와 모든 $u_x$, $w_y$는 연속이고 리만 적분가능하므로 이 등식이 성립한다.
6. ($n = m = 1$: 직사각형 위의 푸비니 정리) $a < b$, $c < d$인 실수에 대하여 $I = [a, b]$, $J = [c, d]$, $R = \{se_1 : a \le s \le b\}$, $S = \{te_1 : c \le t \le d\}$라 하자.
   - (i) $s \in I$, $t \in J$이면 $se_1 \frown te_1 = \varphi(s, t)$이고, $R \frown S = \varphi(I \times J)$이다.
   - (ii) $F : I \times J \to \mathbb{R}$가 $F(s, t) = f(\varphi(s, t))$를 만족하면, $s \in I$마다 $u_{se_1}$의 하적분·상적분은 $t$에서의 값이 $F(s, t)$인 함수 $J \to \mathbb{R}$의 하적분 $\underline{\int_c^d}$·상적분 $\overline{\int_c^d}$와 같고, 둘 중 하나가 리만 적분가능하면 다른 것도 그렇고 적분이 같다. $t \in J$마다 $w_{te_1}$과 $s$에서의 값이 $F(s, t)$인 함수 $I \to \mathbb{R}$도 같다.
   - (iii) 따라서 $f$가 리만 적분가능한 것은 정확히 $F$가 리만 적분가능할 때이고 $\int_{R \frown S} f = \int_{I \times J} F$이며, $\int_R \bigl( \int_S f(x \frown y)\,dy \bigr)\,dx$가 정의되는 것은 정확히 $\int_a^b \bigl( \int_c^d F(s, t)\,dt \bigr)\,ds$가 정의될 때이고 그때 두 값은 같다. 다른 순서도 같다. 곧 $n = m = 1$일 때 (2)–(5)는 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (2)–(5)를 $\varphi$로 옮긴 것이다.
7. (상자를 둘로 나누기) $\mathbb{R}^{n+m}$의 모든 비퇴화 닫힌 상자 $T$에 대하여, $T = R' \frown S'$인 $\mathbb{R}^n$의 비퇴화 닫힌 상자 $R'$과 $\mathbb{R}^m$의 비퇴화 닫힌 상자 $S'$의 쌍이 정확히 하나 있다.
:::

:::english
Closed boxes in $\mathbb{R}^n$, nondegeneracy, the volume $\operatorname{vol}$ and concatenated boxes $R \frown S$ are as in the entry on closed boxes; the concatenation $x \frown y$, $te_1$ and the bijection $\varphi$ are those of (2)–(4) of the entry on identifications and concatenation. Partitions of a box, subboxes and concatenated partitions $\mathbf{P} \frown \mathbf{Q}$, boundedness and Darboux sums, the lower integral $\underline{\int_R} f$, the upper integral $\overline{\int_R} f$, Riemann integrability, $\int_R f$ and $\int_R f(x)\,dx$ with an integration variable are as in the corresponding entries. Below, $n$ and $m$ are natural numbers, $R \subseteq \mathbb{R}^n$ and $S \subseteq \mathbb{R}^m$ are nondegenerate closed boxes, and $f : R \frown S \to \mathbb{R}$ is bounded. By (8) of the entry on closed boxes, $R \frown S$ is a nondegenerate closed box in $\mathbb{R}^{n+m}$.

**Sections and their lower and upper integrals.** For $x \in R$ let $u_x$ be the function $S \to \mathbb{R}$ with value $f(x \frown y)$ at $y$, and for $y \in S$ let $w_y$ be the function $R \to \mathbb{R}$ with value $f(x \frown y)$ at $x$. By (1) below these functions are bounded, so there are functions $g_{\mathrm{L}}, g_{\mathrm{U}} : R \to \mathbb{R}$ and $k_{\mathrm{L}}, k_{\mathrm{U}} : S \to \mathbb{R}$ defined by
$$
\begin{gathered}
g_{\mathrm{L}}(x) = \underline{\int_S} u_x, \quad g_{\mathrm{U}}(x) = \overline{\int_S} u_x, \\
k_{\mathrm{L}}(y) = \underline{\int_R} w_y, \quad k_{\mathrm{U}}(y) = \overline{\int_R} w_y.
\end{gathered}
$$
The names $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$ are used only in this entry.

**Iterated integrals.** If $u_x$ is Riemann integrable for every $x \in R$, the convention on integration variables gives the function $R \to \mathbb{R}$ with value $\int_S f(x \frown y)\,dy$ at $x$; when this function is Riemann integrable its integral is written
$$
\int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx.
$$
$\int_S \bigl( \int_R f(x \frown y)\,dx \bigr)\,dy$ is defined in the same way when $w_y$ is Riemann integrable for every $y \in S$. These are called **iterated integrals**, and the parentheses are not omitted. If $u_x$ is not integrable for some $x$, then $\int_R \bigl( \int_S f(x \frown y)\,dy \bigr)\,dx$ is not defined.

1. (Inequalities) $u_x$, $w_y$, $g_{\mathrm{L}}$, $g_{\mathrm{U}}$ are bounded and $g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x)$ for every $x$ in $R$. For every partition $\mathbf{P}$ of $R$ and every partition $\mathbf{Q}$ of $S$
   $$
   \begin{aligned}
   L(\mathbf{P} \frown \mathbf{Q}, f) &\le L(\mathbf{P}, g_{\mathrm{L}}), \\
   U(\mathbf{P}, g_{\mathrm{U}}) &\le U(\mathbf{P} \frown \mathbf{Q}, f).
   \end{aligned}
   $$
   Hence
   $$
   \begin{aligned}
   \underline{\int_{R \frown S}} f &\le \underline{\int_R} g_{\mathrm{L}} \le \overline{\int_R} g_{\mathrm{L}} \\
   &\le \overline{\int_R} g_{\mathrm{U}} \le \overline{\int_{R \frown S}} f,
   \end{aligned}
   $$
   and $\underline{\int_R} g_{\mathrm{L}} \le \underline{\int_R} g_{\mathrm{U}} \le \overline{\int_R} g_{\mathrm{U}}$.
2. (Integrable functions: first order) If $f$ is Riemann integrable, then $g_{\mathrm{L}}$ and $g_{\mathrm{U}}$ are Riemann integrable and
   $$
   \int_R g_{\mathrm{L}} = \int_R g_{\mathrm{U}} = \int_{R \frown S} f.
   $$
3. (Integrable sections: first order) If $f$ is Riemann integrable and $u_x$ is Riemann integrable for every $x \in R$, then the function with value $\int_S f(x \frown y)\,dy$ at $x$ equals $g_{\mathrm{L}}$, is Riemann integrable, and
   $$
   \begin{aligned}
   &\int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx \\
   &\quad = \int_{R \frown S} f.
   \end{aligned}
   $$
4. (Second order)
   - (i) $k_{\mathrm{L}}$, $k_{\mathrm{U}}$ are bounded, $k_{\mathrm{L}}(y) \le k_{\mathrm{U}}(y)$ for every $y$ in $S$, and for all $\mathbf{P}$, $\mathbf{Q}$ we have $L(\mathbf{P} \frown \mathbf{Q}, f) \le L(\mathbf{Q}, k_{\mathrm{L}})$ and $U(\mathbf{Q}, k_{\mathrm{U}}) \le U(\mathbf{P} \frown \mathbf{Q}, f)$. Hence the inequalities obtained from the two chains of (1) by replacing $R$ with $S$ and $g_{\mathrm{L}}$, $g_{\mathrm{U}}$ with $k_{\mathrm{L}}$, $k_{\mathrm{U}}$ hold.
   - (ii) If $f$ is Riemann integrable, then $k_{\mathrm{L}}$ and $k_{\mathrm{U}}$ are Riemann integrable and $\int_S k_{\mathrm{L}} = \int_S k_{\mathrm{U}} = \int_{R \frown S} f$.
   - (iii) If $f$ is Riemann integrable and $w_y$ is Riemann integrable for every $y \in S$, then the function with value $\int_R f(x \frown y)\,dx$ at $y$ equals $k_{\mathrm{L}}$, is Riemann integrable, and $\int_S \bigl( \int_R f(x \frown y)\,dx \bigr)\,dy = \int_{R \frown S} f$.
5. (The two orders agree) If $f$ is Riemann integrable, $u_x$ is Riemann integrable for every $x \in R$ and $w_y$ is Riemann integrable for every $y \in S$, then
   $$
   \begin{aligned}
   &\int_{R \frown S} f \\
   &\quad = \int_R \Bigl( \int_S f(x \frown y)\,dy \Bigr)\,dx \\
   &\quad = \int_S \Bigl( \int_R f(x \frown y)\,dx \Bigr)\,dy.
   \end{aligned}
   $$
   In particular, giving $R \frown S$ the subspace metric of the euclidean metric, if $f$ is continuous then $f$ and all $u_x$, $w_y$ are continuous and Riemann integrable, so these equalities hold.
6. ($n = m = 1$: Fubini's theorem on a rectangle) For real numbers $a < b$, $c < d$ let $I = [a, b]$, $J = [c, d]$, $R = \{se_1 : a \le s \le b\}$, $S = \{te_1 : c \le t \le d\}$.
   - (i) If $s \in I$, $t \in J$, then $se_1 \frown te_1 = \varphi(s, t)$, and $R \frown S = \varphi(I \times J)$.
   - (ii) If $F : I \times J \to \mathbb{R}$ satisfies $F(s, t) = f(\varphi(s, t))$, then for each $s \in I$ the lower and upper integrals of $u_{se_1}$ equal the lower and upper integrals $\underline{\int_c^d}$, $\overline{\int_c^d}$ of the function $J \to \mathbb{R}$ with value $F(s, t)$ at $t$; if one of the two is Riemann integrable, so is the other, with the same integral. The same holds for $w_{te_1}$ and the function $I \to \mathbb{R}$ with value $F(s, t)$ at $s$, for each $t \in J$.
   - (iii) Hence $f$ is Riemann integrable exactly when $F$ is, with $\int_{R \frown S} f = \int_{I \times J} F$; $\int_R \bigl( \int_S f(x \frown y)\,dy \bigr)\,dx$ is defined exactly when $\int_a^b \bigl( \int_c^d F(s, t)\,dt \bigr)\,ds$ is, and then the two values agree; likewise for the other order. That is, for $n = m = 1$, (2)–(5) are (2)–(5) of Fubini's theorem on a rectangle carried over by $\varphi$.
7. (Splitting a box in two) For every nondegenerate closed box $T$ in $\mathbb{R}^{n+m}$ there is exactly one pair of a nondegenerate closed box $R'$ in $\mathbb{R}^n$ and a nondegenerate closed box $S'$ in $\mathbb{R}^m$ with $T = R' \frown S'$.
:::

## 직관

상자 $R \frown S$의 점은 앞 $n$개 좌표 $x$와 뒤 $m$개 좌표 $y$로 나뉩니다. $x$를 하나 고정하면 함수는 $y$만의 함수 $u_x$가 되고, 이것을 $S$ 위에서 적분한 값을 다시 $x$에 대하여 $R$ 위에서 적분하는 것이 반복 적분입니다. 비유하자면 덩어리 빵의 부피를 얇게 썬 조각의 넓이를 모아 구하는 것입니다. 비유가 맞는 곳은 "조각마다 먼저 넓이를 구하고 그 넓이들을 다시 쌓는다"는 순서이고, 조각의 넓이가 정해지지 않을 수 있다는 것(단면이 적분가능하지 않은 경우)이 비유에 없는 부분입니다.

그래서 정리는 단면의 적분 대신 단면의 하적분 $g_{\mathrm{L}}$과 상적분 $g_{\mathrm{U}}$로 말합니다. 이 둘은 언제나 정해지고, (1)의 부등식이 원래 함수의 하합과 상합 사이에 끼어 듭니다. $f$가 적분가능하면 양 끝이 같은 값이 되므로 가운데가 모두 그 값입니다. 단면이 모두 적분가능하면 $g_{\mathrm{L}} = g_{\mathrm{U}}$가 단면의 적분이어서 익숙한 반복 적분의 꼴이 됩니다. 증명의 길은 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]와 같고, 직사각형의 두 변 대신 두 상자를 쓰는 것만 다릅니다.

## 증명

:::idea
$R \frown S$의 분할은 $\mathbf{P} \frown \mathbf{Q}$ 꼴이고 그 작은 상자는 $R_\alpha \frown S_\beta$이다. $x \in R_\alpha$이면 단면 $u_x$의 $S_\beta$ 위의 하한은 $f$의 $R_\alpha \frown S_\beta$ 위의 하한 이상이므로, $g_{\mathrm{L}}(x)$는 $\sum_\beta m_{\alpha \frown \beta} \operatorname{vol}(S_\beta)$ 이상이다. 이것을 $\alpha$에 대하여 더하면 하합의 부등식이 된다.
:::

:::hint
작은 상자 $R_\alpha \frown S_\beta$의 부피는 $\operatorname{vol}(R_\alpha)\operatorname{vol}(S_\beta)$이고, $\Lambda(\mathbf{P} \frown \mathbf{Q})$ 위의 합은 $\Lambda(\mathbf{P}) \times \Lambda(\mathbf{Q})$ 위의 합, 곧 반복 합이다.
:::

:::hint
(7): $T$를 정하는 두 점을 이어 붙이기 사상의 전단사로 앞 $n$개와 뒤 $m$개의 좌표로 쪼갠다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "상자 분할 ($n$)"은 [[partition-of-a-box]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "적분 ($n$)"은 [[riemann-integral-on-a-box]], "합 ($n$)"은 [[sum-over-a-finite-set]], "순서 ($n$)"은 [[order-properties-of-reals]], "저차원 ($n$)"은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 번호이다. 함수는 값이 하나씩 정해지면 [[real-function-space]]의 (G)로 정해진다. 상한·하한의 성질은 [[upper-bound-and-supremum]]의 정의(가장 작은 상계, 가장 큰 하계)이다.

**분할과 작은 상자.** 상자 분할 (9)에 의해 $R \frown S$의 모든 분할은 정확히 한 쌍 $(\mathbf{P}, \mathbf{Q})$에 대하여 $\mathbf{P} \frown \mathbf{Q}$이고, $(\alpha, \beta)$에 $\alpha \frown \beta$를 짝짓는 함수는 $\Lambda(\mathbf{P}) \times \Lambda(\mathbf{Q})$에서 $\Lambda(\mathbf{P} \frown \mathbf{Q})$로의 전단사이며, $\alpha \frown \beta$번째 작은 상자는 $R_\alpha \frown S_\beta$이다. 상자 (8)에 의해 그 부피는 $\operatorname{vol}(R_\alpha)\operatorname{vol}(S_\beta)$이다. 아래에서 $f$의 이 작은 상자 위의 하한과 상한을 $m_{\alpha, \beta}$, $M_{\alpha, \beta}$로 쓴다. 합 (3)(이 전단사로 옮기기)과 합 (7)에 의해, $\Lambda(\mathbf{P} \frown \mathbf{Q})$ 위의 모든 실숫값 함수 $h$에 대하여
$$
\begin{aligned}
\sum_{\gamma \in \Lambda(\mathbf{P} \frown \mathbf{Q})} h(\gamma) &= \sum_{\alpha} \sum_{\beta} h(\alpha \frown \beta) \\
&= \sum_{\beta} \sum_{\alpha} h(\alpha \frown \beta)
\end{aligned}
$$
이다($\alpha$는 $\Lambda(\mathbf{P})$, $\beta$는 $\Lambda(\mathbf{Q})$의 원소를 돈다). 이것을 "반복 합"이라 부른다. 특히 $L(\mathbf{P} \frown \mathbf{Q}, f) = \sum_\alpha \sum_\beta m_{\alpha, \beta} \operatorname{vol}(R_\alpha)\operatorname{vol}(S_\beta)$이고 상합도 같다.

**1의 증명.** 다르부 (1)의 (iv)에 의해 $R \frown S$의 모든 점에서 $|f| \le B$인 실수 $B$가 있다. $x \in R$, $y \in S$이면 $x \frown y \in R \frown S$이므로 $|u_x(y)| = |f(x \frown y)| \le B$이고, 같은 (iv)에 의해 $u_x$는 유계이며 $w_y$도 같다. 적분 (3)에 의해 $-B\operatorname{vol}(S) \le g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x) \le B\operatorname{vol}(S)$이므로([[absolute-value]]의 (7)) 다시 다르부 (1)의 (iv)에 의해 $g_{\mathrm{L}}$, $g_{\mathrm{U}}$는 유계이고, $g_{\mathrm{L}}(x) \le g_{\mathrm{U}}(x)$는 적분 (2)(하적분 ≤ 상적분)이다.

하합: $\alpha \in \Lambda(\mathbf{P})$, $x \in R_\alpha$라 하자. $\beta \in \Lambda(\mathbf{Q})$이고 $y \in S_\beta$이면 $x \frown y \in R_\alpha \frown S_\beta$이므로 다르부 (4)에 의해 $m_{\alpha, \beta} \le u_x(y)$이고, 다르부 (1)의 (ii)에 의해 $m_{\alpha, \beta} \le \inf u_x(S_\beta)$이다. 합 (4)의 (ii)와 적분 (2)에 의해
$$
\begin{aligned}
\sum_{\beta} m_{\alpha, \beta} \operatorname{vol}(S_\beta) &\le L(\mathbf{Q}, u_x) \\
&\le g_{\mathrm{L}}(x)
\end{aligned}
$$
이다. 이것이 $R_\alpha$의 모든 $x$에서 성립하므로 다르부 (1)의 (ii)에 의해 왼쪽은 $g_{\mathrm{L}}$의 $R_\alpha$ 위의 하한 $m_\alpha(g_{\mathrm{L}})$ 이하이다. $\operatorname{vol}(R_\alpha) > 0$을 곱해 $\alpha$에 대하여 더하면(합 (4)의 (i), (ii)) 반복 합에 의해 $L(\mathbf{P} \frown \mathbf{Q}, f) \le L(\mathbf{P}, g_{\mathrm{L}})$이다.

상합: 같은 $x$, $y$에서 $u_x(y) \le M_{\alpha, \beta}$이므로 $\sup u_x(S_\beta) \le M_{\alpha, \beta}$이고, $g_{\mathrm{U}}(x) \le U(\mathbf{Q}, u_x) \le \sum_\beta M_{\alpha, \beta} \operatorname{vol}(S_\beta)$이다. 다르부 (1)의 (ii)에 의해 $g_{\mathrm{U}}$의 $R_\alpha$ 위의 상한은 이 합 이하이고, 같은 방식으로 더하면 $U(\mathbf{P}, g_{\mathrm{U}}) \le U(\mathbf{P} \frown \mathbf{Q}, f)$이다.

사슬: $R \frown S$의 모든 분할은 어떤 $\mathbf{P} \frown \mathbf{Q}$이므로, 모든 하합이 $L(\mathbf{P}, g_{\mathrm{L}}) \le \underline{\int_R} g_{\mathrm{L}}$(적분 (2)) 이하이고, 상한의 정의에 의해 $\underline{\int_{R \frown S}} f \le \underline{\int_R} g_{\mathrm{L}}$이다. 같은 방식으로 $\overline{\int_R} g_{\mathrm{U}} \le \overline{\int_{R \frown S}} f$이다. 가운데의 $\underline{\int_R} g_{\mathrm{L}} \le \overline{\int_R} g_{\mathrm{L}}$은 적분 (2)이고, $g_{\mathrm{L}} \le g_{\mathrm{U}}$와 적분 (7)에 의해 $\overline{\int_R} g_{\mathrm{L}} \le \overline{\int_R} g_{\mathrm{U}}$, $\underline{\int_R} g_{\mathrm{L}} \le \underline{\int_R} g_{\mathrm{U}}$이며, $\underline{\int_R} g_{\mathrm{U}} \le \overline{\int_R} g_{\mathrm{U}}$은 적분 (2)이다.

**2의 증명.** $f$가 적분가능하면 (1)의 첫 사슬의 양 끝이 같으므로 순서 (1)의 (ii)에 의해 사슬의 모든 수가 $\int_{R \frown S} f$이다. 따라서 $\underline{\int_R} g_{\mathrm{L}} = \overline{\int_R} g_{\mathrm{L}}$이고 $g_{\mathrm{L}}$은 적분가능하며 적분이 $\int_{R \frown S} f$이다. 둘째 사슬과 $\overline{\int_R} g_{\mathrm{U}} = \int_{R \frown S} f$에서 $g_{\mathrm{U}}$도 같다.

**3의 증명.** $u_x$가 적분가능하면 그 하적분은 $\int_S u_x = \int_S f(x \frown y)\,dy$이므로 그 함수는 $g_{\mathrm{L}}$이다. (2)에 의해 결론이 나온다.

**4의 증명.** (i): 유계와 $k_{\mathrm{L}} \le k_{\mathrm{U}}$는 (1)과 같은 계산이다($|w_y(x)| \le B$, 적분 (3)으로 $\pm B\operatorname{vol}(R)$). $\beta \in \Lambda(\mathbf{Q})$, $y \in S_\beta$라 하자. $\alpha \in \Lambda(\mathbf{P})$이고 $x \in R_\alpha$이면 $x \frown y \in R_\alpha \frown S_\beta$이므로 $m_{\alpha, \beta} \le w_y(x) \le M_{\alpha, \beta}$이고, 다르부 (1)의 (ii)에 의해 $m_{\alpha, \beta} \le \inf w_y(R_\alpha)$, $\sup w_y(R_\alpha) \le M_{\alpha, \beta}$이다. 합 (4)의 (ii)와 적분 (2)에 의해
$$
\begin{aligned}
&\sum_{\alpha} m_{\alpha, \beta} \operatorname{vol}(R_\alpha) \\
&\quad \le L(\mathbf{P}, w_y) \le k_{\mathrm{L}}(y), \\
&k_{\mathrm{U}}(y) \le U(\mathbf{P}, w_y) \\
&\quad \le \sum_{\alpha} M_{\alpha, \beta} \operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다. $S_\beta$의 모든 $y$에서 성립하므로 $k_{\mathrm{L}}$의 $S_\beta$ 위의 하한은 첫 합 이상이고 $k_{\mathrm{U}}$의 $S_\beta$ 위의 상한은 둘째 합 이하이다. $\operatorname{vol}(S_\beta)$를 곱해 $\beta$에 대하여 더하고 반복 합의 둘째 등식($\beta$가 바깥)을 쓰면 $L(\mathbf{P} \frown \mathbf{Q}, f) \le L(\mathbf{Q}, k_{\mathrm{L}})$, $U(\mathbf{Q}, k_{\mathrm{U}}) \le U(\mathbf{P} \frown \mathbf{Q}, f)$이다. 사슬은 (1)의 마지막 문단을 $S$, $k_{\mathrm{L}}$, $k_{\mathrm{U}}$로 그대로 되풀이한 것이다: 모든 하합이 $\underline{\int_S} k_{\mathrm{L}}$ 이하이므로 $\underline{\int_{R \frown S}} f \le \underline{\int_S} k_{\mathrm{L}}$, 모든 상합이 $\overline{\int_S} k_{\mathrm{U}}$ 이상이므로 $\overline{\int_S} k_{\mathrm{U}} \le \overline{\int_{R \frown S}} f$, 가운데는 적분 (2), (7)이다.

(ii): (2)의 증명을 (i)의 사슬에 쓴다. (iii): (3)의 증명과 같이 $w_y$가 적분가능하면 $k_{\mathrm{L}}(y) = \int_R w_y$이므로 (ii)에서 나온다.

**5의 증명.** 등식은 (3)과 (4)의 (iii)이다. $f$가 연속이면 상자 (3), (8)에 의해 $R \frown S$는 비퇴화 닫힌 상자이므로 [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $f$는 적분가능하다. $x \in R$을 고정하자. $y \in S$와 양수 $\varepsilon$에 대하여, $f$가 $x \frown y$에서 연속이므로 [[continuity-in-metric-spaces]]의 (1)의 (c)에 의해 $\lVert z - x \frown y \rVert < \delta$인 $R \frown S$의 모든 점 $z$에서 $|f(z) - f(x \frown y)| < \varepsilon$인 양수 $\delta$가 있다. $\lVert y' - y \rVert < \delta$인 $S$의 점 $y'$은 대응 (4)의 (viii)에 의해 $\lVert x \frown y' - x \frown y \rVert = \lVert y' - y \rVert < \delta$이므로 $|u_x(y') - u_x(y)| < \varepsilon$이다. 같은 (c)와 [[continuity-in-metric-spaces]]의 (2)에 의해 $u_x$는 연속이고(부분공간 거리는 [[metric-space-examples]]의 (3)), [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 적분가능하다. $w_y$도 대응 (4)의 (viii)의 다른 등식으로 같다.

**6의 증명.** (i): 대응 (4)에 의해 $se_1 \frown te_1$은 $1$에서의 값이 $s$, $2$에서의 값이 $t$인 $\mathbb{R}^2$의 원소이고, 대응 (3)에 의해 그것은 $\varphi(s, t)$이다. 대응 (2)에 의해 $R$, $S$의 점은 $se_1$, $te_1$($s \in I$, $t \in J$) 꼴이므로 상자 (8)의 $R \frown S = \{x \frown y : x \in R,\ y \in S\}$는 $\varphi(I \times J)$이다.

(ii): $s \in I$를 고정하면, $t \in J$에서 $u_{se_1}(te_1) = f(se_1 \frown te_1) = F(s, t)$이므로, 저차원 (1)의 (iii), (iv)를 $S$와 함수 $u_{se_1}$에 쓰면 결론이 나온다. $w_{te_1}$도 같다.

(iii): 저차원 (2)의 (iv)를 $\varphi(I \times J) = R \frown S$에 쓰면 첫 문장이 나온다. 모든 $s \in I$에서 $u_{se_1}$이 적분가능한 것은 (ii)에 의해 모든 $s$에서 $F$의 $s$-단면이 적분가능한 것과 같고, 그때 $se_1$에서의 값이 $\int_S f(se_1 \frown y)\,dy$인 함수 $G$와 $s$에서의 값이 $\int_c^d F(s, t)\,dt$인 함수 $g$는 $G(se_1) = g(s)$를 만족한다. 저차원 (1)의 (iv)를 $R$와 $G$에 쓰면 $G$가 적분가능한 것은 정확히 $g$가 적분가능할 때이고 두 적분이 같다. 다른 순서도 같다.

**7의 증명.** $T$가 $a'$과 $b'$이 정하는 비퇴화 닫힌 상자라 하자. 대응 (4)의 (i)에 의해 $a' = a \frown c$, $b' = b \frown d$인 $a, b \in \mathbb{R}^n$, $c, d \in \mathbb{R}^m$이 하나씩 있고, $a'$, $b'$의 각 자리의 값은 $a$, $c$와 $b$, $d$의 자리의 값이므로 모든 자리에서 $a_k < b_k$, $c_j < d_j$이다. $R'$, $S'$을 $a$, $b$와 $c$, $d$가 정하는 비퇴화 닫힌 상자라 하면, 상자 (8)에 의해 $R' \frown S'$은 $a \frown c$와 $b \frown d$가 정하는 닫힌 상자, 곧 $T$이다. 거꾸로 $T = R'' \frown S''$이고 $R''$, $S''$이 $p$, $q$와 $r$, $s$가 정하는 상자이면 상자 (8)에 의해 $T$는 $p \frown r$과 $q \frown s$가 정하는 상자이므로 상자 (1)에 의해 $p \frown r = a'$, $q \frown s = b'$이고, 대응 (4)의 (i)에 의해 $p = a$, $r = c$, $q = b$, $s = d$이다. 따라서 $R'' = R'$, $S'' = S'$이다. $\blacksquare$
:::
