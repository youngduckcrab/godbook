---
title: ℝⁿ 의 상자 위의 리만–르베그 판정
title_en: Riemann–Lebesgue Criterion on a Box in ℝⁿ
aliases: [리만–르베그 판정, 르베그 판정, 르베그–비탈리 정리, Riemann–Lebesgue theorem in Rn, Lebesgue criterion for Riemann integrability, Lebesgue–Vitali theorem]
kind: theorem
field: real-analysis
msc: ["26B15", "28A75"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 위의 유계함수가 리만 적분가능한 것은 정확히 그 불연속점의 집합이 ℝⁿ 의 영집합일 때이다. 적분가능하면 불연속점을 덮는 상자 덮개열을 2^p 등분 균등 분할의 진동이 큰 작은 상자로 식으로 정할 수 있고, 불연속점이 영집합이면 진동이 r 이상인 점의 집합은 부피가 0 이다. n = 1 이면 실수 위의 리만–르베그 판정과 같은 말이다."
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, natural-numbers-are-infinite, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, maximum-of-finite-set, power-of-a-real-number, sequence, limit-of-sequence, geometric-sequence-limit, geometric-series, sum-over-a-finite-set, real-function-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, interior-and-closure, compact-space, continuous-map, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, subboxes-and-covering-boxes, darboux-sums-on-a-box, riemann-integral-on-a-box, darboux-sums-and-mesh-on-a-box, riemann-integral-on-a-box-in-low-dimensions, set-of-content-zero, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, pairing-of-natural-numbers, null-set-of-reals, riemann-lebesgue-criterion, oscillation-of-a-function, rationals-are-dense, dirichlet-function, rn-identifications-and-concatenation, continuous-except-on-content-zero-is-integrable, null-set-in-rn, null-sets-and-content-zero, oscillation-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.4.1 소절 Oscillation and continuity, 디리클레 함수의 진동에 관한 문단 (p.117); 10.4.2 소절 The set of Riemann integrable functions, Theorem 10.4.3 과 그 증명 (p.118–120); 10.4.3 소절, Exercise 10.4.3, Exercise 10.4.5 (p.121); 10.1.6 소절, Exercise 10.1.11 (p.102)"
    checked: original
    note: "출처 10.4.1 소절(p.117)은 ℝ 위의 디리클레 함수가 모든 점에서 진동이 1 이라는 것을 '어느 구간이나 유리수와 무리수를 품는다'로 보인다. 반례 '첫째 성분이 유리수인 점에서만 1 인 함수'는 같은 발상을 상자 위에서 첫째 성분에 쓴 것이고, 출처 Exercise 10.4.5 (b)(p.121, 닫혀 있지 않은 영집합 E 에서 f|_{R∖E} 가 연속이지만 적분가능하지 않은 예를 찾아라)의 한 답이다. 그 반례의 둘째 문단은 출처 Exercise 10.4.3(p.121, 닫힌 영집합 밖에서 0 인 유계함수의 적분)에서 '닫힌' 가정이 쓰인다는 것과 이어진다. 출처 Theorem 10.4.3(p.118)은 'Let R ⊂ ℝⁿ be a closed rectangle and f : R → ℝ a bounded function. Then f is Riemann integrable if and only if the set of discontinuities of f is of measure zero' 로 이 항목의 (1)이고, 출처는 그 제목을 'Riemann–Lebesgue or Lebesgue–Vitali' 라 붙인다. 출처의 ⇐ 증명은 S_ε 가 콤팩트 영집합이므로 Proposition 10.3.7 로 유한 개의 열린 직사각형 O_1, …, O_k 로 덮고, T = R ∖ (O_1 ∪ ⋯ ∪ O_k) 의 점마다 진동이 작은 직사각형 T_x 를 잡아 유한 개를 고른 뒤, 그 직사각형들의 끝점으로 분할을 만든다. 이 항목의 ⇐ 증명은 직사각형의 끝점으로 분할을 만들지 않고 균등 분할 𝐏_m 을 쓰며, '어떤 번호부터 그 집합과 만나는 작은 상자가 모두 좋다'를 만족하는 집합의 족 𝒦 에 compact-space (1)의 (i)을 써서 유한 개에서 하나의 번호를 얻는다. 출처의 ⇒ 증명(p.120)은 분할마다 내부가 S_{1/k} 와 만나는 작은 직사각형의 부피 합을 어림하고, 작은 직사각형의 경계 G 를 Example 10.3.5 로 영집합이라 한 뒤 S = ⋃ S_{1/k} 를 가산 합집합으로 다룬다. 이 항목의 ⇒ 증명은 (2)의 상자 덮개열을 식으로 정하고, 분할의 경계에 있는 점은 oscillation-in-rn (5)의 (ii)의 작은 상자 하나로 다루므로 경계 G 와 S_{1/k} 의 합집합을 쓰지 않는다. Exercise 10.1.11 의 (b)(p.102)는 [0, 1] × [0, 1] 위에서 x 나 y 가 유리수이면 1, 아니면 0 인 함수가 적분가능하지 않음을 보이라고 하고, 반례 '첫째 성분이 유리수인 점에서만 1 인 함수'는 같은 발상이다."
  - ref: trench-real-analysis
    loc: "3.5 A More Advanced Look at the Existence of the Proper Riemann Integral, Lemma 3.5.4, trench_real_analysis.tex:12533–12545; Theorem 3.5.6 과 그 증명, trench_real_analysis.tex:12738–12789; 7.1 Definition and Existence of the Multiple Integral, Example 7.1.6, trench_real_analysis.tex:32285–32297"
    checked: original
    note: "Trench 의 Theorem 3.5.6 은 닫힌구간 [a, b] 위의 유계함수가 적분가능한 것과 불연속점의 집합이 Lebesgue measure zero 인 것이 같다는 1차원의 정리이고, Lemma 3.5.4 는 적분가능성을 E_ρ = {x : w_f(x) ≥ ρ} 가 길이의 합이 작은 유한 개의 열린구간으로 덮이는 것으로 판정한다. 이 항목의 (3)과 ⇐ 증명의 첫 단계(S_ε 를 부피의 합이 작은 유한 개의 상자로 덮는다)가 그 n차원 꼴이다. 7.1절의 Example 7.1.6 은 [0, 1] × [0, 1] 위에서 대각선 선분 위에서만 불연속인 함수가 그 선분이 zero content 이므로 적분가능하다고 하고, 예시 '반평면에서 뛰는 함수'는 선분 위에서만 불연속인 함수가 적분가능하다는 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl II 의 content zero 이름 검색, ⇐ 증명의 ρ 상수와 덮는 상자 (4)(iii) 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 작은 상자 $R_\alpha$와 첨수 열의 집합 $\Lambda$는 [[partition-of-a-box|상자의 분할]]의 것이다. 유계, 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$와 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 리만 적분가능은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이며, $2^p$등분 균등 분할 $\mathbf{P}^{(p)}$는 [[darboux-sums-and-mesh-on-a-box|상자 위의 다르부 합과 메시]]의 (14)의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, $\mathbb{R}^n$의 영집합, 상자 덮개열과 그 총부피, 닫힌 상자열 $(C_l)$은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. 연속과 불연속, 점에서의 진동 $o(f, x)$와 $S_r$은 [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 것이다. 아래에서 $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고, $f : R \to \mathbb{R}$는 유계이다.

**불연속점의 집합.** $f$가 불연속인 $R$의 점 전체의 집합을 $D_f$로 쓴다. 곧 $D_f = \{x \in R : f\text{는 } x\text{에서 불연속}\}$이다. 이 기호는 [[riemann-lebesgue-criterion|리만–르베그 판정]]의 $D_f$와 같은 글자이고 정의역이 상자라는 것만 다르다. 사상의 전미분 $Df(p)$와는 다른 기호이다.

다음이 성립한다.

1. (판정) $f$가 리만 적분가능한 것은 정확히 $D_f$가 $\mathbb{R}^n$의 영집합일 때이다.
2. (적분가능할 때의 상자 덮개열) $f$가 리만 적분가능하다고 하자. 자연수 $p$마다, $U(\mathbf{P}^{(q)}, f) - L(\mathbf{P}^{(q)}, f) < (1/4)^p$인 자연수 $q$ 가운데 가장 작은 것을 $n_p$라 한다([[darboux-sums-and-mesh-on-a-box|상자 위의 다르부 합과 메시]]의 (14)의 (ii)에 의해 정해진다). $m_p = 2^{n_p}$, $\mathbf{Q}_p = \mathbf{P}^{(n_p)}$로 두고 $\mathbf{Q}_p$의 작은 상자를 $R^{[p]}_\alpha$로, 그 $m_\alpha$, $M_\alpha$를 $m^{[p]}_\alpha$, $M^{[p]}_\alpha$로 쓴다.
   $$
   \begin{aligned}
   \Gamma_p = \bigl\{&\alpha \in \Lambda(\mathbf{Q}_p) : \\
   &(1/2)^p \le M^{[p]}_\alpha - m^{[p]}_\alpha\bigr\}
   \end{aligned}
   $$
   로 두자.
   - (i) 모든 자연수 $p$에서 $\sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha) < (1/2)^p$이다.
   - (ii) $R$, $(m_p)$, $(\Gamma_p)$로 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (6)의 (ii)에서 정한 닫힌 상자열 $(C_l)$은 $R$와 $f$만으로 정해지고, 총부피가 $1$ 이하인 $D_f$의 상자 덮개열이다.
