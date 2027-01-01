---
title: 페론–프로베니우스 정리
title_en: Perron–Frobenius Theorem
aliases: [페론 근, 페론 벡터, 왼쪽 페론 벡터, 콜라츠–빌란트 공식, Perron root, Perron vector, Perron eigenvalue, Collatz–Wielandt formula, Perron–Frobenius theorem for irreducible matrices]
kind: theorem
field: linear-algebra
msc: ["15B48", "15A18"]
level: undergrad
summary: 기약 비음행렬의 스펙트럼 반지름은 양수이고 그 행렬의 고윳값이며, 모든 성분이 양수인 고유벡터를 갖는다. 이 고윳값은 특성다항식의 단순근이고 고유공간은 1차원이다. 성분이 모두 0 이상인 고유벡터는 이 고윳값에만 속한다. 성분이 모두 양수인 벡터에 행렬을 곱했을 때 성분마다 늘어난 비율을 재면 이 고윳값을 위아래로 가둘 수 있다.
requires: [matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, irreducible-nonnegative-matrix, spectral-radius, matrix-over-a-ring, characteristic-polynomial, algebraic-multiplicity, order-properties-of-reals, linearity-and-order-of-finite-sums, finite-sum-of-reals, maximum-of-finite-set, euclidean-metric-on-rn, power-of-linear-map, heine-borel-in-rn, open-set-in-metric-space, continuity-of-maps-into-rn, continuity-in-metric-spaces, eigenvalue-over-a-field, modulus-of-complex-number, complex-finite-sum, eigenvalues-of-complexified-real-matrix, matrix-product-over-a-ring, linear-combination-and-span, subspace, invariant-subspaces-of-self-adjoint-map, dimension-of-subspace, matrix-of-map-with-invariant-subspace]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "2절의 Theorem 2.1 과 그 뒤의 문단, p.3; 5절의 빌란트의 특성화, p.9, 2 × 2 행렬의 예, p.11"
    checked: original
    note: "Theorem 2.1 의 (a)가 이 항목의 (1)–(3)이고 (b)가 (4)이다. (c)는 이 항목에 없고 페론 근의 비교 항목에 있다. 출처는 증명을 적지 않고 다른 책을 가리킨다. 이름 Perron root 는 2절(p.3)에서 기약이 아닌 비음행렬의 스펙트럼 반지름에도 쓰고, Perron vector 는 그 수에 속하는 0 이상인 왼쪽·오른쪽 고유벡터에 쓴다. 이 항목은 두 이름을 기약 비음행렬에만 정의한다. 5절(p.9)은 빌란트의 결과를 'ρ(A) = max{s : Ax ≥ sx, for some x ≥ 0, x ≠ 0}' 와 그 짝인 최솟값의 꼴로 증명 없이 적는다. (5)는 같은 내용을 x > 0 인 벡터의 비율로 쓴 것이다. 5절의 기약이 아닌 2 × 2 행렬(p.11)은 반례 '기약이 아닌 세 행렬에서 깨진 결론' 의 B 의 전치행렬이다."
  - ref: ilyasov-valeev-perron-frobenius
    loc: "1절 Introduction, 식 (1.1)과 Birkhoff–Varga 정리 a)–d), pp.1–2; 콜라츠–빌란트 공식, p.2; Theorem 1.3 과 Remark 1.2, p.6"
    checked: original
    note: "출처의 정리는 대각선 밖의 성분이 0 이상인 기약 행렬(essentially positive matrix)에 대한 것이다. 1절은 이것을 이미 알려진 정리로 진술하고, Remark 1.2(p.6)는 출처의 Theorem 1.3 과 Corollary 1.2 에서 이 정리가 다시 나온다고 적는다. a)가 (1)의 양의 고유벡터와 (3)에 해당하고, c)가 비음행렬일 때 그 고윳값이 스펙트럼 반지름이라는 것이다. 2쪽의 콜라츠–빌란트 공식은 (5)의 최댓값 쪽이다(비율 ⟨Au, e⟩/⟨u, e⟩ 를 표준기저의 벡터 e 에서 가장 작게 하고 u > 0 에서 가장 크게 한다)."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "16.6절 The Perron–Frobenius theorem, Theorem 33 과 그 뒤의 2 × 2 행렬, p.161; 16.5절 첫머리의 두 행렬, p.160"
    checked: original
    note: "Theorem 33 은 기약 비음행렬에 대하여 (1)의 오른쪽 고유벡터, 다른 고윳값의 절댓값이 r 이하라는 것, (2), (4)를 증명 없이 진술한다. 반례 '절댓값이 같은 고윳값이 또 있는 기약 비음행렬' 의 행렬은 Theorem 33 뒤에 나온 행렬과 같다. 반례 '기약이 아닌 세 행렬에서 깨진 결론' 의 단위행렬과, 1행이 (0, 1)이고 2행이 영벡터인 행렬은 16.5절(p.160)이 페론 정리의 결론이 깨지는 예로 든 두 행렬이다."
  - ref: bratus-replicator-systems
    loc: "1.5절 본문의 Theorem 1.5.1 앞 문단, p.24"
    checked: original
    note: "출처는 원시 비음행렬에 대하여 다른 고윳값의 절댓값보다 큰 지배 고윳값 λ > 0 이 있고, 그 대수적·기하적 중복도가 1 이며 성분이 모두 양수인 고유벡터가 있다는 것을 페론–프로베니우스 정리로 인용한다. 이 항목은 원시보다 넓은 기약 비음행렬에서 말하므로 다른 고윳값의 절댓값에 대한 결론은 r 이하까지이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 다섯과 출처의 위치·대응 네 곳을 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬 $I_n$, $O$는 [[matrix|행렬]], $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]], $A^T$는 [[transpose|전치행렬]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이다. $x \ge 0$과 $x > 0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 뜻이고, 기약 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 것이다. $\operatorname{spr}(A)$는 [[spectral-radius|스펙트럼 반지름]]이고, $\iota(A)$, $\iota(x)$는 실행렬과 실벡터를 복소수로 옮긴 것([[matrix-over-a-ring|환 위의 행렬]]의 (8))이다. 곧 $\operatorname{spr}(A)$는 $\iota(A)$의 모든 고윳값의 절댓값 가운데 가장 큰 수이다.

