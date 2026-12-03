---
title: 연속미분가능한 사상과 부피가 0 인 집합
title_en: Images of Sets of Content Zero under Continuously Differentiable Maps
aliases: [부피가 0 인 집합의 상, 아핀 사상과 부피 0, image of a set of content zero]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 연속미분가능한 사상 g : U → ℝⁿ 은 U 에 포함된 부피가 0 인 콤팩트 집합을 부피가 0 인 집합으로 보낸다. 폐포가 U 안에 있는 부피 0 인 집합도 그렇고, 따라서 가역이 아닌 것을 포함한 모든 아핀 사상은 부피가 0 인 집합을 부피가 0 인 집합으로 보낸다."
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, finite-product-of-reals, subset-of-finite-set, sum-over-a-finite-set, linear-map-examples, linear-maps-form-a-vector-space, open-set-in-metric-space, interior-and-closure, subspace-and-continuity, compact-metric-closed-and-bounded, distance-to-a-set, euclidean-metric-on-rn, heine-borel-in-rn, operator-norm, operator-norm-properties, total-derivative, continuously-differentiable-map, continuously-differentiable-rules, mean-value-inequality, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, set-of-content-zero]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Lemma 7.3.3 과 그 증명, trench_real_analysis.tex:34509–34558; 'Transformations of Jordan-Measurable Sets', Lemma 7.3.4 와 그 증명, trench_real_analysis.tex:34561–34625; 7.1 Definition and Existence of the Multiple Integral, Example 7.1.5, trench_real_analysis.tex:32123–32156"
    checked: original
    note: "Trench 의 Lemma 7.3.4 는 G 가 유계 열린집합 S 에서 연속미분가능하고 K 가 S 의 닫힌 부분집합이며 zero content 이면 G(K) 가 zero content 라고 진술한다. 증명은 K 를 둘러싼 콤팩트 집합 K_{ρ1} = {X : dist(X, K) ≤ ρ_1} ⊆ S, 그 위의 립시츠 상수 M(Lemma 6.2.7), 변이 ρ_1/√n 보다 작고 K 와 만나는 정육면체 C_1, …, C_r(Lemma 7.3.3)과 정육면체마다의 점 X_j ∈ C_j ∩ K 를 쓰고, G(C_j) 를 G(X_j) 가 가운데인 변 2M√n s_j 인 정육면체에 넣는다. 증명의 'so X ∈ K'(tex:34603)는 X ∈ K_{ρ1} 이어야 맞다. 바로 뒤에서 쓰는 립시츠 부등식 (7.3.8)은 K_{ρ1} 의 점에 대한 것이고, |X − X_j| < ρ_1 에서 얻는 것도 X ∈ K_{ρ1} 이다. 이 항목의 (1)은 같은 진술을 열린집합 U 와 콤팩트 K 로 쓴다(부피가 0 인 집합은 유계이므로 닫힌 것과 콤팩트인 것이 같다 — 확인 질문 '부피가 0 인 닫힌집합 K ⊆ U 에도 (1)을 쓸 수 있는가?'). 증명은 K 를 품는 상자의 균등 분할, 작은 상자의 아래 꼭짓점, K_1 위의 ‖Dg(x)‖_op 의 최댓값과 평균값 부등식을 쓰고, K_1 의 반지름은 dist(·, ℝⁿ − U) 의 K 위의 최솟값으로 정했다(U = ℝⁿ 이면 이 함수가 없으므로 따로 둔다). (2)와 (3)은 (1)에서 따름으로 얻는다. 예시 '선분을 휘어 만든 포물선 조각'의 g(K) 는 [0, 1] 위의 연속함수 t² 의 그래프이고, 연속함수의 그래프가 zero content 라는 Example 7.1.5 와 같은 대상이다."
  - ref: lebl-basic-analysis-2
    loc: "10.3.3 소절, Lemma 10.3.9, Proposition 10.3.10 과 그 증명 (p.114–115); 10.3.4 소절, Exercise 10.3.6 (p.115)"
    checked: original
    note: "Lebl 의 Proposition 10.3.10 은 열린집합 U 위의 연속미분가능한 f : U → ℝⁿ 이 measure zero 인 E ⊂ U 를 measure zero 인 집합으로 보낸다는 진술이다. measure zero 는 가산 개의 상자로 덮는 정의라 이 항목의 '부피가 0'과 다른 개념이다. 증명은 콤팩트 E 에 대해서만 하고 일반 경우는 Exercise 10.3.6 으로 둔다. 그 증명은 공의 상을 공에 넣는 Lemma 10.3.9 를 쓰고, E 의 점마다 공을 골라 유한 개로 줄여 미분의 크기를 누르며, 'take the maximum radius δ_x such that B(x, δ_x) ⊂ U'(줄 5754)의 δ_x 의 하한이 양수임을 수렴하는 수열을 골라 보인다. Exercise 10.3.6 의 a)는 E ⊂ U 가 U 안의 어떤 콤팩트 집합에 포함되는(relatively compact) 경우를 먼저 보이라고 하고, 이것은 이 항목의 (2)의 가정 '폐포가 U 안에 있다'와 같은 꼴이다. 이 항목은 공 대신 상자로 덮고, 점마다 공을 고르는 대신 연속함수 dist(·, ℝⁿ − U) 의 최솟값과 그것으로 정한 콤팩트 집합 K_1 을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(경계의 상 (3)(i) 증명을 단사 없이 따라가 봄, Lebl 줄 6395 오식과 줄 5754 의 최대 반지름 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 열린집합은 [[open-set-in-metric-space]]의 것이며, 폐포 $\overline{E}$는 [[interior-and-closure]]의 것이고, 콤팩트 부분집합은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에서와 같이 [[compact-space]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 선형사상의 공간 $L(\mathbb{R}^n, \mathbb{R}^n)$은 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이며, 가역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 상 $g(E)$는 [[image-and-preimage]]의 것이다.

