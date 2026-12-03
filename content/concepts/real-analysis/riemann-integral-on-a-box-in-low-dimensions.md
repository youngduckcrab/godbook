---
title: 1차원·2차원 적분과 상자 위의 적분
title_en: Integrals on Boxes in Dimensions One and Two
aliases: [상자 위의 적분과 구간 위의 적분의 일치, 상자 위의 적분과 직사각형 위의 적분의 일치, Riemann integral on a box in low dimensions]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝ¹ 의 상자 {te₁ : a ≤ t ≤ b} 위의 적분은 [a, b] 위의 리만 적분과, φ 로 옮긴 ℝ² 의 상자 위의 적분은 곱집합 I × J 위의 리만 적분과 다르부 합끼리, 하적분·상적분끼리, 적분가능성과 적분값까지 같다는 것을 증명한다."
requires: [set, function, image-and-preimage, inverse-function, cartesian-product, bounded-function, interval, real-function-space, finite-sum-of-reals, finite-double-sum-of-reals, sum-over-a-finite-set, partition-of-an-interval, darboux-sums, lower-and-upper-integrals, riemann-integral, partition-of-a-rectangle, darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, uniform-partition, sum-of-integers-and-squares, archimedean-property, dirichlet-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1절 머리말 (p.91); 10.1.1 소절, 다르부 합의 정의 뒤 Δ 표기 문단 (p.92)"
    checked: original
    note: "출처 10.1절 머리말(p.91)은 'The ideas in this section are very similar to integration in one dimension. The complication is mostly notational.' 이라고 적고, p.92 의 문단('To see the relationship to the Δ notation from the one-variable definition')은 작은 직사각형의 부피가 V(R_i) = Δx_{1,j_1} ⋯ Δx_{n,j_n} 이라고 적는다. 이 항목은 이 사이트가 ℝ 과 ℝ¹, ℝ × ℝ 와 ℝ² 를 같은 것으로 보지 않기 때문에 두는 연결 항목이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 절 머리말, trench_real_analysis.tex:31198–31206; Definition 7.1.1 뒤 문단, trench_real_analysis.tex:31275–31279"
    checked: original
    note: "Trench 는 7.1절 머리말(줄 31198–31206)에서 n ≥ 2 인 ℝⁿ 의 부분집합 위의 적분을 다루며 그 전개가 n = 1 의 3.1–3.3절과 비슷하다고 적고, Definition 7.1.1 뒤(줄 31275–31279)에서 n = 1, 2 이면 V(R) 이 구간의 길이, 직사각형의 넓이라고 적는다. 이 항목의 (1)(2)는 그 대응을 다르부 합과 적분까지 진술하고 증명한다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 선택을 줄인 반례). 자기 검토에서 상수함수에서 거짓이던 문장 1건과 다른 항목 예시에 기대던 근거를 고쳤다."
added: 2026-12-02
---

:::statement
$te_1$과 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2), (3)의 것이고, $\mathbb{R}^n$의 닫힌 상자, 상자의 분할, 상자 위의 다르부 합과 적분 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, $\underline{\int_R} f$, $\overline{\int_R} f$, $\int_R f$는 [[closed-box-in-rn]], [[partition-of-a-box]], [[darboux-sums-on-a-box]], [[riemann-integral-on-a-box]]의 것이다. $[a, b]$의 분할, 다르부 합 $L(P, g)$, $U(P, g)$, 하적분과 상적분 $\underline{\int_a^b} g$, $\overline{\int_a^b} g$, 리만 적분 $\int_a^b g$는 [[partition-of-an-interval]], [[darboux-sums]], [[lower-and-upper-integrals]], [[riemann-integral]]의 것이다. $I \times J$의 분할, 직사각형 위의 다르부 합 $L(P, Q, F)$, $U(P, Q, F)$, 하적분, 상적분, 적분 $\int_{I \times J} F$는 [[partition-of-a-rectangle]], [[darboux-sums-on-a-rectangle]], [[riemann-integral-on-a-rectangle]]의 것이다.

