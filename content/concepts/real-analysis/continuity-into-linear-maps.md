---
title: 선형사상값 함수의 연속과 성분
title_en: Continuity of Maps into Spaces of Linear Maps and Their Entries
aliases: [선형사상값 함수의 연속, 행렬의 성분으로 연속 판정, continuity of linear-map-valued functions, entrywise continuity]
kind: theorem
field: real-analysis
msc: ["26B99", "54E35"]
level: undergrad
summary: 선형사상의 공간 L(ℝⁿ, ℝᵐ) 에 연산자 노름 거리를 주면, 두 선형사상의 거리는 행렬의 성분의 차와 두 방향으로 견주어진다. 그래서 거리공간에서 L(ℝⁿ, ℝᵐ) 으로 가는 함수가 한 점에서 연속인 것은 정확히 행렬의 성분마다의 실숫값 함수가 모두 그 점에서 연속일 때이고, 또 정확히 열마다의 ℝᵐ 값 함수가 모두 그 점에서 연속일 때이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, real-function-space, linear-maps-form-a-vector-space, standard-basis, matrix, matrix-vector-product, matrix-of-a-linear-map, norm-in-inner-product-space, metric-space, metric-space-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, lipschitz-map, euclidean-metric-on-rn, continuity-of-maps-into-rn, operator-norm, operator-norm-properties]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.2소절 Matrices, Proposition 8.2.7 과 그 앞의 두 어림 (p.26); 8.2.3소절 Proposition 8.2.8 의 증명 (p.28); 8.4.2소절 Proposition 8.4.6 의 증명 (p.48)"
    checked: original
    note: "출처(p.26)는 표준기저로 L(ℝⁿ, ℝᵐ) 을 m × n 행렬 전체와 같은 것으로 보고, ‖A‖ ≤ √(a_{i,j}² 의 합) 과 a_{i,j}² 의 합 ≤ n‖A‖² 를 얻은 뒤 'We have proved' 라며 Proposition 8.2.7 을 둔다. 그 진술은 연산자 노름으로 잰 L(ℝⁿ, ℝᵐ) 의 위상이 ℝ^{nm} 의 유클리드 거리의 위상과 같다는 것과, 거리공간 S 에서 가는 f 가 연속인 것은 정확히 성분의 nm-짝으로 보낸 π ∘ f : S → ℝ^{nm} 이 연속일 때라는 것이다. 이 항목은 M_{m×n} 과 ℝ^{mn} 을 잇는 대응을 쓰지 않고 성분마다의 실숫값 함수 mn 개로 (2)를 진술하고, 출처의 프로베니우스 어림 대신 행마다의 어림(선형사상의 연산자 노름 (5)의 (iii))과 1단원의 성분 판정으로 증명한다. 출처는 Proposition 8.2.7 을 행렬식이 성분의 다항식이라 연속이라는 것(Proposition 8.2.8 의 증명, p.28)과, 연속미분가능을 편도함수의 연속으로 판정하는 Proposition 8.4.6 의 증명(p.48: 'if the entries are continuous functions, the matrix-valued function f′ is continuous')에서 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분·행 어림 상수의 경계, x = 0 에서의 배율 문장). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$, $n$은 자연수이다. $L(\mathbb{R}^n, \mathbb{R}^m)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 연산자 노름 거리 $d_{\mathrm{op}}$를, $\mathbb{R}^m$과 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리([[metric-space-examples]]의 (1))를 준다. 연산자 노름 $\lVert \cdot \rVert_{\mathrm{op}}$과 행렬 $[T]$의 $(j, k)$ 성분 $[T]_{j,k}$는 [[operator-norm|선형사상의 연산자 노름]]의 것이다. 연속과 "$p$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 립시츠는 [[lipschitz-map|립시츠 사상]]의 것이다.

**성분 함수와 열 함수.** $(X, d_X)$가 거리공간이고 $F : X \to L(\mathbb{R}^n, \mathbb{R}^m)$이 함수라 하자. $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$마다 $x \in X$에서의 값이 $[F(x)]_{j,k}$인 함수 $F_{j,k} : X \to \mathbb{R}$를 $F$의 **$(j, k)$ 성분 함수**라 하고, $x$에서의 값이 $F(x)e_k$인 함수 $X \to \mathbb{R}^m$을 $F$의 **$k$번째 열 함수**라 한다($e_k$는 [[standard-basis|표준기저]]의 것이다. 둘 다 [[real-function-space|실숫값 함수의 공간]]의 (G)로 정해진다).

