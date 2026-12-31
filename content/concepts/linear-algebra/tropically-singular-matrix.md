---
title: 열대 특이 행렬의 판정
title_en: Characterization of Tropically Singular Matrices
aliases: [열대 특이의 판정, 열대 초평면 위의 n개의 점, tropical singularity and hyperplanes, tropically singular matrix criterion]
kind: theorem
field: linear-algebra
msc: ["15A80", "14T10"]
level: undergrad
summary: 정사각 실수 행렬이 열대 특이인 것은 정확히 모든 행이 한 열대 초평면 위에 있을 때이고, 정확히 모든 열이 한 열대 초평면 위에 있을 때이다. 체나 값매김을 쓰지 않고 배정 문제의 퍼텐셜과 최단 경로로 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, matrix, transpose, symmetric-group, pigeonhole-principle, well-ordering-principle, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks, kleene-star-of-a-tropical-matrix, tropical-determinant, potentials-for-the-assignment-problem, tropical-hyperplane]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "5절 Solving linear equations using Cramer's rule, Lemma 5.1, p.17"
    checked: original
    note: "출처의 Lemma 5.1 이 (i)과 (iii)의 동치이다. 출처는 성분에 +∞ 도 허락한다. 출처는 유리함수체 위로 행렬을 들어 올려 증명한다. 이 항목의 증명은 그것을 쓰지 않고 퍼텐셜과 클레이니 별만 쓰는 다른 증명이다."
  - ref: develin-santos-sturmfels-tropical-rank
    loc: "2절 The Barvinok rank, 식 (2) 뒤의 예와 Figure 1, p.3"
    checked: original
    note: "예시 '행이 모두 놓이는 열대 초평면 찾기'는 열대 특이인 3 × 3 행렬의 세 열이 놓이는 열대 직선의 식을 적은 출처의 예와 같은 발상이다. 행렬은 다르다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 2$인 자연수이고 $A = (a_{ij})$는 $n \times n$ 실수 [[matrix|행렬]]이다. 열대 특이는 [[tropical-determinant|열대 행렬식]]의 것이고, 열대 초평면 $\mathsf{H}(x)$는 [[tropical-hyperplane|열대 초평면]]의 것이다. 다음 세 조건은 서로 동치이다.

- (i) $A$는 열대 특이 행렬이다. 곧 $\min_{\sigma \in S_n} \sum_{i=1}^{n} a_{i\,\sigma(i)}$가 둘 이상의 치환에서 나온다.
- (ii) $A$의 모든 행이 $\mathsf{H}(x)$에 있는 $x \in \mathbb{R}^n$이 있다. 곧 모든 $i$에서 $a_{i1} + x_1, \dots, a_{in} + x_n$의 최솟값이 두 번 이상 나온다.
- (iii) $A$의 모든 열이 $\mathsf{H}(x)$에 있는 $x \in \mathbb{R}^n$이 있다. 곧 모든 $j$에서 $a_{1j} + x_1, \dots, a_{nj} + x_n$의 최솟값이 두 번 이상 나온다.
:::

:::english
Let $n \ge 2$ and let $A = (a_{ij})$ be a real $n \times n$ matrix. The following are equivalent. (i) $A$ is tropically singular, that is, $\min_{\sigma \in S_n} \sum_i a_{i\sigma(i)}$ is attained by at least two permutations. (ii) There is $x \in \mathbb{R}^n$ such that every row of $A$ lies on the tropical hyperplane $\mathsf{H}(x)$, that is, for every $i$ the minimum of $a_{i1} + x_1, \dots, a_{in} + x_n$ is attained at least twice. (iii) There is $x \in \mathbb{R}^n$ such that every column of $A$ lies on $\mathsf{H}(x)$, that is, for every $j$ the minimum of $a_{1j} + x_1, \dots, a_{nj} + x_n$ is attained at least twice.
:::

## 직관

보통의 선형대수에서 정사각행렬이 특이한 것은 $Ax = 0$인 영벡터가 아닌 $x$가 있다는 것과 같습니다. 이 정리는 그 말의 열대판입니다. 열대에서 "$0$이 된다"는 "최솟값이 두 번 나온다"로 바뀌므로, (ii)는 $x$가 열대의 의미로 $A$의 핵에 있다는 뜻으로 읽을 수 있습니다. $x$의 성분은 모두 실수이므로 영벡터가 아니라는 조건은 따로 적지 않아도 됩니다.

퍼텐셜을 써서 행과 열에 상수를 더하면 문제가 간단해집니다. 모든 성분이 $0$ 이상이고 대각성분이 $0$인 행렬만 보면 됩니다. 이때 열대 특이라는 것은 대각선 말고도 $0$인 자리만 지나는 치환이 또 있다는 것이고, 화살표로 말하면 비용이 $0$인 길이 $2$ 이상의 순환이 있다는 것입니다. 이런 공짜 순환이 있으면 그 위의 점들에는 $0$을, 나머지 점에는 공짜 순환까지 가는 최단 거리를 적습니다. 그러면 어느 점에서나 "그 자리에 머문다"와 "한 걸음 다가간다"가 똑같이 좋은 선택이 되어 최솟값이 두 번 나옵니다.