1. ($n = 1$) $a < b$인 실수 $a$, $b$에 대하여 $R = \{te_1 : t \in \mathbb{R},\ a \le t \le b\} \subseteq \mathbb{R}^1$로 둔다. $f : R \to \mathbb{R}$이고 $g : [a, b] \to \mathbb{R}$를 $g(t) = f(te_1)$로 정하자.
   - (i) $R$는 비퇴화 닫힌 상자이고 $f(R) = g([a, b])$이다. 따라서 $f$가 유계인 것은 정확히 $g$가 유계일 때이다.
   - (ii) $[a, b]$의 분할 $P$마다 $1$에서의 값이 $P$인 함수 $\mathbf{P}_P$는 $R$의 분할이고, $R$의 모든 분할은 정확히 하나의 $P$에 대하여 $\mathbf{P}_P$이다. $f$가 유계이면 모든 $P$에서 $L(\mathbf{P}_P, f) = L(P, g)$이고 $U(\mathbf{P}_P, f) = U(P, g)$이다.
   - (iii) $f$가 유계이면 $\underline{\int_R} f = \underline{\int_a^b} g$이고 $\overline{\int_R} f = \overline{\int_a^b} g$이다.
   - (iv) $f$가 $R$ 위에서 리만 적분가능한 것은 정확히 $g$가 $[a, b]$ 위에서 리만 적분가능할 때이고, 그때 $\int_R f = \int_a^b g$이다.
2. ($n = 2$) $a < b$, $c < d$인 실수에 대하여 $I = [a, b]$, $J = [c, d]$, $R = \varphi(I \times J) \subseteq \mathbb{R}^2$로 둔다. $f : R \to \mathbb{R}$이고 $F : I \times J \to \mathbb{R}$를 $F(x, y) = f(\varphi(x, y))$로 정하자.
   - (i) $R$는 비퇴화 닫힌 상자이고 $f(R) = F(I \times J)$이다. 따라서 $f$가 유계인 것은 정확히 $F$가 유계일 때이다.
   - (ii) $I \times J$의 분할 $(P, Q)$마다 $1$, $2$에서의 값이 $P$, $Q$인 함수 $\mathbf{P}_{(P, Q)}$는 $R$의 분할이고, $R$의 모든 분할은 정확히 하나의 $(P, Q)$에 대하여 $\mathbf{P}_{(P, Q)}$이다. $f$가 유계이면 모든 $(P, Q)$에서 $L(\mathbf{P}_{(P, Q)}, f) = L(P, Q, F)$이고 $U(\mathbf{P}_{(P, Q)}, f) = U(P, Q, F)$이다.
   - (iii) $f$가 유계이면 $\underline{\int_R} f = \underline{\int_{I \times J}} F$이고 $\overline{\int_R} f = \overline{\int_{I \times J}} F$이다.
   - (iv) $f$가 $R$ 위에서 리만 적분가능한 것은 정확히 $F$가 $I \times J$ 위에서 리만 적분가능할 때이고, 그때 $\int_R f = \int_{I \times J} F$이다.
3. (거꾸로 옮기기) (1)에서 $g : [a, b] \to \mathbb{R}$가 먼저 주어지면, $x \in R$에서의 값이 $g(x_1)$인 함수 $f : R \to \mathbb{R}$가 $g(t) = f(te_1)$을 만족하는 유일한 함수이다. (2)에서 $F : I \times J \to \mathbb{R}$가 먼저 주어지면, $z \in R$에서의 값이 $F(\varphi^{-1}(z))$인 함수 $f : R \to \mathbb{R}$가 $F(x, y) = f(\varphi(x, y))$를 만족하는 유일한 함수이다. 따라서 $[a, b]$ 위의 함수와 $I \times J$ 위의 함수에 관한 리만 적분의 사실은 모두 (1), (2)로 상자 위의 함수의 사실로 옮겨 읽을 수 있고, 거꾸로도 그렇다.
:::

:::english
$te_1$ and the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ are those of (2), (3) of the entry on identifications and concatenation. Closed boxes in $\mathbb{R}^n$, partitions of a box, and the Darboux sums and integrals $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, $\underline{\int_R} f$, $\overline{\int_R} f$, $\int_R f$ on a box are as in the corresponding entries. Partitions of $[a, b]$, Darboux sums $L(P, g)$, $U(P, g)$, lower and upper integrals $\underline{\int_a^b} g$, $\overline{\int_a^b} g$ and the Riemann integral $\int_a^b g$ are as in the corresponding entries, and so are partitions of $I \times J$, the Darboux sums $L(P, Q, F)$, $U(P, Q, F)$ on a rectangle, the lower and upper integrals, and the integral $\int_{I \times J} F$.

