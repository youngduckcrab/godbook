---
title: 폰 노이만의 평균 에르고딕 정리
title_en: Von Neumann's Mean Ergodic Theorem
aliases: [평균 에르고딕 정리, 폰 노이만 에르고딕 정리, mean ergodic theorem, von Neumann ergodic theorem]
kind: theorem
field: functional-analysis
msc: ["47A35", "37A30"]
level: undergrad
summary: 힐베르트 공간에서 작용소 노름이 1 이하인 작용소 U 를 거듭 적용해 평균을 내면, U 가 움직이지 않는 벡터의 공간으로의 직교사영으로 수렴한다. 수반작용소로 평균을 내도 극한이 같다.
requires: [averages-of-a-contraction, normed-space, hilbert-space, hilbert-space-adjoint, orthogonal-decomposition-of-a-hilbert-space, bounded-linear-operator, space-of-bounded-operators, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, finite-sums-in-a-ring, operators-on-sequence-spaces, lp-space-on-a-set, complete-metric-space, cauchy-sequence-in-metric-space, interior-and-closure, modulus-of-complex-number, standard-inner-product, metric-space-is-hausdorff]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "7.3 von Neumann's ergodic theorem on Hilbert spaces, Theorem 7.4 와 증명 (pp.33–34), Corollary 7.5 (p.34)"
    checked: original
    note: "Theorem 7.4 는 ℝ 이나 ℂ 위의 힐베르트 공간의 선형 등거리사상에 대한 (2)이다. 이 항목은 작용소 노름이 1 이하이면 된다고 가정을 넓혔다. 출처의 증명은 고정점의 공간이 U − I 의 상의 직교 여공간임을 보이고((3)에 해당한다), U − I 의 상의 폐포에서 평균이 0 으로 가는 것을 망원 합으로 보인다. 이 항목은 평균의 열이 코시 열이라는 것을 먼저 쓰고 극한을 고정벡터와의 내적으로 알아본다. 고정점이 수반작용소의 고정점과 같다는 (1)의 계산은 출처의 증명 가운데 ‖Uy − y‖² 의 계산(p.33)과 같은 발상이다. Corollary 7.5 는 가역인 보측변환에서 앞으로 낸 평균과 뒤로 낸 평균의 극한이 같다는 것이고, (4)는 그것을 수반작용소로 적은 꼴이다."
  - ref: mathlib4-ergodic-theory
    loc: "Analysis/InnerProductSpace/MeanErgodic.lean, LinearMap.tendsto_birkhoffAverage_of_ker_subset_closure :47, ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection :89"
    checked: original
    note: ":89 가 작용소 노름이 1 이하인 작용소에 대한 (2)이다. 증명은 고정점의 공간의 직교 여공간에서 fx − x 꼴의 점이 조밀하다는 것으로 :47 의 가정을 확인하는 길이고, 이 항목의 증명과 다르다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 2, Lemma 2.2 (p.5), Theorem 2.3 과 증명 (p.6)"
    checked: original
    note: "출처는 확률공간의 제곱적분가능한 함수의 공간에서 보측변환이 정하는 작용소에 대해 (2)를 적고, 불변인 함수의 공간과 그 직교 여공간으로 나누는 증명의 줄거리를 준다. Lemma 2.2 는 φ − Uφ 꼴의 함수 전체의 직교 여공간이 불변인 함수의 공간이라는 것이고, ‖φ − Uφ‖² 을 계산하여 증명한다. (3)의 첫 문장이 이것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H)$와 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[space-of-bounded-operators|유계 작용소의 공간]]과 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 핵 $\operatorname{Ker}$와 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 수반작용소 $U^*$는 [[hilbert-space-adjoint|힐베르트 공간의 수반작용소]], 직교 여공간 $M^\perp$와 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. 폐포는 노름이 정하는 거리로 말한다.

