---
title: "정칙값의 역상의 예: 직교군과 원환면"
title_en: "Examples of Preimages of Regular Values: the Orthogonal Group and the Torus"
aliases: ["직교군은 다양체이다", "orthogonal group as a manifold", "torus of revolution"]
kind: proposition
field: low-dimensional-topology
msc: ["57R40", "22E15"]
level: undergrad
summary: "직교군은 AᵀA 의 대각선과 그 위의 성분을 읽는 사상의 정칙값의 역상이어서 콤팩트한 n(n − 1)/2차원 다양체이고, 특수선형군은 행렬식이 1 인 n² − 1차원 다양체이다. 단위행렬에서의 접공간은 리 대수와 같다. 회전 원환면은 두 원의 곱과 미분동형이다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, matrix-space-metric, rotation-group, special-linear-group, lie-algebras-of-classical-groups, trace, preimage-of-a-regular-value, determinant, determinant-of-product, derivative-of-matrix-exponential, heine-borel-in-rn]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 1.2.1 다음의 O(n) 문단과 옆의 메모, p. 5–6"
    checked: original
    note: "출처는 직교군을 g 에 gᵀMg 를 주는 사상의 역상으로 보고 단위행렬에서의 미분 ε + εᵀ 가 대칭행렬 전체로 전사임을 보인 뒤, 다른 점은 군의 곱셈으로 옮긴다. 이 항목의 (1)은 같은 사상을 쓰고 모든 점에서 H = AY/2 로 직접 푼다. SL_n(ℝ) 이 행렬식에 이 정리를 써서 매끄러운 다양체가 된다는 것은 옆의 메모에 언급만 있다."
  - ref: benedetti-differential-topology
    loc: "3.1 Stiefel manifolds, p. 69–70"
    checked: original
    note: "출처는 열이 정규직교인 n × k 행렬의 집합을 A 에 ᵗAA 를 주는 사상의 단위행렬의 역상으로 보아 콤팩트 다양체임을 보이고, k = n 인 경우로 직교군과 그 차원 n² − n(n + 1)/2 를 얻는다. 한 점 J 에서 B = JC/2 로 미분이 전사임을 보이고 다른 점은 직교군의 작용으로 옮긴다. (1)의 H = AY/2 는 같은 식을 모든 점에서 쓴 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, E Implicitly defined surfaces, 8.3 Exercise, p.78, surfaces-def.tex:113–116; F Local parametrizations, 8.9 Exercise, p.80, surfaces-def.tex:225–228; Semisolutions 8.3, p.193, sol-new.tex:1150–1162"
    checked: original
    note: "8.3 은 x² + y² − z² = ℓ 이 매끄러운 곡면인 ℓ 을 묻는 문제이고 예시 '쌍곡면과 원뿔'과 같은 함수를 다룬다. 풀이도 임계점이 원점뿐이라는 것에서 시작한다. 8.9 는 축과 만나지 않는 매끄러운 단순 닫힌 평면곡선의 회전면이 매끄러운 곡면임을 보이라는 문제이고, (3)의 원환면은 곡선이 원인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체와 접공간은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 것이다. $n$은 자연수이다. $n \times n$ 실행렬 $A$의 성분을 늘어놓은 벡터 $\operatorname{vec} A \in \mathbb{R}^{n^2}$은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이고, 행렬의 집합 $\mathcal{A}$에 대하여 $\operatorname{vec}(\mathcal{A}) = \{\operatorname{vec} A : A \in \mathcal{A}\}$로 쓴다. 직교군 $\operatorname{O}(n)$은 [[rotation-group|직교군과 회전군]], $SL_n(\mathbb{R})$는 [[special-linear-group|특수선형군]], 반대칭행렬의 집합 $\mathfrak{so}(n)$은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]], 대각합 $\operatorname{tr}$은 [[trace|대각합]]의 것이다. 다음이 성립한다.

