---
title: 열대 고유벡터와 임계 순환
title_en: Tropical Eigenvectors and Critical Cycles
aliases: [열대 고유벡터의 생성, 임계 꼭짓점의 열, tropical eigenspace, critical graph, min-plus eigenvectors]
kind: theorem
field: linear-algebra
msc: ["15A80", "15A18", "90C05"]
level: undergrad
summary: 강하게 연결된 열대 행렬의 열대 고유벡터는 정확히 임계 꼭짓점에 해당하는 클레이니 별의 열들의 열대 결합이다. 같은 임계 순환 위의 두 꼭짓점은 상수만 다른 열을 준다. 고윳값은 간단한 선형계획 문제의 최적값이기도 하다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks, kleene-star-of-a-tropical-matrix, tropical-eigenvalue]
proof: full
sources:
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.1절 Min-plus spectral theorem, Theorem 2.3, p.5, Proposition 2.5, p.6"
    checked: original
    note: "(2)가 Theorem 2.3 의 앞 문장이고 (1)의 등식이 Proposition 2.5 이다. 출처는 두 정리의 증명을 다른 문헌을 가리켜 대신한다. 출처의 Theorem 2.3 은 임계 류마다 하나씩 고른 열이 극소인 생성 집합이라는 것까지 말하는데, 이 항목은 (3)만 보인다."
  - ref: sturmfels-tran-tropical-eigenvectors
    loc: "2절 Tropical Eigenvalues and Eigenvectors, 식 (3)과 (4), p.2, 식 (5)와 그 앞, p.3"
    checked: original
    note: "출처는 최댓값(max) 규약이고 부호를 바꾸어 읽는다. (4)는 식 (3)의 선형계획 문제를 최솟값(min) 규약으로 옮긴 것이다. 출처는 이것을 알려진 사실로 적고 강한 쌍대성으로 순환 평균과 잇는다. 이 항목은 순환을 따라 더하는 것으로 바로 보인다. 예시 '임계 순환이 둘인 행렬'과 '임계 순환이 하나인 행렬'은 고유벡터가 상수 차이를 빼고 하나뿐인 것이 임계 순환들의 합집합이 연결된 것과 같다는 p.3 의 사실과 같은 발상이다. 고유벡터를 임계 꼭짓점까지 가는 경로의 무게로 적는 것은 식 (5)이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$A$는 [[tropical-eigenvalue|강하게 연결된]] $n \times n$ [[tropical-matrix|열대 행렬]]이다. 최소 순환 평균 $\lambda(A)$, 임계 순환, 임계 꼭짓점, 열대 고유벡터도 [[tropical-eigenvalue|열대 고윳값과 최소 순환 평균]]의 것이고, $C$는 임계 꼭짓점 전체의 집합이다. $B = (-\lambda(A)) \odot A$이고, $b^*_{ij}$는 [[kleene-star-of-a-tropical-matrix|클레이니 별]] $B^*$의 $(i, j)$ 성분이다. $C$는 공집합이 아니고, $A$가 강하게 연결되어 있으므로 $b^*_{ij}$는 모두 실수이다.

1. (부등식의 해) $x \in \mathbb{R}^n$이고 모든 $i$, $j$에서 $\lambda(A) + x_i \le a_{ij} + x_j$라 하자.
   - (i) 모든 $i$, $j$에서 $x_i \le b^*_{ij} + x_j$이다.
   - (ii) $c$가 길이 $l$인 임계 순환이면 $1 \le h \le l$에서 $\lambda(A) + x_{c(h-1)} = a_{c(h-1)c(h)} + x_{c(h)}$이다. 따라서 $i \in C$이면 $\min_j (a_{ij} + x_j) = \lambda(A) + x_i$이다.
2. (고유벡터의 생성) $x \in \mathbb{R}_\infty^n$이 $A$의 열대 고유벡터인 것은 정확히, 모두 $\infty$는 아닌 $\mu_j \in \mathbb{R}_\infty$ ($j \in C$)가 있어 모든 $i$에서
   $$
   x_i = \min_{j \in C} (b^*_{ij} + \mu_j)
   $$
   일 때이다. $x$가 열대 고유벡터이면 $\mu_j = x_j$로 둘 수 있다.