1. (콤팩트 집합) $U$가 $\mathbb{R}^n$의 열린집합이고 $g : U \to \mathbb{R}^n$이 연속미분가능하다고 하자. $K \subseteq U$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 부피가 $0$이면 $g(K)$는 부피가 $0$이다.
2. (폐포가 $U$ 안에 있는 집합) $U$와 $g$가 (1)과 같고, $E \subseteq U$가 부피가 $0$이며 $\overline{E} \subseteq U$이면 $g(E)$는 부피가 $0$이다.
3. (아핀 사상) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $b \in \mathbb{R}^n$이라 하자. $E \subseteq \mathbb{R}^n$이 부피가 $0$이면 $\{Ax + b : x \in E\}$도 부피가 $0$이다. $A$는 가역이 아니어도 된다. 특히 $A(E)$는 부피가 $0$이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the euclidean metric and its metric topology; open sets, the closure $\overline{E}$ and compact subsets are as in the corresponding entries. Continuous differentiability, the space $L(\mathbb{R}^n, \mathbb{R}^n)$ of linear maps and invertibility are as in the corresponding entries, sets of content zero are as in the entry on sets of content zero, and $g(E)$ is the image.

1. (Compact sets) Let $U$ be an open subset of $\mathbb{R}^n$ and let $g : U \to \mathbb{R}^n$ be continuously differentiable. If $K \subseteq U$ is a compact subset of $\mathbb{R}^n$ of content zero, then $g(K)$ has content zero.
2. (Sets whose closure lies in $U$) Let $U$ and $g$ be as in (1). If $E \subseteq U$ has content zero and $\overline{E} \subseteq U$, then $g(E)$ has content zero.
3. (Affine maps) Let $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ and $b \in \mathbb{R}^n$. If $E \subseteq \mathbb{R}^n$ has content zero, then so does $\{Ax + b : x \in E\}$. Here $A$ need not be invertible. In particular, $A(E)$ has content zero.
:::