1. ($n = 1$) For real numbers $a < b$ put $R = \{te_1 : t \in \mathbb{R},\ a \le t \le b\} \subseteq \mathbb{R}^1$. Let $f : R \to \mathbb{R}$ and define $g : [a, b] \to \mathbb{R}$ by $g(t) = f(te_1)$.
   - (i) $R$ is a nondegenerate closed box and $f(R) = g([a, b])$. Hence $f$ is bounded exactly when $g$ is bounded.
   - (ii) For each partition $P$ of $[a, b]$, the function $\mathbf{P}_P$ with value $P$ at $1$ is a partition of $R$, and every partition of $R$ is $\mathbf{P}_P$ for exactly one $P$. If $f$ is bounded, then $L(\mathbf{P}_P, f) = L(P, g)$ and $U(\mathbf{P}_P, f) = U(P, g)$ for every $P$.
   - (iii) If $f$ is bounded, then $\underline{\int_R} f = \underline{\int_a^b} g$ and $\overline{\int_R} f = \overline{\int_a^b} g$.
   - (iv) $f$ is Riemann integrable on $R$ exactly when $g$ is Riemann integrable on $[a, b]$, and then $\int_R f = \int_a^b g$.
2. ($n = 2$) For real numbers $a < b$, $c < d$ put $I = [a, b]$, $J = [c, d]$ and $R = \varphi(I \times J) \subseteq \mathbb{R}^2$. Let $f : R \to \mathbb{R}$ and define $F : I \times J \to \mathbb{R}$ by $F(x, y) = f(\varphi(x, y))$.
   - (i) $R$ is a nondegenerate closed box and $f(R) = F(I \times J)$. Hence $f$ is bounded exactly when $F$ is bounded.
   - (ii) For each partition $(P, Q)$ of $I \times J$, the function $\mathbf{P}_{(P, Q)}$ with values $P$, $Q$ at $1$, $2$ is a partition of $R$, and every partition of $R$ is $\mathbf{P}_{(P, Q)}$ for exactly one $(P, Q)$. If $f$ is bounded, then $L(\mathbf{P}_{(P, Q)}, f) = L(P, Q, F)$ and $U(\mathbf{P}_{(P, Q)}, f) = U(P, Q, F)$ for every $(P, Q)$.
   - (iii) If $f$ is bounded, then $\underline{\int_R} f = \underline{\int_{I \times J}} F$ and $\overline{\int_R} f = \overline{\int_{I \times J}} F$.
   - (iv) $f$ is Riemann integrable on $R$ exactly when $F$ is Riemann integrable on $I \times J$, and then $\int_R f = \int_{I \times J} F$.
3. (Transporting back) In (1), if $g : [a, b] \to \mathbb{R}$ is given first, the function $f : R \to \mathbb{R}$ with value $g(x_1)$ at $x \in R$ is the unique function satisfying $g(t) = f(te_1)$. In (2), if $F : I \times J \to \mathbb{R}$ is given first, the function $f : R \to \mathbb{R}$ with value $F(\varphi^{-1}(z))$ at $z \in R$ is the unique function satisfying $F(x, y) = f(\varphi(x, y))$. Hence every fact about Riemann integrals of functions on $[a, b]$ and on $I \times J$ can be read, through (1) and (2), as a fact about functions on boxes, and conversely.
:::

## 직관

이 사이트는 실수의 집합 $\mathbb{R}$과 $\mathbb{R}^1$, 곱집합 $\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$를 서로 다른 집합으로 둡니다. 그래서 구간 $[a, b]$ 위의 적분, 직사각형 $I \times J$ 위의 적분, $\mathbb{R}^n$의 상자 위의 적분은 정의로는 서로 다른 세 가지입니다. 이 항목은 셋이 실제로는 같은 계산이라는 것, 곧 $te_1$과 $\varphi$로 옮기면 분할, 작은 상자, 다르부 합, 적분값이 하나하나 맞아떨어진다는 것을 보입니다.

비유하자면 같은 땅의 지도를 두 가지 좌표계로 그린 것입니다. 좌표를 바꾸는 규칙($te_1$, $\varphi$)이 거리를 바꾸지 않으므로, 한 지도에서 잰 넓이와 다른 지도에서 잰 넓이가 같습니다. 비유와 맞는 곳은 "작은 상자가 작은 구간이나 작은 직사각형으로 옮겨지고 그 위의 값의 집합이 그대로"라는 점입니다.

