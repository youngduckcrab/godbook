---
title: 항등사상에 가까운 사상의 국소 역
title_en: Local Inverse of a Map Close to the Identity
aliases: [항등사상에 가까운 사상, 국소 역 보조정리, perturbation of the identity, local inverse lemma]
kind: lemma
field: real-analysis
msc: ["26B10", "47H10"]
level: undergrad
summary: 유한차원 내적공간의 닫힌 공 위의 사상이 원점을 고정하고 항등사상과의 차가 거리를 절반 이하로 줄이면, 그 사상은 원점 둘레의 열린집합에서 반지름이 절반인 열린 공으로 가는 위상동형사상을 준다. 증명은 바나흐 고정점 정리를 쓰고 미분을 쓰지 않는다.
requires: [vector-space, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, dimension, orthonormal-basis, orthonormal-basis-exists, orthogonal-map, standard-inner-product, real-function-space, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, metric-subspace-topology, sequence-in-a-space, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, complete-metric-space, euclidean-metric-on-rn, convergence-and-completeness-of-rn, lipschitz-map, contraction-mapping, banach-fixed-point-theorem, homeomorphism, injective-surjective-bijective, adding-or-removing-an-element, absolute-value, square-root-exists, matrix, matrix-product, matrix-product-properties, matrix-vector-product, inner-product-examples, bound-for-matrix-times-vector]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5절 The inverse and implicit function theorems, Theorem 8.5.1 의 증명, pp.51–53"
    checked: original
    note: "출처는 역함수 정리의 증명에서 φ_y(x) = x + A⁻¹(y − f(x)) 를 두고, 도함수의 어림으로 이것이 상수 1/2 의 축소임을 얻은 뒤 닫힌 공을 자신으로 보내는 것을 확인해 고정점 정리를 쓴다. (3)의 증명은 A = I 인 이 논법이다. 출처는 열린 공 위의 사상과 그 도함수에서 출발하지만, 이 항목은 항등사상과의 차가 거리를 절반 이하로 줄인다는 가정을 직접 두고, 미분을 쓰지 않으며, 풀리는 b 의 범위와 해의 크기를 반지름 r 로 적는다. 출처의 정리에 있는 역함수의 미분은 다루지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$E$는 [[dimension|유한차원]]인 [[inner-product-space|내적공간]](스칼라는 실수)이고 $\lVert \cdot \rVert$는 그 내적이 정하는 [[norm-in-inner-product-space|노름]]이며 $0$은 $E$의 영벡터이다. $x, y \in E$에 대하여 $d(x, y) = \lVert x - y \rVert$로 둔다. 아래 (1)에 의해 $d$는 $E$ 위의 거리이고, $E$에는 이 거리와 그 거리위상([[topology-examples]])을, $E$의 부분집합에는 부분공간 거리와 그 위상([[metric-subspace-topology|거리 부분공간의 위상]])을 준다. $s > 0$일 때 $B(0, s) = \{x \in E : \lVert x \rVert < s\}$와 $C(0, s) = \{x \in E : \lVert x \rVert \le s\}$는 [[open-ball|열린 공과 닫힌 공]]이다. 완비는 [[complete-metric-space|완비 거리공간]], 립시츠 사상은 [[lipschitz-map|거리공간 사이의 립시츠 사상]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다.

$r > 0$이고 $F : C(0, r) \to E$가 함수이며 다음 두 조건을 만족한다고 하자.

- (가) $F(0) = 0$이다.
- (나) 모든 $x, y \in C(0, r)$에서
  $$
  \begin{aligned}
  &\lVert (F(x) - x) - (F(y) - y) \rVert \\
  &\quad \le \tfrac{1}{2}\lVert x - y \rVert
  \end{aligned}
  $$
  이다.

그러면 다음이 성립한다. (1)은 $F$와 상관없는 말이다.

1. (완비) $(E, d)$는 완비 거리공간이고, $s > 0$이면 $C(0, s)$도 완비이다.
2. (두 쪽 어림) 모든 $x, y \in C(0, r)$에서
   $$
   \begin{aligned}
   \tfrac{1}{2}\lVert x - y \rVert &\le \lVert F(x) - F(y) \rVert \\
   &\le \tfrac{3}{2}\lVert x - y \rVert
   \end{aligned}
   $$
   이다. 따라서 $F$는 단사이고 연속이며, $\tfrac{1}{2}\lVert x \rVert \le \lVert F(x) \rVert \le \tfrac{3}{2}\lVert x \rVert$이다.