3. (진동이 큰 점의 집합) $D_f$가 $\mathbb{R}^n$의 영집합이면 모든 양수 $r$에서 $S_r$은 부피가 $0$이다.
4. ($n = 1$) $n = 1$이고 $R$가 $ae_1$과 $be_1$이 정하는 닫힌 상자라 하자($a < b$인 실수 $a$, $b$를 같은 글자로 쓴다). $g : [a, b] \to \mathbb{R}$를 $g(t) = f(te_1)$로 정하면 $D_f = \{te_1 : t \in D_g\}$이고, $D_f$가 $\mathbb{R}^1$의 영집합인 것은 정확히 $D_g$가 영집합([[null-set-of-reals|ℝ 의 영집합]])일 때이다. 따라서 $n = 1$에서 (1)은 [[riemann-lebesgue-criterion|리만–르베그 판정]]의 (1)과 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)가 함께 주는 것과 같은 말이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, closed boxes, nondegenerate boxes and the volume $\operatorname{vol}$ are as in the entry on closed boxes in $\mathbb{R}^n$; subboxes $R_\alpha$ and sets of index sequences $\Lambda$ are as in the entry on partitions of a box. Boundedness, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ and $m_\alpha$, $M_\alpha$ are as in the entry on Darboux sums on a box; Riemann integrability is as in the entry on the Riemann integral on a box; the uniform partition $\mathbf{P}^{(p)}$ into $2^p$ parts is that of (14) of the entry on Darboux sums and mesh on a box. Sets of content zero are as in the entry on sets of content zero, and null sets in $\mathbb{R}^n$, box cover sequences with their total volume and the sequence of closed boxes $(C_l)$ are as in the entry on null sets in $\mathbb{R}^n$. Continuity and discontinuity, the oscillation $o(f, x)$ at a point and $S_r$ are as in the entry on oscillation of a function on a box in $\mathbb{R}^n$. Below, $R$ is the nondegenerate closed box in $\mathbb{R}^n$ determined by $a$ and $b$, and $f : R \to \mathbb{R}$ is bounded.