## 직관

부피가 $0$인 집합은 부피의 합이 얼마든지 작은 유한 개의 상자로 덮입니다. 연속미분가능한 사상은 작은 정육면체를 크게 찢지 못합니다. 평균값 부등식에 의해, 한 변이 $s$인 정육면체 안의 두 점은 많아야 $M\sqrt{n}\,s$만큼 떨어진 두 점으로 갑니다. 여기서 $M$은 그 근처에서 $\lVert Dg(x) \rVert_{\mathrm{op}}$의 상계입니다. 그래서 정육면체의 상은 한 변이 $2M\sqrt{n}\,s$인 정육면체에 들고, 부피는 많아야 $(2M\sqrt{n})^n$배가 됩니다. 덮개의 부피의 합에 정해진 수를 곱한 것이므로 상의 덮개도 얼마든지 작게 할 수 있습니다.

고무판에 그린 얇은 선을 생각해 봅시다. 고무판을 어느 방향으로든 많아야 $M$배까지만 늘린다면 선은 여전히 얇은 띠 안에 남습니다. "많아야 $M$배"가 $\lVert Dg(x) \rVert_{\mathrm{op}} \le M$에 해당하고, 증명은 이 상계를 한꺼번에 얻으려고 $K$ 둘레에 $U$ 안의 콤팩트 집합을 잡습니다. 폐포가 $U$를 벗어나면 경계 근처에서 사상이 한없이 늘릴 수 있고, 아래 반례 '폐포가 U 밖으로 나가는 선분'이 그 경우입니다.

$x$에서의 값이 $Ax + b$인 아핀 사상은 $\mathbb{R}^n$ 전체에서 연속미분가능하므로 (3)은 (2)의 한 경우입니다. 그 증명은 $A$의 가역성을 쓰지 않으므로 (3)은 가역이 아닌 $A$에도 성립합니다.

## 증명

:::idea
$K$를 품는 큰 상자를 균등 분할하고, $K$와 만나는 작은 상자들만 씁니다. 그 작은 상자들은 $K$ 둘레의 콤팩트 집합 $K_1 \subseteq U$ 안에 있고, $K_1$ 위에서 $\lVert Dg(x) \rVert_{\mathrm{op}}$의 최댓값 $M$으로 평균값 부등식을 쓰면 작은 상자마다 상이 부피 $(2M\sqrt{n})^n \operatorname{vol}(R_\alpha)$인 상자에 듭니다.
:::

:::hint
$U \ne \mathbb{R}^n$이면 $x$에서 $\mathbb{R}^n - U$까지의 거리는 연속이고 $K$ 위에서 양수이므로, 콤팩트 집합 $K$ 위에서 양수인 최솟값을 갖습니다. 그 절반 안의 점들은 $U$에 머뭅니다.
:::

:::hint
균등 분할의 작은 상자는 모두 한 변이 $s$인 정육면체입니다. 아래 꼭짓점 $c_\alpha$를 기준으로 $\lVert g(x) - g(c_\alpha) \rVert \le M\sqrt{n}\,s$이면, 좌표마다 $|g(x)_k - g(c_\alpha)_k| \le M\sqrt{n}\,s$입니다.
:::