3. (방정식의 풀이) $b \in E$이고 $\lVert b \rVert \le \tfrac{r}{2}$이면 $F(x) = b$인 $x \in C(0, r)$가 정확히 하나 있고, $\lVert x \rVert \le 2\lVert b \rVert$이다.
4. (국소 역) $V = \{x \in C(0, r) : \lVert F(x) \rVert < \tfrac{r}{2}\}$로 두면
   $$
   \begin{aligned}
   B\bigl(0, \tfrac{r}{3}\bigr) &\subseteq V \\
   &\subseteq B(0, r)
   \end{aligned}
   $$
   이고 $V$는 $E$의 열린집합이다. $F$를 $V$로 제한한 함수는 $V$에서 $B(0, \tfrac{r}{2})$로의 위상동형사상이고, 그 역함수는 $2$-립시츠이다.
:::

:::english
Let $E$ be a finite-dimensional real inner product space with norm $\lVert \cdot \rVert$, and put $d(x, y) = \lVert x - y \rVert$. By (1) below $d$ is a metric; $E$ carries this metric and its topology, and $B(0, s)$, $C(0, s)$ are the open and closed balls about $0$. Let $r > 0$ and let $F : C(0, r) \to E$ be a function such that $F(0) = 0$ and $\lVert (F(x) - x) - (F(y) - y) \rVert \le \tfrac{1}{2}\lVert x - y \rVert$ for all $x, y \in C(0, r)$. Then: (1) (independently of $F$) $(E, d)$ is a complete metric space, and $C(0, s)$ is complete for every $s > 0$. (2) $\tfrac{1}{2}\lVert x - y \rVert \le \lVert F(x) - F(y) \rVert \le \tfrac{3}{2}\lVert x - y \rVert$ for all $x, y \in C(0, r)$; hence $F$ is injective and continuous, and $\tfrac{1}{2}\lVert x \rVert \le \lVert F(x) \rVert \le \tfrac{3}{2}\lVert x \rVert$. (3) If $\lVert b \rVert \le \tfrac{r}{2}$, there is exactly one $x \in C(0, r)$ with $F(x) = b$, and $\lVert x \rVert \le 2\lVert b \rVert$. (4) Put $V = \{x \in C(0, r) : \lVert F(x) \rVert < \tfrac{r}{2}\}$. Then $B(0, \tfrac{r}{3}) \subseteq V \subseteq B(0, r)$, $V$ is open in $E$, and $F$ restricts to a homeomorphism from $V$ onto $B(0, \tfrac{r}{2})$ whose inverse is $2$-Lipschitz.
:::

## 직관

고무판 위에 점들이 찍혀 있고, 판을 아주 조금만 잡아당겼다고 합시다. 점마다 움직인 양은 다를 수 있지만, 가까운 두 점은 거의 같은 만큼 움직였습니다. 그러면 서로 다른 두 점이 한자리에 겹칠 수 없고, 가운데 부근에 빈 자리가 생기지도 않습니다. 조건 (나)가 "거의 같은 만큼 움직였다"를 재는 말입니다. $F(x) - x$가 $x$가 움직인 양이고, 두 점의 움직인 양의 차가 두 점 사이 거리의 절반을 넘지 않습니다.

$F(x) = b$를 풀려면 $x = b - (F(x) - x)$로 바꾸어 적습니다. 오른쪽은 어림값 $x$를 넣으면 더 나은 어림값을 돌려주는 식입니다. 처음 어림값이 틀린 양은 한 번 고칠 때마다 절반 이하로 줄어듭니다. 이 되풀이가 다가가는 점이 해이고, 그런 점이 있다는 것을 바나흐 고정점 정리가 보장합니다.

$\lVert b \rVert \le \tfrac{r}{2}$라는 제한은 어림값이 닫힌 공 밖으로 나가지 않게 하려고 둡니다. 공 밖에서는 $F$가 정해져 있지 않아 되풀이를 계속할 수 없습니다.

이 보조정리는 미분을 말하지 않습니다. 사상이 식으로 주어져 있고 (나)를 손으로 확인할 수 있으면 바로 쓸 수 있습니다.

## 증명

:::idea
(1)은 정규직교 기저로 $E$를 $\mathbb{R}^m$과 거리를 바꾸지 않고 짝지어 얻는다. (2)는 삼각부등식이다. (3)은 $g(x) = b - (F(x) - x)$의 고정점을 찾는 문제로 바꾼다. (4)는 (2)와 (3)을 합친 것이다.
:::