**The set of discontinuities.** We write $D_f$ for the set of all points of $R$ at which $f$ is discontinuous; that is, $D_f = \{x \in R : f \text{ is discontinuous at } x\}$. This is the same letter as $D_f$ in the entry on the Riemann–Lebesgue criterion, differing only in that the domain is a box. It is a different symbol from the total derivative $Df(p)$ of a map.

The following hold.

1. (The criterion) $f$ is Riemann integrable exactly when $D_f$ is a null set in $\mathbb{R}^n$.
2. (A box cover sequence when $f$ is integrable) Suppose $f$ is Riemann integrable. For each natural number $p$, let $n_p$ be the least natural number $q$ with $U(\mathbf{P}^{(q)}, f) - L(\mathbf{P}^{(q)}, f) < (1/4)^p$ (it is determined by (14)(ii) of the entry on Darboux sums and mesh on a box). Put $m_p = 2^{n_p}$ and $\mathbf{Q}_p = \mathbf{P}^{(n_p)}$, write $R^{[p]}_\alpha$ for the subboxes of $\mathbf{Q}_p$ and $m^{[p]}_\alpha$, $M^{[p]}_\alpha$ for their $m_\alpha$, $M_\alpha$, and put
   $$
   \begin{aligned}
   \Gamma_p = \bigl\{&\alpha \in \Lambda(\mathbf{Q}_p) : \\
   &(1/2)^p \le M^{[p]}_\alpha - m^{[p]}_\alpha\bigr\}.
   \end{aligned}
   $$
   - (i) For every natural number $p$, $\sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha) < (1/2)^p$.
   - (ii) The sequence of closed boxes $(C_l)$ defined in (6)(ii) of the entry on null sets in $\mathbb{R}^n$ from $R$, $(m_p)$ and $(\Gamma_p)$ is determined by $R$ and $f$ alone, and it is a box cover sequence of $D_f$ with total volume at most $1$.
