---
title: 열대 고윳값과 최소 순환 평균
title_en: Tropical Eigenvalue and Minimum Cycle Mean
aliases: [최소 순환 평균, 순환 평균, 임계 순환, 강하게 연결된 행렬, tropical eigenvalue, minimum cycle mean, min-plus eigenvalue, critical cycle]
kind: theorem
field: linear-algebra
msc: ["15A80", "15A18", "05C50"]
level: undergrad
summary: 강하게 연결된 열대 행렬의 열대 고윳값은 하나뿐이고, 순환의 무게를 길이로 나눈 값 가운데 가장 작은 것이다. 임계 순환 위의 꼭짓점에 해당하는 클레이니 별의 열이 고유벡터이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, maximum-of-finite-set, codes-of-graphs-and-reachability, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks, kleene-star-of-a-tropical-matrix]
proof: full
sources:
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.1절 Min-plus spectral theorem, 첫 문단과 Theorem 2.1, 식 (2), p.4, 식 (3)과 그 다음 문단, p.5"
    checked: original
    note: "출처는 G(A) 가 강하게 연결된 행렬을 irreducible 이라 하고, 그런 행렬의 고윳값이 하나뿐이며 식 (2), (3) 의 값이라는 것을 책 [BCOQ92, Th. 3.23] 을 가리키며 적는다. 임계 순환과 임계 꼭짓점의 정의는 식 (3) 다음 문단에 있다. 고윳값이 실수일 때로 한정한 정의와 (1)–(5)의 증명은 이 사이트에서 적은 것이다."
  - ref: sturmfels-tran-tropical-eigenvectors
    loc: "1절 Introduction 의 식 (1), p.1; 2절 Tropical Eigenvalues and Eigenvectors, p.2"
    checked: original
    note: "출처는 최댓값(max) 규약이고 성분이 모두 실수인 행렬만 다룬다. 그래서 고윳값이 순환 평균의 최댓값이다. 행렬과 벡터의 성분의 부호를 모두 바꾸면 이 항목의 꼴이 된다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ [[tropical-matrix|열대 행렬]]이다. 걸음의 무게 $|w|_A$, 닫힌 걸음, 순환은 [[tropical-matrix-powers-and-walks|열대 거듭제곱과 걸음의 무게]]의 것이다.

**강하게 연결된 행렬.** 모든 $i, j \in \{1, \dots, n\}$에 대하여 $\mathsf{D}(A)$에 $i$에서 $j$로 가는 길이 $1$ 이상인 걸음이 있을 때 $A$가 **강하게 연결되어 있다**(irreducible)고 한다. 성분이 모두 실수인 행렬은 강하게 연결되어 있다.

**열대 고윳값.** $\lambda$가 실수이고 $x \in \mathbb{R}_\infty^n$의 성분 가운데 실수인 것이 있으며
$$
A \odot x = \lambda \odot x
$$
일 때, $\lambda$를 $A$의 **열대 고윳값**(tropical eigenvalue), $x$를 $\lambda$에 대한 **열대 고유벡터**(tropical eigenvector)라 한다. 곧 모든 $i$에서 $\min_j (a_{ij} + x_j) = \lambda + x_i$이다.

**최소 순환 평균.** 길이가 $l$인 순환 $c$의 **순환 평균**은 $|c|_A / l$이다. $\mathsf{D}(A)$에 순환이 있으면, 순환이 유한 개이므로 순환 평균 가운데 가장 작은 것이 있다. 이것을 $\lambda(A)$로 쓰고 **최소 순환 평균**(minimum cycle mean)이라 한다. 순환 평균이 $\lambda(A)$인 순환을 $A$의 **임계 순환**(critical cycle), 임계 순환 위의 꼭짓점을 **임계 꼭짓점**이라 한다.

$A$가 강하게 연결되어 있으면 다음이 성립한다.

