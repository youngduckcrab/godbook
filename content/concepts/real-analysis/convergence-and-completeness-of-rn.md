---
title: ℝⁿ 의 성분별 수렴과 완비성
title_en: Componentwise Convergence and Completeness of ℝⁿ
aliases: [ℝⁿ 의 완비성, 성분별 수렴, 성분별 코시 수열, completeness of ℝⁿ, componentwise convergence]
kind: theorem
field: real-analysis
msc: ["54E50", "26B99"]
level: undergrad
summary: ℝⁿ 의 수열이 수렴하는 것은 정확히 모든 성분의 실수열이 수렴할 때이고, 그때 극한의 각 성분은 성분의 수열의 극한이다. 코시 수열도 성분마다 따질 수 있어서 ℝⁿ 은 완비 거리공간이고, ℝⁿ 의 닫힌 부분집합과 닫힌 공도 완비이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, function, image-and-preimage, finite-set, image-of-finite-set, upper-bound-and-supremum, maximum-of-finite-set, finite-preimages-lemma, real-function-space, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, cauchy-sequence, cauchy-iff-convergent, metric-space, open-ball, open-set-in-metric-space, sequence-in-a-space, convergence-in-metric-spaces, metric-space-is-hausdorff, limit-unique-in-hausdorff, cauchy-sequence-in-metric-space, complete-metric-space, closed-subset-of-complete-space, standard-basis, norm-in-inner-product-space, euclidean-metric-on-rn]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "7.3절 7.3.2소절 Convergence in euclidean space, Proposition 7.3.9 와 증명, Example 7.3.10 (p.276); 7.4절 7.4.1소절 Proposition 7.4.4 와 증명 (p.279), Proposition 7.4.6 과 그 앞 문단 (p.280); 2.1절 Example 2.1.5 (p.53); 2.3.5소절 연습문제 2.3.5 (p.81)"
    checked: original
    note: "(1)과 (2)는 출처 Proposition 7.3.9(p.276)이고, (4)는 Proposition 7.4.4(p.279)이다. 출처의 (1) ⇐ 증명은 'pick an M such that if m ≥ M, then |y_k − x_{m,k}| < ε/√n for all k = 1, 2, …, n' 이라고 적어, 성분마다의 번호 n 개를 한 번호 M 으로 모은다. 이 사이트는 성분마다 번호가 있다는 것을 유한 열 보조정리(finite-preimages-lemma)로 열로 모으고 그 최댓값을 잡으며, ε/√n 대신 ε/n 과 euclidean-metric-on-rn 의 (3)의 (iii)을 쓴다. 출처 Proposition 7.4.4 의 증명은 성분마다 극한 y_k 를 잡아 y = (y₁, …, yₙ) 으로 두는데, 이 사이트는 실수열의 극한이 하나뿐이어서(limit-is-unique) 성분마다의 값이 정해진다는 것으로 y 를 정한다. 출처 Proposition 7.4.4 의 증명은 (3)의 '코시이면 성분이 모두 코시이다' 방향을 쓴다. 이 항목은 (3)의 반대 방향을 (2)와 실수의 코시 완비성으로 보인다. (5)는 출처 Proposition 7.4.6(p.280: 완비 거리공간의 닫힌 부분집합은 부분공간 거리로 완비이다. 출처는 증명을 연습문제 7.4.16 으로 둔다)을 ℝⁿ 에 쓴 것이고, 이 사이트에서는 closed-subset-of-complete-space 의 (1)이다. 출처 Example 7.3.10(p.276)은 복소수열의 수렴을 실수부와 허수부로 보는 예이다. 반례 'ℝ² 의 열린 공 B(0, 1)'은 출처가 Proposition 7.4.6 앞 문단(p.280)에서 (0, 1] 과 수열 {1/n} 으로 완비가 아닌 부분공간을 보이는 것과 같은 발상이다. 반례 '둘째 성분만 발산하는 ℝ² 의 수열'의 둘째 성분의 수열 ((−1)^m) 은 출처 Example 2.1.5(p.53: 수열 {(−1)ⁿ} 은 발산한다)와 같은 대상이다. 예시 'ℝ³ 의 수열의 극한을 성분으로 구하기'의 둘째 성분의 수열 ((−1)^m m⁻¹) 은 출처 연습문제 2.3.5 a)(p.81: xₙ = (−1)ⁿ/n 의 lim sup 과 lim inf 을 구하라)의 수열과 같은 대상이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 소절 Neighborhoods and Open Sets in ℝⁿ, Definition 5.1.13, Theorem 5.1.14, Theorem 5.1.15 (Cauchy's Convergence Criterion), trench_real_analysis.tex:20710–20765; 연습문제 5.1.16, 5.1.17, tex:21331–21334"
    checked: original
    note: "출처 Definition 5.1.13(tex:20710)은 ℝⁿ 의 수열의 수렴을 |X_r − X̄| 이 0 으로 가는 것으로 정하고, Theorem 5.1.14 가 이 항목의 (1)이며, Theorem 5.1.15 는 ℝⁿ 의 수열이 수렴하는 것은 정확히 코시 조건을 만족할 때라는 것(이 항목의 (4)와 거리공간의 '수렴하면 코시'를 합친 것)이다. 출처는 두 정리의 증명을 연습문제 5.1.16, 5.1.17(tex:21331–21334)로 둔다. 예시 'ℝ³ 의 수열의 극한을 성분으로 구하기'는 출처 연습문제 5.1.18(tex:21335–21343: 성분이 주어진 ℝ³ 의 수열의 극한을 구하라)과 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Theorem 8.5.1 의 증명 (p.52)"
    checked: original
    note: "출처는 역함수 정리의 증명(p.52)에서 'C(x₀, r) is complete (closed subset of ℝⁿ is complete)' 라고 (5)를 근거로 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분 비교 부등식의 경계, 동일시 대신 거리 보존 전단사). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상을 준다. $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이다. 수열과 그 수렴은 [[sequence-in-a-space|위상공간의 수열과 수렴]]과 [[convergence-in-metric-spaces|거리공간의 수렴]]의 것이고, 극한의 기호 $\lim$은 [[limit-unique-in-hausdorff|하우스도르프 공간의 극한]]의 것이다([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]). 코시 수열은 [[cauchy-sequence-in-metric-space]]의 것이고, 완비는 [[complete-metric-space]]의 것이다. 실수열의 수렴, 극한, 코시 수열은 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (3)과 [[cauchy-sequence-in-metric-space]]의 (2)에 의해 해석학 입문의 뜻과 거리공간 $\mathbb{R}$(보통 거리)의 뜻이 같다.

