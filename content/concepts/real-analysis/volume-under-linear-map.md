---
title: 선형사상이 바꾸는 부피
title_en: Volume under a Linear Map
aliases: [선형사상과 부피, 행렬식과 부피, 아핀 사상과 부피, 평행이동과 부피, volume under a linear transformation]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "A 가 ℝⁿ 에서 ℝⁿ 으로의 선형사상이고 S 가 조르당 가측이면 A(S) 도 조르당 가측이고 vol(A(S)) = |det [A]| vol(S) 이다. A 가 가역이 아니면 det [A] = 0 이고 A(S) 는 부피가 0 이다. 상수를 더한 아핀 사상에도 같은 식이 성립한다. 증명은 상자에서 성립하는 부피의 배율을 작은 상자로 안팎에서 끼워 조르당 가측 집합으로 넓히고, 가역인 A 를 기본행렬의 곱으로 나눈다."
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, finite-set, subset-of-finite-set, sum-over-a-finite-set, finite-sum-of-reals, linearity-and-order-of-finite-sums, real-function-space, matrix, matrix-vector-product, matrix-product, matrix-of-a-linear-map, invertible-matrix, elementary-matrix, row-equivalence, echelon-form, row-reduction, invertible-matrix-and-row-reduction, determinant, determinant-of-product, linear-map, linear-maps-form-a-vector-space, invertible-linear-maps, euclidean-metric-on-rn, bound-for-matrix-times-vector, continuity-of-maps-into-rn, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, inner-and-outer-approximation-by-boxes, image-of-content-zero-under-c1-map, image-of-jordan-measurable-set, elementary-matrices-and-volume-of-boxes]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 'Change of Content Under a Linear Transformation', 그 첫 문단, trench_real_analysis.tex:34646–34654, Theorem 7.3.7 과 그 증명, trench_real_analysis.tex:34815–34990; 7.3절 연습문제 9, 10, trench_real_analysis.tex:36250–36262; 연습문제 24, trench_real_analysis.tex:36414–36438"
    checked: original
    note: "Trench 의 Theorem 7.3.7 은 S 가 콤팩트 조르당 가측 집합이고 L(Y) = AY 가 가역인 선형변환이면 V(L(S)) = |det(A)| V(S) 라는 진술이다. 증명은 먼저 직사각형에서 식이 성립하면 분할의 작은 직사각형으로 S 를 안팎에서 끼워 S 에서도 성립함을 보이고(trench_real_analysis.tex:34826–34880), 기본행렬의 세 경우를 확인한 뒤(Case 1–3), 가역행렬을 Lemma 7.3.6 으로 기본행렬의 곱으로 써서 Theorem 6.1.9(곱의 행렬식)와 귀납으로 마친다. 이 항목의 (1)이 첫 단계이고 (3)이 마지막 단계이다. 출처의 첫 단계에는 세 곳이 다르다. 34847 줄은 L(R_j) 와 L(S) 가 조르당 가측인 근거로 'Theorem 7.3.7' 을 들지만 증명 중인 정리 자신이고, 맞는 근거는 증명 첫 줄이 든 Theorem 7.3.5 이다. 34854, 34859 줄의 첨수 집합 𝒮_1 ∪ 𝒮_2 는 앞에서 정한 𝒰_1 ∪ 𝒰_2 를 뜻한다. 34861 줄은 'Since L is one-to-one on ℝⁿ' 로 부피의 합 (7.3.18) 을 이끄는데, 작은 직사각형들의 상은 면의 상에서 겹치므로, 부피를 더하려면 단사에 더해 그 겹침이 zero content 라는 것이 필요하고 출처는 그것을 적지 않는다. 이 항목의 (1)의 (i)은 두 작은 상자의 교집합이 공집합이거나 퇴화 상자이고 그 상이 부피가 0 이라는 것(앞 항목들의 번호)으로 부피의 합을 얻는다. 출처는 S 의 콤팩트성과 A 의 가역성을 가정한다. 이 항목의 (3)은 콤팩트가 아닌 조르당 가측 집합과 가역이 아닌 A 도 다룬다. 7.3절 연습문제 9 는 ax + by, cx + dy 가 각각 두 값 사이에 있는 평행사변형의 넓이를, 연습문제 10 은 세 일차식이 각각 두 값 사이에 있는 평행육면체의 부피를 구하라고 한다. 둘 다 (3)을 역행렬에 쓰면 나오는 계산이다. 연습문제 24 의 (a)는 가역행렬 A 의 행으로 정한 n 개의 일차식이 각각 두 값 사이에 있는 영역의 부피를 구하라고 하고, 연습문제 9, 10 을 n차원으로 넓힌 같은 계산이다."
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, 첫 문단과 Proposition 10.7.1 (p.134), Theorem 10.7.2 (p.134)와 그 증명 가운데 'Translation does not change volume' 문장 (p.136); 8.2.3 소절 Determinants, Proposition 8.2.11 (p.31)"
    checked: original
    note: "Lebl 의 10.7절 첫 문단은 일차원에서 g(x) = Lx 이면 g([a, b]) 의 길이가 |L|(b − a) 이고 'This property holds in higher dimension with |L| replaced by the absolute value of the determinant' 라고 적는다. Proposition 10.7.1 은 직사각형 R 와 선형사상 A 에 대해 V(A(R)) = |det(A)| V(R) 라고 진술하고 A 의 가역성을 가정하지 않는다. 증명은 기본행렬로 충분하다는 한 줄이고, 기본행렬의 곱으로 쓰는 Proposition 8.2.11 은 가역행렬에 대한 것이다. 이 항목의 (3)은 가역이 아닌 경우를 행 소거로 마지막 행이 영행인 행렬로 보내 따로 증명한다. Theorem 10.7.2 의 증명은 'Translation does not change volume' 을 근거를 들지 않고 쓰고, 이 항목의 (2)가 그 사실이다. Proposition 10.7.1 은 직사각형에 대한 진술이다. 콤팩트 조르당 가측 집합 S 와 가역인 A 에 대해서는 Theorem 10.7.2(변수 바꾸기)를 g = A, f = 1 로 쓴 경우가 가역인 A 에서의 (3)의 식을 준다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl 8.2.3 의 행 더하기 방향을 원문 정의로 대조, vol Δ_n = 1/n!, 평행사변형의 행렬식, 단위 원판 넓이 어림). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, 닫힌 상자, 비퇴화, 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할 $\mathbf{P}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이며, 닫힌 상자의 유한족의 합집합 $\bigcup_{\alpha \in \Gamma} R_\alpha$와 유한집합 위의 합 $\sum_{\alpha \in \Gamma}$는 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]와 [[sum-over-a-finite-set]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $L(\mathbb{R}^n, \mathbb{R}^n)$과 가역은 [[linear-maps-form-a-vector-space|선형사상의 공간]]과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이고, 선형사상 $A$의 행렬 $[A]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이며, $\det$는 [[determinant|행렬식]]의 것이다. $n \times n$ 행렬 $G$에 대하여 $T_G$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의, $x$에서의 값이 $Gx$인 선형사상이다. 사상 $\theta$와 $S \subseteq \mathbb{R}^n$에 대하여 $\theta(S) = \{\theta(x) : x \in S\}$이고([[image-and-preimage|상과 역상]]), $b \in \mathbb{R}^n$이면 $S + b = \{x + b : x \in S\}$로 쓴다.