## 증명

:::idea
최소 치환 하나의 퍼텐셜로 $A$를 대각성분이 $0$이고 모든 성분이 $0$ 이상인 행렬 $B$로 바꾼다. 다른 최소 치환은 $B$의 무게가 $0$인 순환이 되고, 그 순환까지의 최단 거리가 $x$를 준다. 거꾸로 $x$가 있으면 최솟값이 나오는 다른 자리를 따라가 무게가 $0$인 순환을 찾는다.
:::

:::hint
$b_{ij} = a_{i\sigma(j)} - u_i - v_{\sigma(j)}$이고 $y_j = x_{\sigma(j)} + v_{\sigma(j)}$이면 $a_{i\sigma(j)} + x_{\sigma(j)} = u_i + b_{ij} + y_j$입니다.
:::

:::hint
(ii)에서 (i)로 갈 때, $j \ne i$에서 최솟값 $b_{ij} + y_j$가 나오면 $y_j \le y_i$입니다. 이런 $j$를 계속 따라가 보세요.
:::

:::proof
$\sigma$를 $A$의 최소 치환이라 하고, [[potentials-for-the-assignment-problem|배정 문제의 퍼텐셜]]의 (1)의 $(u, v)$를 잡는다. 곧 $u_i + v_j \le a_{ij}$이고 $u_i + v_{\sigma(i)} = a_{i\,\sigma(i)}$이다.
$$
b_{ij} = a_{i\,\sigma(j)} - u_i - v_{\sigma(j)}
$$
로 두면 $b_{ij} \ge 0$이고 $b_{ii} = 0$이다. 퍼텐셜의 항목의 (3)의 (ii)에 의해 $\sum_i (u_i + v_i) = \operatorname{tdet} A$이므로, 그 항목의 (3)의 (i)에 의해 $\rho \in S_n$에 대하여 다음이 성립한다: $\sigma\rho$가 최소 치환인 것은 정확히 모든 $i$에서 $b_{i\,\rho(i)} = 0$일 때이다.

$x, y \in \mathbb{R}^n$이 $y_j = x_{\sigma(j)} + v_{\sigma(j)}$로 이어져 있으면 $a_{i\,\sigma(j)} + x_{\sigma(j)} = u_i + b_{ij} + y_j$이다. $\sigma(j)$는 모든 번호를 한 번씩 지나므로, (ii)는 다음과 같다.

- (ii′) 모든 $i$에서 $b_{i1} + y_1, \dots, b_{in} + y_n$의 최솟값이 두 번 이상 나오는 $y \in \mathbb{R}^n$이 있다.

**(i)에서 (ii′)으로.** $\tau \ne \sigma$를 다른 최소 치환이라 하고 $\rho = \sigma^{-1}\tau$로 두면 모든 $i$에서 $b_{i\,\rho(i)} = 0$이다. $C = \{i : \rho(i) \ne i\}$는 공집합이 아니고, $\rho$가 단사이므로 $i \in C$이면 $\rho(i) \in C$이다. $B = (b_{ij})$의 성분은 $0$ 이상인 실수이므로 [[kleene-star-of-a-tropical-matrix|클레이니 별]] $B^*$가 있고 그 성분은 $0$ 이상인 실수이다.
$$
y_i = \min_{c \in C} (B^*)_{ic}
$$
로 둔다. $y_i \ge 0$이고, $i \in C$이면 $(B^*)_{ii} = 0$이므로 $y_i = 0$이다. 클레이니 별의 (2)에 의해 $(B^*)_{ic} \le b_{ij} + (B^*)_{jc}$이므로 모든 $i$, $j$에서 $y_i \le b_{ij} + y_j$이다. $b_{ii} = 0$이므로 $j = i$에서 등호가 성립하고, $\min_j (b_{ij} + y_j) = y_i$이다. 등호가 성립하는 다른 $j$를 찾으면 된다.

$i \in C$이면 $j = \rho(i) \ne i$에서 $b_{ij} + y_j = 0 + 0 = y_i$이다.

$i \notin C$이면 클레이니 별의 (1)에 의해 $y_i$는 $i$에서 $C$의 원소로 가는 걸음의 무게 가운데 가장 작은 것이다. 무게가 $y_i$인 그런 걸음 가운데 길이가 가장 작은 것을 $w$라 하고 그 길이를 $k$라 하자. $i \notin C$이므로 $k \ge 1$이다. $w(1) = i$이면 첫 화살표는 무게가 $b_{ii} = 0$인 고리이므로 빼도 무게가 같고 길이가 줄어 어긋난다. 따라서 $j = w(1) \ne i$이다. $w(1), \dots, w(k)$는 $j$에서 $C$의 원소로 가는 걸음이므로 $b_{ij} + y_j \le |w|_B = y_i$이고 등호가 성립한다.