1. (두 사상의 성분의 차) $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 $[S - T] = [S] - [T]$이고, 모든 $j$, $k$에서 $|[S]_{j,k} - [T]_{j,k}| \le d_{\mathrm{op}}(S, T)$이다. $c$가 실수이고 모든 $j$, $k$에서 $|[S]_{j,k} - [T]_{j,k}| \le c$이면 $d_{\mathrm{op}}(S, T) \le mnc$이다.
2. (성분으로 판정) $(X, d_X)$가 거리공간이고 $F : X \to L(\mathbb{R}^n, \mathbb{R}^m)$, $p \in X$라 하자. $F$가 $p$에서 연속인 것은 정확히 모든 $j \in \{1, \dots, m\}$와 $k \in \{1, \dots, n\}$에서 성분 함수 $F_{j,k}$가 $p$에서 연속일 때이다. 따라서 $F$가 연속인 것은 정확히 모든 $F_{j,k}$가 연속일 때이다.
3. (열로 판정) (2)와 같은 $F$와 $p$에 대하여, $F$가 $p$에서 연속인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $F$의 $k$번째 열 함수가 $p$에서 연속일 때이다.
4. (선형사상의 공간 위의 함수) $v \in \mathbb{R}^n$이면 $S$에서의 값이 $Sv$인 함수 $L(\mathbb{R}^n, \mathbb{R}^m) \to \mathbb{R}^m$은 $\lVert v \rVert$-립시츠이고, $j \in \{1, \dots, m\}$와 $k \in \{1, \dots, n\}$에서 $S$에서의 값이 $[S]_{j,k}$인 함수 $L(\mathbb{R}^n, \mathbb{R}^m) \to \mathbb{R}$는 $1$-립시츠이다. 따라서 둘 다 연속이다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $L(\mathbb{R}^n, \mathbb{R}^m)$ the operator norm metric $d_{\mathrm{op}}$ of (4) of the entry on properties of the operator norm, give $\mathbb{R}^m$ and $\mathbb{R}^n$ the euclidean metric, and give $\mathbb{R}$ the usual metric. The operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ and the $(j, k)$ entry $[T]_{j,k}$ of the matrix $[T]$ are as in the entry on the operator norm of a linear map. Continuity and continuity at $p$ are as in the entry on continuous maps between topological spaces, and Lipschitz is as in the entry on Lipschitz maps.

**Entry functions and column functions.** Let $(X, d_X)$ be a metric space and $F : X \to L(\mathbb{R}^n, \mathbb{R}^m)$ a function. For each $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$, the function $F_{j,k} : X \to \mathbb{R}$ whose value at $x \in X$ is $[F(x)]_{j,k}$ is called the **$(j, k)$ entry function** of $F$, and the function $X \to \mathbb{R}^m$ whose value at $x$ is $F(x)e_k$ is called the **$k$th column function** of $F$ ($e_k$ is from the standard basis; both functions are determined by (G) of the entry on spaces of real-valued functions).

1. (Entries of the difference of two maps) If $S, T \in L(\mathbb{R}^n, \mathbb{R}^m)$, then $[S - T] = [S] - [T]$, and $|[S]_{j,k} - [T]_{j,k}| \le d_{\mathrm{op}}(S, T)$ for all $j$, $k$. If $c$ is a real number and $|[S]_{j,k} - [T]_{j,k}| \le c$ for all $j$, $k$, then $d_{\mathrm{op}}(S, T) \le mnc$.
2. (Deciding by entries) Let $(X, d_X)$ be a metric space, $F : X \to L(\mathbb{R}^n, \mathbb{R}^m)$, and $p \in X$. $F$ is continuous at $p$ exactly when the entry function $F_{j,k}$ is continuous at $p$ for all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$. Hence $F$ is continuous exactly when every $F_{j,k}$ is continuous.
3. (Deciding by columns) For $F$ and $p$ as in (2), $F$ is continuous at $p$ exactly when the $k$th column function of $F$ is continuous at $p$ for every $k \in \{1, \dots, n\}$.
4. (Functions on the space of linear maps) If $v \in \mathbb{R}^n$, the function $L(\mathbb{R}^n, \mathbb{R}^m) \to \mathbb{R}^m$ whose value at $S$ is $Sv$ is $\lVert v \rVert$-Lipschitz, and for $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$ the function $L(\mathbb{R}^n, \mathbb{R}^m) \to \mathbb{R}$ whose value at $S$ is $[S]_{j,k}$ is $1$-Lipschitz. Hence both are continuous.
:::