1. (상자에서 조르당 가측 집합으로) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이고 $b \in \mathbb{R}^n$이며, $x$에서의 값이 $Ax + b$인 사상을 $\theta : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. [[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (5)의 (iii)에 의해 모든 조르당 가측 집합 $S$에서 $\theta(S)$는 조르당 가측이다. $0$ 이상인 실수 $c$가 모든 비퇴화 닫힌 상자 $B$에서 $\operatorname{vol}(\theta(B)) = c \operatorname{vol}(B)$를 만족한다고 하자.
   - (i) $R$가 비퇴화 닫힌 상자이고 $\mathbf{P}$가 $R$의 분할이며 $\Gamma \subseteq \Lambda(\mathbf{P})$이면 $\theta\bigl(\bigcup_{\alpha \in \Gamma} R_\alpha\bigr) = \bigcup_{\alpha \in \Gamma} \theta(R_\alpha)$이고, 그 부피는 $c \sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha)$이다.
   - (ii) 모든 조르당 가측 집합 $S$에서 $\operatorname{vol}(\theta(S)) = c \operatorname{vol}(S)$이다.
2. (평행이동) $S$가 조르당 가측이고 $b \in \mathbb{R}^n$이면 $S + b$는 조르당 가측이고 $\operatorname{vol}(S + b) = \operatorname{vol}(S)$이다.
3. (선형사상) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $S$가 조르당 가측이면 $A(S)$는 조르당 가측이고
   $$
   \operatorname{vol}(A(S)) = |\det [A]| \operatorname{vol}(S)
   $$
   이다.
   - (i) $E$가 $n \times n$ 기본행렬의 곱이면 모든 조르당 가측 집합 $S$에서 $T_E(S)$는 조르당 가측이고 $\operatorname{vol}(T_E(S)) = |\det E| \operatorname{vol}(S)$이다.
   - (ii) $A$가 가역이면 $\det [A] \ne 0$이다.
   - (iii) $A$가 가역이 아니면 $\det [A] = 0$이고, $A(S)$는 부피가 $0$이다.
4. (아핀 사상) $A \in L(\mathbb{R}^n, \mathbb{R}^n)$, $b \in \mathbb{R}^n$이고, $x$에서의 값이 $Ax + b$인 사상을 $\theta : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. $S$가 조르당 가측이면 $\theta(S) = A(S) + b$는 조르당 가측이고 $\operatorname{vol}(\theta(S)) = |\det [A]| \operatorname{vol}(S)$이다. $A$가 가역이 아니면 $\theta(S)$는 부피가 $0$이다.
:::

:::english
$n$ is a natural number. Closed boxes, nondegeneracy and volume, partitions $\mathbf{P}$ of a box, the index set $\Lambda(\mathbf{P})$, subboxes $R_\alpha$, finite unions $\bigcup_{\alpha \in \Gamma} R_\alpha$ and sums over finite sets are as in the corresponding entries. Sets of content zero, Jordan measurability and volume $\operatorname{vol}$ are as in the corresponding entries. $L(\mathbb{R}^n, \mathbb{R}^n)$, invertibility, the matrix $[A]$ of a linear map $A$ and $\det$ are as in the corresponding entries, and $T_G$ is the linear map whose value at $x$ is $Gx$. For a map $\theta$ and $S \subseteq \mathbb{R}^n$, $\theta(S) = \{\theta(x) : x \in S\}$, and $S + b = \{x + b : x \in S\}$.

1. (From boxes to Jordan measurable sets) Let $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ be invertible, $b \in \mathbb{R}^n$, and let $\theta$ be the map whose value at $x$ is $Ax + b$. By (5)(iii) of the entry on images of Jordan measurable sets, $\theta(S)$ is Jordan measurable for every Jordan measurable $S$. Suppose that a real number $c \ge 0$ satisfies $\operatorname{vol}(\theta(B)) = c \operatorname{vol}(B)$ for every nondegenerate closed box $B$.
   - (i) If $R$ is a nondegenerate closed box, $\mathbf{P}$ is a partition of $R$ and $\Gamma \subseteq \Lambda(\mathbf{P})$, then $\theta\bigl(\bigcup_{\alpha \in \Gamma} R_\alpha\bigr) = \bigcup_{\alpha \in \Gamma} \theta(R_\alpha)$, and its volume is $c \sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha)$.
   - (ii) $\operatorname{vol}(\theta(S)) = c \operatorname{vol}(S)$ for every Jordan measurable $S$.