$U \in \mathscr{L}(H)$이고 $\lVert U \rVert_{\mathrm{op}} \le 1$이라 하자. 그러면 모든 $x \in H$에서 $\lVert Ux \rVert \le \lVert x \rVert$이므로 [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의
$$
\operatorname{Av}_n^{U} f = \frac{1}{n} \sum_{k=0}^{n-1} U^k f
$$
를 쓸 수 있다. $U$가 움직이지 않는 벡터 전체의 집합을
$$
\begin{aligned}
M &= \{x \in H : Ux = x\} \\
&= \operatorname{Ker}(i_H - U)
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (고정벡터) $M$은 $H$의 닫힌 부분공간이다. $x \in H$에 대하여 $Ux = x$인 것은 정확히 $U^* x = x$일 때이다.
2. (평균 에르고딕 정리) 모든 $f \in H$에서 $(\operatorname{Av}_n^{U} f)$는 $\operatorname{proj}_M f$로 수렴한다. $\lVert \operatorname{proj}_M f \rVert$는 $\lVert \operatorname{Av}_n^{U} f \rVert$($n \in \mathbb{N}$) 전체의 하한이고, $\operatorname{proj}_M U f = \operatorname{proj}_M f = U \operatorname{proj}_M f$이다.
3. (평균이 사라지는 벡터) $M^\perp$는 $\operatorname{Ran}(i_H - U)$의 폐포이다. $(\operatorname{Av}_n^{U} f)$가 $0_H$로 수렴하는 것은 정확히 $f \in M^\perp$일 때이다. $f = x - Ux$이면 모든 자연수 $n$에서 $\lVert \operatorname{Av}_n^{U} f \rVert \le \frac{2}{n} \lVert x \rVert$이다.
4. (수반작용소의 평균) $\lVert U^* \rVert_{\mathrm{op}} \le 1$이고, 모든 $f \in H$에서 $(\operatorname{Av}_n^{U^*} f)$도 같은 벡터 $\operatorname{proj}_M f$로 수렴한다.
:::

:::english
The convention on scalars $\mathbb{K}$ is that of normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. The space $\mathscr{L}(H)$ of bounded operators, the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$, the kernel $\operatorname{Ker}$ and range $\operatorname{Ran}$, the identity map $i_H$, the adjoint $U^*$, the orthogonal complement $M^\perp$ and the orthogonal projection $\operatorname{proj}_M$ are as in the corresponding entries. Closures are taken in the metric determined by the norm.

Let $U \in \mathscr{L}(H)$ with $\lVert U \rVert_{\mathrm{op}} \le 1$. Then $\lVert Ux \rVert \le \lVert x \rVert$ for all $x \in H$, so we may use the averages
$$
\operatorname{Av}_n^{U} f = \frac{1}{n} \sum_{k=0}^{n-1} U^k f
$$
of a norm-nonincreasing linear map. Write
$$
\begin{aligned}
M &= \{x \in H : Ux = x\} \\
&= \operatorname{Ker}(i_H - U)
\end{aligned}
$$
for the set of all vectors that $U$ does not move. Then the following hold.

1. (Fixed vectors) $M$ is a closed subspace of $H$. For $x \in H$, we have $Ux = x$ if and only if $U^* x = x$.
2. (Mean ergodic theorem) For every $f \in H$, $(\operatorname{Av}_n^{U} f)$ converges to $\operatorname{proj}_M f$. The number $\lVert \operatorname{proj}_M f \rVert$ is the infimum of all the $\lVert \operatorname{Av}_n^{U} f \rVert$ ($n \in \mathbb{N}$), and $\operatorname{proj}_M U f = \operatorname{proj}_M f = U \operatorname{proj}_M f$.
3. (Vectors whose averages vanish) $M^\perp$ is the closure of $\operatorname{Ran}(i_H - U)$. The sequence $(\operatorname{Av}_n^{U} f)$ converges to $0_H$ if and only if $f \in M^\perp$. If $f = x - Ux$, then $\lVert \operatorname{Av}_n^{U} f \rVert \le \frac{2}{n} \lVert x \rVert$ for every natural number $n$.
4. (Averages of the adjoint) We have $\lVert U^* \rVert_{\mathrm{op}} \le 1$, and for every $f \in H$ the sequence $(\operatorname{Av}_n^{U^*} f)$ also converges to the same vector $\operatorname{proj}_M f$.
:::

## 직관

$U$를 거듭 적용하면 벡터는 이리저리 움직입니다. 긴 시간의 평균을 내면 움직이는 부분은 서로 지워지고 움직이지 않는 부분만 남습니다. 정리는 그 남는 부분이 고정벡터의 공간 $M$으로의 직교사영이라고 말합니다.

왜 하필 직교사영일까요? 고정벡터 $g$ 하나를 들고 재어 봅시다. $f$를 $U$로 옮겨도 $g$와의 내적은 바뀌지 않습니다. 길이를 늘리지 않는 작용소가 움직이지 않는 벡터는 수반작용소도 움직이지 않기 때문입니다. 그래서 평균과 $g$의 내적도 처음의 $\langle f, g \rangle$ 그대로이고, 극한과 $f$의 차는 모든 고정벡터와 직교합니다.

극한이 있다는 것은 앞에서 이미 얻었습니다. 평균의 열은 완비가 아닌 공간에서도 코시 열입니다. 여기서는 완비성으로 극한을 하나 얻고, 그것이 무엇인지 알아보기만 하면 됩니다.

## 증명

:::idea
(1)은 $\lVert U^* x - x \rVert^2$을 전개한다. (2)는 평균의 열이 코시 열이라는 것과 완비성으로 극한 $h$를 얻은 뒤, $h \in M$이고 $f - h \in M^\perp$임을 보인다. (3)은 수반작용소의 핵과 상의 관계에서, (4)는 (2)를 $U^*$에 써서 얻는다.
:::

:::hint
$Ux = x$이면 $\langle U^* x, x \rangle = \langle x, Ux \rangle = \lVert x \rVert^2$이다.
:::

:::hint
$g \in M$이면 $0$ 이상인 모든 정수 $k$에서 $\langle U^k f, g \rangle = \langle f, g \rangle$이다.
:::

:::proof
내적은 준내적이므로 [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의 (1)–(5)를 쓸 수 있다. 거듭제곱 $U^k$는 두 항목에서 같은 점화식으로 정했으므로 같은 사상이다. $U^*$는 모든 $x, y \in H$에서 $\langle Ux, y \rangle = \langle x, U^* y \rangle$이고 $\langle U^* y, x \rangle = \langle y, Ux \rangle$인 작용소이다([[hilbert-space-adjoint|힐베르트 공간의 수반작용소]]의 정의와 (1)). 그 항목의 (3)에 의해 $\lVert U^* \rVert_{\mathrm{op}} = \lVert U \rVert_{\mathrm{op}} \le 1$이다.

**(1).** $i_H - U$는 유계 작용소이므로 핵 $M$은 닫힌 부분공간이다([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)). $Ux = x$라 하자. $\langle U^* x, x \rangle = \langle x, Ux \rangle = \lVert x \rVert^2$이므로
$$
\begin{aligned}
&\lVert U^* x - x \rVert^2 \\
&\quad = \lVert U^* x \rVert^2 - 2 \operatorname{Re} \langle U^* x, x \rangle + \lVert x \rVert^2 \\
&\quad \le \lVert x \rVert^2 - 2 \lVert x \rVert^2 + \lVert x \rVert^2 = 0
\end{aligned}
$$
이다. 따라서 $U^* x = x$이다. 거꾸로 $U^* x = x$이면, $\lVert U^* \rVert_{\mathrm{op}} \le 1$이고 $(U^*)^* = U$이므로 방금 보인 것을 $U^*$에 써서 $Ux = x$를 얻는다.

**(2).** $h_n = \operatorname{Av}_n^{U} f$로 쓰자. 평균의 항목의 (4)의 (ii)에 의해 $(h_n)$은 [[cauchy-sequence-in-metric-space|코시 수열]]이고, 힐베르트 공간은 완비이므로([[hilbert-space|힐베르트 공간]]의 (1)) $(h_n)$은 어떤 $h \in H$로 수렴한다.

*$h \in M$이다.* $U$는 유계 작용소이므로 $(U h_n)$은 $Uh$로 수렴한다. 평균의 항목의 (2)의 (ii)에 의해 $\lVert U h_n - h_n \rVert \le \frac{2}{n} \lVert f \rVert$이므로 $(U h_n - h_n)$은 $0_H$로 수렴한다. 이 수열은 $Uh - h$로도 수렴하므로 $Uh = h$이다.

*$f - h \in M^\perp$이다.* $g \in M$이라 하자. (1)에 의해 $U^* g = g$이므로 $0$ 이상인 모든 정수 $k$에서 $\langle U^{k+1} f, g \rangle = \langle U^k f, U^* g \rangle = \langle U^k f, g \rangle$이고, 따라서 $\langle U^k f, g \rangle = \langle f, g \rangle$이다. 평균을 내면 모든 $n$에서 $\langle h_n, g \rangle = \langle f, g \rangle$이다. 내적의 연속(힐베르트 공간의 (5))에 의해 $\langle h, g \rangle = \langle f, g \rangle$, 곧 $\langle f - h, g \rangle = 0$이다.

$f = h + (f - h)$이고 $h \in M$, $f - h \in M^\perp$이므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)의 유일성에 의해 $h = \operatorname{proj}_M f$이다.

하한에 관한 문장은 평균의 항목의 (3)에서 나온다. $\lVert h_n \rVert$의 극한은 하한 $d$이고, 노름의 연속에 의해 $\lVert h \rVert$이기도 하다. $\operatorname{proj}_M f \in M$이므로 $U \operatorname{proj}_M f = \operatorname{proj}_M f$이다. 또 $\operatorname{Av}_n^{U} U f = U h_n$이고, 왼쪽은 $\operatorname{proj}_M U f$로, 오른쪽은 $Uh = h$로 수렴한다.

**(3).** $T = i_H - U$로 두면 $T^* = i_H - U^*$이고(수반작용소의 항목의 (2)의 (iv)), (1)에 의해 $\operatorname{Ker} T^* = M$이다. 그 항목의 (4)의 (ii)에 의해 $\operatorname{Ran} T$의 폐포는 $(\operatorname{Ker} T^*)^\perp = M^\perp$이다. (2)에 의해 $(\operatorname{Av}_n^{U} f)$가 $0_H$로 수렴하는 것은 정확히 $\operatorname{proj}_M f = 0_H$일 때이고, $\operatorname{proj}_M$의 핵은 $M^\perp$이다(직교분해의 항목의 (3)의 (iii)). $f = x - Ux$이면 평균의 항목의 (2)의 (ii)에 의해 $\operatorname{Av}_n^{U} f = \operatorname{Av}_n^{U} x - U \operatorname{Av}_n^{U} x$의 노름은 $\frac{2}{n} \lVert x \rVert$ 이하이다.

**(4).** $\lVert U^* \rVert_{\mathrm{op}} \le 1$이므로 (2)를 $U^*$에 쓸 수 있다. $U^*$가 움직이지 않는 벡터 전체의 집합은 (1)에 의해 $M$이다. 따라서 극한은 $\operatorname{proj}_M f$이다.
:::

## 예시와 반례

:::example[한 수를 곱하는 사상]
$H = \mathbb{C}$이고 $\alpha$가 $|\alpha| \le 1$인 복소수이며 $Uz = \alpha z$라 합시다. $\alpha = 1$이면 $M = \mathbb{C}$이고 모든 평균이 $f$입니다. $\alpha \ne 1$이면 $M = \{0\}$이고
$$
\begin{aligned}
|\operatorname{Av}_n^{U} f| &= \biggl| \frac{1 - \alpha^n}{n(1 - \alpha)} f \biggr| \\
&\le \frac{2|f|}{n\,|1 - \alpha|}
\end{aligned}
$$
이므로 평균은 $0$으로 갑니다. $|\alpha| = 1$이면 $U^n f$ 자신은 길이가 줄지 않는데도 그렇습니다. $\alpha$가 $1$에 가까울수록 이 어림은 약해집니다. 수렴하는 빠르기를 $U$와 상관없이 하나로 정할 수는 없습니다.
:::

:::example[길이를 지키지만 평균은 사라지는 밀기]
[[operators-on-sequence-spaces|오른쪽 밀기]] $\mathsf{S}_{+} : \ell^2(\mathbb{N}) \to \ell^2(\mathbb{N})$는 모든 벡터의 길이를 지킵니다. 이 작용소에는 고윳값이 없으므로 $M = \{0\}$이고, 모든 $f$에서 평균은 $0$으로 갑니다. $f = e_1$이면 $\mathsf{S}_{+}^k e_1 = e_{k+1}$이므로 평균은 $\frac{1}{n}(e_1 + \cdots + e_n)$이고 길이는 $\frac{1}{\sqrt{n}}$입니다. $n$개의 항이 서로 직교해서 합의 길이가 $n$이 아니라 $\sqrt{n}$이 됩니다. $\mathsf{S}_{+}$의 수반작용소는 왼쪽 밀기 $\mathsf{S}_{-}$입니다. $\mathsf{S}_{-} e_1 = 0$이므로 $\mathsf{S}_{-}$로 낸 $e_1$의 평균은 $\frac{1}{n} e_1$이고, (4)대로 역시 $0$으로 갑니다.
:::

:::example[좌표를 한 바퀴 돌리기]
$r$이 자연수이고 [[standard-inner-product|표준내적]]을 준 $\mathbb{R}^r$에서 $U$가 좌표를 한 칸씩 돌린다고 합시다. 곧 $Ux$의 첫째 좌표는 $x_r$이고 $j \ge 2$이면 $j$째 좌표는 $x_{j-1}$입니다. $Ux = x$이면 모든 좌표가 같으므로 $M$은 모든 좌표가 같은 벡터의 공간입니다. $\operatorname{proj}_M f$는 모든 좌표가 $f$의 좌표의 평균인 벡터입니다. 그 벡터와 $f$의 차는 좌표의 합이 $0$이어서 $M$과 직교하기 때문입니다. 시간에 대한 평균이 자리에 대한 평균과 같아진 것입니다.
:::

:::counterexample[작용소 노름으로는 수렴하지 않을 수 있다]
(2)는 벡터 $f$마다의 수렴입니다. $\operatorname{Av}_n^{U}$가 $\operatorname{proj}_M$으로 작용소 노름으로 수렴한다는 뜻은 아닙니다. $\ell^2(\mathbb{N})$에서 $a_k = 1 - \frac{1}{k}$이고 $U = \mathsf{M}_a$가 [[operators-on-sequence-spaces|곱셈 작용소]]라 합시다. $a_k = 1$인 $k$가 없으므로 $M = \{0\}$이고 $\operatorname{proj}_M$은 영사상입니다. 그런데 $\operatorname{Av}_n^{U} e_k = b_k e_k$이고 $b_k = \frac{1}{n} \sum_{j=0}^{n-1} a_k^j$입니다. $n$을 고정하고 $k$를 크게 하면 $a_k$가 $1$로 가므로 $b_k$도 $1$로 갑니다. $\lVert \operatorname{Av}_n^{U} e_k \rVert = b_k$이므로 $\lVert \operatorname{Av}_n^{U} \rVert_{\mathrm{op}} \ge 1$이고, 이것이 모든 $n$에서 성립합니다. 벡터 하나하나에서는 평균이 $0$으로 가지만, $n$이 아무리 커도 아직 거의 줄지 않은 단위벡터가 있습니다.
:::

:::counterexample[작용소 노름이 1보다 큰 경우]
$H = \mathbb{R}$이고 $Ux = 2x$이면 $M = \{0\}$이지만 $\operatorname{Av}_n^{U} 1 = \frac{2^n - 1}{n}$은 한없이 커집니다.
:::

## 확인 질문

:::check[$U$가 $0$이 아닌 고정벡터를 갖지 않으면 모든 $f$에서 $(U^n f)$도 $0_H$로 수렴하는가?]
그렇지 않습니다. $H = \mathbb{R}$에서 $Ux = -x$이면 $M = \{0\}$이고 평균은 $0$으로 가지만, $U^n f = (-1)^n f$는 $f \ne 0$이면 수렴하지 않습니다.
:::

:::check[증명에서 $\lVert U \rVert_{\mathrm{op}} \le 1$은 고정벡터에 관해 무엇을 주는가?]
$Ux = x$와 $U^* x = x$가 같은 말이라는 (1)을 줍니다. 이 가정이 없으면 틀릴 수 있습니다. 표준내적을 준 $\mathbb{R}^2$에서 $U(x_1, x_2) = (x_1 + x_2, 0)$이라 합시다. $U$의 고정벡터는 $(1, 0)$의 실수배입니다. $U^*(y_1, y_2) = (y_1, y_1)$이므로 $U^*$의 고정벡터는 $(1, 1)$의 실수배이고, 둘은 다릅니다. $U \circ U = U$이므로 $f = (0, 1)$의 평균은 $U f = (1, 0)$으로 수렴하는데, $U$의 고정벡터의 공간으로의 직교사영은 $(0, 0)$입니다. $\lVert U(1, 1) \rVert = 2 > \sqrt{2}$이므로 $U$의 작용소 노름은 $1$보다 큽니다.
:::