1. (순환의 존재) $\mathsf{D}(A)$에 순환이 있다. 따라서 $\lambda(A)$가 정해지고, 임계 꼭짓점이 있다.
2. (닫힌 걸음) 길이가 $k \ge 1$인 모든 닫힌 걸음 $w$에서 $|w|_A \ge k\,\lambda(A)$이다.
3. (고윳값의 유일성) $\lambda$가 $A$의 열대 고윳값이고 $x$가 $\lambda$에 대한 열대 고유벡터이면, $x$의 성분은 모두 실수이고 $\lambda = \lambda(A)$이다.
4. (고유벡터의 존재) $B = (-\lambda(A)) \odot A$라 하자. $B$의 모든 순환의 무게는 $0$ 이상이고, $A$의 순환이 임계 순환인 것은 정확히 $B$에 대한 무게가 $0$일 때이다. $j$가 임계 꼭짓점이면 [[kleene-star-of-a-tropical-matrix|클레이니 별]] $B^*$의 $j$번째 열은 $\lambda(A)$에 대한 $A$의 열대 고유벡터이다. 따라서 $A$의 열대 고윳값은 $\lambda(A)$ 하나이다.
5. (전치와 평행이동) $A^T$도 강하게 연결되어 있고 $\lambda(A^T) = \lambda(A)$이다. 실수 $\mu$에 대하여 $\lambda(\mu \odot A) = \mu + \lambda(A)$이다.
:::

:::english
Let $A$ be an $n \times n$ tropical matrix. $A$ is **irreducible** if for all $i, j$ there is a walk of length at least $1$ from $i$ to $j$ in $\mathsf{D}(A)$; matrices with real entries are irreducible. A real number $\lambda$ is a **tropical eigenvalue** of $A$, with **tropical eigenvector** $x \in \mathbb{R}_\infty^n$, if some entry of $x$ is real and $A \odot x = \lambda \odot x$, that is, $\min_j(a_{ij} + x_j) = \lambda + x_i$ for all $i$. The mean of a cycle $c$ of length $l$ is $|c|_A/l$. If $\mathsf{D}(A)$ has a cycle, the least of these finitely many means is the **minimum cycle mean** $\lambda(A)$; cycles attaining it are **critical cycles**, and their vertices are critical vertices. Suppose $A$ is irreducible. (1) $\mathsf{D}(A)$ has a cycle, so $\lambda(A)$ is defined and critical vertices exist. (2) Every closed walk $w$ of length $k \ge 1$ satisfies $|w|_A \ge k\lambda(A)$. (3) If $x$ is a tropical eigenvector for a tropical eigenvalue $\lambda$, then all entries of $x$ are real and $\lambda = \lambda(A)$. (4) Let $B = (-\lambda(A)) \odot A$. All cycles of $B$ have weight $\ge 0$, and a cycle of $A$ is critical exactly when its weight for $B$ is $0$. If $j$ is a critical vertex, then column $j$ of the Kleene star $B^*$ is a tropical eigenvector of $A$ for $\lambda(A)$. Hence $\lambda(A)$ is the only tropical eigenvalue. (5) $A^T$ is irreducible with $\lambda(A^T) = \lambda(A)$, and $\lambda(\mu \odot A) = \mu + \lambda(A)$ for real $\mu$.
:::

## 직관

되풀이되는 일정에서 $a_{ij}$를 일 $i$에서 일 $j$로 넘어가는 데 드는 비용이라 합시다. 끝없이 이어지는 일정의 한 걸음당 평균 비용을 가장 낮추려면 어떻게 해야 할까요? 꼭짓점이 유한 개이므로 언젠가는 같은 곳으로 돌아오고, 걸음은 순환들로 나뉩니다. 그러니 평균이 가장 싼 순환을 찾아 그 위를 계속 도는 것이 가장 좋습니다. 그 평균이 $\lambda(A)$입니다.

열대 고유벡터 $x$는 각 자리의 형편을 적은 표입니다. 식 $\min_j (a_{ij} + x_j) = \lambda + x_i$는, $i$에서 가장 좋은 다음 자리로 한 걸음 옮길 때 드는 비용이 형편의 차이를 셈에 넣으면 언제나 $\lambda$라는 뜻입니다. 이 식을 순환을 따라 더하면 $x$가 모두 지워지고 순환의 평균만 남습니다. 그래서 $\lambda$가 순환 평균이 될 수밖에 없습니다.

보통의 실수 행렬은 고윳값이 없을 수도 있고 여럿일 수도 있습니다. 강하게 연결된 열대 행렬에서는 언제나 정확히 하나입니다.