:::proof
"부피 0 ($n$)", "상자 ($n$)", "분할 ($n$)"은 차례로 [[set-of-content-zero]], [[closed-box-in-rn]], [[partition-of-a-box]]의 번호이다. "거리 ($n$)"은 [[euclidean-metric-on-rn]], "점과 집합 ($n$)"은 [[distance-to-a-set]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "평균값 ($n$)"은 [[mean-value-inequality]], "곱 ($n$)"은 [[finite-product-of-reals]], "합 ($n$)"은 [[sum-over-a-finite-set]]의 번호이다. $y \in \mathbb{R}^n$의 $k$에서의 값을 $y_k$로 쓰고, $g(x)$의 $k$에서의 값을 $g(x)_k$로 쓴다. 거리는 $d(x, y) = \lVert x - y \rVert$이다.

**1의 증명.** $K = \emptyset$이면 $g(K) = \emptyset$이고 부피 0 (1)의 (ii)에 의해 부피가 $0$이다. 이제 $K \ne \emptyset$이라 하자.

*단계 1: 양수 $\rho$.* $U = \mathbb{R}^n$이면 $\rho = 1$로 둔다. $U \ne \mathbb{R}^n$이면 $F = \mathbb{R}^n - U$는 공집합이 아니고, $\mathbb{R}^n - F = U$가 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해 닫힌집합이다. 점과 집합 (3)에 의해 $x$에서의 값이 $\operatorname{dist}(x, F)$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 이것을 $K$로 제한한 함수도 연속이다. $K$는 공집합이 아닌 콤팩트 부분집합이므로 하이네–보렐 (4)에 의해 이 제한이 최솟값을 갖는 점 $c' \in K$가 있다. $c' \in U$이므로 $c' \notin F$이고, $F$가 닫힌집합이므로 점과 집합 (5)에 의해 $d_0 = \operatorname{dist}(c', F)$는 양수이다. $\rho = d_0/2$로 둔다. 이때 모든 $x \in K$에서 $d_0 \le \operatorname{dist}(x, F)$이다.

*단계 2: $K$ 둘레의 콤팩트 집합 $K_1$.* $K \ne \emptyset$이므로 $\operatorname{dist}(x, K)$가 정의된다.
$$
K_1 = \{x \in \mathbb{R}^n : \operatorname{dist}(x, K) \le \rho\}
$$
로 둔다.
- (가) $K \subseteq K_1$이다. $x \in K$이면 점과 집합 (1)에 의해 $\operatorname{dist}(x, K) = 0 \le \rho$이다. 특히 $K_1 \ne \emptyset$이다.
- (나) $K_1 \subseteq U$이다. $U = \mathbb{R}^n$이면 분명하다. $U \ne \mathbb{R}^n$이고 $x \in K_1$인데 $x \notin U$, 곧 $x \in F$라 하자. 점과 집합 (2)에 의해 $d(x, a) < \operatorname{dist}(x, K) + \rho \le 2\rho = d_0$인 $a \in K$가 있다. $x \in F$이므로 점과 집합 (1)에 의해 $\operatorname{dist}(a, F) \le d(a, x) < d_0$이고, 이것은 단계 1의 $d_0 \le \operatorname{dist}(a, F)$와 어긋난다.
- (다) $K_1$은 닫힌집합이다. $x \notin K_1$이면 $t = \operatorname{dist}(x, K) - \rho > 0$이다. $d(x, y) < t$인 $y$에서 점과 집합 (3)에 의해 $\operatorname{dist}(y, K) \ge \operatorname{dist}(x, K) - d(x, y) > \rho$이므로 $B(x, t) \subseteq \mathbb{R}^n - K_1$이다. 그래서 $\mathbb{R}^n - K_1$은 열린집합이다.
- (라) $K_1$은 콤팩트이다. 부피 0 (3)의 (i)에 의해 모든 $a \in K$와 모든 $k$에서 $|a_k| \le r$인 실수 $r > 0$이 있다. $x \in K_1$이면 점과 집합 (2)에 의해 $d(x, a) < \rho + 1$인 $a \in K$가 있고, 거리 (3)의 (i)에 의해 모든 $k$에서 $|x_k| \le |x_k - a_k| + |a_k| < \rho + 1 + r$이다. 그래서 하이네–보렐 (2)에 의해 $K_1$은 유계이고, (다)와 하이네–보렐 (3)에 의해 콤팩트이다.