1. (직교군) $\operatorname{vec}(\operatorname{O}(n))$은 $\mathbb{R}^{n^2}$ 안의 콤팩트한 $\frac{1}{2}n(n - 1)$차원 다양체이다. $A \in \operatorname{O}(n)$이면 $\operatorname{vec} A$에서의 접공간은 $\{\operatorname{vec}(AX) : X \in \mathfrak{so}(n)\}$이고, 특히 $\operatorname{vec} I_n$에서의 접공간은 $\operatorname{vec}(\mathfrak{so}(n))$이다.
2. (특수선형군) $\operatorname{vec}(SL_n(\mathbb{R}))$는 $\mathbb{R}^{n^2}$ 안의 $n^2 - 1$차원 다양체이고, $\operatorname{vec} I_n$에서의 접공간은 $\{\operatorname{vec} X : \operatorname{tr} X = 0\}$이다. $n \ge 2$이면 이 다양체는 콤팩트가 아니다.
3. (원환면) $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$은 콤팩트한 $2$차원 다양체이다. $a, b \in \mathbb{S}^1$일 때 $a \frown b$에서의 값이
   $$
   ((2 + b_1)a_1,\ (2 + b_1)a_2,\ b_2)
   $$
   인 함수 $\mathbb{S}^1 \frown \mathbb{S}^1 \to T$는 매끄러운 미분동형이다. 여기서 $\mathbb{S}^1 = \{a \in \mathbb{R}^2 : a_1^2 + a_2^2 = 1\}$이다.
:::

:::english
Let $n$ be a natural number and write $\operatorname{vec} A \in \mathbb{R}^{n^2}$ for the vector listing the entries of an $n \times n$ real matrix $A$, and $\operatorname{vec}(\mathcal{A}) = \{\operatorname{vec} A : A \in \mathcal{A}\}$ for a set $\mathcal{A}$ of matrices.

1. (Orthogonal group) $\operatorname{vec}(\operatorname{O}(n))$ is a compact manifold in $\mathbb{R}^{n^2}$ of dimension $\frac{1}{2}n(n - 1)$. For $A \in \operatorname{O}(n)$ its tangent space at $\operatorname{vec} A$ is $\{\operatorname{vec}(AX) : X \in \mathfrak{so}(n)\}$. At $\operatorname{vec} I_n$ it is $\operatorname{vec}(\mathfrak{so}(n))$.
2. (Special linear group) $\operatorname{vec}(SL_n(\mathbb{R}))$ is a manifold in $\mathbb{R}^{n^2}$ of dimension $n^2 - 1$ and its tangent space at $\operatorname{vec} I_n$ is $\{\operatorname{vec} X : \operatorname{tr} X = 0\}$. For $n \ge 2$ it is not compact.
3. (Torus) $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$ is a compact $2$-dimensional manifold. The map $\mathbb{S}^1 \frown \mathbb{S}^1 \to T$ with value $((2 + b_1)a_1, (2 + b_1)a_2, b_2)$ at $a \frown b$, for $a, b \in \mathbb{S}^1$, is a smooth diffeomorphism. Here $\mathbb{S}^1 = \{a \in \mathbb{R}^2 : a_1^2 + a_2^2 = 1\}$.
:::

## 직관

정칙값의 역상은 매개화를 쓰지 않고 다양체를 얻는 길입니다. 직교행렬 전체를 좌표로 그리기는 번거롭지만 "$A^TA = I_n$"이라는 방정식은 간단합니다. 이 방정식에서 셀 것은 서로 다른 식의 개수입니다. $A^TA$는 대칭행렬이므로 식은 $n^2$개가 아니라 대각선과 그 위의 $\frac{1}{2}n(n + 1)$개입니다. $n \ge 2$일 때 $n^2$개로 세면 미분이 전사가 되지 않아 정리를 쓸 수 없습니다.

단위행렬에서의 접공간은 앞에서 배운 리 대수와 같습니다. 반대칭행렬은 직교행렬 안에서 $I_n$을 지나는 곡선의 속도이고, 대각합이 $0$인 행렬은 행렬식이 $1$인 행렬 안에서 $I_n$을 지나는 곡선의 속도입니다.

## 증명

:::idea
각 집합을 정칙값의 역상으로 쓴다. 직교군에서는 대칭행렬 $Y$가 주어질 때 $A^TH + H^TA = Y$를 푸는 $H$를 식으로 적고, 특수선형군에서는 행렬을 늘리는 곡선 $(1 + t)A$를 따라 행렬식을 미분한다. 원환면의 미분동형은 역함수를 식으로 적는다.
:::

:::hint
$A \in \operatorname{O}(n)$이고 $Y$가 대칭일 때 $H = cAY$의 꼴로 $A^TH + H^TA = Y$를 풀어라. $c$는 얼마인가?
:::

:::proof
$\operatorname{vec}$는 선형인 전단사이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (5)의 (i)) $\mathbb{R}^{n^2}$의 점을 행렬로 읽는다. 행렬의 성분은 그 점의 좌표이다.

