---
title: 거리와 열대 멱등 행렬
title_en: Metrics as Idempotent Tropical Matrices
aliases: [열대 멱등 행렬, 거리행렬, 최단 경로 거리, tropical idempotent matrix, distance matrix, shortest path metric]
kind: theorem
field: linear-algebra
msc: ["15A80", "54E35", "05C12"]
level: undergrad
summary: 대각성분이 0 이고 성분이 음이 아닌 실수 행렬이 삼각부등식을 만족하는 것은 정확히 열대 곱으로 제곱해도 그대로일 때이다. 삼각부등식을 만족하지 않는 비용 행렬에서는 클레이니 별이 그 아래의 가장 큰 삼각부등식 행렬을 준다.
requires: [real-number-arithmetic, order-properties-of-reals, metric-space, mathematical-induction, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks, kleene-star-of-a-tropical-matrix]
proof: full
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "4절 Phylogenetics, 거리행렬 D 의 문단, p.9, Fact 5, p.10"
    checked: original
    note: "(1)과 (2)가 출처의 Fact 5 이고 출처에는 진술만 있다. 출처는 D 를 대칭이고 대각성분이 0 이며 나머지 성분이 양수인 행렬로 두고, 거리라는 말을 삼각부등식이 성립한다는 뜻으로 쓴다."
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.1절 Min-plus spectral theorem, Proposition 2.2, p.5"
    checked: original
    note: "(3)의 D* 의 정의와 유한한 합으로 쓰는 식의 출처이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $D = (d_{ij})$는 성분이 모두 $0$ 이상인 실수이고 대각성분이 모두 $0$인 $n \times n$ [[tropical-matrix|열대 행렬]]이다. $D$의 모든 순환의 무게는 $0$ 이상이므로 [[kleene-star-of-a-tropical-matrix|클레이니 별]] $D^*$가 있다. $i, j, k \in \{1, \dots, n\}$이다.

1. (삼각부등식) $D \odot D = D$인 것은 정확히 모든 $i$, $j$, $k$에서 $d_{ij} \le d_{ik} + d_{kj}$일 때이다.
2. (거리) $D$가 대칭이고 $i \ne j$일 때 $d_{ij} > 0$이라 하자. $D \odot D = D$인 것은 정확히 $(i, j)$에서의 값이 $d_{ij}$인 함수가 $\{1, \dots, n\}$ 위의 [[metric-space|거리]]일 때이다.
3. (가장 큰 삼각부등식 행렬)
   - (i) $D^* = D^{\odot (n-1)}$이고, $D^*$의 성분은 $0$ 이상인 실수, 대각성분은 $0$이며 $D^* \le D$이고 $D^* \odot D^* = D^*$이다.
   - (ii) $D'$이 $D' \le D$이고 모든 $i$, $j$, $k$에서 $d'_{ij} \le d'_{ik} + d'_{kj}$인 $n \times n$ 실수 행렬이면 $D' \le D^*$이다.
   - (iii) $D$가 대칭이면 $D^*$도 대칭이다. 또 $i \ne j$인 모든 $i$, $j$에서 $d_{ij} > 0$이면 $i \ne j$일 때 $d^*_{ij} > 0$이다. 두 조건이 모두 성립하면 $D^*$는 $\{1, \dots, n\}$ 위의 거리를 준다.
:::

:::english
Let $D = (d_{ij})$ be an $n \times n$ tropical matrix with nonnegative real entries and zero diagonal. All cycles of $D$ have weight $\ge 0$, so the Kleene star $D^*$ exists. (1) $D \odot D = D$ if and only if $d_{ij} \le d_{ik} + d_{kj}$ for all $i, j, k$. (2) If $D$ is symmetric and $d_{ij} > 0$ for $i \ne j$, then $D \odot D = D$ if and only if the function with value $d_{ij}$ at $(i, j)$ is a metric on $\{1, \dots, n\}$. (3) (i) $D^* = D^{\odot(n-1)}$; the entries of $D^*$ are nonnegative real numbers, its diagonal is zero, $D^* \le D$, and $D^* \odot D^* = D^*$. (ii) If $D'$ is a real $n \times n$ matrix with $D' \le D$ and $d'_{ij} \le d'_{ik} + d'_{kj}$ for all $i, j, k$, then $D' \le D^*$. (iii) If $D$ is symmetric, so is $D^*$. If $d_{ij} > 0$ for all $i \ne j$, then $d^*_{ij} > 0$ for all $i \ne j$. If both conditions hold, $D^*$ gives a metric on $\{1, \dots, n\}$.
:::

## 직관

삼각부등식은 다른 곳을 거쳐 가도 더 싸지지 않는다는 말입니다. 열대 곱 $D \odot D$는 한 곳을 거쳐 가는 비용의 표이므로, 삼각부등식은 한 번 더 곱해도 표가 나아지지 않는다는 말과 같습니다. 대각성분이 $0$이어서 제자리에 머무는 것도 거쳐 가는 것으로 치므로, 표가 나빠지지는 않습니다. 그래서 부등식 여러 개가 등식 $D \odot D = D$ 하나로 줄어듭니다.