**성분의 수열.** $(x_m)$이 $\mathbb{R}^n$의 수열이면, $k \in \{1, \dots, n\}$마다 $x_{m,k} = x_m(k)$는 이미 정해진 실수이므로 $m$번째 항이 $x_{m,k}$인 실수열이 있다([[sequence]]의 (1)). 이 실수열을 $(x_m)$의 **$k$번째 성분의 수열**이라 한다.

다음이 성립한다. 아래에서 $(x_m)$은 $\mathbb{R}^n$의 수열이다.

1. (성분별 수렴) $L \in \mathbb{R}^n$이면, $(x_m)$이 $L$로 수렴하는 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $(x_m)$의 $k$번째 성분의 수열이 $L_k$로 수렴할 때이다.
2. (극한의 성분) $(x_m)$이 수렴하는 것은 정확히 모든 성분의 수열이 수렴할 때이다. 이때 $\lim_{m \to \infty} x_m$은 $k$에서의 값이 $\lim_{m \to \infty} x_{m,k}$인 $\mathbb{R}^n$의 원소, 곧
   $$
   \begin{aligned}
   &\lim_{m \to \infty} x_m \\
   &\quad = \Bigl(\lim_{m \to \infty} x_{m,1}, \dots, \lim_{m \to \infty} x_{m,n}\Bigr)
   \end{aligned}
   $$
   이다.