**(1).** $d = \frac{1}{2}n(n + 1)$이라 하고, $1 \le i \le j \le n$인 $(i, j)$ 전체를 한 줄로 늘어놓는다. $\operatorname{vec} A$에서의 값이 $A^TA$의 이런 $(i, j)$ 성분을 차례로 늘어놓은 벡터인 사상을 $f : \mathbb{R}^{n^2} \to \mathbb{R}^d$라 하자. 성분이 다항식이므로 $f$는 매끄럽다. $y$를 $I_n$의 같은 성분을 늘어놓은 벡터라 하면, $A^TA$가 대칭행렬이므로 $f^{-1}(y) = \operatorname{vec}(\operatorname{O}(n))$이다. $(A + tH)^T(A + tH) = A^TA + t(A^TH + H^TA) + t^2H^TH$이므로 $Df(\operatorname{vec} A)\operatorname{vec} H$는 대칭행렬 $A^TH + H^TA$의 $i \le j$인 $(i, j)$ 성분을 늘어놓은 것이다.

$A \in \operatorname{O}(n)$이고 $z \in \mathbb{R}^d$라 하자. $i \le j$인 성분이 $z$로 주어지는 대칭행렬 $Y$를 잡고 $H = \frac{1}{2}AY$로 두면 $A^TH + H^TA = \frac{1}{2}Y + \frac{1}{2}Y^T = Y$이다. 따라서 $Df(\operatorname{vec} A)$는 전사이고 $y$는 정칙값이다. [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $\operatorname{vec}(\operatorname{O}(n))$은 $n^2 - d = \frac{1}{2}n(n - 1)$차원 다양체이다. $\operatorname{vec} A$에서의 접공간은 $A^TH + H^TA = O$인 $H$로 이루어진다. $X = A^TH$로 두면 $H = AX$이고 조건은 $X + X^T = O$, 곧 $X \in \mathfrak{so}(n)$이다.

직교군과 회전군의 (1)에 의해 $\operatorname{O}(n)$은 닫힌집합이고 그 원소의 노름은 $\sqrt{n}$이므로 행렬 공간의 노름과 거리의 (5)의 (ii)에 의해 콤팩트이다. $\operatorname{vec}$는 위상동형사상이므로 그 상도 콤팩트이다.

**(2).** $\operatorname{vec} A$에서의 값이 $\det A$인 함수 $g : \mathbb{R}^{n^2} \to \mathbb{R}$는 첫째 열 전개([[determinant|행렬식]]의 (3))와 $n$에 대한 귀납법에 의해 성분의 다항식이므로 매끄럽고, $\operatorname{vec}(SL_n(\mathbb{R}))$는 $g = 1$인 집합이다. $\det A = 1$이면 $\det((1 + t)A) = (1 + t)^n$이므로([[determinant-of-product|곱의 행렬식]]의 (4)) $t = 0$에서 미분하면 $\operatorname{vec} A$에서의 $g$의 미분이 $\operatorname{vec} A$에서 갖는 값은 $n \ne 0$이다. 따라서 $1$은 $g$의 정칙값이고 $\operatorname{vec}(SL_n(\mathbb{R}))$는 $n^2 - 1$차원 다양체이다.

$\operatorname{tr} X = 0$이라 하자. [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (2)에 의해 모든 실수 $t$에서 $\exp(tX) \in SL_n(\mathbb{R})$이다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $\exp(tX)$의 $t$에 대한 도함수는 $X\exp(tX)$이므로, 귀납법에 의해 성분은 무한 번 미분가능하고 $\operatorname{vec} \exp(tX)$는 $\operatorname{vec} I_n$을 지나는 매끄러운 곡선이며 그 속도는 $\operatorname{vec} X$이다. 따라서 $\{\operatorname{vec} X : \operatorname{tr} X = 0\}$은 접공간에 포함된다. 고전적인 행렬군의 리 대수의 (5)에 의해 두 공간의 차원은 모두 $n^2 - 1$이므로 같다. $n \ge 2$이면 특수선형군의 (3)에 의해 $SL_n(\mathbb{R})$는 유계가 아니므로 콤팩트가 아니다.

**(3).** $\rho(x) = \sqrt{x_1^2 + x_2^2}$으로 쓴다. $\rho(x) = 0$이면 $(\rho(x) - 2)^2 + x_3^2 \ge 4$이므로 $T$는 열린집합 $P = \{x \in \mathbb{R}^3 : \rho(x) > 0\}$에 포함된다. $P$에서 $g(x) = (\rho(x) - 2)^2 + x_3^2$은 매끄럽고 편도함수는 차례로
$$
\begin{aligned}
&2(\rho(x) - 2)\rho(x)^{-1}x_1, \\
&2(\rho(x) - 2)\rho(x)^{-1}x_2, \quad 2x_3
\end{aligned}
$$
이다. 셋이 모두 $0$이면 $x_1$과 $x_2$ 가운데 $0$이 아닌 것이 있으므로 $\rho(x) = 2$이고 $x_3 = 0$이어서 $g(x) = 0$이다. 따라서 $1$은 $g$의 정칙값이고 $T$는 $2$차원 다양체이다. $T$의 점에서는 $\rho(x) \le 3$이고 $|x_3| \le 1$이며, $T$는 $\mathbb{R}^3$ 위의 연속함수로 정한 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 콤팩트이다.

$E(a \frown b) = ((2 + b_1)a_1, (2 + b_1)a_2, b_2)$라 하자. $2 + b_1 > 0$이므로 $x = E(a \frown b)$이면 $\rho(x) = 2 + b_1$이고 $g(x) = b_1^2 + b_2^2 = 1$이다. $E$는 매끄럽다. $x \in T$에서의 값이
$$
\begin{aligned}
&(\rho(x)^{-1}x_1,\ \rho(x)^{-1}x_2, \\
&\quad \rho(x) - 2,\ x_3)
\end{aligned}
$$
인 사상은 매끄럽고 값이 $\mathbb{S}^1 \frown \mathbb{S}^1$에 들며 $E$의 역함수이다. 따라서 $E$는 매끄러운 미분동형이다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$]
$\operatorname{vec}(\operatorname{O}(1)) = \{e_1, -e_1\} \subseteq \mathbb{R}^1$은 $0$차원 다양체이고 $\operatorname{vec}(SL_1(\mathbb{R})) = \{e_1\}$도 그렇습니다. $\operatorname{vec}(\operatorname{O}(2))$는 $\mathbb{R}^4$ 안의 $1$차원 다양체입니다. 행렬식이 $1$인 부분과 $-1$인 부분으로 나뉘고, 각 부분은 원 $\mathbb{S}^1$과 매끄럽게 미분동형입니다. 앞의 부분은 첫째 열이 $(a, b)$일 때 둘째 열이 $(-b, a)$이고 뒤의 부분은 $(b, -a)$이기 때문입니다.
:::

:::example[쌍곡면과 원뿔]
$\mathbb{R}^3$에서 $g(x) = x_1^2 + x_2^2 - x_3^2$의 임계점은 원점뿐이고 임계값은 $0$입니다. $c \ne 0$이면 $\{x : g(x) = c\}$는 $2$차원 다양체입니다. $c > 0$이면 연결이고, $c < 0$이면 $x_3 > 0$인 쪽과 $x_3 < 0$인 쪽 두 성분으로 나뉩니다. $c = 0$이면 원뿔이고 다양체가 아닙니다. 임계값을 지나면서 역상의 모양이 바뀝니다.
:::

:::counterexample[식을 겹쳐 세면 정칙값이 아니다]
$n \ge 2$일 때 $\operatorname{vec} A$에서의 값이 $\operatorname{vec}(A^TA)$인 사상 $\mathbb{R}^{n^2} \to \mathbb{R}^{n^2}$을 생각하면, 그 미분의 값은 모두 대칭행렬이므로 어느 점에서도 전사가 아닙니다. $\operatorname{vec} I_n$은 임계값이지만 그 역상은 여전히 다양체 $\operatorname{vec}(\operatorname{O}(n))$입니다. 정리를 쓰려면 필요 없는 식을 빼야 합니다.
:::

## 확인 질문

:::check[$\operatorname{vec}(\operatorname{O}(3))$의 차원은 얼마이고, 그것은 $3$차원 공간의 회전에 대해 무엇을 말하는가?]
$\frac{1}{2} \cdot 3 \cdot 2 = 3$입니다. 회전은 세 개의 실수로 국소적으로 매개화됩니다. 축의 방향에 둘, 회전각에 하나를 쓴다고 생각하면 수가 맞습니다.
:::

:::check[원환면의 방정식에서 $2$를 $1$로 바꾼 집합에도 같은 증명이 통하는가?]
통하지 않습니다. $\rho(x) = 0$, $x_3 = 0$인 원점이 $(\rho(x) - 1)^2 + x_3^2 = 1$을 만족하므로 집합이 $\rho$가 매끄럽지 않은 점을 품습니다. 또 $E$의 식에서 $1 + b_1$이 $0$이 될 수 있어 역함수를 적을 수 없습니다.
:::