## 증명

:::idea
(3)은 고유벡터의 식을 순환을 따라 더하는 것이다. 최솟값이 되는 자리만 따라가면 평균이 정확히 $\lambda$인 순환이 나오고, 다른 순환은 부등식만 주므로 평균이 $\lambda$ 이상이다. (4)는 $B^* = E_n \oplus (B \odot B^*)$에서 임계 꼭짓점의 열만 보면 $E_n$이 빠진다는 것이다.
:::

:::hint
$x_i = \infty$이고 화살표 $(i, m)$이 있으면 $x_m = \infty$입니다. 강하게 연결되어 있으므로 이것이 모든 꼭짓점으로 번집니다.
:::

:::hint
$j$가 임계 꼭짓점이면 $j$에서 $j$로 가는 길이 $1$ 이상인 걸음 가운데 $B$에 대한 무게가 $0$인 것이 있습니다.
:::

:::proof
[[tropical-matrix-powers-and-walks|열대 거듭제곱과 걸음의 무게]]의 (n)을 "걸음의 (n)"으로 쓴다. 성분이 모두 실수이면 모든 $(i, j)$가 화살표이므로 길이 $1$인 걸음이 있고, $A$는 강하게 연결되어 있다.

**(1)** $1$에서 $1$로 가는 길이 $1$ 이상인 걸음은 닫힌 걸음이고, 걸음의 (4)에 의해 순환으로 나뉘므로 순환이 있다. 순환은 유한 개이므로 순환 평균 전체는 공집합이 아닌 유한집합이고 최솟값이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)).

**(2)** 걸음의 (4)에 의해 $w$는 순환 $c_1, \dots, c_r$로 나뉜다. $c_q$의 길이를 $l_q$라 하면 $|c_q|_A \ge l_q\,\lambda(A)$이고, 모두 더하면 $|w|_A \ge k\,\lambda(A)$이다.

**(3)** $x_i$가 실수인 $i$를 잡고, 어떤 $j$에서 $x_j = \infty$라 하자. $j$에서 $i$로 가는 걸음 $w$가 있다. $x_{w(h-1)} = \infty$이면 $\infty = \lambda + x_{w(h-1)} \le a_{w(h-1)w(h)} + x_{w(h)}$이고 $a_{w(h-1)w(h)}$는 실수이므로 $x_{w(h)} = \infty$이다. 걸음을 따라가면 $x_i = \infty$가 되어 어긋난다. 그러므로 $x \in \mathbb{R}^n$이다.

$c$가 길이 $l$인 순환이면 $a_{c(h-1)c(h)} + x_{c(h)} \ge \lambda + x_{c(h-1)}$을 $h = 1, \dots, l$에 대하여 더하고, $c(0) = c(l)$이라 양변의 $x$의 합이 같은 것을 쓰면 $|c|_A \ge l\lambda$이다. 따라서 $\lambda(A) \ge \lambda$이다.

거꾸로 $i$마다 $a_{ij} + x_j = \lambda + x_i$인 가장 작은 $j$를 $f(i)$라 하자. $\lambda + x_i$가 실수이므로 $(i, f(i))$는 화살표이다. $1$에서 시작해 $f$를 따라 $n$걸음 걸으면 걸음의 (3)에 의해 그 안에 순환 $c$가 있고, $c(h) = f(c(h-1))$이므로 위의 부등식이 모두 등식이 되어 $|c|_A = l\lambda$이다($l$은 $c$의 길이). 따라서 $\lambda(A) \le \lambda$이다.