3. (The set of points with large oscillation) If $D_f$ is a null set in $\mathbb{R}^n$, then $S_r$ has content zero for every positive $r$.
4. ($n = 1$) Let $n = 1$ and let $R$ be the closed box determined by $ae_1$ and $be_1$ (the same letters denote real numbers $a < b$). If $g : [a, b] \to \mathbb{R}$ is defined by $g(t) = f(te_1)$, then $D_f = \{te_1 : t \in D_g\}$, and $D_f$ is a null set in $\mathbb{R}^1$ exactly when $D_g$ is a null set (in the sense of the entry on null sets of reals). Hence for $n = 1$, (1) says the same as (1) of the entry on the Riemann–Lebesgue criterion and (1)(iv) of the entry on one- and two-dimensional integrals and integrals on boxes together.
:::

## 직관

리만 적분가능성을 가로막는 것은 "작은 상자 안에서 값이 크게 흔들리는 곳"입니다. 흔들림이 큰 작은 상자들의 부피 합이 작으면 상합과 하합의 차가 작고, 거꾸로 상합과 하합의 차가 작으면 흔들림이 큰 작은 상자들의 부피 합이 작습니다. 이 판정은 이 대응을 점의 언어로 바꾼 것입니다. 흔들림이 남는 점, 곧 불연속점들이 "부피가 없는" 집합을 이루면 적분가능합니다.

$\Rightarrow$ 방향에서 $\Gamma_p$의 작은 상자들은 진동이 $(1/2)^p$ 이상인 것들이고, 상합과 하합의 차가 $(1/4)^p$보다 작으므로 부피 합은 $(1/2)^p$보다 작습니다. 진동이 $c > 0$인 불연속점은 $(1/2)^p$가 $c/2$보다 작아지는 모든 $p$에서 $\Gamma_p$의 어떤 작은 상자에 들므로 끝없이 여러 번 덮입니다.

$\Leftarrow$ 방향에서는 진동이 $\varepsilon$ 이상인 점의 집합 $S_\varepsilon$이 쓰입니다. 이 집합은 콤팩트한 영집합이라 부피가 $0$이므로 유한 개의 상자로 작게 덮을 수 있고, 그 밖의 점에서는 진동이 $\varepsilon$보다 작습니다. 분할을 충분히 잘게 하면 모든 작은 상자는 진동이 작거나, 그 유한 개의 상자를 조금 넓힌 것 안에 듭니다. "충분히 잘게"가 하나의 번호로 정해진다는 것은 $R$의 콤팩트성에서 나옵니다.

## 증명

:::idea
$\Rightarrow$: (2)의 상자 덮개열을 만든다. 진동이 큰 작은 상자의 부피 합은 상합과 하합의 차로 어림되고, 불연속점은 [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 (5)의 (ii)에 의해 진동이 큰 작은 상자에 든다.

$\Leftarrow$: $S_\varepsilon$을 부피의 합이 작은 유한 개의 상자로 덮고, 균등 분할의 작은 상자가 모두 "진동이 작거나 넓힌 덮개 상자 안에 든다"가 되는 번호가 있음을, 그런 번호가 있는 집합의 족이 두 집합의 합집합에 닫혀 있다는 것과 $R$의 콤팩트성으로 보인다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]], "덮는 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "적분 ($n$)"은 [[riemann-integral-on-a-box]], "메시 ($n$)"은 [[darboux-sums-and-mesh-on-a-box]], "유한 합 ($n$)"은 [[sum-over-a-finite-set]], "영집합 ($n$)"은 [[null-set-in-rn]], "진동 ($n$)"은 [[oscillation-in-rn]]의 번호이다.

**2의 증명.** 메시 (14)의 (ii)를 $\varepsilon = (1/4)^p$에 쓰면 그 집합 $A_\varepsilon$의 가장 작은 원소가 $n_p$이고, 이것은 $R$, $f$, $p$만으로 정해진다. [[power-of-a-real-number|거듭제곱]]의 (7)에 의해 $m_p = 2^{n_p}$은 자연수이고, $\mathbf{Q}_p$는 $R$의 $m_p$등분 균등 분할이다. $\Gamma_p$는 $\Lambda(\mathbf{Q}_p)$의 부분집합으로서 $\mathbf{Q}_p$와 $f$로 정해진다. 그래서 영집합 (6)의 (ii)가 쓰이고 $(C_l)$은 $R$와 $f$만으로 정해진다.

