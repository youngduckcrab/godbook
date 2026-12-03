---
title: 적분가능한 함수의 그래프는 부피가 0
title_en: The Graph of an Integrable Function Has Content Zero
aliases: [그래프의 부피, 연속함수의 그래프는 부피가 0, graph of an integrable function, graph has zero content]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 위의 리만 적분가능한 함수 f 의 그래프, 곧 x 와 f(x)e₁ 을 이어 붙인 점 전체의 집합은 ℝⁿ⁺¹ 에서 부피가 0 이다. 분할마다 작은 상자와 그 위의 하한·상한 사이의 구간을 이어 붙인 상자들이 그래프를 덮고, 그 부피의 합이 상합과 하합의 차이다. 연속함수의 그래프와 구간 위의 적분가능한 함수의 평면 그래프도 부피가 0 이다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, telescoping-sum, finite-sum-of-reals, sum-over-a-finite-set, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, dirichlet-function, riemann-integral, set-of-content-zero, continuous-functions-on-a-box-are-integrable]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.5, trench_real_analysis.tex:32123–32156; Theorem 7.1.21 과 그 증명, trench_real_analysis.tex:32424–32478; 7.1절 연습문제 16, trench_real_analysis.tex:32881–32885"
    checked: original
    note: "Trench 의 Example 7.1.5 는 [a, b] 위의 연속함수의 그래프가 ℝ² 에서 zero content 를 갖는다는 것을, 고른 연속과 노름이 δ 보다 작은 분할, 작은 구간마다 고른 점 ξ_i 에서의 값으로 만든 높이 2ε 인 직사각형들로 보인다. 연습문제 16 은 ℝⁿ 의 콤팩트 집합 S 위의 연속함수의 곡면 z = f(X) 가 ℝⁿ⁺¹ 에서 zero content 를 갖는다는 것을 묻는다. 이 항목의 (1)은 그 둘을 상자 위의 리만 적분가능한 함수로 넓힌 꼴이고(정의역은 상자로 좁혔다), 증명은 점을 고르지 않고 작은 상자 위의 하한과 상한 사이의 구간으로 덮어 부피의 합이 상합과 하합의 차가 되게 한다. (2)와 (3)이 Example 7.1.5 의 경우를 준다. 예시 '포물선의 그래프와 균등 분할'은 연속함수의 그래프를 작은 구간마다의 직사각형으로 덮는 Example 7.1.5 와 같은 발상이다. Theorem 7.1.21(32424–32478)은 미분가능한 곡면이 zero content 를 갖는다는 것을 립시츠 어림과 정육면체 덮개로 보인다."
  - ref: lebl-basic-analysis-2
    loc: "10.3.4 소절, Exercise 10.3.7 (p.115)"
    checked: original
    note: "Lebl 의 Exercise 10.3.7 은 열린집합 U ⊂ ℝⁿ 위의 연속미분가능한 함수의 그래프 {(x, y) ∈ U × ℝ : y = f(x)} 가 측도 0 이라는 것을 묻는다. 이 항목은 정의역을 닫힌 상자로 두고 가정을 리만 적분가능으로 바꾸며, 결론은 유한 개의 상자로 덮는 부피가 0 이다. 그래프의 점을 순서쌍 (x, y) 대신 이어 붙인 벡터 x ⌢ f(x)e₁ 로 쓴다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(선택 없이 넓히는 양을 식으로 정한 증명, 그래프 항목의 가정을 적분가능으로 넓힌 것). 자기 검토에서 의미를 잃던 반례 1건, 직관·단원 글의 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 이어 붙인 벡터 $x \frown y$, $te_1 \in \mathbb{R}^1$, 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)–(4)의 것이다. 상자의 분할과 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이고, 다르부 합과 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이며, 리만 적분가능은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 유한 상자 덮개, 그 부피의 합, 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**그래프.** 함수 $f : R \to \mathbb{R}$에 대하여 $\mathbb{R}^{n+1}$의 부분집합
$$
\Gamma_f = \{x \frown f(x)e_1 : x \in R\}
$$
을 $f$의 **함수의 그래프**(graph of a function), 줄여 **그래프**라 한다. 조합론과 그래프 이론 강의의 그래프와 다른 말이다. 여기서 $f(x)e_1$은 $1$에서의 값이 $f(x)$인 $\mathbb{R}^1$의 원소이므로, $x \frown f(x)e_1$은 $k \le n$에서의 값이 $x_k$이고 $n + 1$에서의 값이 $f(x)$인 점이다. 기호 $\Gamma_f$는 이 항목 안의 이름이다.