*단계 3: 상계 $M$.* $g$가 연속미분가능하므로 $Dg : U \to L(\mathbb{R}^n, \mathbb{R}^n)$는 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 그 $K_1$로의 제한도 연속이다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii)에 의해 $x \in K_1$에서의 값이 $\lVert Dg(x) \rVert_{\mathrm{op}}$인 함수 $K_1 \to \mathbb{R}$는 연속이다. 하이네–보렐 (4)에 의해 이 함수가 최댓값을 갖는 점 $c \in K_1$이 있다. $M = \lVert Dg(c) \rVert_{\mathrm{op}}$으로 두면 [[operator-norm|선형사상의 연산자 노름]]의 (1)에 의해 $0 \le M$이고, 모든 $x \in K_1$에서 $\lVert Dg(x) \rVert_{\mathrm{op}} \le M$이다.

*단계 4: 분할.* 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 닫힌 상자를 $R$라 하자. 상자 (6)에 의해 $R$는 비퇴화이고 모든 변의 길이가 $2r$이며, 단계 2 (라)의 $r$의 성질에 의해 $K \subseteq R$이다. 양수 $\varepsilon$이 주어졌다고 하자. $\kappa = (2M\sqrt{n})^n$으로 두면 $0 \le \kappa$이고([[power-of-a-real-number]]), $\eta = \varepsilon/(\kappa + 1)$은 양수이다. 부피 0 (4)의 (i)에서 (iii)으로 가는 방향에 의해, $N_1 \le m$인 모든 자연수 $m$에서 $\sigma(\mathbf{P}_m, K) < \eta$인 자연수 $N_1$이 있다. 분할 (7)에 의해, $N_2 \le m$인 모든 자연수 $m$에서 $m$등분 균등 분할의 모든 작은 상자의 모든 변의 길이가 $\rho/\sqrt{n}$보다 작은 자연수 $N_2$가 있다. $m = N_1 + N_2$로 두고 $\mathbf{P}$를 $R$의 $m$등분 균등 분할이라 하자. 분할 (7)에 의해 모든 작은 상자 $R_\alpha$의 모든 변의 길이는 $s = 2r/m$이고, $s < \rho/\sqrt{n}$이므로 $\sqrt{n}\,s < \rho$이다. 또 $\sigma(\mathbf{P}, K) < \eta$이다.
$$
\Gamma = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap K \ne \emptyset\}
$$
로 두면, 분할 (1)의 (iv)와 [[subset-of-finite-set]]에 의해 $\Gamma$는 유한집합이고, 부피 0 의 정의에 의해 $\sigma(\mathbf{P}, K) = \sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha)$이다.

*단계 5: 작은 상자의 상.* $\alpha \in \Gamma$라 하자.
- (가) $R_\alpha \subseteq K_1$이다. $a \in R_\alpha \cap K$가 있다. $x \in R_\alpha$이면 상자 (4)에 의해 $d(x, a) \le \sqrt{n}\,s < \rho$이고, 점과 집합 (1)에 의해 $\operatorname{dist}(x, K) \le d(x, a) < \rho$이므로 $x \in K_1$이다. 단계 2 (나)에 의해 $R_\alpha \subseteq U$이다.
- (나) $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점(아래 꼭짓점)을 $c_\alpha$라 하면 상자 (1)에 의해 $c_\alpha \in R_\alpha$이다. $R_\alpha$는 상자 (3)에 의해 볼록이고, $g$는 $R_\alpha$의 모든 점에서 미분가능하며, 영사상 $o$에 대하여 $\lVert Dg(x) - o \rVert_{\mathrm{op}} = \lVert Dg(x) \rVert_{\mathrm{op}} \le M$이 $R_\alpha$의 모든 점 $x$에서 성립한다((가)와 단계 3). 평균값 (4)($T = o$)와 상자 (4)에 의해 모든 $x \in R_\alpha$에서
  $$
  \begin{aligned}
  \lVert g(x) - g(c_\alpha) \rVert &\le M \lVert x - c_\alpha \rVert \\
  &\le M\sqrt{n}\,s
  \end{aligned}
  $$
  이다. $\lambda = M\sqrt{n}\,s$로 두면 $0 \le \lambda$이고, 거리 (3)의 (i)에 의해 모든 $k$에서 $|g(x)_k - g(c_\alpha)_k| \le \lambda$이다.