$n$이 자연수이고 $A$가 $n \times n$ 기약 비음행렬이며 $r = \operatorname{spr}(A)$라 하자. $r$을 $A$의 **페론 근**(Perron root)이라 한다.

1. (양의 고유벡터) $r > 0$이다. 또 $Av = rv$이고 $v > 0$인 $v \in \mathbb{R}^n$과, $A^Tu = ru$이고 $u > 0$인 $u \in \mathbb{R}^n$이 있다. 이런 $v$를 $A$의 **페론 벡터**(Perron vector), $u$를 $A$의 **왼쪽 페론 벡터**(left Perron vector)라 한다. $\langle u, v \rangle > 0$이고, 모든 $x \in \mathbb{R}^n$에서 $\langle u, Ax \rangle = r\langle u, x \rangle$이다.
2. (고유공간은 1차원) $v$가 페론 벡터이고 $x \in \mathbb{R}^n$이 $Ax = rx$를 만족하면 $x = cv$인 실수 $c$가 있다. $z \in \mathbb{C}^n$이 $\iota(A)z = rz$를 만족하면 $z = c\,\iota(v)$인 복소수 $c$가 있다. 따라서 성분의 합이 $1$인 페론 벡터는 정확히 하나이다.
3. (단순근) $r$은 $A$의 [[characteristic-polynomial|특성다항식]]의 단순근이다. 곧 $A$에서 $r$의 [[algebraic-multiplicity|대수적 중복도]]는 $1$이다.
4. (0 이상인 고유벡터) 실수 $\lambda$와 $x \in \mathbb{R}^n$이 $Ax = \lambda x$, $x \ge 0$, $x \ne 0$을 만족하면 $\lambda = r$이고, $x$는 페론 벡터의 양수배이므로 그 자신이 페론 벡터이다.
5. (**콜라츠–빌란트 공식**, Collatz–Wielandt formula) $x > 0$인 모든 $x \in \mathbb{R}^n$에서
   $$
   \min_{1 \le i \le n} \frac{(Ax)_i}{x_i} \le r \le \max_{1 \le i \le n} \frac{(Ax)_i}{x_i}
   $$
   이고, 두 부등식 가운데 하나라도 등식이 되는 것은 정확히 $x$가 페론 벡터일 때이다. 이때는 둘 다 등식이다. 따라서 $r$은 왼쪽 수가 $x > 0$에서 갖는 최댓값이고, 오른쪽 수가 $x > 0$에서 갖는 최솟값이다.