:::hint
$F(x) = b$인 것과 $g(x) = x$인 것이 같은 말이 되게 $g$를 잡는다.
:::

:::hint
$\lVert F(x) - x \rVert \le \tfrac{1}{2}\lVert x \rVert$이다. (나)에 $y = 0$을 넣는다.
:::

:::proof
**(1)** 노름의 (1), (3)과 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)이 [[metric-space|거리공간]]의 네 조건이므로 $d$는 거리이다. $\dim E = m$이라 하자. $m = 0$이면 $E = \{0\} = C(0, s)$이고, 한 점 공간은 [[complete-metric-space|완비 거리공간]]의 (3)의 (ii)에 의해 완비이다.

$m \ge 1$이라 하자. [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)에 의해 $E$에 정규직교 기저 $b_1, \dots, b_m$이 있고, 표준기저는 표준내적을 준 $\mathbb{R}^m$의 정규직교 기저이다([[orthonormal-basis|정규직교 기저]]의 (5)). [[orthogonal-map|직교사상]]의 (7)과 (1)에 의해 모든 $k$에서 $Se_k = b_k$인 선형사상 $S : \mathbb{R}^m \to E$가 있고, $S$는 전단사이며 모든 $p, q \in \mathbb{R}^m$에서 $\lVert Sp - Sq \rVert = \lVert p - q \rVert$이다. $(x_n)$이 $E$의 코시 수열이면 $x_n = Sp_n$인 $\mathbb{R}^m$의 수열 $(p_n)$이 있고, 거리가 같으므로 $(p_n)$도 코시 수열이다. [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)에 의해 $(p_n)$은 어떤 $p$로 수렴하고, $\lVert x_n - Sp \rVert = \lVert p_n - p \rVert$이므로 $(x_n)$은 $Sp$로 수렴한다. 곧 $E$는 완비이다. $(x_n)$의 항이 모두 $C(0, s)$에 들면 $S0 = 0$이므로 $\lVert p_n \rVert \le s$이다. 같은 항목의 (5)에 의해 $\mathbb{R}^m$의 닫힌 공 $C(0, s)$도 완비이므로 극한 $p$를 그 안에서 잡을 수 있고, $\lVert Sp \rVert = \lVert p \rVert \le s$이다. 곧 $C(0, s) \subseteq E$는 완비이다.

**(2)** $h(x) = F(x) - x$로 두자. $F(x) - F(y) = (x - y) + (h(x) - h(y))$이고 (나)에 의해 $\lVert h(x) - h(y) \rVert \le \tfrac{1}{2}\lVert x - y \rVert$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
&\lVert F(x) - F(y) \rVert \\
&\le \lVert x - y \rVert + \tfrac{1}{2}\lVert x - y \rVert
\end{aligned}
$$
이고, $x - y = (F(x) - F(y)) - (h(x) - h(y))$에 같은 부등식을 쓰면
$$
\begin{aligned}
&\lVert x - y \rVert \\
&\le \lVert F(x) - F(y) \rVert + \tfrac{1}{2}\lVert x - y \rVert
\end{aligned}
$$
이다. 이 두 식이 (2)의 부등식이다. $F(x) = F(y)$이면 $\lVert x - y \rVert = 0$이므로 $F$는 단사이다. $F$는 $\tfrac{3}{2}$-립시츠이므로 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다. 마지막 어림은 $y = 0$으로 두고 (가)를 쓴 것이다.