**(4)** 길이가 $l$인 순환 $c$에서 $|c|_B = |c|_A - l\,\lambda(A) \ge 0$이고, 이것이 $0$인 것은 정확히 순환 평균이 $\lambda(A)$일 때이다. 그러므로 $B^*$가 정해진다. $j$를 임계 꼭짓점, $x$를 $B^*$의 $j$번째 열이라 하자. $x_j = (B^*)_{jj} = 0$이므로 실수인 성분이 있다. 클레이니 별의 (2)의 (iii)에 의해
$$
B^* = E_n \oplus (B \odot B^*)
$$
이고 $B \odot B^*$의 $j$번째 열은 $B \odot x$이다. $i \ne j$이면 $(E_n)_{ij} = \infty$이므로 $(B \odot x)_i = x_i$이다. $i = j$이면 이 식에서 $(B \odot x)_j \ge x_j = 0$이다. 한편 $j$를 지나는 임계 순환을 $j$에서 시작하도록 돌린 것을 $c$, 그 길이를 $l$이라 하면, $c(1), \dots, c(l)$은 $c(1)$에서 $j$로 가는 걸음이므로 클레이니 별의 (1)에 의해
$$
\begin{aligned}
(B \odot x)_j &\le b_{j\,c(1)} + (B^*)_{c(1)\,j} \\
&\le |c|_B = 0
\end{aligned}
$$
이다. 따라서 $B \odot x = x$이고, 양변에 $\lambda(A)$를 더하면 $A \odot x = \lambda(A) \odot x$이다. 이 고윳값이 하나뿐이라는 것은 (3)이다.

**(5)** $w$를 거꾸로 읽은 것은 $\mathsf{D}(A^T)$의 걸음이고 무게와 길이가 같다. 순환은 순환이 된다. 따라서 $A^T$도 강하게 연결되어 있고 순환 평균 전체가 같다. $\mu \odot A$의 화살표는 $A$의 것과 같고 길이 $l$인 순환의 무게는 $l\mu$만큼 커지므로 순환 평균은 $\mu$만큼 커진다.
:::

## 예시와 반례

:::example[순환 평균과 고유벡터의 계산]
$$
A = \begin{pmatrix} 3 & 1 & \infty \\ \infty & 2 & 0 \\ 2 & \infty & 4 \end{pmatrix}
$$
의 순환은 고리 셋과 $1, 2, 3, 1$(과 시작점을 바꾼 것)입니다. 순환 평균은 $3$, $2$, $4$와 $(1 + 0 + 2)/3 = 1$이므로 $\lambda(A) = 1$입니다. $x = (0, 0, 1)$이면
$$
\begin{aligned}
\min(3 + 0,\ 1 + 0) &= 1 = 1 + x_1, \\
\min(2 + 0,\ 0 + 1) &= 1 = 1 + x_2, \\
\min(2 + 0,\ 4 + 1) &= 2 = 1 + x_3
\end{aligned}
$$
이므로 $x$는 열대 고유벡터입니다.
:::

:::counterexample[강하게 연결되지 않아 열대 고윳값이 둘인 예]
$A = \begin{pmatrix} 0 & \infty \\ \infty & 1 \end{pmatrix}$이면 $A \odot (0, \infty) = (0, \infty)$이고 $A \odot (\infty, 0) = (\infty, 1)$입니다. 그러므로 $0$과 $1$이 모두 열대 고윳값이고, 고유벡터에 $\infty$가 나옵니다. $1$에서 $2$로 가는 걸음이 없습니다.
:::

## 확인 질문

:::check[$A$가 강하게 연결되어 있고 모든 대각성분이 $0$이며 나머지 성분이 $0$ 이상이면 $\lambda(A)$는 무엇인가?]
$0$입니다. 고리의 평균이 $0$이고, 다른 순환의 평균은 $0$ 이상인 수들의 평균이므로 $0$ 이상입니다. 모든 꼭짓점이 임계 꼭짓점입니다.
:::

:::check[$A$가 강하게 연결되어 있을 때 $\lambda(A^{\odot 2}) = 2\lambda(A)$라고 할 수 있는가? $A^{\odot 2}$의 고윳값을 (3)만으로 말할 수 있는가?]
$A$의 열대 고유벡터 $x$에 대하여 $A^{\odot 2} \odot x = (2\lambda(A)) \odot x$이므로 $2\lambda(A)$는 $A^{\odot 2}$의 열대 고윳값입니다. $A^{\odot 2}$도 강하게 연결되어 있으면 (3)에서 $\lambda(A^{\odot 2}) = 2\lambda(A)$가 나옵니다. $A = \begin{pmatrix} \infty & 0 \\ 0 & \infty \end{pmatrix}$처럼 $A^{\odot 2}$가 강하게 연결되지 않는 예도 있어 확인 없이 (3)을 쓸 수는 없습니다.
:::