:::

:::english
The matrices $I_n$ and $O$, the matrix–vector product $Ax$, the transpose $A^T$ and the standard inner product $\langle \cdot, \cdot \rangle$ are as in the corresponding items. The relations $x \ge 0$ and $x > 0$ refer to the componentwise order on $\mathbb{R}^n$, and irreducible nonnegative matrices are as in the item on irreducible and primitive nonnegative matrices. $\operatorname{spr}(A)$ is the spectral radius, and $\iota(A)$, $\iota(x)$ denote a real matrix and a real vector regarded as complex ones. Thus $\operatorname{spr}(A)$ is the largest absolute value among all eigenvalues of $\iota(A)$.

Let $n$ be a natural number, let $A$ be an irreducible nonnegative $n \times n$ matrix, and let $r = \operatorname{spr}(A)$. We call $r$ the **Perron root** of $A$.

1. (Positive eigenvectors) We have $r > 0$. Moreover there are $v \in \mathbb{R}^n$ with $Av = rv$, $v > 0$, and $u \in \mathbb{R}^n$ with $A^Tu = ru$, $u > 0$. Such a $v$ is called a **Perron vector** of $A$, and such a $u$ a **left Perron vector** of $A$. We have $\langle u, v \rangle > 0$, and $\langle u, Ax \rangle = r\langle u, x \rangle$ for all $x \in \mathbb{R}^n$.
2. (The eigenspace is one-dimensional) If $v$ is a Perron vector and $x \in \mathbb{R}^n$ satisfies $Ax = rx$, then $x = cv$ for some real number $c$. If $z \in \mathbb{C}^n$ satisfies $\iota(A)z = rz$, then $z = c\,\iota(v)$ for some complex number $c$. Hence there is exactly one Perron vector whose entries sum to $1$.
3. (Simple root) $r$ is a simple root of the characteristic polynomial of $A$; that is, the algebraic multiplicity of $r$ in $A$ is $1$.
4. (Nonnegative eigenvectors) If a real number $\lambda$ and $x \in \mathbb{R}^n$ satisfy $Ax = \lambda x$, $x \ge 0$ and $x \ne 0$, then $\lambda = r$, and $x$ is a positive multiple of a Perron vector, hence itself a Perron vector.
5. (**Collatz–Wielandt formula**) For every $x \in \mathbb{R}^n$ with $x > 0$,
   $$
   \min_{1 \le i \le n} \frac{(Ax)_i}{x_i} \le r \le \max_{1 \le i \le n} \frac{(Ax)_i}{x_i},
   $$
   and at least one of the two inequalities is an equality if and only if $x$ is a Perron vector. In that case both are equalities. Hence $r$ is the maximum over $x > 0$ of the number on the left and the minimum over $x > 0$ of the number on the right.
:::

## 직관

마을 $n$곳에 물건이 나뉘어 있고, 날마다 $A$가 정한 비율로 불어나며 옮겨 다닌다고 해 봅시다. 오늘의 양이 $x$이면 내일의 양은 $Ax$입니다. 마을마다 하루 동안 몇 배가 되었는지를 재면 $(Ax)_i / x_i$입니다. 마을마다 비율이 제각각일 수 있지만, 어떤 나눔 $v$에서는 모든 마을이 똑같이 $r$배가 됩니다. 이 나눔이 페론 벡터이고 공통의 배율이 페론 근입니다.