## 증명

:::idea
분할끼리, 작은 상자끼리 하나씩 맞춘다. 맞춘 작은 상자 위의 값의 집합이 같으므로 하한과 상한이 같고, 부피가 길이나 넓이와 같으므로 다르부 합이 항별로 같다. 첨수 열 위의 합은 전단사로 옮겨 1차원의 합이나 이중 합으로 바꾼다.
:::

:::hint
(1)의 (ii): $R_\alpha = \{te_1 : t_{\alpha(1)-1} \le t \le t_{\alpha(1)}\}$이므로 $f(R_\alpha) = g([t_{\alpha(1)-1}, t_{\alpha(1)}])$이다.
:::

:::hint
(2)의 (ii): 곱집합 위의 합을 반복 합으로 바꾼 뒤, 안쪽과 바깥쪽 합을 $\sum_{j=1}^{q}$, $\sum_{i=1}^{p}$ 꼴로 읽는다.
:::

:::proof
"상자 ($n$)", "상자 분할 ($n$)", "대응 ($n$)", "합 ($n$)"은 각각 [[closed-box-in-rn]], [[partition-of-a-box]], [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], [[sum-over-a-finite-set]]의 번호이다. 두 집합이 같은 것은 같은 원소를 가질 때이고, 상 $h(D) = \{h(p) : p \in D\}$는 [[image-and-preimage]]의 것이다.