도로마다 통행료가 적힌 지도를 생각하면 (3)이 보입니다. 바로 가는 도로보다 돌아가는 길이 쌀 수 있으므로 통행료의 표는 거리가 아닐 수 있습니다. 가장 싼 길의 요금을 다시 적은 표가 $D^*$이고, 이 표는 삼각부등식을 만족합니다. 원래의 통행료를 넘지 않으면서 삼각부등식을 만족하는 표는 여럿이지만 $D^*$가 그 가운데 가장 큽니다.

## 증명

:::idea
대각성분이 $0$이면 $D \le E_n$이므로 곱할수록 작아진다. 삼각부등식은 반대쪽 부등식 $D \le D \odot D$이다.
:::

:::hint
$D' \le D' \odot D'$이면 단조성으로 $D' \le D'^{\odot k} \le D^{\odot k}$ ($k \ge 1$)입니다.
:::

:::proof
$d_{ii} = 0$이고 $i \ne j$이면 $(E_n)_{ij} = \infty$이므로 $D \le E_n$이다. [[tropical-matrix|열대 행렬]]의 (2)에 의해 정수 $k \ge 0$에서 $D^{\odot (k+1)} = D^{\odot k} \odot D \le D^{\odot k} \odot E_n = D^{\odot k}$이다.

**(1)** 위의 부등식에서 언제나 $D \odot D \le D$이다. 따라서 $D \odot D = D$인 것은 정확히 $D \le D \odot D$일 때이고, 이것은 모든 $i$, $j$에서 $d_{ij} \le \min_k (d_{ik} + d_{kj})$라는 것이다.

**(2)** 가정에 의해 값은 $0$ 이상이고, 값이 $0$인 것은 정확히 $i = j$일 때이며, 대칭이다. 남은 거리의 조건은 삼각부등식이고 (1)에 의해 $D \odot D = D$와 같다.

**(3)** (i) $D^{\odot (k+1)} \le D^{\odot k}$이므로 $E_n, D, \dots, D^{\odot (n-1)}$의 열대 합은 마지막 것이다. 모든 $(i, j)$가 화살표이고 화살표의 무게가 $0$ 이상이므로 클레이니 별의 (1)에 의해 $D^*$의 성분은 $0$ 이상인 실수이다. 나머지는 클레이니 별의 (2)이다.

(ii) $D' \le D' \odot D'$이다. $k \ge 1$이고 $D' \le D'^{\odot k}$이면 단조성에 의해 $D' \le D' \odot D' \le D'^{\odot k} \odot D' = D'^{\odot (k+1)}$이므로, 귀납법으로 모든 $k \ge 1$에서 $D' \le D'^{\odot k} \le D^{\odot k}$이다. $n \ge 2$이면 $k = n - 1$로 두고 (i)을 쓴다. $n = 1$이면 $d'_{11} \le d_{11} = 0$이고 $D^* = E_1$의 성분은 $0$이다.

(iii) $D^T = D$이면 열대 행렬의 (4)에 의해 $(D^*)^T = (D^T)^{\odot (n-1)} = D^*$이다. $i \ne j$이면 $i$에서 $j$로 가는 걸음은 $w(h-1) \ne w(h)$인 화살표를 하나 이상 지난다. $i \ne j$에서 $d_{ij} > 0$이면 그런 화살표의 무게는 양수이고 다른 화살표의 무게는 $0$ 이상이므로 걸음의 무게는 양수이다. 클레이니 별의 (1)에 의해 $d^*_{ij}$는 어떤 걸음의 무게이므로 양수이다. 두 조건이 모두 성립하면 $D^* \odot D^* = D^*$이므로 (2)를 $D^*$에 쓴다.
:::

## 예시와 반례

:::example[비용 행렬을 거리로 바꾸기]
$$
D = \begin{pmatrix} 0 & 1 & 5 \\ 1 & 0 & 2 \\ 5 & 2 & 0 \end{pmatrix}
$$
에서는 $d_{13} = 5 > 1 + 2 = d_{12} + d_{23}$이므로 삼각부등식이 성립하지 않습니다. $n - 1 = 2$이고
$$
D^* = D \odot D = \begin{pmatrix} 0 & 1 & 3 \\ 1 & 0 & 2 \\ 3 & 2 & 0 \end{pmatrix}
$$
입니다. $1$, $2$, $3$을 수직선의 점 $0$, $1$, $3$에 놓았을 때의 거리입니다.
:::

:::counterexample[대각성분이 0 이 아닐 때]
$n = 1$이고 $D = (1)$이면 $d_{11} \le d_{11} + d_{11}$이므로 삼각부등식은 성립하지만 $D \odot D = (2) \ne D$입니다. (1)에는 대각성분이 $0$이라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[$D$가 이 항목의 가정을 만족하고 $n \ge 2$이면 $D^{\odot n}$은 무엇인가?]
$D^*$입니다. $D^{\odot n} \le D^{\odot (n-1)} = D^*$이고, 클레이니 별의 (1)에서 $D^* \le D^{\odot n}$입니다.
:::

:::check[대칭이 아닌 $D$에서도 $D \odot D = D$일 수 있는가?]
있습니다. $D = \begin{pmatrix} 0 & 1 \\ 3 & 0 \end{pmatrix}$이면 $(D \odot D)_{12} = \min(0 + 1,\ 1 + 0) = 1$이고 $(D \odot D)_{21} = 3$이며, 대각성분은 $\min(0, 1 + 3) = 0$입니다. 일방통행이 있는 도로망의 최단 비용이 이런 꼴입니다.
:::