(i) 다르부 (5)와 유한 합 (5)의 (iii)(나머지 항 $(M^{[p]}_\alpha - m^{[p]}_\alpha)\operatorname{vol}(R^{[p]}_\alpha)$은 다르부 (4)와 분할 (2)에 의해 $0$ 이상), 유한 합 (4)의 (ii)에 의해
$$
\begin{aligned}
&\left(\frac{1}{2}\right)^p \sum_{\alpha \in \Gamma_p} \operatorname{vol}(R^{[p]}_\alpha) \\
&\quad \le \sum_{\alpha \in \Gamma_p} (M^{[p]}_\alpha - m^{[p]}_\alpha) \operatorname{vol}(R^{[p]}_\alpha) \\
&\quad \le U(\mathbf{Q}_p, f) - L(\mathbf{Q}_p, f) < \left(\frac{1}{4}\right)^p
\end{aligned}
$$
이다. 양변을 양수 $(1/2)^p$로 나누면 [[power-of-a-real-number|거듭제곱]]의 (2)의 (iii)에 의해 $(1/4)^p / (1/2)^p = (1/2)^p$이므로 주장이 나온다.

(ii) 영집합 (6)의 (ii)의 등식, (i)과 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (5)에 의해 총부피는 $\sum_{p=1}^{\infty} (1/2)^p = 1$ 이하이다([[geometric-series|등비급수]]의 (2)와 그 합 항목의 (3)).

$x \in D_f$라 하자. 진동 (2)에 의해 $c = o(f, x)$는 양수이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $(1/2)^p$의 수열은 $0$으로 수렴하므로, [[limit-of-sequence|수열의 극한]]의 정의를 양수 $c/2$에 써서 $(1/2)^{P} < c/2$인 자연수 $P$가 있고, [[power-of-a-real-number|거듭제곱]]의 (6)의 (iv)에 의해 $P \le p$인 모든 $p$에서 $(1/2)^p \le (1/2)^P < c/2$이다. 이런 $p$에서 진동 (5)의 (ii)를 분할 $\mathbf{Q}_p$에 쓰면 $x \in R^{[p]}_\gamma$이고 $c \le 2(M^{[p]}_\gamma - m^{[p]}_\gamma)$인 $\gamma$가 있으므로 $(1/2)^p < c/2 \le M^{[p]}_\gamma - m^{[p]}_\gamma$이고 $\gamma \in \Gamma_p$이다. 자연수 $M$이 주어지면 $M$과 $P$ 가운데 작지 않은 것을 $p$로 두면 $M \le p$, $\gamma \in \Gamma_p$, $x \in R^{[p]}_\gamma$이다. 따라서 $x$는 영집합 (6)의 (iii)의 조건을 만족하고, 영집합 (6)의 (iv)에 의해 $(C_l)$은 $D_f$의 상자 덮개열이다.

**3의 증명.** 진동 (3)의 (iii)에 의해 $S_r \subseteq D_f$이므로 영집합 (2)에 의해 $S_r$은 $\mathbb{R}^n$의 영집합이다. 진동 (3)의 (ii)에 의해 $S_r$은 $\mathbb{R}^n$의 콤팩트 부분집합이므로, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (2)에 의해 부피가 $0$이다.

**1의 증명 ($\Rightarrow$).** (2)의 (ii)이다.

**1의 증명 ($\Leftarrow$).** $D_f$가 영집합이라 하고 양수 $\eta$가 주어졌다고 하자. 적분 (9)의 (i)에 의해 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \eta$인 $R$의 분할 $\mathbf{P}$가 있음을 보이면 된다.

*준비.* $w = \sup f(R) - \inf f(R)$로 두면 다르부 (3)에 의해 $0 \le w$이다.
$$
\varepsilon = \frac{\eta}{\operatorname{vol}(R) + w + 1}
$$
로 두면 $\varepsilon$은 양수이다. (3)에 의해 $S = S_\varepsilon$은 부피가 $0$이므로, 부피의 합이 $\varepsilon/2$보다 작은 $S$의 유한 상자 덮개 $(B_j)_{j \in J}$가 있다. 이것을 하나 잡아 고정한다. $D$를 모든 $j \in J$에 걸친 $B_j$의 $n$개의 변의 길이의 합의 합으로 두면, 유한 합 (5)의 (iii)에 의해 $D$는 모든 $B_j$의 모든 변의 길이 이상인 $0$ 이상의 실수이다. $|J|$는 $J$의 원소의 개수이다.
$$
\begin{aligned}
\rho = \min\Bigl\{&\frac{1}{2}, \\
&\frac{\varepsilon}{8n(D + 2)^{n-1}(|J| + 1)}\Bigr\}
\end{aligned}
$$
로 두면 $\rho$는 양수이고 $2\rho \le 1$이다. 덮는 상자 (4)의 (iii)을 $\eta = 2\rho$에 쓰면 모든 $j \in J$에서
$$
\begin{aligned}
\operatorname{vol}(B_j^{+2\rho}) &\le \operatorname{vol}(B_j) \\
&\quad + 4\rho n (D + 2)^{n-1} \\
&\le \operatorname{vol}(B_j) + \frac{\varepsilon}{2(|J| + 1)}
\end{aligned}
$$
이고, 유한 합 (4)의 (i), (ii), (iv)에 의해
$$
\begin{aligned}
&\sum_{j \in J} \operatorname{vol}(B_j^{+2\rho}) \\
&\quad \le \sum_{j \in J} \operatorname{vol}(B_j) + \frac{|J|\,\varepsilon}{2(|J| + 1)} \\
&\quad < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. 이 부등식을 $(\ast)$로 부른다.