**(3)** $x \in C(0, r)$에서의 값이 $g(x) = b - h(x)$인 함수 $g$를 둔다. (가)에 의해 $h(0) = 0$이므로 (나)에서 $y = 0$으로 두면 $\lVert h(x) \rVert \le \tfrac{1}{2}\lVert x \rVert$이고
$$
\begin{aligned}
\lVert g(x) \rVert &\le \lVert b \rVert + \tfrac{1}{2}\lVert x \rVert \\
&\le \tfrac{r}{2} + \tfrac{r}{2} = r
\end{aligned}
$$
이다. 따라서 $g : C(0, r) \to C(0, r)$이다. $\lVert g(x) - g(y) \rVert = \lVert h(x) - h(y) \rVert \le \tfrac{1}{2}\lVert x - y \rVert$이므로 $g$는 축소 상수 $\tfrac{1}{2}$의 [[contraction-mapping|축소 사상]]이다. $C(0, r)$는 $0$을 원소로 갖고 (1)에 의해 완비이므로, [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $g(x) = x$인 $x \in C(0, r)$가 정확히 하나 있다. $g(x) = x$는 $b - F(x) + x = x$, 곧 $F(x) = b$와 같은 말이다. 이 $x$에서 (2)에 의해 $\tfrac{1}{2}\lVert x \rVert \le \lVert F(x) \rVert = \lVert b \rVert$이다.

**(4)** $\lVert x \rVert < \tfrac{r}{3}$이면 (2)에 의해 $\lVert F(x) \rVert \le \tfrac{3}{2}\lVert x \rVert < \tfrac{r}{2}$이므로 $x \in V$이다. $x \in V$이면 $\lVert x \rVert \le 2\lVert F(x) \rVert < r$이다.

$V$가 열린집합임을 보이자. $x \in V$라 하고
$$
\begin{aligned}
\delta_1 &= r - \lVert x \rVert, \\
\delta_2 &= \tfrac{2}{3}\bigl(\tfrac{r}{2} - \lVert F(x) \rVert\bigr)
\end{aligned}
$$
로 두면 둘 다 양수이다. $\delta$를 둘 가운데 크지 않은 쪽이라 하자. $y \in E$이고 $\lVert y - x \rVert < \delta$이면 $\lVert y \rVert \le \lVert x \rVert + \lVert y - x \rVert < r$이므로 $y \in C(0, r)$이고, (2)에 의해
$$
\begin{aligned}
\lVert F(y) \rVert &\le \lVert F(x) \rVert + \tfrac{3}{2}\lVert y - x \rVert \\
&< \tfrac{r}{2}
\end{aligned}
$$
이다. 곧 $y \in V$이고, $V$는 [[open-set-in-metric-space]]의 뜻으로 열린집합이다.

$x \in V$이면 $F(x) \in B(0, \tfrac{r}{2})$이다. 거꾸로 $b \in B(0, \tfrac{r}{2})$이면 (3)에 의해 $F(x) = b$인 $x \in C(0, r)$가 정확히 하나 있고 $\lVert F(x) \rVert < \tfrac{r}{2}$이므로 $x \in V$이다. 따라서 $F$를 $V$로 제한한 것은 $V$에서 $B(0, \tfrac{r}{2})$로의 전단사이다. 그 역함수를 $G$라 하면 (2)의 왼쪽 부등식에 $x = G(b)$, $y = G(b')$을 넣어 $\lVert G(b) - G(b') \rVert \le 2\lVert b - b' \rVert$를 얻는다. 곧 $G$는 $2$-립시츠이다. $F$의 제한과 $G$는 립시츠 사상이므로 연속이고(거리공간 사이의 립시츠 사상의 (3), (5)), $F$의 제한은 위상동형사상이다.
:::

## 예시와 반례

:::example[$F(x) = x + \tfrac{1}{4}x^2$]
$E = \mathbb{R}$이고 내적은 곱이라 하자. 노름은 절댓값이다. $r = 1$이고 $F(x) = x + \tfrac{1}{4}x^2$이면 $F(0) = 0$이고, $|x|, |y| \le 1$일 때 $\bigl|\tfrac{1}{4}x^2 - \tfrac{1}{4}y^2\bigr| = \tfrac{1}{4}|x + y||x - y| \le \tfrac{1}{2}|x - y|$이므로 (나)가 성립한다. 따라서 $|b| \le \tfrac{1}{2}$이면 $x + \tfrac{1}{4}x^2 = b$인 $x \in [-1, 1]$가 정확히 하나 있다. $b = \tfrac{1}{4}$이면 $x^2 + 4x - 1 = 0$이고 해는 $-2 + \sqrt{5}$와 $-2 - \sqrt{5}$이다. $[-1, 1]$에 드는 것은 앞의 것뿐이고, $2 < \sqrt{5} < \tfrac{5}{2}$이므로 그 절댓값은 $2 \cdot \tfrac{1}{4} = \tfrac{1}{2}$보다 작다. (3)이 말하는 크기와 맞는다.
:::

:::example[단위행렬에 가까운 행렬의 제곱근]
$n$이 자연수이고 $E$가 [[inner-product-examples|내적의 예]]의 (2)의 프로베니우스 내적을 준 $n \times n$ 실행렬의 공간이라 하자. 노름은 [[bound-for-matrix-times-vector|프로베니우스 노름]]이고, 여기서는 $\lVert \cdot \rVert$로 쓴다. 두 행렬 $M$, $N$에 대하여 $MN$의 $k$번째 열은 $M\mathbf{n}_k$이므로, 행렬과 벡터의 곱의 어림의 (1), (2)에 의해 $\lVert MN \rVert^2$은 $\lVert M\mathbf{n}_k \rVert^2 \le \lVert M \rVert^2 \lVert \mathbf{n}_k \rVert^2$을 $k$에 대하여 더한 것 이하이고, 곧 $\lVert MN \rVert \le \lVert M \rVert \lVert N \rVert$이다.

$r = \tfrac{1}{2}$이고 $F(Z) = Z + \tfrac{1}{2}ZZ$라 하자. $ZZ - WW = Z(Z - W) + (Z - W)W$이므로 $\lVert Z \rVert, \lVert W \rVert \le \tfrac{1}{2}$이면
$$
\begin{aligned}
&\lVert \tfrac{1}{2}ZZ - \tfrac{1}{2}WW \rVert \\
&\le \tfrac{1}{2}(\lVert Z \rVert + \lVert W \rVert)\lVert Z - W \rVert \\
&\le \tfrac{1}{2}\lVert Z - W \rVert
\end{aligned}
$$
이고 (나)가 성립한다. $(I_n + Z)(I_n + Z) = I_n + 2F(Z)$이므로, $\lVert A - I_n \rVert \le \tfrac{1}{2}$인 행렬 $A$에 $b = \tfrac{1}{2}(A - I_n)$을 쓰면 다음을 얻는다. $\lVert Z \rVert \le \tfrac{1}{2}$이고 $(I_n + Z)(I_n + Z) = A$인 행렬 $Z$가 정확히 하나 있고, $\lVert Z \rVert \le \lVert A - I_n \rVert$이다.
:::

:::counterexample[$\tfrac{1}{2}$을 $1$로 바꾼 조건]
$E = \mathbb{R}$이고 모든 $x \in C(0, r)$에서 $F(x) = 0$이라 하자. $|(F(x) - x) - (F(y) - y)| = |x - y|$이므로 (나)의 $\tfrac{1}{2}$을 $1$로 바꾼 조건은 성립한다. 그러나 $b \ne 0$이면 $F(x) = b$인 $x$가 없고, $b = 0$이면 $C(0, r)$의 모든 점이 해이다. (3)의 존재와 유일성이 모두 깨진다.
:::

:::counterexample[$\lVert b \rVert$가 $\tfrac{r}{2}$보다 큰 경우]
$E = \mathbb{R}$, $F(x) = \tfrac{1}{2}x$이면 $F(x) - x = -\tfrac{1}{2}x$이므로 (나)는 등호로 성립한다. $F$의 값 전체는 닫힌구간 $\bigl[-\tfrac{r}{2}, \tfrac{r}{2}\bigr]$이므로 $|b| > \tfrac{r}{2}$이면 $F(x) = b$인 $x \in C(0, r)$가 없다. (3)의 $\tfrac{r}{2}$를 더 큰 수로 바꿀 수 없다. 이 $F$에서는 $V = B(0, r)$이고 $\lVert x \rVert = 2\lVert F(x) \rVert$이므로 (2)와 (3)의 다른 상수도 이 예에서 등호로 나타난다.
:::

## 확인 질문

:::check[(나)의 $\tfrac{1}{2}$ 자리에 $0 \le k < 1$인 실수 $k$를 두면 (3)은 어떻게 바뀌는가?]
$\lVert b \rVert \le (1 - k)r$이면 해가 정확히 하나 있고 $\lVert x \rVert \le (1 - k)^{-1}\lVert b \rVert$이다. (3)의 증명에서 $\lVert g(x) \rVert \le \lVert b \rVert + k\lVert x \rVert \le (1 - k)r + kr = r$이고 $g$는 축소 상수 $k$의 축소 사상이다. (2)의 왼쪽 부등식은 $(1 - k)\lVert x - y \rVert \le \lVert F(x) - F(y) \rVert$가 된다. $k = \tfrac{1}{2}$을 넣으면 (3)의 상수가 나온다.
:::

:::check[$E = \{0\}$이면 이 보조정리는 무엇을 말하는가?]
$C(0, r) = B(0, r) = \{0\}$이고 $F$는 $0$을 $0$으로 보내는 함수뿐이다. (나)의 양변은 $0$이다. (3)은 $b = 0$일 때 해가 $0$ 하나라는 말이고, (4)에서 $V = \{0\}$이며 $F$는 한 점 공간의 항등함수이다. 모든 말이 참이지만 새로 알려 주는 것은 없다.
:::