1. (적분가능한 함수의 그래프) $f : R \to \mathbb{R}$가 유계이고 $\mathbf{P}$가 $R$의 분할이라 하자. $\alpha \in \Lambda(\mathbf{P})$마다 $m_\alpha \le M_\alpha$이고, $m_\alpha e_1$과 $M_\alpha e_1$이 정하는 $\mathbb{R}^1$의 닫힌 상자를 $I_\alpha$라 하면, 유한족 $(R_\alpha \frown I_\alpha)_{\alpha \in \Lambda(\mathbf{P})}$는 $\Gamma_f$의 유한 상자 덮개이고 그 부피의 합은 $U(\mathbf{P}, f) - L(\mathbf{P}, f)$이다. 따라서 $f$가 리만 적분가능하면 $\Gamma_f$는 부피가 $0$이다.
2. (연속함수의 그래프) $f : R \to \mathbb{R}$가 연속이면 $\Gamma_f$는 부피가 $0$이다. 여기서 $R$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 부분공간 거리를, $\mathbb{R}$에는 보통 거리를 준다.
3. (구간 위의 함수의 평면 그래프) $a < b$인 실수 $a$, $b$와 $[a, b]$ 위에서 리만 적분가능한 함수 $g : [a, b] \to \mathbb{R}$에 대하여 $\{\varphi(t, g(t)) : a \le t \le b\}$는 $\mathbb{R}^2$에서 부피가 $0$이다.
:::

:::english
Closed boxes in $\mathbb{R}^n$, nondegeneracy, the volume $\operatorname{vol}$ and concatenated boxes $R \frown S$ are as in the entry on closed boxes; the concatenation $x \frown y$, $te_1 \in \mathbb{R}^1$ and the bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ are those of (2)–(4) of the entry on identifications and concatenation. Partitions of a box and subboxes $R_\alpha$, Darboux sums with $m_\alpha$, $M_\alpha$, and Riemann integrability are as in the corresponding entries. Finite box covers, their total volume and sets of content zero are as in the entry on sets of content zero. Below, $n$ is a natural number and $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

**Graphs.** For a function $f : R \to \mathbb{R}$ the subset
$$
\Gamma_f = \{x \frown f(x)e_1 : x \in R\}
$$
of $\mathbb{R}^{n+1}$ is called the **graph of the function** $f$, or briefly its **graph**. This is a different notion from the graphs of the course on combinatorics and graph theory. Here $f(x)e_1$ is the element of $\mathbb{R}^1$ whose value at $1$ is $f(x)$, so $x \frown f(x)e_1$ is the point whose value at $k \le n$ is $x_k$ and whose value at $n + 1$ is $f(x)$. The symbol $\Gamma_f$ is a name used only in this entry.

1. (Graphs of integrable functions) Let $f : R \to \mathbb{R}$ be bounded and $\mathbf{P}$ a partition of $R$. For each $\alpha \in \Lambda(\mathbf{P})$ we have $m_\alpha \le M_\alpha$; if $I_\alpha$ is the closed box in $\mathbb{R}^1$ determined by $m_\alpha e_1$ and $M_\alpha e_1$, then the finite family $(R_\alpha \frown I_\alpha)_{\alpha \in \Lambda(\mathbf{P})}$ is a finite box cover of $\Gamma_f$ and its total volume is $U(\mathbf{P}, f) - L(\mathbf{P}, f)$. Hence if $f$ is Riemann integrable, then $\Gamma_f$ has content zero.
2. (Graphs of continuous functions) If $f : R \to \mathbb{R}$ is continuous, then $\Gamma_f$ has content zero. Here $R$ carries the subspace metric of the euclidean metric of $\mathbb{R}^n$ and $\mathbb{R}$ carries the standard metric.
3. (Plane graphs of functions on an interval) For real numbers $a < b$ and a function $g : [a, b] \to \mathbb{R}$ that is Riemann integrable on $[a, b]$, the set $\{\varphi(t, g(t)) : a \le t \le b\}$ has content zero in $\mathbb{R}^2$.
:::

## 직관