2. (Translation) If $S$ is Jordan measurable and $b \in \mathbb{R}^n$, then $S + b$ is Jordan measurable and $\operatorname{vol}(S + b) = \operatorname{vol}(S)$.
3. (Linear maps) If $A \in L(\mathbb{R}^n, \mathbb{R}^n)$ and $S$ is Jordan measurable, then $A(S)$ is Jordan measurable and
   $$
   \operatorname{vol}(A(S)) = |\det [A]| \operatorname{vol}(S).
   $$
   - (i) If $E$ is a product of $n \times n$ elementary matrices, then for every Jordan measurable $S$, $T_E(S)$ is Jordan measurable and $\operatorname{vol}(T_E(S)) = |\det E| \operatorname{vol}(S)$.
   - (ii) If $A$ is invertible, then $\det [A] \ne 0$.
   - (iii) If $A$ is not invertible, then $\det [A] = 0$ and $A(S)$ has content zero.
4. (Affine maps) Let $A \in L(\mathbb{R}^n, \mathbb{R}^n)$, $b \in \mathbb{R}^n$, and let $\theta$ be the map whose value at $x$ is $Ax + b$. If $S$ is Jordan measurable, then $\theta(S) = A(S) + b$ is Jordan measurable and $\operatorname{vol}(\theta(S)) = |\det [A]| \operatorname{vol}(S)$. If $A$ is not invertible, then $\theta(S)$ has content zero.
:::