## 직관

선형사상 하나는 행렬 하나, 곧 $mn$개의 수로 정해집니다. 그래서 "두 선형사상이 가깝다"를 재는 길이 둘 있습니다. 하나는 연산자 노름 거리로 사상 전체의 배율의 차를 재는 것이고, 다른 하나는 행렬의 성분을 하나씩 견주는 것입니다. (1)은 두 잣대가 서로를 누른다는 것입니다. 성분 하나의 차는 연산자 노름 거리 이하이고, 성분의 차가 모두 $c$ 이하이면 연산자 노름 거리는 $mnc$ 이하입니다.

그래서 점마다 선형사상을 주는 함수가 연속인지는 성분마다 따지면 됩니다((2)). 가로 $n$칸, 세로 $m$칸의 화소로 된 화면을 떠올려 봅시다. 화면 전체가 끊기지 않고 바뀌는 것은 화소 하나하나의 밝기가 끊기지 않고 바뀌는 것과 같습니다. 화면 하나가 행렬 $[F(x)]$이고, 화소 하나의 밝기가 성분 함수 $F_{j,k}$의 값입니다. 화소가 유한 개이기 때문에 이렇게 말할 수 있고, 증명에서 그 유한성은 1단원의 성분 판정을 열의 개수 $n$과 행의 개수 $m$에 한 번씩 쓰는 데서 쓰입니다. 열 하나는 $\mathbb{R}^m$의 벡터이므로, 성분 대신 열마다 따져도 됩니다((3)).

점마다의 사상 $F(x)$가 선형사상으로서 연속이라는 것과 $F$가 연속이라는 것은 다른 말입니다. 앞의 것은 [[operator-norm|연산자 노름]]의 (2)에 의해 늘 참이지만, 뒤의 것은 $x$가 움직일 때 행렬이 끊기지 않고 변한다는 것입니다(아래 반례).

## 증명

:::idea
(1)은 [[operator-norm|연산자 노름]]의 (5)를 $S - T$에 쓴 것이다. (2)의 한 방향은 (4)의 성분 함수가 연속이라는 것과 합성이고, 다른 방향은 행마다의 어림 "행의 노름이 모두 $c$ 이하이면 연산자 노름은 $mc$ 이하"와, 행을 $\mathbb{R}^n$ 값 함수로 본 1단원의 성분 판정이다.
:::

:::hint
$[F(x) - F(p)]$의 $j$번째 행은 $[F(x)]$의 $j$번째 행에서 $[F(p)]$의 $j$번째 행을 뺀 것입니다. $x$에서의 값이 $[F(x)]$의 $j$번째 행인 함수 $X \to \mathbb{R}^n$의 성분 함수는 $F_{j,1}, \dots, F_{j,n}$입니다.
:::

:::hint
행이 $m$개이므로, $m$개의 행의 차가 한꺼번에 작아지는 반지름 하나가 필요합니다. $j$번째 성분이 "$j$번째 행의 차의 노름"인 $\mathbb{R}^m$ 값 함수를 만들어 1단원의 성분 판정을 한 번 더 쓰면 됩니다.
:::

:::proof
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "성질 (n)"은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 번호, "성분 판정 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "거리 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "연속 (n)"은 [[continuity-in-metric-spaces|거리공간의 연속]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 실수의 계산 (K…)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**준비.** $T \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 [[matrix-of-a-linear-map|선형사상의 행렬]]의 정의에 의해 $[T]$의 $k$번째 열은 $Te_k$이고, [[matrix|행렬]]의 열의 정의에 의해 $[T]_{j,k}$는 $Te_k$의 $j$에서의 값이다. 따라서 $F$의 $k$번째 열 함수의 $j$번째 성분 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 뜻)는 $F_{j,k}$이다.

**(1).** [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)에 의해 $-T = (-1)T$이므로, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (4)에 의해 $[S - T] = [S + (-1)T] = [S] + (-1)[T]$이다. [[matrix|행렬]]의 (1)에 의해 이 행렬의 $(j, k)$ 성분은 $[S]_{j,k} + (-1)[T]_{j,k} = [S]_{j,k} - [T]_{j,k}$이고((K9)), 이것은 $[S] - [T]$의 $(j, k)$ 성분이므로 행렬의 (2)에 의해 $[S - T] = [S] - [T]$이다. 따라서 연산자 노름 (5)의 (i)을 $S - T$에 쓰면 $|[S]_{j,k} - [T]_{j,k}| = |[S - T]_{j,k}| \le \lVert S - T \rVert_{\mathrm{op}} = d_{\mathrm{op}}(S, T)$이고, 연산자 노름 (5)의 (iii)을 $S - T$에 쓰면 둘째 문장이 나온다.