그래프를 작은 상자로 덮으려면, 밑바닥의 작은 상자 $R_\alpha$ 위에서 함숫값이 움직이는 범위, 곧 바닥 $m_\alpha$와 천장 $M_\alpha$ 사이의 높이를 가진 상자를 세우면 됩니다. 그 상자의 부피는 "밑넓이 × (천장 − 바닥)"이고, 모두 더하면 상합에서 하합을 뺀 것입니다. 적분가능하다는 것은 이 차를 얼마든지 작게 하는 분할이 있다는 것이므로, 그래프가 부피가 $0$인 집합이 됩니다. 증명은 이 그림 그대로이고, 점을 고르거나 고른 연속을 쓰지 않습니다.

비유하자면 그래프는 땅 위에 놓인 얇은 천이고, 덮는 상자들은 천이 지나가는 높이만큼만 쌓은 벽돌 기둥입니다. 비유가 정의와 맞는 곳은 "기둥마다 높이가 그 칸에서 천의 가장 낮은 곳부터 가장 높은 곳까지"라는 점입니다. 거꾸로 그래프가 부피가 $0$이어도 함수가 적분가능하지 않을 수 있습니다(반례).

## 증명

:::idea
점 $x$가 든 작은 상자 $R_\alpha$에서 $m_\alpha \le f(x) \le M_\alpha$이므로 $x \frown f(x)e_1$은 $R_\alpha \frown I_\alpha$에 든다. 이 상자의 부피는 $\operatorname{vol}(R_\alpha)(M_\alpha - m_\alpha)$이고 그 합이 상합과 하합의 차이다.
:::

:::hint
이어 붙인 상자 $R_\alpha \frown I_\alpha$의 부피는 두 상자의 부피의 곱이고, $\mathbb{R}^1$의 상자 $I_\alpha$의 부피는 $M_\alpha - m_\alpha$이다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "부피 0 ($n$)"은 [[set-of-content-zero]]의 번호이다.

**1의 증명.** $\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$는 공집합이 아니고(상자 (1)) 다르부 (4)에 의해 $R_\alpha$의 점 $p$에서 $m_\alpha \le f(p) \le M_\alpha$이므로 $m_\alpha \le M_\alpha$이다. 상자 (7)의 (i)에 의해 $I_\alpha = \{te_1 : m_\alpha \le t \le M_\alpha\}$는 $m_\alpha e_1$과 $M_\alpha e_1$이 정하는 닫힌 상자이고 부피는 $M_\alpha - m_\alpha$이다. 상자 (8)에 의해 $R_\alpha \frown I_\alpha = \{x \frown y : x \in R_\alpha,\ y \in I_\alpha\}$는 $\mathbb{R}^{n+1}$의 닫힌 상자이고 부피는 $\operatorname{vol}(R_\alpha)(M_\alpha - m_\alpha)$이다. $\Lambda(\mathbf{P})$는 유한집합이므로([[partition-of-a-box|상자의 분할]]의 (1)의 (iv)) 이것은 닫힌 상자의 유한족이다.

$x \in R$이면 상자의 분할의 (3)에 의해 $x \in R_\alpha$인 $\alpha$가 있고, 다르부 (4)에 의해 $m_\alpha \le f(x) \le M_\alpha$이므로 $f(x)e_1 \in I_\alpha$이다. 따라서 $x \frown f(x)e_1 \in R_\alpha \frown I_\alpha$이고, 이 유한족은 $\Gamma_f$의 유한 상자 덮개이다. 그 부피의 합은 다르부 (5)에 의해
$$
\begin{aligned}
&\sum_{\alpha \in \Lambda(\mathbf{P})} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha) \\
&\quad = U(\mathbf{P}, f) - L(\mathbf{P}, f)
\end{aligned}
$$
이다.

$f$가 리만 적분가능하면 $f$는 유계이고, 양수 $\varepsilon$마다 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)의 (i)에 의해 $U(\mathbf{P}, f) - L(\mathbf{P}, f) < \varepsilon$인 분할 $\mathbf{P}$가 있다. 그 분할로 만든 위의 덮개는 부피의 합이 $\varepsilon$보다 작으므로 $\Gamma_f$는 부피가 $0$이다.