## 직관

선형사상은 공간을 어디서나 똑같이 늘이거나 줄입니다. 그래서 작은 상자 하나가 몇 배가 되는지 알면, 집합을 작은 상자로 채우고 덮어서 집합 전체가 몇 배가 되는지도 압니다. (1)이 그 논법입니다. 집합 안에 든 작은 상자들과 집합을 덮는 작은 상자들은 부피가 거의 같고, 둘 다 정확히 $c$배가 되므로 그 사이에 낀 집합도 $c$배가 됩니다. 작은 상자들은 면에서 겹치지만 면의 상은 부피가 $0$이라서 부피의 합에 영향을 주지 않습니다.

상자에서의 배율은 [[elementary-matrices-and-volume-of-boxes|기본행렬이 보내는 상자와 부피]]가 기본행렬마다 구해 두었습니다. 가역인 선형사상은 기본행렬이 정하는 사상을 차례로 합성한 것이므로 배율이 곱해지고, 행렬식도 곱해지므로 배율은 $|\det [A]|$입니다.

가역이 아닌 선형사상은 공간을 한 차원 이상 눌러 납작하게 만듭니다. 상은 어떤 초평면 안에 들어 부피가 $0$이고, 행렬식도 $0$이므로 식은 그대로 맞습니다. 상수를 더하는 평행이동은 부피를 바꾸지 않습니다.

## 증명

:::idea
(1)은 작은 상자들의 합집합의 부피를 세는 [[inner-and-outer-approximation-by-boxes|상자로 안팎에서 어림하기]]의 (1)–(3)을 $\theta$로 옮긴 것입니다. (2)는 (1)을 $A$가 항등사상인 경우에 쓴 것입니다. (3)은 기본행렬의 곱으로 쓰는 사슬을 따라 귀납하고, 가역이 아닌 경우는 행 소거로 마지막 행이 영행인 행렬을 만들어 상이 퇴화 상자 안에 든다는 것을 봅니다.
:::

:::hint
(1)의 (i)에서 $\theta$는 단사이므로 $\theta(R_\alpha) \cap \theta(R_\beta) = \theta(R_\alpha \cap R_\beta)$입니다. $\alpha \ne \beta$이면 $R_\alpha \cap R_\beta$는 공집합이거나 퇴화 상자입니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]], "부피 0 ($n$)"은 [[set-of-content-zero]], "조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]], "어림 ($n$)"은 [[inner-and-outer-approximation-by-boxes]], "합 ($n$)"은 [[sum-over-a-finite-set]], "부피 0 의 상 ($n$)"은 [[image-of-content-zero-under-c1-map]], "상 ($n$)"은 [[image-of-jordan-measurable-set]], "기본상자 ($n$)"은 [[elementary-matrices-and-volume-of-boxes]], "행렬식 ($n$)"은 [[determinant]], "곱 행렬식 ($n$)"은 [[determinant-of-product]], "가역 ($n$)"은 [[invertible-linear-maps]], "사상 행렬 ($n$)"은 [[matrix-of-a-linear-map]], "행렬곱 ($n$)"은 [[matrix-product]], "행렬 벡터 ($n$)"은 [[matrix-vector-product]], "절댓값 ($n$)"은 [[absolute-value]]의 번호이다.