3. (같은 임계 순환) $j$와 $k$가 같은 임계 순환 위에 있으면 $b^*_{jk} + b^*_{kj} = 0$이고, 모든 $i$에서 $b^*_{ik} = b^*_{ij} + b^*_{jk}$이다. 곧 $B^*$의 $k$번째 열은 $j$번째 열에 상수 $b^*_{jk}$를 더한 것이다.
4. (선형계획) $\lambda(A)$는 다음 조건을 만족하는 실수 $\lambda$ 가운데 가장 큰 것이다: 모든 $i$, $j$에서 $\lambda + x_i \le a_{ij} + x_j$인 $x \in \mathbb{R}^n$이 있다.
:::

:::english
Let $A$ be an irreducible $n \times n$ tropical matrix with minimum cycle mean $\lambda(A)$, let $C$ be the set of critical vertices, put $B = (-\lambda(A)) \odot A$, and let $b^*_{ij}$ be the entries of the Kleene star $B^*$. The set $C$ is nonempty and all $b^*_{ij}$ are real. (1) Let $x \in \mathbb{R}^n$ satisfy $\lambda(A) + x_i \le a_{ij} + x_j$ for all $i, j$. (i) Then $x_i \le b^*_{ij} + x_j$ for all $i, j$. (ii) If $c$ is a critical cycle of length $l$, then $\lambda(A) + x_{c(h-1)} = a_{c(h-1)c(h)} + x_{c(h)}$ for $1 \le h \le l$; hence $\min_j(a_{ij} + x_j) = \lambda(A) + x_i$ for $i \in C$. (2) A vector $x \in \mathbb{R}_\infty^n$ is a tropical eigenvector of $A$ if and only if there are $\mu_j \in \mathbb{R}_\infty$ ($j \in C$), not all $\infty$, with $x_i = \min_{j \in C}(b^*_{ij} + \mu_j)$ for all $i$; for an eigenvector $x$ one may take $\mu_j = x_j$. (3) If $j$ and $k$ lie on the same critical cycle, then $b^*_{jk} + b^*_{kj} = 0$ and $b^*_{ik} = b^*_{ij} + b^*_{jk}$ for all $i$, so columns $j$ and $k$ of $B^*$ differ by a constant. (4) $\lambda(A)$ is the largest real $\lambda$ for which there is $x \in \mathbb{R}^n$ with $\lambda + x_i \le a_{ij} + x_j$ for all $i, j$.
:::

## 직관

$\lambda(A)$를 모든 성분에서 빼면 가장 싼 순환의 비용이 $0$이 됩니다. 그러면 임계 순환은 공짜로 돌 수 있는 길이고, 나머지 순환은 돌면 손해입니다. $b^*_{ij}$는 이 새 비용으로 $i$에서 $j$까지 가장 싸게 가는 값입니다.

(2)는 고유벡터가 임계 꼭짓점에서의 값만으로 정해진다고 말합니다. 어디에서 출발하든 고유벡터가 가리키는 가장 좋은 걸음을 따라가면 언젠가는 공짜 순환에 들어갑니다. 그래서 $x_i$는 어느 임계 꼭짓점 $j$까지 가는 비용에 그곳의 값 $x_j$를 더한 것입니다. 역에서 아무 열차나 탈 수 있어도 결국 순환선으로 갈아타게 되는 노선도와 비슷합니다. 순환선의 역들이 임계 꼭짓점이고, 갈아탈 때까지 드는 요금이 $b^*_{ij}$입니다.

같은 순환선 위의 두 역 사이는 갔다가 돌아오는 비용의 합이 $0$이므로 어느 역을 기준으로 재도 상수만큼만 다릅니다. 그것이 (3)입니다. 서로 다른 임계 순환이 있으면 상수만 다르지 않은 고유벡터가 둘 이상 나올 수 있습니다.

## 증명

:::idea
부등식 $\lambda(A) + x_i \le a_{ij} + x_j$를 걸음을 따라 더한다. 임계 순환을 따라 더하면 양쪽의 합이 같으므로 부등식이 하나하나 등식이어야 한다.
:::