3. (성분별 코시) $(x_m)$이 코시 수열인 것은 정확히 모든 성분의 수열이 코시 수열일 때이다.
4. (완비성) $(\mathbb{R}^n, d)$는 완비 거리공간이다.
5. (닫힌 부분집합과 닫힌 공) $E$가 $\mathbb{R}^n$의 닫힌집합([[open-set-in-metric-space]]의 뜻)이면 부분공간 거리를 준 $E$는 완비이다. 특히 $p \in \mathbb{R}^n$이고 $r > 0$이면 닫힌 공 $C(p, r)$([[open-ball]]의 것)는 완비이다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the euclidean metric $d$ and its metric topology. The value of $x \in \mathbb{R}^n$ at $k$ is $x_k$. Sequences and their convergence are as in the entries on sequences and convergence in a topological space and on convergence in metric spaces, and the limit symbol $\lim$ is as in the entry on limits in a Hausdorff space (metric spaces are Hausdorff spaces). Cauchy sequences are as in the entry on Cauchy sequences in a metric space, and completeness is as in the entry on complete metric spaces. By (3) of the entry on convergence in metric spaces and (2) of the entry on Cauchy sequences in a metric space, convergence, limits and Cauchy sequences of real sequences mean the same in the sense of introductory analysis and in the metric space $\mathbb{R}$ with the standard metric.

**Component sequences.** If $(x_m)$ is a sequence in $\mathbb{R}^n$, then for each $k \in \{1, \dots, n\}$ the number $x_{m,k} = x_m(k)$ is already determined, so there is a real sequence whose $m$th term is $x_{m,k}$. This real sequence is called the **$k$th component sequence** of $(x_m)$.

The following hold. Below, $(x_m)$ is a sequence in $\mathbb{R}^n$.

1. (Componentwise convergence) If $L \in \mathbb{R}^n$, then $(x_m)$ converges to $L$ exactly when, for every $k \in \{1, \dots, n\}$, the $k$th component sequence of $(x_m)$ converges to $L_k$.
2. (Components of the limit) $(x_m)$ converges exactly when every component sequence converges. In that case $\lim_{m \to \infty} x_m$ is the element of $\mathbb{R}^n$ whose value at $k$ is $\lim_{m \to \infty} x_{m,k}$, that is,
   $$
   \begin{aligned}
   &\lim_{m \to \infty} x_m \\
   &\quad = \Bigl(\lim_{m \to \infty} x_{m,1}, \dots, \lim_{m \to \infty} x_{m,n}\Bigr).
   \end{aligned}
   $$
3. (Componentwise Cauchy) $(x_m)$ is a Cauchy sequence exactly when every component sequence is a Cauchy sequence.
4. (Completeness) $(\mathbb{R}^n, d)$ is a complete metric space.
5. (Closed subsets and closed balls) If $E$ is a closed set in $\mathbb{R}^n$ (in the sense of the entry on open sets in a metric space), then $E$ with the subspace metric is complete. In particular, if $p \in \mathbb{R}^n$ and $r > 0$, the closed ball $C(p, r)$ (from the entry on open balls) is complete.
:::

## 직관

여러 사람이 각자 목적지를 향해 걸어간다고 해 봅시다. 모두가 목적지에 다가가면 무리 전체가 목적지의 배치에 다가가고, 거꾸로 무리 전체가 다가가면 한 사람 한 사람도 다가갑니다. $\mathbb{R}^n$의 수열에서 "한 사람"이 성분 하나이고, "무리 전체가 다가간다"가 유클리드 거리로 수렴한다는 것입니다. [[euclidean-metric-on-rn|유클리드 거리]]의 (3)이 성분의 차와 거리를 두 방향으로 견주어 주므로 수렴과 코시 조건을 성분으로 옮길 수 있습니다.