**1의 증명.** $\theta$는 $A$가 전단사이므로 전단사이다($\theta(x) = \theta(y)$이면 $Ax = Ay$이고 $x = y$이며, $y \in \mathbb{R}^n$은 $A^{-1}(y - b)$의 상이다).

(i) 상의 정의에 의해 합집합의 상은 상의 합집합이다. $\Gamma = \emptyset$이면 양쪽이 공집합이고, 조르당 (3)과 합 (1)의 (ii)에 의해 부피와 합이 모두 $0$이다. $\Gamma \ne \emptyset$이라 하자. 분할 (1)의 (iv)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\Gamma$는 유한집합이므로 자연수 $N$과 전단사 $\kappa : \{1, \dots, N\} \to \Gamma$가 있다. $S_i = \theta(R_{\kappa(i)})$로 두자. 분할 (2)에 의해 $R_{\kappa(i)}$는 비퇴화 닫힌 상자이므로 가정에 의해 $S_i$는 조르당 가측이고 $\operatorname{vol}(S_i) = c \operatorname{vol}(R_{\kappa(i)})$이다. $i \ne i'$이면 $\kappa(i) \ne \kappa(i')$이고, $\theta$가 단사이므로 $S_i \cap S_{i'} = \theta(R_{\kappa(i)} \cap R_{\kappa(i')})$이다. 분할 (5)의 (ii)에 의해 $R_{\kappa(i)} \cap R_{\kappa(i')}$는 공집합이거나 퇴화 닫힌 상자이므로 부피 0 (1)의 (ii), (iv)에 의해 부피가 $0$이고, 부피 0 의 상 (3)에 의해 $S_i \cap S_{i'}$도 부피가 $0$이다. 연산 (4)에 의해 $S_1 \cup \dots \cup S_N$은 조르당 가측이고 그 부피는 $\sum_{i=1}^{N} \operatorname{vol}(S_i)$이다. $\kappa$가 전사이므로 $S_1 \cup \dots \cup S_N = \bigcup_{\alpha \in \Gamma} \theta(R_\alpha)$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (1)에 의해 $\sum_{i=1}^{N} c \operatorname{vol}(R_{\kappa(i)}) = c \sum_{i=1}^{N} \operatorname{vol}(R_{\kappa(i)})$이고, 어림 (1)의 증명에서와 같이 합 (2)의 (i)로 오른쪽 합을 $\{1, \dots, N\}$ 위의 합으로 읽은 뒤 합 (3)을 $\kappa$에 쓰면 그것은 $\sum_{\alpha \in \Gamma} \operatorname{vol}(R_\alpha)$이다.

(ii) $S$가 조르당 가측이면 조르당 (1)의 (ii), (iii)에 의해 $S \subseteq R$인 비퇴화 닫힌 상자 $R$가 있다. $\varepsilon$이 양수라 하자. 어림 (3)의 (ii)에 의해 어림 (3)의 ($\ast$)를 만족하는 $R$의 분할 $\mathbf{P}$가 있다. $\Lambda^- = \Lambda^-(\mathbf{P}, S)$, $\Lambda^+ = \Lambda^+(\mathbf{P}, S)$이고 $\Sigma^- = \sum_{\alpha \in \Lambda^-} \operatorname{vol}(R_\alpha)$, $\Sigma^+ = \sum_{\alpha \in \Lambda^+} \operatorname{vol}(R_\alpha)$로 쓰자. 어림 (2)의 (i)에 의해 $\bigcup_{\alpha \in \Lambda^-} R_\alpha \subseteq S \subseteq \bigcup_{\alpha \in \Lambda^+} R_\alpha$이므로
$$
\begin{aligned}
&\theta\Bigl(\bigcup_{\alpha \in \Lambda^-} R_\alpha\Bigr) \subseteq \theta(S) \\
&\quad \subseteq \theta\Bigl(\bigcup_{\alpha \in \Lambda^+} R_\alpha\Bigr)
\end{aligned}
$$
이다. (i)과 조르당 (6)에 의해 $c\,\Sigma^- \le \operatorname{vol}(\theta(S)) \le c\,\Sigma^+$이다. 어림 (2)의 (ii)에 의해 $\Sigma^- \le \operatorname{vol}(S) \le \Sigma^+$이고 $0 \le c$이므로 $c\,\Sigma^- \le c \operatorname{vol}(S) \le c\,\Sigma^+$이다. 두 수 $\operatorname{vol}(\theta(S))$와 $c \operatorname{vol}(S)$가 같은 구간 $[c\,\Sigma^-, c\,\Sigma^+]$에 들고, 어림 (2)의 (iii)과 ($\ast$)의 첫째 부등식에 의해 $\Sigma^+ - \Sigma^- < \varepsilon$이므로
$$
\bigl| \operatorname{vol}(\theta(S)) - c \operatorname{vol}(S) \bigr| \le c\,\varepsilon
$$
이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 $\operatorname{vol}(\theta(S)) = c \operatorname{vol}(S)$이다(차의 절댓값을 $d$라 할 때 $c = 0$이면 $d = 0$이고, $0 < c$이고 $0 < d$이면 $\varepsilon = d/(2c)$에서 $d \le d/2$가 되어 모순이다).

**2의 증명.** $\mathbb{R}^n$ 위의 항등함수 $i_{\mathbb{R}^n}$은 선형사상이고 전단사이므로 가역이며, $\theta(x) = x + b$로 두면 $\theta(S) = S + b$이다. 상자 (9)에 의해 모든 비퇴화 닫힌 상자 $B$에서 $B + b$는 닫힌 상자이고 부피가 $\operatorname{vol}(B)$이며, 조르당 (4)에 의해 그 조르당 부피도 같다. (1)을 $c = 1$로 쓰면 $S + b$는 조르당 가측이고 $\operatorname{vol}(S + b) = \operatorname{vol}(S)$이다.

**3의 증명.** (i) $E$가 기본행렬의 곱이므로 [[row-equivalence|기본행렬의 곱과 행 동치]]의 정의에 의해 $E$에 이르는 사슬 $F_1, \dots, F_N$이 있다. $1 \le i \le N$인 정수 $i$에 대하여 "모든 조르당 가측 집합 $S$에서 $T_{F_i}(S)$는 조르당 가측이고 $\operatorname{vol}(T_{F_i}(S)) = |\det F_i| \operatorname{vol}(S)$이다"를 $i$에 대한 귀납으로 보이자. $F_1 = I_n$이고 행렬 벡터 (3)에 의해 $T_{I_n}$은 항등함수이므로 $T_{F_1}(S) = S$이며, 행렬식 (1)의 (iii)과 절댓값 (1)에 의해 $|\det I_n| = 1$이다. $i < N$에서 성립한다고 하고, $F_{i+1} = G F_i$인 기본행렬 $G$를 잡자. 행렬곱 (1)에 의해 $T_{F_{i+1}} = T_G \circ T_{F_i}$이므로 $T_{F_{i+1}}(S) = T_G(T_{F_i}(S))$이다. 사상 행렬 (2)에 의해 $[T_G] = G$이고, [[elementary-matrix|기본행렬]]의 (3)에 의해 $G$는 가역이므로 가역 (1)에 의해 $T_G$는 가역이다. 기본상자 (5)에 의해 모든 비퇴화 닫힌 상자 $B$에서 $\operatorname{vol}(T_G(B)) = |\det G| \operatorname{vol}(B)$이므로, (1)의 (ii)를 $A = T_G$, $b = 0_{\mathbb{R}^n}$, $c = |\det G|$와 조르당 가측 집합 $T_{F_i}(S)$에 쓰면 $T_{F_{i+1}}(S)$는 조르당 가측이고
$$
\begin{aligned}
&\operatorname{vol}(T_{F_{i+1}}(S)) \\
&\quad = |\det G|\, |\det F_i| \operatorname{vol}(S) \\
&\quad = |\det (G F_i)| \operatorname{vol}(S)
\end{aligned}
$$
이다. 마지막 등식은 곱 행렬식 (1)과 절댓값 (4)이다. $i = N$인 경우가 (i)이다.

(ii) $A$가 가역이면 가역 (1)에 의해 $[A]$는 가역행렬이고, [[invertible-matrix-and-row-reduction|가역행렬과 행 소거]]의 (1)에 의해 기본행렬의 곱이다. 행렬식 (6)에 의해 $\det [A] \ne 0$이다.

(iii) $A$가 가역이 아니라 하자. [[row-reduction|행 소거]]의 (2)에 의해 $M = E[A]$가 기약 사다리꼴인 기본행렬의 곱 $E$가 있고, $M$과 $[A]$는 행 동치이다. 가역 (1)에 의해 $[A]$는 가역이 아니므로, 가역행렬과 행 소거의 (1)에 의해 $M$의 $n$번째 행은 영행이다. [[determinant|행렬식]]의 (7)의 (a)에 의해 $\det M = 0$이고, 행렬식 (6)에 의해 $\det M = \det E \cdot \det [A]$이며 $\det E \ne 0$이므로 $\det [A] = 0$이다.

이제 $A(S)$가 부피가 $0$임을 보이자. 행렬 벡터 (1)에 의해 모든 $x$에서 $Mx$의 $n$번째 값은 모든 항이 $0 \cdot x_k = 0$인 열의 합이므로 $0$이다. 조르당 (1)의 (ii), (iii)에 의해 $S$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 실수 $r > 0$이 있다. [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (2), (3)의 (iii)에 의해 $S$의 모든 점에서 $\lVert x \rVert \le nr$이다. [[continuity-of-maps-into-rn]]의 (4)의 (iii)을 $T_M$과 $z = 0_{\mathbb{R}^n}$에 쓰면(사상 행렬 (2)에 의해 $[T_M] = M$이고, 프로베니우스 노름 $\lVert M \rVert_F \ge 0$은 [[bound-for-matrix-times-vector]]의 것이다) $\lVert Mx \rVert \le \lVert M \rVert_F\, nr$이고, 유클리드 거리의 (3)의 (i)에 의해 모든 $k$에서 $|(Mx)_k| \le \lVert Mx \rVert$이다. $\rho = \lVert M \rVert_F\, nr$로 두고, $p$, $q$를 $k \le n - 1$에서 $p_k = -\rho$, $q_k = \rho$, $p_n = q_n = 0$인 점이라 하자. $0 \le \rho$이므로 $p$와 $q$는 닫힌 상자 $Q$를 정하고, $p_n = q_n$이므로 $Q$는 퇴화이다. 위의 어림에 의해 $T_M(S) \subseteq Q$이므로 부피 0 (1)의 (iv), (i)에 의해 $T_M(S)$는 부피가 $0$이다.

[[row-equivalence|기본행렬의 곱과 행 동치]]의 (3)에 의해 $E$는 가역이고, [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $T_{E^{-1}}$은 $T_E$의 역함수이다. 행렬곱 (1)과 사상 행렬 (1)에 의해 $T_M = T_E \circ T_{[A]} = T_E \circ A$이므로 $A = T_{E^{-1}} \circ T_M$이고 $A(S) = T_{E^{-1}}(T_M(S))$이다. 부피 0 의 상 (3)에 의해 $A(S)$는 부피가 $0$이다.

이제 본문의 식을 보이자. $A$가 가역이면 (ii)의 증명에서와 같이 $[A]$는 기본행렬의 곱이고, 사상 행렬 (1)에 의해 $A = T_{[A]}$이므로 (i)에서 결론이 나온다. $A$가 가역이 아니면 (iii)에 의해 $A(S)$는 부피가 $0$이므로 조르당 (3)에 의해 조르당 가측이고 $\operatorname{vol}(A(S)) = 0 = |\det [A]| \operatorname{vol}(S)$이다.

**4의 증명.** $\theta(S) = \{Ax + b : x \in S\} = A(S) + b$이다. (3)에 의해 $A(S)$는 조르당 가측이고 부피가 $|\det [A]| \operatorname{vol}(S)$이며, (2)에 의해 $A(S) + b$도 조르당 가측이고 부피가 같다. $A$가 가역이 아니면 (3)의 (iii)에 의해 $A(S)$는 부피가 $0$이고, 부피 0 (6)에 의해 $A(S) + b$도 부피가 $0$이다.
:::

## 예시와 반례

:::example[$\mathbb{R}^2$의 대각행렬과 넓이]
$a$, $d$가 $0$이 아닌 실수이고 $A$가 $x$를 $(a x_1,\ d x_2)$로 보내는 선형사상이면 $[A]$의 행렬식은 $ad$입니다([[determinant|행렬식]]의 (4)). (3)에 의해 조르당 가측인 $S \subseteq \mathbb{R}^2$의 넓이는 $A$로 옮기면 $|ad|$배가 됩니다. $a = 2$, $d = -3$이면 $\det [A] = -6$이지만 넓이는 $6$배입니다. 행렬식의 부호는 방향이 뒤집혔는지를 말할 뿐 넓이에는 들어가지 않습니다.
:::

:::counterexample[제곱 사상에는 하나의 배율이 없다]
$\mathbb{R}^1$에서 $te_1$을 $t^2 e_1$로 보내는 사상 $g$를 봅시다. $0 \le s \le t$이면 $s^2 \le t^2$이고 $0 \le u$이면 $u = (\sqrt{u})^2$이므로 $g(\{te_1 : 0 \le t \le 1\}) = \{te_1 : 0 \le t \le 1\}$이고 $g(\{te_1 : 1 \le t \le 2\}) = \{te_1 : 1 \le t \le 4\}$입니다. 곧 길이가 $1$인 두 상자가 길이 $1$인 상자와 길이 $3$인 상자로 갑니다. 그래서 모든 상자 $B$에서 $\operatorname{vol}(g(B)) = c \operatorname{vol}(B)$인 실수 $c$는 없고, (1)처럼 상자 하나의 배율로 모든 집합의 부피를 셀 수 없습니다. 선형이 아닌 사상에서는 배율이 점마다 다르고, 그 배율을 점마다의 전미분의 행렬식으로 바꾸어 적분하는 것이 변수 바꾸기 정리입니다.
:::

## 확인 질문

:::check[$A$가 영사상이면 (3)은 무엇을 말하는가? $S = \emptyset$이면 어떤가?]
영사상의 행렬은 영행렬이고 그 행렬식은 $0$입니다([[determinant|행렬식]]의 (7)의 (a)). $S \ne \emptyset$이면 $A(S) = \{0_{\mathbb{R}^n}\}$이고, 이 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)에 의해 부피가 $0$이므로 $\operatorname{vol}(A(S)) = 0 = 0 \cdot \operatorname{vol}(S)$입니다. $S = \emptyset$이면 $A(S) = \emptyset$이고 양쪽이 모두 $0$입니다.
:::

:::check[(1)에서 $c$가 $0$ 이상이라는 가정은 어디에 쓰이는가?]
증명의 (ii)에서 $\Sigma^- \le \operatorname{vol}(S) \le \Sigma^+$에 $c$를 곱해 $c\,\Sigma^- \le c \operatorname{vol}(S) \le c\,\Sigma^+$를 얻는 곳입니다. 다만 $\theta(B)$의 부피는 $0$ 이상이고 비퇴화 상자의 부피는 양수이므로, 가정 "$\operatorname{vol}(\theta(B)) = c \operatorname{vol}(B)$"를 만족하는 $c$는 저절로 $0$ 이상입니다.
:::