그런 나눔을 어떻게 찾을까요? 가장 느린 마을의 비율을 되도록 크게 만들어 봅니다. 느린 마을이 하나라도 뒤처져 있으면, 물건을 $I_n + A$로 여러 번 섞어 다른 마을의 여유를 그 마을에 나눠 줄 수 있습니다. 기약이라는 조건은 이 나눔이 모든 마을에 미친다는 뜻입니다. 그래서 최선의 나눔에서는 뒤처진 마을이 있을 수 없고, 모든 마을의 비율이 같아집니다.

왼쪽 페론 벡터 $u$는 마을마다 매긴 물건의 값으로 볼 수 있습니다. 이 값으로 셈하면 어떤 나눔 $x$에서든 총액 $\langle u, x \rangle$가 하루에 정확히 $r$배가 됩니다. 증명의 뒷부분은 여러 번 이 셈에 기댑니다. 콜라츠–빌란트 공식도 "총액이 $r$배이면 가장 느린 곳은 $r$배 이하, 가장 빠른 곳은 $r$배 이상"이라는 말입니다.

행렬이 대칭이면 비슷한 결과를 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]에서 이미 보았습니다. 거기서는 고윳값이 모두 실수이고 내적 $\langle Ax, x \rangle$을 가장 크게 하는 벡터를 찾으면 되었습니다. 대칭이 아니면 그 방법을 그대로 쓸 수 없어 비율의 최솟값을 대신 쓰고, 왼쪽과 오른쪽의 고유벡터를 따로 둡니다.

## 증명

:::idea
성분이 $0$ 이상이고 합이 $1$인 벡터의 콤팩트 집합에서 "가장 작은 비율"을 가장 크게 하는 점을 찾는다. 경계에서 $0$으로 나누는 일을 피하려고 먼저 $B = (I_n + A)^{n-1} > O$를 곱한다. 최댓값을 주는 벡터가 고유벡터가 아니면 $B$를 한 번 더 곱해 비율을 키울 수 있으므로 모순이다. 같은 일을 $A^T$에 하여 $u$를 얻고, 나머지는 $u$와의 내적으로 보인다.
:::

:::hint
$Av \ge sv$이고 $Av \ne sv$이면, $M > O$인 행렬 $M$을 부등식의 양변에 곱했을 때 어떻게 될까요?
:::

:::hint
$Ax = \lambda x$의 양변과 $u$의 내적을 구해 보세요. $x \ge 0$이고 $x \ne 0$이면 $\langle u, x \rangle$의 부호는 무엇일까요?
:::

:::hint
$x$가 $v$의 배수가 아니면, $tv - x$의 성분이 모두 $0$ 이상이고 그 가운데 하나가 $0$이 되도록 $t$를 잡을 수 있습니다.
:::

:::proof
"기약 (k)"는 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]]의 번호, "성분별 (k)"는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로, 유한 합은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]으로 계산한다. $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]이고, 유한집합의 최댓값과 최솟값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. $\mathbb{R}^n$의 거리는 [[euclidean-metric-on-rn|유클리드 거리]] $\lVert x - y \rVert$이다. $x \in \mathbb{R}^n$에 대하여 $s(x) = \sum_{i=1}^{n} x_i$로 쓴다.

$B = (I_n + A)^{n-1}$이라 하자. 기약 (3)의 (iii)에 의해 $B > O$이다. $A$와 $I_n + A$는 교환하므로 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (iii)에 의해 $AB = BA$이다.