한 가지 조심할 곳이 있습니다. 성분마다 "이 번호부터는 가깝다"는 번호가 따로 있을 뿐이므로, 모든 성분에 함께 통하는 번호 하나를 얻으려면 $n$개의 번호를 모아야 합니다. 성분이 유한 개라서 [[finite-preimages-lemma|유한 열 보조정리]]로 번호의 열을 얻고 그 최댓값을 잡으면 되고, 하나씩 고르는 원리는 필요 없습니다.

완비성은 실수의 완비성을 성분마다 쓰는 것으로 나옵니다. 실수열의 극한은 하나뿐이므로 성분마다 극한이 정해지고, 그것을 성분으로 하는 $\mathbb{R}^n$의 원소가 수열의 극한이 됩니다.

## 증명

:::idea
[[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)로 거리가 작으면 성분의 차가 작고, (3)의 (iii)으로 모든 성분의 차가 $\varepsilon/n$보다 작으면 거리가 $\varepsilon$보다 작다. 성분마다의 번호는 유한 열로 모아 최댓값을 잡는다.
:::

:::hint
(1)의 한 방향은 $|x_{m,k} - L_k| \le d(x_m, L)$이면 끝납니다. 다른 방향에서는 $\varepsilon/n$에 대한 번호 $M_1, \dots, M_n$의 최댓값을 생각합니다.
:::

:::hint
(3)의 "성분이 모두 코시이면 코시"는 실수의 코시 수열이 수렴한다는 것과 (2), 그리고 "수렴하는 수열은 코시 수열"을 차례로 쓰면 됩니다.
:::

:::proof
"유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "수렴 (n)"은 [[convergence-in-metric-spaces|거리공간의 수렴]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 실수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 정의대로 쓴다(진술 첫머리의 약속).

**(1)의 앞 방향.** $(x_m)$이 $L$로 수렴하고 $k \in \{1, \dots, n\}$이라 하자. $\varepsilon > 0$이면 수렴 (1)에 의해 $m \ge M$인 모든 자연수 $m$에서 $d(x_m, L) < \varepsilon$인 자연수 $M$이 있다. 이 $m$에서 유클리드 (3)의 (i)과 순서 (1)의 (v)에 의해 $|x_{m,k} - L_k| \le d(x_m, L) < \varepsilon$이다. 따라서 $k$번째 성분의 수열은 $L_k$로 수렴한다.

**(1)의 뒤 방향.** 모든 $k$에서 $k$번째 성분의 수열이 $L_k$로 수렴한다고 하고 $\varepsilon > 0$이라 하자. $n$은 양의 실수이므로(순서 (10)) 순서 (6)의 (i)과 (4)의 (i)에 의해 $\varepsilon/n > 0$이다. $k \in \{1, \dots, n\}$와 자연수 $M$에 관한 열린 문장 $P(k, M)$을 "$m \ge M$인 모든 자연수 $m$에서 $|x_{m,k} - L_k| < \varepsilon/n$"이라 하면, 가정에 의해 모든 $k$에 대하여 $P(k, M)$이 참인 자연수 $M$이 있다. [[finite-preimages-lemma|유한 열 보조정리]]의 (1)을 $A = \mathbb{N}$, $r = n$에 쓰면 모든 $k$에서 $P(k, M_k)$가 참인 자연수의 열 $M_1, \dots, M_n$이 있다.

이 열은 함수 $\{1, \dots, n\} \to \mathbb{N}$이고, [[finite-set|유한집합]]의 (F2)에 의해 $\{1, \dots, n\}$은 유한집합이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 그 상 $S = \{M_1, \dots, M_n\}$은 유한집합이다. $n \ge 1$이므로 $M_1 \in S$이고 $S$는 공집합이 아니다. 자연수는 실수이므로 $S$는 $\mathbb{R}$의 공집합이 아닌 유한 부분집합이고, [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 최댓값 $N = \max S$가 있다. [[upper-bound-and-supremum|상계와 상한]]의 최댓값의 정의에 의해 $N \in S$이므로 $N$은 어떤 $M_j$, 곧 자연수이고, $N$은 $S$의 상계이므로 모든 $k$에서 $M_k \le N$이다.

$m \ge N$인 자연수 $m$을 잡자. 모든 $k$에서 $m \ge N \ge M_k$이므로 $P(k, M_k)$에 의해 $|x_{m,k} - L_k| < \varepsilon/n$이다. 유클리드 (3)의 (iii)을 $c = \varepsilon/n$에 쓰면 $d(x_m, L) < n \cdot (\varepsilon/n) = \varepsilon$이다((K6)–(K8)의 역수와 (K2), (K4)). 수렴 (1)에 의해 $(x_m)$은 $L$로 수렴한다.

**(2).** $(x_m)$이 수렴하면, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)과 [[limit-unique-in-hausdorff|하우스도르프 공간의 극한]]의 (2)에 의해 $L = \lim_{m \to \infty} x_m$이 정해지고, (1)에 의해 모든 $k$에서 $k$번째 성분의 수열은 $L_k$로 수렴한다. 그러면 [[limit-is-unique|극한의 유일성]]에 의해 $\lim_{m \to \infty} x_{m,k} = L_k$이다. 따라서 모든 성분의 수열이 수렴하고, $L$은 $k$에서의 값이 $\lim_{m \to \infty} x_{m,k}$인 원소이다.

거꾸로 모든 성분의 수열이 수렴한다고 하자. [[limit-is-unique|극한의 유일성]]에 의해 각 $k$마다 실수 $\lim_{m \to \infty} x_{m,k}$가 하나로 정해지므로, [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $k$에서의 값이 그 극한인 $L \in \mathbb{R}^n$이 있다. (1)에 의해 $(x_m)$은 $L$로 수렴하고, [[limit-unique-in-hausdorff|하우스도르프 공간의 극한]]의 (2)에 의해 $\lim_{m \to \infty} x_m = L$이다. 앞 문단과 함께 진술의 등식이 나온다.

**(3).** $(x_m)$이 코시 수열이고 $k \in \{1, \dots, n\}$, $\varepsilon > 0$이라 하자. [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 정의에 의해 $m, j \ge M$이면 $d(x_m, x_j) < \varepsilon$인 자연수 $M$이 있고, 이 $m$, $j$에서 유클리드 (3)의 (i)에 의해 $|x_{m,k} - x_{j,k}| \le d(x_m, x_j) < \varepsilon$이다. 따라서 $k$번째 성분의 수열은 [[cauchy-sequence|코시 수열]]이다.

거꾸로 모든 성분의 수열이 코시 수열이라 하자. [[cauchy-iff-convergent|코시 수열은 수렴한다]]의 (1)에 의해 모든 성분의 수열이 수렴하고, (2)에 의해 $(x_m)$이 수렴한다. [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (3)에 의해 $(x_m)$은 코시 수열이다.

**(4).** $(x_m)$이 $(\mathbb{R}^n, d)$의 코시 수열이면 (3)의 앞 방향에 의해 모든 성분의 수열이 코시 수열이고, [[cauchy-iff-convergent|코시 수열은 수렴한다]]의 (1)에 의해 모두 수렴한다. (2)에 의해 $(x_m)$은 $\mathbb{R}^n$의 점으로 수렴한다. 따라서 [[complete-metric-space|완비 거리공간]]의 정의에 의해 $(\mathbb{R}^n, d)$는 완비이다.

**(5).** (4)에 의해 $(\mathbb{R}^n, d)$가 완비이므로 첫 문장은 [[closed-subset-of-complete-space|완비 거리공간의 닫힌 부분집합]]의 (1)이고, 둘째 문장은 같은 항목의 (3)의 (ii)이다.
:::

## 예시와 반례

:::example[ℝ³ 의 수열의 극한을 성분으로 구하기]
$m$번째 항이 $x_m = (1 + m^{-1},\ (-1)^m m^{-1},\ 5)$인 $\mathbb{R}^3$의 수열을 봅시다. 첫째 성분의 수열은 [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $1$로 수렴합니다. 둘째 성분은 $0$으로 수렴하는 수열 $(m^{-1})$과, [[power-of-a-real-number|거듭제곱]]의 (4)와 (5)에 의해 $|(-1)^m| = 1$인 수열 $((-1)^m)$의 곱이므로 [[limit-of-sum-and-product|합과 곱의 극한]]의 (7)에 의해 $0$으로 수렴하고, 셋째 성분은 상수 수열이라 [[basic-limits|기본 극한]]의 (1)에 의해 $5$로 수렴합니다. (2)에 의해 $\lim_{m \to \infty} x_m = (1, 0, 5)$입니다.
:::

:::counterexample[둘째 성분만 발산하는 ℝ² 의 수열]
$m$번째 항이 $x_m = (m^{-1}, (-1)^m)$인 $\mathbb{R}^2$의 수열은 첫째 성분의 수열이 $0$으로 수렴하지만 둘째 성분의 수열은 [[basic-limits|기본 극한]]의 (3)과 [[power-of-a-real-number|거듭제곱]]의 (5)에 의해 발산합니다. (2)에 의해 $(x_m)$은 발산합니다. 성분 하나만 수렴해서는 수열이 수렴하지 않습니다.
:::

:::counterexample[ℝ² 의 열린 공 B(0, 1)]
$E = B(0_{\mathbb{R}^2}, 1)$에 부분공간 거리를 주고, $m$번째 항이 $x_m = (1 - m^{-1})e_1 = (1 - m^{-1}, 0)$인 수열을 봅시다([[standard-basis|표준기저]]의 $e_1$). [[order-properties-of-reals|실수의 순서의 성질]]의 (10)과 (6)의 (ii)에 의해($m \ge 1$) $0 < m^{-1} \le 1$이므로 $0 \le 1 - m^{-1} < 1$이고, [[norm-in-inner-product-space|노름]]의 (3)과 (8)에 의해 $\lVert x_m \rVert = |1 - m^{-1}| = 1 - m^{-1} < 1$이므로 모든 항이 $E$에 듭니다. 첫째 성분의 수열은 [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)(상수배 $-1$과 상수 더하기 $1$)에 의해 $1$로, 둘째 성분의 수열은 상수 수열이라 $0$으로 수렴하므로, (2)에 의해 이 수열은 $\mathbb{R}^2$에서 $e_1 = (1, 0)$으로 수렴하고, [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $d(e_1, 0_{\mathbb{R}^2}) = 1$이므로 $e_1 \notin E$입니다. $E$가 완비라면 [[closed-subset-of-complete-space|완비 거리공간의 닫힌 부분집합]]의 (2)에 의해 $e_1 \in E$여야 하므로, $E$는 완비가 아닙니다. 그래서 (5)에서 닫힌집합이라는 가정을 빼면 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$의 수열 $(x_m)$이 $(1, 2, 3)$으로 수렴하면, $m$번째 항이 $x_{m,1} + x_{m,2} + x_{m,3}$인 실수열은 수렴하는가? 수렴하면 극한은?]
수렴하고 극한은 $6$입니다. (1)에 의해 세 성분의 수열은 각각 $1$, $2$, $3$으로 수렴하고, [[limit-of-sum-and-product|합과 곱의 극한]]의 (1)을 두 번 쓰면 $x_{m,1} + x_{m,2}$의 수열은 $3$으로, 거기에 $x_{m,3}$을 더한 수열은 $3 + 3 = 6$으로 수렴합니다.
:::

:::check[닫힌 공 $C(0_{\mathbb{R}^2}, 1)$의 점들로 이루어진 수열이 $\mathbb{R}^2$의 점 $p$로 수렴하면 $p$는 이 닫힌 공에 드는가?]
듭니다. (5)에 의해 $C(0_{\mathbb{R}^2}, 1)$은 부분공간 거리로 완비이므로, [[closed-subset-of-complete-space|완비 거리공간의 닫힌 부분집합]]의 (2)에 의해 그 집합의 수열이 $\mathbb{R}^2$에서 수렴하는 점은 그 집합에 듭니다.
:::