**(4).** $S, S' \in L(\mathbb{R}^n, \mathbb{R}^m)$이면 성질 (1)과 연산자 노름 (2)에 의해 $\lVert Sv - S'v \rVert = \lVert (S - S')v \rVert \le \lVert S - S' \rVert_{\mathrm{op}} \lVert v \rVert$, 곧 $d(Sv, S'v) \le \lVert v \rVert\, d_{\mathrm{op}}(S, S')$이다. [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 \le \lVert v \rVert$이므로 이 함수는 $\lVert v \rVert$-립시츠이다. (1)에 의해 $|[S]_{j,k} - [S']_{j,k}| \le 1 \cdot d_{\mathrm{op}}(S, S')$이므로((K4)) 성분의 함수는 $1$-립시츠이다. [[lipschitz-map|립시츠 사상]]의 (3)에 의해 둘 다 연속이다.

**(2)의 "연속이면 성분이 연속".** $F_{j,k}$는 $F$와 (4)의 $(j, k)$ 성분의 함수의 합성이다. $F$가 $p$에서 연속이고 성분의 함수가 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $F_{j,k}$는 $p$에서 연속이다.

**(2)의 "성분이 연속이면 연속".** 모든 $F_{j,k}$가 $p$에서 연속이라 하자. $j \in \{1, \dots, m\}$마다 $x \in X$에서의 값이 $[F(x)]$의 $j$번째 행인 함수 $\rho_j : X \to \mathbb{R}^n$을 생각하자([[real-function-space|실숫값 함수의 공간]]의 (G)). $\rho_j(x)$의 $k$에서의 값은 $[F(x)]_{j,k} = F_{j,k}(x)$이므로 $\rho_j$의 성분 함수는 $F_{j,1}, \dots, F_{j,n}$이고, 성분 판정 (1)에 의해 $\rho_j$는 $p$에서 연속이다. 연속 (3)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해, $x$에서의 값이 $d(\rho_j(x), \rho_j(p))$인 실숫값 함수 $h_j : X \to \mathbb{R}$는 $p$에서 연속이다. 성분 판정의 머리말에 의해 성분 함수가 $h_1, \dots, h_m$인 함수 $h : X \to \mathbb{R}^m$이 있고, 성분 판정 (1)에 의해 $h$는 $p$에서 연속이다. [[metric-space|거리공간]]의 (1)에 의해 $h_j(p) = 0$이므로 $h(p) = 0_{\mathbb{R}^m}$이다.

$\varepsilon > 0$이라 하자. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)과 (6)의 (i), (4)의 (iv)에 의해 $c = \varepsilon(2m)^{-1}$은 양수이다. $h$가 $p$에서 연속이므로 연속 (1)의 (c)에 의해 양수 $\delta$가 있어 $d_X(p, x) < \delta$이면 $d(h(p), h(x)) < c$이다. 그런 $x$에서 거리 (3)의 (i)과 [[metric-space|거리공간]]의 (iii)에 의해 모든 $j$에서
$$
\begin{aligned}
d(\rho_j(x), \rho_j(p)) &= |h_j(x) - 0| \\
&\le d(h(x), h(p)) < c
\end{aligned}
$$
이다($0 \le h_j(x)$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|h_j(x) - 0| = h_j(x)$). 한편 (1)에 의해 $[F(x) - F(p)]$의 $(j, k)$ 성분은 $F_{j,k}(x) - F_{j,k}(p)$이고, 이것은 $\rho_j(x) - \rho_j(p)$의 $k$에서의 값이다. 두 원소의 값이 모두 같으므로 $[F(x) - F(p)]$의 $j$번째 행은 $\rho_j(x) - \rho_j(p)$이고, 그 노름은 $d(\rho_j(x), \rho_j(p)) < c$이다. 연산자 노름 (5)의 (iii)의 첫 문장을 $F(x) - F(p)$와 $c$에 쓰면
$$
\begin{aligned}
d_{\mathrm{op}}(F(p), F(x)) &= \lVert F(x) - F(p) \rVert_{\mathrm{op}} \\
&\le mc = \varepsilon/2 < \varepsilon
\end{aligned}
$$
이다(성질 (2)의 셋째 식, 순서 (8)). 연속 (1)의 (c)에 의해 $F$는 $p$에서 연속이다. 둘째 문장은 모든 점에서 첫 문장을 쓴 것이다.

**(3).** $F$가 $p$에서 연속이면, $k$번째 열 함수는 $F$와 (4)의 함수($v = e_k$)의 합성이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $p$에서 연속이다. 거꾸로 모든 열 함수가 $p$에서 연속이면, 준비에 의해 $k$번째 열 함수의 성분 함수는 $F_{1,k}, \dots, F_{m,k}$이므로 성분 판정 (1)에 의해 이것들은 모두 $p$에서 연속이다. 모든 $k$에서 그러하므로 모든 $F_{j,k}$가 $p$에서 연속이고, (2)에 의해 $F$는 $p$에서 연속이다.
:::

## 예시와 반례

:::example[성분이 다항식 꼴인 사상]
$X = \mathbb{R}$(보통 거리)이고, 실수 $t$마다 $A(t)$를 $(1, 1)$ 성분이 $t$, $(1, 2)$ 성분이 $tt$, $(2, 1)$ 성분이 $0$, $(2, 2)$ 성분이 $1$인 $2 \times 2$ 행렬로 두고 $F(t) = T_{A(t)}$라 합시다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[F(t)] = A(t)$이므로 $F$의 성분 함수는 $t$에서의 값이 $t$, $tt$, $0$, $1$인 네 함수입니다. 항등함수는 [[lipschitz-map|립시츠 사상]]의 (6)의 (i)에 의해 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 그 곱과 상수함수도 연속이므로, (2)에 의해 $F$는 연속입니다.

그러면 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)에 의해 $t$에서의 값이 $\lVert F(t) \rVert_{\mathrm{op}}$인 함수도 연속입니다. 예를 들어 $t = 0$에서는 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $F(0)x = (0, x_2)$이고, $\lVert F(0)x \rVert = |x_2| \le \lVert x \rVert$이며([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)과 (2)) $F(0)e_2 = e_2$이므로, 연산자 노름의 (2)와 (5)의 (i)에 의해 $\lVert F(0) \rVert_{\mathrm{op}} = 1$입니다.
:::