자연수 $m$마다 $R$의 $m$등분 균등 분할을 $\mathbf{P}_m$이라 하자. $\alpha \in \Lambda(\mathbf{P}_m)$가 **좋다**는 것을 "$M_\alpha - m_\alpha < \varepsilon$이거나, $R_\alpha \subseteq B_j^{+2\rho}$인 $j \in J$가 있다"로 정한다($m_\alpha$, $M_\alpha$, $R_\alpha$는 $\mathbf{P}_m$의 것). 이 말은 이 증명 안에서만 쓴다.

*집합족 $\mathcal{K}$.* $\mathbb{R}^n$의 부분집합 $T$ 가운데 "자연수 $N_0$이 있어, $N_0 \le m$인 모든 자연수 $m$과 $R_\alpha \cap T \ne \emptyset$인 모든 $\alpha \in \Lambda(\mathbf{P}_m)$가 좋다"를 만족하는 것 전체의 집합족을 $\mathcal{K}$라 하자.
- $\emptyset \in \mathcal{K}$이다($N_0 = 1$. $R_\alpha \cap \emptyset \ne \emptyset$인 $\alpha$가 없다).
- $T, T' \in \mathcal{K}$이고 $N_0$, $N_0'$이 각각의 번호이면, 둘 가운데 작지 않은 것을 번호로 두면 $T \cup T'$과 만나는 작은 상자는 $T$나 $T'$과 만나므로 좋다. 그래서 $T \cup T' \in \mathcal{K}$이다.
- $T \in \mathcal{K}$이고 $T'' \subseteq T$이면 $T''$과 만나는 작은 상자는 $T$와 만나므로 $T'' \in \mathcal{K}$이다.

*열린집합의 족 $\mathcal{V}$.* 다음 두 종류의 집합 전체를 $\mathcal{V}$라 하자.
- $\operatorname{Int} B_j^{+\rho}$ ($j \in J$).
- $c \in R$와 양수 $s$에 대하여
  $$
  \begin{aligned}
  T_{c,s} = \{&y \in R : |y_k - c_k| \le s \\
  &(k = 1, \dots, n)\}
  \end{aligned}
  $$
  로 둘 때, $\sup f(T_{c,s}) - \inf f(T_{c,s}) < \varepsilon$을 만족하는 $c$, $s$의 집합 $O_{c,s} = \{y \in \mathbb{R}^n : \text{모든 } k \text{에서 } |y_k - c_k| < s/2\}$. ($T_{c,s}$는 $c$를 원소로 가지므로 공집합이 아니다.)

$\operatorname{Int} B_j^{+\rho}$는 상자 (5)에 의해 열린집합이다. $O_{c,s}$는 $k$에서의 값이 $c_k - s/2$, $c_k + s/2$인 두 점이 정하는 비퇴화 닫힌 상자의 내부이므로(상자 (5), [[absolute-value]]의 (8)) 열린집합이다. 열린집합은 [[topology-examples]]의 (4)에 의해 거리위상의 열린집합이다.