**2의 증명.** [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $f$는 리만 적분가능하므로 (1)에 의해 결론이 나온다.

**3의 증명.** $R = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$로 두면 상자 (7)의 (i)에 의해 $R$는 비퇴화 닫힌 상자이다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (3)에 의해 $g(t) = f(te_1)$을 만족하는 함수 $f : R \to \mathbb{R}$가 있고, 같은 항목의 (1)의 (iv)에 의해 $f$는 리만 적분가능하다. 대응 (2)에 의해 $R$의 점은 모두 $a \le t \le b$인 $t$에 대하여 $te_1$이다. $te_1 \frown f(te_1)e_1$은 대응 (4)에 의해 $1$에서의 값이 $t$, $2$에서의 값이 $g(t)$인 $\mathbb{R}^2$의 원소이고, 대응 (3)에 의해 이것은 $\varphi(t, g(t))$이다. 따라서 주어진 집합은 $\Gamma_f$이고, (1)에 의해 부피가 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[포물선의 그래프와 균등 분할]
$R = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$ 위에서 $f(te_1) = t^2$인 함수를 봅시다. $te_1 \frown t^2e_1$은 $1$, $2$에서의 값이 $t$, $t^2$인 점, 곧 $\varphi(t, t^2)$이므로([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3), (4)) 그래프 $\Gamma_f$는 $\{\varphi(t, t^2) : 0 \le t \le 1\}$, 곧 평면의 포물선 조각입니다.

$R$의 $m$등분 균등 분할에서 $i$번째 작은 상자는 $\{te_1 : \tfrac{i-1}{m} \le t \le \tfrac{i}{m}\}$이고, 그 위에서 $0 \le s \le t$이면 $s^2 \le t^2$이므로([[order-properties-of-reals]]의 (7)의 (ii)) 작은 상자의 모든 점에서 값은 $(\tfrac{i-1}{m})^2$ 이상 $(\tfrac{i}{m})^2$ 이하이고 두 끝점에서 그 두 값을 가집니다. 따라서 바닥과 천장은 $m_i = (\tfrac{i-1}{m})^2$, $M_i = (\tfrac{i}{m})^2$입니다([[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (1)). (1)의 덮개는 밑변의 길이가 $\tfrac{1}{m}$이고 높이가 $M_i - m_i$인 상자 $m$개이고, [[telescoping-sum|망원 합]]의 (1)에 의해 부피의 합은
$$
\begin{aligned}
&\sum_{i=1}^{m} \frac{1}{m}\Bigl(\bigl(\tfrac{i}{m}\bigr)^2 - \bigl(\tfrac{i-1}{m}\bigr)^2\Bigr) \\
&\quad = \frac{1}{m}(1 - 0) = \frac{1}{m}
\end{aligned}
$$
입니다. $m$을 키우면 이 값은 얼마든지 작아집니다.
:::

:::counterexample[디리클레 함수의 그래프]
(1)의 거꾸로, 곧 "그래프가 부피가 $0$이면 적분가능하다"는 성립하지 않을 수 있습니다. $R = \{te_1 : 0 \le t \le 1\}$ 위에서 $f(te_1) = D(t)$로 둡시다. $D$는 $[0, 1]$ 위의 [[dirichlet-function|디리클레 함수]]이고 그 (4)에 의해 적분가능하지 않으므로, [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 $f$도 적분가능하지 않습니다.

그런데 $D$의 값은 $0$ 아니면 $1$이므로, 그래프의 점 $\varphi(t, D(t))$는 $(0, 0)$과 $(1, 0)$이 정하는 퇴화 상자이거나 $(0, 1)$과 $(1, 1)$이 정하는 퇴화 상자에 듭니다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv), (2)의 (i), (1)의 (i)에 의해 그래프는 부피가 $0$입니다.
:::

## 확인 질문

:::check[값이 늘 $c$인 상수함수의 그래프를 (1)의 덮개로 덮으면 부피의 합은 얼마인가?]
$R$의 어느 분할에서든 $0$입니다. [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (6)에 의해 모든 작은 상자에서 $m_\alpha = M_\alpha = c$이므로 상합과 하합이 같고, 부피의 합 $U(\mathbf{P}, f) - L(\mathbf{P}, f)$는 $0$입니다. 덮는 상자 $R_\alpha \frown I_\alpha$는 모두 높이가 $0$인 퇴화 상자입니다.
:::

:::check[$0 < t \le 1$에서 $\tfrac{1}{t}$이고 $t = 0$에서 $0$인 함수에 (3)을 쓸 수 있는가?]
쓸 수 없습니다. 이 함수는 $[0, 1]$에서 유계가 아니므로 [[riemann-integral|리만 적분]]의 정의에 의해 리만 적분가능하지 않습니다. 실제로 그 그래프는 부피가 $0$이 아닙니다. 양수 $r$마다 $t = \tfrac{1}{r + 1}$에서 그래프의 점 $\varphi(t, r + 1)$의 둘째 좌표가 $r$보다 크므로 그래프는 [[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (i)의 결론을 만족하지 않고, 따라서 부피가 $0$이 아닙니다.
:::