- (다) $k$에서의 값이 $g(c_\alpha)_k - \lambda$인 점과 $g(c_\alpha)_k + \lambda$인 점이 정하는 닫힌 상자를 $B_\alpha$라 하면, (나)에 의해 $g(R_\alpha) \subseteq B_\alpha$이다. $B_\alpha$의 모든 변의 길이는 $2\lambda = (2M\sqrt{n})\,s$이고, $R_\alpha$의 모든 변의 길이는 $s$이다. 곱 (3), (4)와 상자 (2), 분할 (2)에 의해
  $$
  \begin{aligned}
  \operatorname{vol}(B_\alpha) &= (2M\sqrt{n})^n (s \cdots s) \\
  &= \kappa \operatorname{vol}(R_\alpha)
  \end{aligned}
  $$
  이다. 여기서 $s \cdots s$는 모든 항이 $s$인 길이 $n$인 열의 곱이다.

*단계 6: 덮개.* $(B_\alpha)_{\alpha \in \Gamma}$는 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 뜻으로 닫힌 상자의 유한족이다. $y \in g(K)$이면 $y = g(x)$인 $x \in K$가 있다. $x \in R$이므로 분할 (3)에 의해 $x \in R_\beta$인 $\beta \in \Lambda(\mathbf{P})$가 있고, $x \in R_\beta \cap K$이므로 $\beta \in \Gamma$이며, 단계 5 (다)에 의해 $y \in g(R_\beta) \subseteq B_\beta$이다. 그래서 $(B_\alpha)_{\alpha \in \Gamma}$는 $g(K)$의 유한 상자 덮개이다. 합 (4)의 (i)과 단계 5 (다)에 의해 그 부피의 합은
$$
\begin{aligned}
\sum_{\alpha \in \Gamma} \operatorname{vol}(B_\alpha) &= \kappa \sigma(\mathbf{P}, K) \\
&\le \kappa\eta < \varepsilon
\end{aligned}
$$
이다. 가운데 부등식은 $0 \le \kappa$와 $\sigma(\mathbf{P}, K) < \eta$에서, 마지막 부등식은 $\kappa\eta = \varepsilon\,\kappa/(\kappa + 1)$이고 $\kappa < \kappa + 1$, $0 < \varepsilon$인 데서 온다([[order-properties-of-reals]]). $\varepsilon$은 아무 양수였으므로 $g(K)$는 부피가 $0$이다.

**2의 증명.** 부피 0 (3)의 (ii)에 의해 $\overline{E}$는 부피가 $0$이고, 같은 (3)의 (i)에 의해 유계이다. [[interior-and-closure]]의 (1)에 의해 $\overline{E}$는 닫힌집합이므로 하이네–보렐 (3)에 의해 $\overline{E}$는 콤팩트이다. 가정에 의해 $\overline{E} \subseteq U$이므로 (1)에 의해 $g(\overline{E})$는 부피가 $0$이다. $E \subseteq \overline{E}$이므로 $g(E) \subseteq g(\overline{E})$이고, 부피 0 (1)의 (i)에 의해 $g(E)$는 부피가 $0$이다.

**3의 증명.** $\mathbb{R}^n$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이다. $x$에서의 값이 $Ax + b$인 사상 $\theta : \mathbb{R}^n \to \mathbb{R}^n$은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)에 의해 연속미분가능하다. $\overline{E} \subseteq \mathbb{R}^n$이므로 (2)를 $U = \mathbb{R}^n$, $g = \theta$에 쓰면 $\theta(E) = \{Ax + b : x \in E\}$는 부피가 $0$이다. 이 논증은 $A$의 가역성을 쓰지 않는다. $b = 0_{\mathbb{R}^n}$이면 $\theta(E) = A(E)$이다.
:::