:::counterexample[한 성분이 0 에서 뛰는 사상]
$X = \mathbb{R}$이고, $t > 0$이면 $s(t) = 1$, $t \le 0$이면 $s(t) = 0$으로 둡니다. $(1, 1)$ 성분이 $s(t)$이고 나머지 성분이 $0$인 $2 \times 2$ 행렬을 $B(t)$로 두고 $F(t) = T_{B(t)}$라 합시다. 각 $F(t)$는 선형사상이므로 [[operator-norm|연산자 노름]]의 (2)에 의해 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 연속인 사상입니다. 그러나 $F$는 $0$에서 연속이 아닙니다. $t > 0$이면 (1)에 의해
$$
d_{\mathrm{op}}(F(t), F(0)) \ge |s(t) - s(0)| = 1
$$
이므로, $\varepsilon = \tfrac{1}{2}$에 대해서는 어떤 양수 $\delta$를 잡아도 $t = \delta/2$에서 $|t - 0| < \delta$이지만 $d_{\mathrm{op}}(F(t), F(0)) \ge 1 > \tfrac{1}{2}$입니다. 그래서 "점마다의 선형사상 $F(t)$가 모두 연속이면 $F$도 연속"은 이 $F$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$S, T \in L(\mathbb{R}^3, \mathbb{R}^2)$의 행렬의 같은 자리의 성분끼리의 차가 모두 절댓값 $\tfrac{1}{10}$ 이하이면 $d_{\mathrm{op}}(S, T)$에 대해 무엇을 말할 수 있는가?]
(1)을 $m = 2$, $n = 3$, $c = \tfrac{1}{10}$에 쓰면 $d_{\mathrm{op}}(S, T) \le 2 \cdot 3 \cdot \tfrac{1}{10} = \tfrac{3}{5}$입니다.
:::

:::check[거리공간 $X$에서 가는 $F : X \to L(\mathbb{R}^2, \mathbb{R}^2)$이 $p$에서 연속이면, $x$에서의 값이 $F(x)(1, 1)$인 함수 $X \to \mathbb{R}^2$는 $p$에서 연속인가?]
그렇습니다. 이 함수는 $F$와 (4)의 함수($v = (1, 1)$)의 합성이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $p$에서 연속입니다. [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii)를 상수함수 $v$에 써도 같은 결론이 나옵니다.
:::