*$\mathcal{V} \subseteq \mathcal{K}$.* 메시 (5)의 (ii)를 쓴다.
- $U = \operatorname{Int} B_j^{+\rho}$인 경우. $B_j$를 $c$와 $d$가 정한다고 하자. 메시 (5)의 (ii)에 의해 자연수 $N_0$이 있어 $N_0 \le m$이면 $\operatorname{mesh} \mathbf{P}_m < \rho$이다. $R_\alpha$가 $U$와 만나면 [[interior-and-closure]]의 (1)에 의해 $B_j^{+\rho}$의 점 $y \in R_\alpha$가 있고, 덮는 상자 (4)의 (i)에 의해 모든 $k$에서 $c_k - \rho \le y_k \le d_k + \rho$이다. $z \in R_\alpha$이면 메시 (3)에 의해 $|z_k - y_k| \le \operatorname{mesh} \mathbf{P}_m < \rho$이므로 $c_k - 2\rho \le z_k \le d_k + 2\rho$이고, $z \in B_j^{+2\rho}$이다(덮는 상자 (4)의 (i)). 그래서 $R_\alpha \subseteq B_j^{+2\rho}$이고 $\alpha$는 좋다.
- $U = O_{c,s}$인 경우. 자연수 $N_0$이 있어 $N_0 \le m$이면 $\operatorname{mesh} \mathbf{P}_m < s/2$이다. $R_\alpha$가 $U$와 만나는 점 $y$를 가지면, $z \in R_\alpha$에서 [[triangle-inequality]]의 (4)와 메시 (3)에 의해 $|z_k - c_k| \le |z_k - y_k| + |y_k - c_k| < s/2 + s/2 = s$이고, 분할 (2)에 의해 $z \in R$이므로 $z \in T_{c,s}$이다. 그래서 $R_\alpha \subseteq T_{c,s}$이고, 다르부 (1)의 (iii)에 의해 $M_\alpha - m_\alpha \le \sup f(T_{c,s}) - \inf f(T_{c,s}) < \varepsilon$이므로 $\alpha$는 좋다.

*$R \subseteq \bigcup \mathcal{V}$.* $x \in R$라 하자. $x \in S$이면 $x \in B_j$인 $j \in J$가 있고, 덮는 상자 (4)의 (ii)에 의해 $B_j \subseteq \operatorname{Int} B_j^{+\rho}$이다. $x \notin S$이면 $o(f, x) < \varepsilon$이므로 진동 (4)의 (ii)에 의해 $\sup f(T_{x,s}) - \inf f(T_{x,s}) < \varepsilon$인 양수 $s$가 있고, $x \in O_{x,s} \in \mathcal{V}$이다.

*번호 하나.* 상자 (3)에 의해 $R$는 $\mathbb{R}^n$의 콤팩트 부분집합이므로 [[compact-space]]의 (3)에 의해 $R \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다. $\mathcal{F} \subseteq \mathcal{K}$이므로 [[compact-space]]의 (1)의 (i)에 의해 $\bigcup \mathcal{F} \in \mathcal{K}$이고, 따라서 $R \in \mathcal{K}$이다. 그 번호 $N_0$을 $m$으로 두고 $\mathbf{P} = \mathbf{P}_m$이라 하자. 분할 (2)에 의해 모든 작은 상자는 $R$의 공집합이 아닌 부분집합이므로 $R$와 만나고, 따라서 $\Lambda(\mathbf{P})$의 모든 원소가 좋다.

*셈.* $G_1 = \{\alpha \in \Lambda(\mathbf{P}) : M_\alpha - m_\alpha < \varepsilon\}$, $G_2 = \Lambda(\mathbf{P}) - G_1$로 두자. $G_2$의 원소는 좋으므로 $R_\alpha \subseteq B_j^{+2\rho} \subseteq \bigcup_{j \in J} B_j^{+2\rho}$인 $j$가 있고, 덮는 상자 (5)와 $(\ast)$에 의해 $\sum_{\alpha \in G_2} \operatorname{vol}(R_\alpha) < \varepsilon$이다. 모든 $\alpha$에서 다르부 (1)의 (iii)에 의해 $0 \le M_\alpha - m_\alpha \le w$이다. 다르부 (5), 유한 합 (5)의 (ii), (4)의 (i), (ii), 분할 (4)와 유한 합 (5)의 (iii)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
&\quad = \sum_{\alpha \in G_1} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha) \\
&\qquad + \sum_{\alpha \in G_2} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha) \\
&\quad \le \varepsilon \sum_{\alpha \in G_1} \operatorname{vol}(R_\alpha) \\
&\qquad + w \sum_{\alpha \in G_2} \operatorname{vol}(R_\alpha) \\
&\quad \le \varepsilon \operatorname{vol}(R) + w \varepsilon \\
&\quad < \varepsilon(\operatorname{vol}(R) + w + 1) = \eta
\end{aligned}
$$
이다.