## 예시와 반례

:::example[선분을 휘어 만든 포물선 조각]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 0)$이 정하는 퇴화 상자 $K = \{(t, 0) : 0 \le t \le 1\}$는 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 부피가 $0$이고, [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 콤팩트입니다. $x$에서의 값이 $(x_1,\ x_2 + x_1^2)$인 사상 $g : \mathbb{R}^2 \to \mathbb{R}^2$를 봅시다. 좌표 함수 $x_1$, $x_2$는 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)에 의해, $x_1^2 = x_1 x_1$은 같은 항목의 (4)에 의해, $x_2 + x_1^2$은 (3)에 의해 연속미분가능하므로, [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $g$는 연속미분가능합니다.

$g(K) = \{(t, t^2) : 0 \le t \le 1\}$은 포물선의 한 조각입니다. 두 좌표가 모두 변하므로 퇴화 상자 하나에 들지 않지만, (1)에 의해 부피가 $0$입니다.
:::

:::counterexample[폐포가 U 밖으로 나가는 선분]
$U = \{x \in \mathbb{R}^2 : 0 < x_1\}$로 둡시다. $x \in U$이면 $\lVert y - x \rVert < x_1$인 $y$에서 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|y_1 - x_1| < x_1$이므로 $0 < y_1$입니다. 그래서 $U$는 열린집합입니다. $x$에서의 값이 $(x_1^{-1},\ x_2)$인 $g : U \to \mathbb{R}^2$는, 첫째 좌표 함수가 $U$에서 $0$이 아니므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)과 (7), [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 연속미분가능합니다.

$E = \{(t, 0) : 0 < t \le 1\}$은 $U$에 포함되고, $(0, 0)$과 $(1, 0)$이 정하는 퇴화 상자의 부분집합이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 (i)에 의해 부피가 $0$입니다. 그런데
$$
g(E) = \{(u, 0) : 1 \le u\}
$$
입니다($u \ge 1$이면 $t = u^{-1}$이 $0 < t \le 1$을 만족합니다). 어떤 $r > 0$을 잡아도 $(r + 1, 0) \in g(E)$의 첫째 좌표의 절댓값이 $r$보다 크므로, 같은 항목의 (3)의 (i)에 의해 $g(E)$는 부피가 $0$이 아닙니다.

(2)의 가정 $\overline{E} \subseteq U$가 이 예에서 깨집니다. 모든 $0 < t \le 1$에서 $\operatorname{dist}((0, 0), E) \le t$이므로 $\operatorname{dist}((0, 0), E) = 0$이고, [[distance-to-a-set]]의 (4)에 의해 $(0, 0) \in \overline{E}$이지만 $(0, 0) \notin U$입니다. $(0, 0)$ 가까이에서 $g$는 첫째 좌표를 한없이 늘립니다.
:::

## 확인 질문

:::check[부피가 0 인 닫힌집합 K ⊆ U 에도 (1)을 쓸 수 있는가?]
쓸 수 있습니다. [[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (i)에 의해 $K$는 유계이고, 닫혀 있으므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트입니다. 그래서 $g(K)$는 부피가 $0$입니다.
:::

:::check[ℝ¹ 의 부분집합 E 가 부피가 0 이고 c 가 실수이면, cx 꼴의 점 전체의 집합은 부피가 0 인가? c = 0 이면 어떤가?]
부피가 $0$입니다. $x$에서의 값이 $cx$인 함수 $\mathbb{R}^1 \to \mathbb{R}^1$은 [[linear-map-examples|선형사상의 예]]의 (3)에 의해 선형사상이므로 (3)을 $b = 0$으로 쓰면 됩니다. $c = 0$이면 이 집합은 $E \ne \emptyset$일 때 $\{0_{\mathbb{R}^1}\}$, $E = \emptyset$일 때 $\emptyset$이고, 둘 다 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (ii), (iii)에 의해서도 부피가 $0$이어서 (3)과 맞습니다.
:::