:::hint
열대 고유벡터 $x$와 $i$에 대하여, 최솟값이 되는 번호를 따라 $n$걸음 걸으면 순환을 만납니다. 그 순환의 $B$에 대한 무게를 계산해 보세요.
:::

:::proof
$B$의 화살표는 $A$의 화살표와 같고, 길이 $k$인 걸음 $w$에서 $|w|_B = |w|_A - k\,\lambda(A)$이다. $b^*_{ij}$가 실수인 것은 $i$에서 $j$로 가는 걸음이 있기 때문이고(클레이니 별의 (1)), $C \ne \emptyset$은 열대 고윳값의 항목의 (1)이다.

**(1)** 가정은 모든 $i$, $j$에서 $x_i \le b_{ij} + x_j$라는 것이다. $i$에서 $j$로 가는 걸음 $w$를 따라 이것을 되풀이하면 $x_i \le |w|_B + x_j$이고, 무게가 가장 작은 걸음에서 (i)을 얻는다. $c$가 길이 $l$인 임계 순환이면 $h = 1, \dots, l$에 대하여 $b_{c(h-1)c(h)} + x_{c(h)} - x_{c(h-1)}$은 $0$ 이상이고, 그 합은 $|c|_B = 0$이다. 따라서 모두 $0$이고, 이것이 (ii)의 등식이다. $i \in C$이면 $i = c(0)$인 임계 순환 $c$가 있으므로 $\min_j (a_{ij} + x_j) \le a_{i\,c(1)} + x_{c(1)} = \lambda(A) + x_i$이고, 가정에 의해 등호이다.

**(2)** $x$가 적힌 꼴이라 하자. $B^*$의 $j$번째 열을 $v_j$라 하면 $x = \bigoplus_{j \in C} \mu_j \odot v_j$이다. $j \in C$이면 $A \odot v_j = \lambda(A) \odot v_j$이므로(열대 고윳값의 항목의 (4)), 열대 행렬의 (1)의 분배법칙과 (v)에 의해 $A \odot x = \lambda(A) \odot x$이다. $\mu_j$가 실수인 $j$가 있고 $v_j$의 성분은 실수이므로 $x$에는 실수인 성분이 있다.

거꾸로 $x$가 열대 고유벡터라 하자. 열대 고윳값의 항목의 (3)에 의해 $x \in \mathbb{R}^n$이고 고윳값은 $\lambda(A)$이므로 (1)의 가정이 성립하고, $x_i \le \min_{j \in C} (b^*_{ij} + x_j)$이다. $i$마다 $b_{ij} + x_j = x_i$인 가장 작은 $j$를 $f(i)$라 하자. $i$에서 시작해 $f$를 따라 $n$걸음 걸은 걸음을 $w$라 하면, 걸음의 무게에 관한 [[tropical-matrix-powers-and-walks|항목]]의 (3)에 의해 $w(s), \dots, w(t)$가 순환이 되는 $s < t$가 있다. $b_{w(h-1)w(h)} = x_{w(h-1)} - x_{w(h)}$이므로 이 순환의 $B$에 대한 무게는 $x_{w(s)} - x_{w(t)} = 0$이고, 따라서 임계 순환이다. $j = w(s) \in C$라 하면 $i$에서 $j$로 가는 걸음 $w(0), \dots, w(s)$의 무게는 $x_i - x_j$이므로 $b^*_{ij} + x_j \le x_i$이다. 그러므로 $x_i = \min_{j \in C} (b^*_{ij} + x_j)$이다.

**(3)** 임계 순환을 $j$에서 시작하도록 돌리면, $j$에서 $k$로 가는 걸음과 $k$에서 $j$로 가는 걸음을 이은 것이고 두 무게의 합은 $0$이다($j = k$이면 한쪽은 길이 $0$이다). 따라서 $b^*_{jk} + b^*_{kj} \le 0$이다. 클레이니 별의 (2)에 의해 $0 = b^*_{jj} \le b^*_{jk} + b^*_{kj}$이므로 등호이다. 이제
$$
\begin{aligned}
b^*_{ik} &\le b^*_{ij} + b^*_{jk}, \\
b^*_{ij} &\le b^*_{ik} + b^*_{kj} = b^*_{ik} - b^*_{jk}
\end{aligned}
$$
에서 $b^*_{ik} = b^*_{ij} + b^*_{jk}$이다.