**1단계: 콤팩트 집합과 연속함수.** $\Delta = \{x \in \mathbb{R}^n : x \ge 0,\ s(x) = 1\}$이라 하자. $e_1 \in \Delta$이므로 공집합이 아니다. $x \in \Delta$이면 모든 $k$에서 $0 \le x_k \le s(x) = 1$이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $\Delta$는 유계이다. $\Delta$가 닫힌집합임을 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)으로 보인다. $x \notin \Delta$라 하자. $x_k < 0$인 $k$가 있으면 $\rho = -x_k$로, 그렇지 않으면 $s(x) \ne 1$이므로 $\rho = |s(x) - 1| / n$으로 둔다. $\lVert y - x \rVert < \rho$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 모든 $i$에서 $|y_i - x_i| < \rho$이다. 앞의 경우에는 $y_k < x_k + \rho = 0$이고, 뒤의 경우에는 $|s(y) - s(x)| \le \sum_{i=1}^{n} |y_i - x_i| < n\rho = |s(x) - 1|$이므로 $s(y) \ne 1$이다. 어느 쪽이든 $y \notin \Delta$이다. 따라서 $\Delta$는 닫힌집합이고, 하이네–보렐 정리의 (3)에 의해 콤팩트이다.

$y \in \Delta$이면 $y \ge 0$, $y \ne 0$이므로 기약 (2)의 (ii)에 의해 $By > 0$이다. 그래서
$$
g(y) = \min_{1 \le i \le n} \frac{(ABy)_i}{(By)_i}
$$
로 함수 $g : \Delta \to \mathbb{R}$를 정할 수 있다. $g$가 연속임을 보인다. $i$를 고정하고 $y$에서의 값이 $(ABy)_i$, $(By)_i$인 함수를 $a, b : \Delta \to \mathbb{R}$라 하자. 행렬을 곱하는 함수는 연속이므로(ℝᵐ 값 함수의 연속의 (4)의 (iii)) 같은 항목의 (1)과 (5)에 의해 $a$와 $b$는 연속이다. $p \in \Delta$와 $\varepsilon > 0$을 잡는다. $b(p) > 0$이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 $\delta > 0$이 있어, $\lVert y - p \rVert < \delta$인 $y \in \Delta$에서 $|b(y) - b(p)|$는 $b(p)/2$보다 작고 $\varepsilon\,b(p)^2/2$보다도 작다. 그러면 $b(y) > b(p)/2$이고
$$
\begin{aligned}
\left| \frac{1}{b(y)} - \frac{1}{b(p)} \right| &= \frac{|b(p) - b(y)|}{b(y)\,b(p)} \\
&\le \frac{2\,|b(p) - b(y)|}{b(p)^2} < \varepsilon
\end{aligned}
$$
이다. 따라서 $1/b$는 연속이고, ℝᵐ 값 함수의 연속의 (2)에 의해 $h_i = a \cdot (1/b)$도 연속이다. 이제 $p \in \Delta$와 $\varepsilon > 0$에 대하여, $i$마다 $\lVert y - p \rVert < \delta_i$일 때 $|h_i(y) - h_i(p)| < \varepsilon$인 $\delta_i > 0$을 잡고 $\delta$를 $\delta_1, \dots, \delta_n$의 최솟값이라 하자. $\lVert y - p \rVert < \delta$이면 모든 $i$에서 $h_i(y) > h_i(p) - \varepsilon \ge g(p) - \varepsilon$이므로 $g(y) > g(p) - \varepsilon$이다. 또 $h_i(p) = g(p)$인 $i$에서 $g(y) \le h_i(y) < g(p) + \varepsilon$이다. 따라서 $g$는 연속이다.

**2단계: 오른쪽 고유벡터.** 하이네–보렐 정리의 (4)에 의해 $g$가 최댓값을 갖는 점 $y_0 \in \Delta$가 있다. $r' = g(y_0)$, $v = By_0$이라 하자. $v > 0$이고, 모든 $i$에서 $(Av)_i \ge r'v_i$이므로 $Av \ge r'v$이다. 기약 (4)의 (i)에 의해 $Av > 0$이므로 $r' > 0$이다.