**1의 증명.** (i): 상자 (7)의 (i)에 의해 $R$는 $ae_1$과 $be_1$이 정하는 닫힌 상자이고, $a < b$이므로 비퇴화이다. 실수 $s$가 $f(R)$에 드는 것은 정확히 $s = f(te_1)$($a \le t \le b$)일 때, 곧 $s = g(t)$인 $t \in [a, b]$가 있을 때이므로 $f(R) = g([a, b])$이다. [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 정의에 의해 $f$가 유계인 것은 $f(R)$가 유계일 때이고, [[bounded-function]]의 (2)에 의해 $g$가 유계인 것은 $g([a, b])$가 유계일 때이다.

(ii): 상자 분할 (8)의 (i)에 의해 $\mathbf{P}_P$는 $R$의 분할이고, $R$의 분할 $\mathbf{P}$는 $P_1$이 $[a, b]$의 분할인 것이므로 $\mathbf{P} = \mathbf{P}_{P_1}$이다. $\mathbf{P}_P = \mathbf{P}_{P'}$이면 $1$에서의 값을 비교해 $P = P'$이다. $P$의 점을 $t_0, \dots, t_\ell$이라 하자. 같은 (8)의 (i)에 의해 $\alpha$에 $\alpha(1)$을 짝짓는 함수 $\Lambda(\mathbf{P}_P) \to \{1, \dots, \ell\}$은 전단사이고, $i = \alpha(1)$이면 $R_\alpha = \{te_1 : t_{i-1} \le t \le t_i\}$, $\operatorname{vol}(R_\alpha) = \Delta t_i$이다. (i)과 같은 논법으로 $f(R_\alpha) = g([t_{i-1}, t_i])$이므로 $m_\alpha(f) = \inf g([t_{i-1}, t_i])$, 곧 [[darboux-sums]]의 $m_i(g)$이고, 같은 방식으로 $M_\alpha(f) = M_i(g)$이다. 그 전단사의 역함수를 $h$라 하면 합 (3)과 합 (2)의 (i)에 의해
$$
\begin{aligned}
&L(\mathbf{P}_P, f) \\
&\quad = \sum_{\alpha \in \Lambda(\mathbf{P}_P)} m_\alpha(f) \operatorname{vol}(R_\alpha) \\
&\quad = \sum_{i \in \{1, \dots, \ell\}} m_{h(i)}(f) \operatorname{vol}(R_{h(i)}) \\
&\quad = \sum_{i=1}^{\ell} m_i(g)\,\Delta t_i = L(P, g)
\end{aligned}
$$
이다. 셋째 줄에서 $h(i)(1) = i$이므로 항이 $m_i(g)\,\Delta t_i$이다. $U$도 $m$을 $M$으로 바꾸어 같다.

(iii): (ii)에 의해 실수 $s$가 $\{L(\mathbf{P}, f) : \mathbf{P}\text{는 } R\text{의 분할}\}$에 드는 것은 정확히 $s = L(\mathbf{P}_P, f) = L(P, g)$인 $[a, b]$의 분할 $P$가 있을 때이므로, 두 하합의 집합은 같은 집합이다. 같은 집합의 상한은 같으므로([[upper-bound-and-supremum]]의 상한의 유일성) 하적분이 같다. 상합의 집합과 하한도 같다.

(iv): [[riemann-integral-on-a-box|상자 위의 리만 적분]]과 [[riemann-integral]]의 정의에 의해 두 쪽 모두 "유계이고 하적분 = 상적분"이 적분가능의 뜻이고, (i)과 (iii)에 의해 두 조건이 같으며, 그때 공통값이 같다.

**2의 증명.** (i): 상자 (7)의 (ii)에 의해 $R$는 $\varphi(a, c)$와 $\varphi(b, d)$가 정하는 닫힌 상자이고 $a < b$, $c < d$이므로 비퇴화이다. 실수 $s$가 $f(R)$에 드는 것은 정확히 $s = f(\varphi(p)) = F(p)$인 $p \in I \times J$가 있을 때이므로 $f(R) = F(I \times J)$이다. [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 정의에 의해 $F$가 유계인 것은 $F(I \times J)$가 유계일 때이다.

(ii): 상자 분할 (8)의 (ii)에 의해 $\mathbf{P}_{(P, Q)}$는 $R$의 분할이고, $R$의 분할 $\mathbf{P}$는 $(P_1, P_2)$가 $I \times J$의 분할인 것이므로 $\mathbf{P} = \mathbf{P}_{(P_1, P_2)}$이다. 두 자리의 값을 비교하면 그런 순서쌍은 하나뿐이다([[cartesian-product]]). $P$의 점을 $x_0, \dots, x_p$, $Q$의 점을 $y_0, \dots, y_q$라 하자. 같은 (8)의 (ii)에 의해 $\alpha$에 $(\alpha(1), \alpha(2))$를 짝짓는 함수 $\Lambda(\mathbf{P}) \to \{1, \dots, p\} \times \{1, \dots, q\}$는 전단사이고, $(i, j) = (\alpha(1), \alpha(2))$이면 $R_\alpha = \varphi(D_{i,j})$, $\operatorname{vol}(R_\alpha) = \Delta x_i \Delta y_j$이다. 여기서 $D_{i,j}$는 $(P, Q)$의 $(i, j)$번째 작은 직사각형이다. (i)과 같은 논법으로 $f(R_\alpha) = F(D_{i,j})$이므로 $m_\alpha(f) = m_{i,j}(F)$, $M_\alpha(f) = M_{i,j}(F)$이다([[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 $m_{i,j}$, $M_{i,j}$). $K = \{1, \dots, p\} \times \{1, \dots, q\}$로 두고, 그 전단사의 역함수로 합 (3)을 쓰고, 합 (7)로 곱집합 위의 합을 $i$가 바깥인 반복 합으로 바꾼 뒤 합 (2)의 (i)을 안쪽 합과 바깥쪽 합에 쓰면
$$
\begin{aligned}
&L(\mathbf{P}, f) \\
&\quad = \sum_{(i, j) \in K} m_{i,j}(F)\,\Delta x_i \Delta y_j \\
&\quad = \sum_{i=1}^{p} \Bigl( \sum_{j=1}^{q} m_{i,j}(F)\,\Delta x_i \Delta y_j \Bigr)
\end{aligned}
$$
이고, 이것은 [[finite-double-sum-of-reals]]의 $i$가 바깥인 이중 합, 곧 정의에 의해 $L(P, Q, F)$이다. $U$도 같다.

(iii), (iv): (1)의 (iii), (iv)와 같은 논법으로, (ii)에 의해 하합의 집합과 상합의 집합이 같고, [[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 정의와 비교한다.

**3의 증명.** $g$가 주어지면 [[real-function-space]]의 (G)로 $f$가 정해지고, 대응 (2)에 의해 $(te_1)_1 = t$이므로 $f(te_1) = g(t)$이다. $f'$도 그 등식을 만족하면 $R$의 점은 모두 $te_1$ 꼴이므로(대응 (2)) 모든 점에서 $f' = f$이다. $F$가 주어지면, 대응 (3)에 의해 $\varphi$는 전단사이므로 $z \in R = \varphi(I \times J)$이면 $\varphi^{-1}(z) \in I \times J$이고([[inverse-function]]) $f$가 정해진다. $f(\varphi(x, y)) = F(\varphi^{-1}(\varphi(x, y))) = F(x, y)$이고, 유일성은 $R$의 점이 모두 $\varphi(x, y)$ 꼴이라는 것에서 나온다. 마지막 문장은 (1), (2)를 그렇게 정한 $f$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[직사각형 위의 적분을 상자 위의 적분으로]
직사각형 위의 리만 적분의 상수함수 꼴을 옮겨 봅시다. $I = [0, 3]$, $J = [1, 2]$이고 $F$가 값이 $-2$인 상수함수이면 $F$는 적분가능하고 $\int_{I \times J} F = -2 \cdot 3 \cdot 1 = -6$입니다([[riemann-integral-on-a-rectangle|직사각형 위의 리만 적분]]의 (6)). (3)의 $f$는 $(0, 1)$과 $(3, 2)$가 정하는 $\mathbb{R}^2$의 상자 위의 값이 $-2$인 상수함수이고, (2)의 (iv)에 의해 $\int_R f = -6$입니다. 이것은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)이 주는 $-2 \cdot \operatorname{vol}(R) = -2 \cdot 3 = -6$과 맞습니다.
:::

:::example[구간 위의 함수와 ℝ¹ 의 상자]
$[0, 1]$ 위의 $g(t) = t$의 [[uniform-partition|균등 분할]] $P_m$에 대한 다르부 합은 $L(P_m, g) = \tfrac{m - 1}{2m}$, $U(P_m, g) = \tfrac{m + 1}{2m}$입니다(작은 구간 $[\tfrac{i - 1}{m}, \tfrac{i}{m}]$에서 하한과 상한이 양 끝값이고, $\sum_{i=1}^{m} i = \tfrac{m(m + 1)}{2}$, [[sum-of-integers-and-squares]]의 (1)). (3)의 $f(x) = x_1$은 $\{te_1 : 0 \le t \le 1\}$ 위의 함수이고, (1)의 (ii)에 의해 $1$에서의 값이 $P_m$인 분할에서 같은 두 수가 $f$의 다르부 합입니다. 모든 $m$에서 $L \le \tfrac{1}{2} \le U$이고, 두 수의 차 $\tfrac{1}{m}$은 [[archimedean-property]]의 (3)에 의해 얼마든지 작아지므로, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (10)에 의해 $f$는 적분가능하고 적분은 $\tfrac{1}{2}$입니다. (1)의 (iv)에 의해 $\int_0^1 g = \tfrac{1}{2}$이기도 합니다.
:::

## 확인 질문

:::check[$\mathbb{R}^1$의 상자 $\{te_1 : 0 \le t \le 1\}$ 위에서 $x_1$이 유리수이면 $1$, 아니면 $0$인 함수는 적분가능한가?]
아닙니다. (1)의 $g$는 $[0, 1]$ 위의 디리클레 함수이고, [[dirichlet-function|디리클레 함수]]의 (4)에 의해 하적분 $0$과 상적분 $1$이 다릅니다. (1)의 (iii)에 의해 상자 위의 함수도 하적분과 상적분이 $0$, $1$이므로 적분가능하지 않습니다.
:::

:::check[(2)에서 $(P, Q) = (\{a, b\}, \{c, d\})$이면 $\mathbf{P}_{(P, Q)}$는 어떤 분할인가?]
$1$, $2$에서의 값이 $\{a, b\}$, $\{c, d\}$인 분할, 곧 [[partition-of-a-box|상자의 분할]]의 (6)의 가장 간단한 분할입니다. 그 작은 상자는 $R$ 하나이고, $f$가 유계이면 (2)의 (ii)와 [[darboux-sums-on-a-rectangle|직사각형 위의 다르부 합]]의 (9)에 의해 $L(\mathbf{P}_{(P, Q)}, f) = L(\{a, b\}, \{c, d\}, F) = \inf F(I \times J) \cdot (b - a)(d - c)$입니다.
:::