**(4)** 열대 고유벡터 $x$는 실수 벡터이고 $\lambda = \lambda(A)$에서 조건을 만족한다. 실수 $\lambda$와 $x \in \mathbb{R}^n$이 조건을 만족하면, 길이 $l$인 임계 순환 $c$를 따라 $\lambda + x_{c(h-1)} \le a_{c(h-1)c(h)} + x_{c(h)}$를 더하여 $l\lambda \le |c|_A = l\,\lambda(A)$를 얻는다. 따라서 $\lambda \le \lambda(A)$이다.
:::

## 예시와 반례

:::example[임계 순환이 둘인 행렬]
$A = \begin{pmatrix} 1 & 3 \\ 2 & 1 \end{pmatrix}$의 순환 평균은 두 고리에서 $1$이고 $1, 2, 1$에서 $5/2$이므로 $\lambda(A) = 1$이고 $C = \{1, 2\}$입니다. $B = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$이고 $B^* = B$입니다. 두 열 $(0, 1)$과 $(2, 0)$의 차 $(2, -1)$은 상수 벡터가 아니므로, 두 열은 상수만 다른 벡터가 아닙니다.

(2)에 의해 열대 고유벡터는 $(\min(\mu_1, \mu_2 + 2),\ \min(\mu_1 + 1, \mu_2))$ 꼴이고, 이것은 $-1 \le x_1 - x_2 \le 2$인 실수 벡터 전체입니다. 실제로 $x \in \mathbb{R}^2$이 고유벡터인 것은 $x_1 \le 2 + x_2$이고 $x_2 \le 1 + x_1$일 때입니다.
:::

:::example[임계 순환이 하나인 행렬]
$$
A = \begin{pmatrix} 3 & 1 & \infty \\ \infty & 2 & 0 \\ 2 & \infty & 4 \end{pmatrix}
$$
에서는 $\lambda(A) = 1$이고 임계 순환 $1, 2, 3, 1$이 세 꼭짓점을 모두 지납니다.
$$
\begin{aligned}
B &= \begin{pmatrix} 2 & 0 & \infty \\ \infty & 1 & -1 \\ 1 & \infty & 3 \end{pmatrix}, \\
B^* &= \begin{pmatrix} 0 & 0 & -1 \\ 0 & 0 & -1 \\ 1 & 1 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. (3)대로 세 열은 상수만 다르고, 열대 고유벡터는 $(0, 0, 1)$에 상수를 더한 것뿐입니다.
:::

:::counterexample[임계 꼭짓점이 아닌 열]
$A = \begin{pmatrix} 0 & 1 \\ 1 & 5 \end{pmatrix}$이면 $\lambda(A) = 0$이고 임계 꼭짓점은 $1$뿐입니다. $B = A$이고 $B^* = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 둘째 열은 $x = (1, 0)$인데 $A \odot x = (\min(1, 1),\ \min(2, 5)) = (1, 2)$이므로 고유벡터가 아닙니다.
:::

## 확인 질문

:::check[성분이 모두 $5$인 $n \times n$ 행렬의 열대 고유벡터는 무엇인가?]
모든 순환 평균이 $5$이므로 $\lambda(A) = 5$이고 모든 꼭짓점이 임계 꼭짓점입니다. $B$의 성분은 모두 $0$이므로 $B^*$의 성분도 모두 $0$입니다. 열대 고유벡터는 성분이 모두 같은 실수인 벡터입니다.
:::

:::check[$x$와 $x'$이 $A$의 열대 고유벡터이면 $x \oplus x'$도 그러한가?]
그렇습니다. 두 고윳값은 모두 $\lambda(A)$이므로 $A \odot (x \oplus x') = (A \odot x) \oplus (A \odot x') = \lambda(A) \odot (x \oplus x')$입니다.
:::