$Av = r'v$임을 보인다. 아니라고 가정하면 $Av - r'v \ge 0$이고 $Av - r'v \ne 0$이므로, 기약 (2)의 (ii)에 의해 $B(Av - r'v) > 0$이다. $AB = BA$이므로 이것은 $A(Bv) > r'Bv$라는 뜻이다. $y_1 = s(v)^{-1}v$라 하면 $y_1 \in \Delta$이고, 부등식을 양수 $s(v)$로 나누면 $ABy_1 > r'By_1$이다. 따라서 모든 $i$에서 $(ABy_1)_i / (By_1)_i > r'$이고 $g(y_1) > r'$이 되어, $r'$이 최댓값이라는 것에 어긋난다.

**3단계: 왼쪽 고유벡터와 스펙트럼 반지름.** 기약 (4)의 (ii)에 의해 $A^T$도 기약 비음행렬이므로, 1·2단계를 $A^T$에 쓰면 $A^Tu = r''u$, $u > 0$인 $u$와 실수 $r'' > 0$이 있다. 모든 $x \in \mathbb{R}^n$에서 표준내적의 (4)에 의해
$$
\begin{aligned}
\langle u, Ax \rangle &= \langle A^Tu, x \rangle \\
&= r''\langle u, x \rangle
\end{aligned}
$$
이다. 성분별 (5)의 (ii)에 의해 $x \ge 0$, $x \ne 0$이면 $\langle u, x \rangle > 0$이다. 이 사실을 "$u$와의 내적의 부호"라 부르며 인용한다. $x = v$로 두면 $r'\langle u, v \rangle = r''\langle u, v \rangle$이고 $\langle u, v \rangle > 0$이므로 $r'' = r'$이다.

$\lambda \in \mathbb{C}$가 $\iota(A)$의 고윳값이고 $\iota(A)z = \lambda z$, $z \ne 0$이라 하자. 이런 $z$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 있다. $i$번째 값이 $|z_i|$인 $\mathbb{R}^n$의 원소를 $|z|$로 쓰면 $|z| \ge 0$, $|z| \ne 0$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)와 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
|\lambda|\,|z_i| &= \Bigl| \sum_{j=1}^{n} \iota(a_{i,j})\,z_j \Bigr| \\
&\le \sum_{j=1}^{n} a_{i,j}\,|z_j|
\end{aligned}
$$
이다. 곧 $|\lambda|\,|z| \le A|z|$이다. $u$와의 내적을 구하면 성분별 (4)에 의해 $|\lambda|\langle u, |z| \rangle \le \langle u, A|z| \rangle = r'\langle u, |z| \rangle$이고, $u$와의 내적의 부호에 의해 $|\lambda| \le r'$이다. 한편 $r'$은 $A$의 고윳값이므로 [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (3)에 의해 $\iota(r')$은 $\iota(A)$의 고윳값이고 $|\iota(r')| = r'$이다. 따라서 $r = \operatorname{spr}(A) = r'$이다. 이것으로 (1)이 모두 증명되었다.

**4단계: (2)의 증명.** $v$가 페론 벡터이고 $Ax = rx$라 하자. $t$를 $x_1/v_1, \dots, x_n/v_n$ 가운데 가장 큰 수라 하고 $w = tv - x$로 둔다. 모든 $i$에서 $w_i = v_i(t - x_i/v_i) \ge 0$이고, $t = x_i/v_i$인 $i$에서 $w_i = 0$이다. $Aw = rw$이므로 $(I_n + A)w = (1 + r)w$이고, 되풀이하면 $Bw = (1 + r)^{n-1}w$이다. $w \ne 0$이라면 기약 (2)의 (ii)에 의해 $Bw > 0$이므로 $w > 0$이 되어 $w_i = 0$에 어긋난다. 따라서 $w = 0$이고 $x = tv$이다.

$\iota(A)z = rz$라 하자. 환 위의 행렬의 (8)의 (iii)에 의해 $z = \iota(x) + i\,\iota(y)$인 $x, y \in \mathbb{R}^n$이 있다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)와 (6)에 의해 $\iota(A)z = \iota(Ax) + i\,\iota(Ay)$이고, 이것이 $\iota(rx) + i\,\iota(ry)$와 같으므로 실수부와 허수부를 견주면 $Ax = rx$, $Ay = ry$이다. 앞의 결과로 $x = cv$, $y = dv$인 실수 $c$, $d$를 잡으면 $z = (\iota(c) + i\,\iota(d))\,\iota(v)$이다.