**(ii′)에서 (i)로.** $y$를 (ii′)의 것이라 하자. $i$마다 $b_{i1} + y_1, \dots, b_{in} + y_n$의 최솟값이 나오는 $j \ne i$ 가운데 가장 작은 것을 $f(i)$라 하자. $b_{i\,f(i)} + y_{f(i)} \le b_{ii} + y_i = y_i$이고 $b_{i\,f(i)} \ge 0$이므로 $y_{f(i)} \le y_i$이다. $1$에서 시작해 $f$를 따라 $n$걸음 걸은 걸음은 [[tropical-matrix-powers-and-walks|걸음의 무게]]의 (3)에 의해 순환 $c$를 품는다. 그 길이를 $l$이라 하면 $c(h) = f(c(h-1))$이고, $f(i) \ne i$이므로 $l \ge 2$이다. $y_{c(0)} \ge y_{c(1)} \ge \cdots \ge y_{c(l)} = y_{c(0)}$이므로 이 값들은 모두 같고, 따라서 $b_{c(h-1)\,c(h)} \le y_{c(h-1)} - y_{c(h)} = 0$, 곧 $b_{c(h-1)\,c(h)} = 0$이다.

$\rho(c(h-1)) = c(h)$ ($1 \le h \le l$)이고 $c$ 위에 없는 $i$에서 $\rho(i) = i$인 $\rho \in S_n$을 잡는다. 모든 $i$에서 $b_{i\,\rho(i)} = 0$이므로 $\sigma\rho$는 최소 치환이다. $l \ge 2$이므로 $\rho$는 항등치환이 아니고 $\sigma\rho \ne \sigma$이다. 그러므로 $A$는 열대 특이이다.

**(iii)과의 동치.** (iii)은 $A^T$에 대한 (ii)이고, 이것은 $A^T$가 열대 특이인 것과 동치이다. 열대 행렬식의 (2)의 (iv)에 의해 이것은 $A$가 열대 특이인 것과 같다.
:::

## 예시와 반례

:::example[행이 모두 놓이는 열대 초평면 찾기]
$$
A = \begin{pmatrix} 0 & 0 & 0 \\ 3 & 1 & 0 \\ 1 & 4 & 0 \end{pmatrix}
$$
의 여섯 치환의 합 가운데 가장 작은 것은 $0 + 1 + 0 = 1$(항등치환)이고, $1 \to 2$, $2 \to 3$, $3 \to 1$에서도 $0 + 0 + 1 = 1$입니다. 따라서 열대 특이입니다. $x = (-1, -1, 0)$을 행마다 더하면 $(-1, -1, 0)$, $(2, 0, 0)$, $(0, 3, 0)$이고 모두 최솟값이 두 번 나옵니다. 열에 대해서는 $(1, 0, 0)$이 그런 벡터입니다. 세 열은 $(1, 3, 1)$, $(1, 1, 4)$, $(1, 0, 0)$이 됩니다.
:::

:::counterexample[행 하나를 조금 바꾸면 특이가 아니게 되는 예]
위 행렬의 셋째 행을 $(1 + \varepsilon, 4, 0)$ ($0 < \varepsilon < 1$)으로 바꾸면 항등치환의 합은 $1$ 그대로이고, $1 \to 2$, $2 \to 3$, $3 \to 1$의 합은 $1 + \varepsilon$이 됩니다. 나머지 네 합은 $2$ 이상입니다. 최소 치환이 하나뿐이므로 세 행이 모두 놓이는 열대 초평면은 없습니다.
:::

## 확인 질문

:::check[$n = 2$일 때 (i)과 (ii)를 직접 견주어 보면?]
(i)은 $a_{11} + a_{22} = a_{12} + a_{21}$입니다. (ii)는 $a_{11} + x_1 = a_{12} + x_2$이고 $a_{21} + x_1 = a_{22} + x_2$인 $x$가 있다는 것이고, 이것은 $a_{12} - a_{11} = a_{22} - a_{21}$과 같습니다. 두 식은 같은 식입니다.
:::

:::check[$A$가 열대 특이가 아니면 $\min_j (a_{ij} + x_j)$가 모든 행에서 정확히 한 번 나오는 $x$가 있다는 뜻인가?]
이 정리는 그렇게 말하지 않습니다. 정리가 말하는 것은 어떤 $x \in \mathbb{R}^n$을 잡아도 최솟값이 한 번만 나오는 행이 적어도 하나 있다는 것입니다.
:::