**4의 증명.** [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 (6)에 의해 $t \in [a, b]$에서 $f$가 $te_1$에서 연속인 것은 정확히 $g$가 $t$에서 연속일 때이고, 상자 (7)의 (i)에 의해 $R = \{te_1 : a \le t \le b\}$이므로 $D_f = \{te_1 : t \in D_g\}$이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $te_1 = se_1$이면 $t = s$이므로 $\{t \in \mathbb{R} : te_1 \in D_f\} = D_g$이고, 영집합 (7)의 (iv)에 의해 둘째 문장이 나온다. 마지막 문장: [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (i)에 의해 $g$는 유계이고 그 (iv)에 의해 $f$가 적분가능한 것은 정확히 $g$가 적분가능할 때이며, [[riemann-lebesgue-criterion|리만–르베그 판정]]의 (1)에 의해 이것은 정확히 $D_g$가 영집합일 때이다.
:::

## 예시와 반례

:::example[반평면에서 뛰는 함수]
$R$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이고 $f(y) = 1$ ($y_1 \ge 1/2$), $f(y) = 0$ ($y_1 < 1/2$)라 합시다. [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 예시 '반평면에서 뛰는 함수의 진동'에서 본 것처럼 진동이 $0$이 아닌 점은 첫째 성분이 $1/2$인 점뿐이므로 그 항목의 (2)에 의해 $D_f = \{x \in R : x_1 = 1/2\}$이고, 이것은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (3)의 (iii)의 초평면의 부분집합이므로 영집합입니다. (1)에 의해 $f$는 리만 적분가능합니다.

(2)의 덮개열을 따라가 봅시다. $2^q$등분 균등 분할에서 $f$가 상수가 아닌 작은 상자는 첫째 성분의 범위가 $1/2$를 품고 $1/2$보다 작은 점도 품는 것, 곧 첫째 성분이 $1/2 - (1/2)^q$부터 $1/2$까지인 한 줄의 $2^q$개이고, 그 부피 합은 $(1/2)^q$이며 그 위의 진동은 $1$입니다. 그래서 $U - L = (1/2)^q$이고, $(1/2)^q < (1/4)^p = (1/2)^{2p}$인 가장 작은 $q$는 $n_p = 2p + 1$입니다. $\Gamma_p$는 그 한 줄의 작은 상자들이고 부피 합은 $(1/2)^{2p+1} < (1/2)^p$입니다.
:::

:::counterexample[첫째 성분이 유리수인 점에서만 1 인 함수]
$R$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이고, $f(y) = 1$ ($y_1$이 유리수), $f(y) = 0$ ($y_1$이 무리수)이라 합시다. $R$의 점 $x$와 양수 $\delta$가 주어지면, $t$를 $\delta$와 $1$ 가운데 작은 것의 절반이라 할 때 $x_1 \le 1/2$이면 $x_1$과 $x_1 + t$ 사이에, $x_1 > 1/2$이면 $x_1 - t$와 $x_1$ 사이에 유리수와 무리수가 하나씩 있습니다([[rationals-are-dense]]의 (2), [[dirichlet-function|디리클레 함수]]의 (1)). 첫째 성분만 그 수로 바꾼 점들은 $R$에 들고 $x$와의 거리가 $t < \delta$ 이하이므로([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (ii)), $B_R(x, \delta)$에서 $f$는 값 $1$과 $0$을 모두 갖습니다. 그래서 모든 점에서 진동이 $1$이고, [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 (2)에 의해 $D_f = R$입니다. $R$는 비퇴화 닫힌 상자이므로 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (3)에 의해 영집합이 아니고, (1)에 의해 $f$는 리만 적분가능하지 않습니다.

한편 $f$의 값이 $0$이 아닌 점의 집합 $\{y \in R : y_1 \text{은 유리수}\}$는 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (3)의 (iii)과 (2)에 의해 영집합입니다. 그러므로 영집합 밖에서 $0$인 유계함수라고 해서 적분가능하다는 보장은 없습니다. 판정이 보는 것은 값이 $0$이 아닌 점의 집합이 아니라 불연속점의 집합입니다.
:::

## 확인 질문

:::check[$f$가 $R$의 모든 점에서 연속이면 (1)은 무엇을 말하는가?]
$D_f = \emptyset$이고, [[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)에 의해 $\emptyset$은 영집합이므로 $f$는 리만 적분가능합니다. 이것은 부피가 $0$인 집합 밖에서 연속인 유계함수가 적분가능하다는 [[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수]]의 (1)의 $E = \emptyset$인 경우와 같은 결론입니다.
:::

:::check[(2)의 덮개열의 상자들은 불연속점만 품는가?]
그렇지 않습니다. 예시 '반평면에서 뛰는 함수'에서 $p = 1$이면 $n_1 = 3$이고, $\Gamma_1$의 작은 상자들은 첫째 성분이 $3/8$부터 $1/2$까지인 한 줄입니다. 그 가운데 하나는 점 $(2/5, 1/2)$를 품지만, $2/5 \ne 1/2$이므로 $f$는 이 점에서 연속입니다. 상자 덮개열은 $D_f$를 덮기만 하면 되고, 상자들의 합집합이 $D_f$보다 클 수 있습니다. 덮개열이 정하는 것은 $D_f$가 영집합이라는 것입니다.
:::