페론 벡터 $v$에 대하여 $s(v)^{-1}v$는 성분의 합이 $1$인 페론 벡터이다. $v'$도 그런 벡터이면 $v' = cs(v)^{-1}v$이고 성분의 합을 견주면 $c = 1$이다.

**5단계: (3)의 증명.** $r$은 $A$의 고윳값이므로 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 (1)에 의해 대수적 중복도는 $1$ 이상이다. $n = 1$이면 같은 항목의 (2)에 의해 $1$ 이하이므로 끝난다. $n \ge 2$라 하자.

$E = \operatorname{span}(v)$([[linear-combination-and-span|생성]]), $F = \{x \in \mathbb{R}^n : \langle u, x \rangle = 0\}$이라 하자. 둘은 $\mathbb{R}^n$의 [[subspace|부분공간]]이다. $T_A$는 $x$를 $Ax$로 보내는 선형사상이다. $Av = rv$이므로 $E$는 $T_A$에 대하여 [[invariant-subspaces-of-self-adjoint-map|불변인 부분공간]]이고, $x \in F$이면 $\langle u, Ax \rangle = r\langle u, x \rangle = 0$이므로 $F$도 그렇다. $cv \in F$이면 $c\langle u, v \rangle = 0$이므로 $c = 0$이다. 곧 $E \cap F = \{0\}$이다. 모든 $x$에서 $c = \langle u, x \rangle / \langle u, v \rangle$로 두면 $x - cv \in F$이므로 $E + F = \mathbb{R}^n$이다. [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $\dim E = 1 < n$이므로 $E \ne \mathbb{R}^n$이고 $F \ne \{0\}$이다. 따라서 $\dim F \ge 1$이다.

[[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (5)에 의해, $T_A$에서 $r$의 대수적 중복도는 $T_A|_E$에서의 것과 $T_A|_F$에서의 것의 합이다. 앞의 것은 $\dim E = 1$이므로 $1$ 이하이다. 뒤의 것이 $1$ 이상이라면 $r$은 $T_A|_F$의 고윳값이므로 $Ax = rx$, $x \ne 0$인 $x \in F$가 있다. (2)에 의해 $x \in E \cap F = \{0\}$이 되어 모순이다. 그래서 뒤의 것은 $0$이고 합은 $1$ 이하이다. 고윳값의 대수적 중복도와 기하적 중복도의 (6)에 의해 $A$에서 $r$의 대수적 중복도는 $1$이다.

**6단계: (4)와 (5)의 증명.** $Ax = \lambda x$, $x \ge 0$, $x \ne 0$이면 $\lambda\langle u, x \rangle = \langle u, Ax \rangle = r\langle u, x \rangle$이고 $u$와의 내적의 부호에 의해 $\lambda = r$이다. (2)에 의해 $x = cv$이고, $x \ge 0$, $x \ne 0$, $v > 0$이므로 $c > 0$이다. 이것이 (4)이다.

(5)에서 $x > 0$이라 하고 $c$를 $(Ax)_i/x_i$들의 최솟값이라 하자. $Ax - cx \ge 0$이고
$$
\begin{aligned}
&\langle u, Ax - cx \rangle \\
&\quad = (r - c)\langle u, x \rangle
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이고 $\langle u, x \rangle > 0$이므로 $c \le r$이다. $c = r$이면 왼쪽이 $0$이므로 $u$와의 내적의 부호에 의해 $Ax - cx = 0$, 곧 $Ax = rx$이고 $x$는 페론 벡터이다. $C$를 $(Ax)_i/x_i$들의 최댓값이라 하면 $Cx - Ax \ge 0$이고, 같은 계산으로 $\langle u, Cx - Ax \rangle = (C - r)\langle u, x \rangle$이므로 $r \le C$이며, $C = r$이면 $Cx - Ax = 0$이므로 $x$는 페론 벡터이다. 거꾸로 $x$가 페론 벡터이면 모든 $i$에서 $(Ax)_i/x_i = r$이므로 $c = r = C$이다. 페론 벡터가 있으므로((1)) 최솟값들의 최댓값과 최댓값들의 최솟값은 모두 $r$이다.
:::

## 예시와 반례

:::example[두 번호의 행렬에서 페론 근과 페론 벡터]
$A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$는 성분이 모두 양수이므로 기약입니다. $v = (2, 3)$이면 $Av = (8, 12) = 4v$이고, $u = (1, 1)$이면 $A^Tu = (4, 4) = 4u$입니다. $v > 0$이므로 (4)에 의해 페론 근은 $4$입니다. 나머지 고윳값은 $-1$이고 $(1, -1)$이 그 고유벡터입니다. 이 벡터에는 부호가 다른 두 성분이 있습니다.

$x = (1, 1)$에서 비율은 $3$과 $5$이므로 (5)는 $3 \le r \le 5$를 줍니다. $x = (3, 5)$로 바꾸면 $Ax = (13, 19)$이고 비율은 $13/3$과 $19/5$이므로 $3.8 \le r \le 4.34$로 좁혀집니다.
:::

:::counterexample[절댓값이 같은 고윳값이 또 있는 기약 비음행렬]
$J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 기약 비음행렬이고 $J(1, 1) = (1, 1)$이므로 페론 근은 $1$입니다. 그런데 $J(1, -1) = -(1, -1)$이므로 $-1$도 고윳값이고 $|-1| = 1$입니다. 다른 고윳값의 절댓값은 $r$ 이하일 뿐이며, $r$보다 작다는 것은 이 정리에서 나오지 않습니다.
:::

:::counterexample[기약이 아닌 세 행렬에서 깨진 결론]
$B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 비음행렬이지만 기약이 아닙니다. $\operatorname{spr}(B) = 1$이고 $Bx = x$인 벡터는 $(c, 0)$뿐이므로 모든 성분이 양수인 고유벡터가 없습니다. 특성다항식은 $(1 - t)^2$이므로 $1$은 단순근도 아닙니다. $I_2$에서는 모든 벡터가 고유벡터이므로 고유공간이 $1$차원이 아니고, $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$에서는 스펙트럼 반지름이 $0$입니다.
:::

:::counterexample[성분의 부호를 하나 바꾼 행렬]
$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$의 복소 고윳값은 $i$와 $-i$이므로 $\operatorname{spr}(R) = 1$입니다. 그러나 $1$은 $R$의 고윳값이 아닙니다. 성분이 $0$ 이상이라는 조건이 없으면 스펙트럼 반지름이 고윳값이라는 결론부터 깨질 수 있습니다.
:::

## 확인 질문

:::check[기약 비음행렬 $A$가 $A(1, 2, 3) = (5, 10, 15)$를 만족하면 $\operatorname{spr}(A)$는 얼마인가?]
$5$입니다. $(1, 2, 3)$은 $5$에 속하는 고유벡터이고 모든 성분이 양수이므로 (4)에 의해 $5 = r$입니다. $A$의 성분을 몰라도 알 수 있습니다.
:::

:::check[$n \times n$ 기약 비음행렬의 모든 행의 합이 $c$이면 페론 근과 페론 벡터는 무엇인가?]
모든 성분이 $1$인 벡터 $x$에서 $Ax = cx$이므로 (4)에 의해 페론 근은 $c$이고 $x$가 페론 벡터입니다. 에르고딕 연쇄인 전이행렬이면 $c = 1$입니다. 왼쪽 페론 벡터는 행의 합만으로 정해지지 않을 수 있습니다.
:::
