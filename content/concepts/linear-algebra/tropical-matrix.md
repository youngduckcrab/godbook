---
title: 열대 행렬
title_en: Tropical Matrices
aliases: [최소합 행렬, 열대 행렬곱, tropical matrix multiplication, min-plus matrix]
kind: definition
field: linear-algebra
msc: ["15A80", "14T10"]
level: undergrad
summary: 성분이 실수이거나 ∞ 인 행렬의 열대 합과 열대 곱을 정하고, 결합법칙과 분배법칙, 단조성, 거듭제곱의 법칙을 보인다. 행렬에 유향그래프를 대응시켜 ∞ 인 성분을 화살표가 없는 자리로 읽는다.
requires: [real-number-arithmetic, function, matrix, finite-set, mathematical-induction, recursion-theorem, codes-of-graphs-and-reachability, tropical-semiring]
sources:
  - ref: akian-bapat-gaubert-min-plus
    loc: "2절 Preliminaries 의 둘째 문단, p.4 (행렬의 곱), 2.1절 Min-plus spectral theorem 의 첫 문단, p.4 (행렬의 그래프)"
    checked: original
    note: "출처는 최소합 반환의 영원을 𝟘 = +∞, 단위원을 𝟙 = 0 으로 쓰고, 성분이 𝟘 이 아닌 자리에 호를 둔 유향그래프를 G(A) 라 한다. 이 항목의 𝖣(A) 가 그것이다. (1)–(5)의 법칙은 출처가 익숙한 대수의 약속을 쓴다고만 적고 넘어간 것을 하나씩 적고 증명한 것이다."
  - ref: develin-sturmfels-tropical-convexity
    loc: "1절 Introduction, p.1"
    checked: original
    note: "실수 벡터의 열대 합과 열대 스칼라배의 정의이다. 분배법칙과 결합법칙이 성립한다고 증명 없이 적는다. 출처는 성분을 실수로만 두고, 이 항목은 ∞ 도 허락한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\mathbb{R}_\infty = \mathbb{R} \cup \{\infty\}$과 그 순서, 연산 $\oplus$, $\odot$은 [[tropical-semiring|열대 반환]]의 것이다. 이 강의에서 $\oplus$와 $\odot$은 언제나 열대 연산이고, 직합이나 다른 연산을 뜻하지 않는다. $m$, $n$, $p$, $q$는 자연수이다.

**열대 행렬.** [[function|함수]] $\{1, \dots, m\} \times \{1, \dots, n\} \to \mathbb{R}_\infty$를 $m \times n$ **열대 행렬**(tropical matrix)이라 하고, $(i, j)$에서의 값을 $a_{ij}$로 쓴다. 성분이 모두 실수인 열대 행렬은 보통의 실수 [[matrix|행렬]]이다. 함수 $x : \{1, \dots, n\} \to \mathbb{R}_\infty$를 $x = (x_1, \dots, x_n)$으로 쓰고, 그 전체를 $\mathbb{R}_\infty^n$이라 한다.

**연산.** $A$, $A'$이 $m \times n$, $B$가 $n \times p$ 열대 행렬이고 $\lambda \in \mathbb{R}_\infty$, $x, x' \in \mathbb{R}_\infty^n$일 때
$$
\begin{aligned}
(A \oplus A')_{ij} &= \min(a_{ij}, a'_{ij}), \\
(A \odot B)_{ij} &= \min_{1 \le k \le n} (a_{ik} + b_{kj}), \\
(\lambda \odot A)_{ij} &= \lambda + a_{ij}, \\
(A \odot x)_i &= \min_{1 \le j \le n} (a_{ij} + x_j)
\end{aligned}
$$
로 정한다. $x \oplus x'$과 $\lambda \odot x$도 성분마다 정한다. 대각성분이 $0$이고 나머지 성분이 $\infty$인 $n \times n$ 열대 행렬을 $E_n$으로 쓴다. 전치 $A^T$는 $(j, i)$ 성분이 $a_{ij}$인 $n \times m$ 열대 행렬이다. 모든 $i$, $j$에서 $a_{ij} \le a'_{ij}$일 때 $A \le A'$으로, 모든 $j$에서 $x_j \le x'_j$일 때 $x \le x'$으로 쓴다.

**거듭제곱.** $A$가 $n \times n$ 열대 행렬이면 $A^{\odot 0} = E_n$이고, 정수 $k \ge 0$에 대하여 $A^{\odot (k+1)} = A^{\odot k} \odot A$이다.

**행렬의 유향그래프.** $n \times n$ 열대 행렬 $A$에 대하여 [[codes-of-graphs-and-reachability|유향그래프]] $(\{1, \dots, n\}, \{(i, j) : a_{ij} < \infty\})$를 $\mathsf{D}(A)$로 쓴다. 곧 $a_{ij}$가 실수일 때 $i$에서 $j$로 가는 화살표가 있다. 화살표, 고리, 걸음은 그 항목의 뜻이다.

다음이 성립한다. 행렬의 크기는 적힌 연산이 정해지는 크기이고, $\lambda$, $\mu$는 $\mathbb{R}_\infty$의 원소이다.

1. (계산 법칙)
   - (i) $\oplus$는 교환법칙과 결합법칙을 만족하고 $A \oplus A = A$이다.
   - (ii) $(A \odot B) \odot C = A \odot (B \odot C)$이고 $(A \odot B) \odot x = A \odot (B \odot x)$이다.
   - (iii) $A \odot (B \oplus B') = (A \odot B) \oplus (A \odot B')$, $(A \oplus A') \odot B = (A \odot B) \oplus (A' \odot B)$이다. 벡터에 대해서도 $A \odot (x \oplus x') = (A \odot x) \oplus (A \odot x')$, $(A \oplus A') \odot x = (A \odot x) \oplus (A' \odot x)$이다.
   - (iv) $A$가 $m \times n$이면 $E_m \odot A = A = A \odot E_n$이고, $x \in \mathbb{R}_\infty^n$이면 $E_n \odot x = x$이다.
   - (v) $\lambda \odot (A \odot B) = (\lambda \odot A) \odot B = A \odot (\lambda \odot B)$이고 $A \odot (\lambda \odot x) = \lambda \odot (A \odot x) = (\lambda \odot A) \odot x$이다. 또 $\lambda \odot (\mu \odot A) = (\lambda + \mu) \odot A$이다.
2. (단조성) $A \le A'$이고 $B \le B'$이면 $A \odot B \le A' \odot B'$이다. $A \le A'$이고 $x \le x'$이면 $A \odot x \le A' \odot x'$이다. $A \oplus A' \le A$이고, $C \le A$이고 $C \le A'$이면 $C \le A \oplus A'$이다.
3. (거듭제곱) 정수 $k, l \ge 0$에 대하여 $A^{\odot (k + l)} = A^{\odot k} \odot A^{\odot l}$이고, 실수 $\lambda$에 대하여 $(\lambda \odot A)^{\odot k} = (k\lambda) \odot A^{\odot k}$이다.
4. (전치) $(A \odot B)^T = B^T \odot A^T$이고, 정수 $k \ge 0$에 대하여 $(A^{\odot k})^T = (A^T)^{\odot k}$이다.
5. (실수로 남을 조건) $x \in \mathbb{R}^n$이고 $A$의 $i$번째 행에 실수인 성분이 있으면 $(A \odot x)_i$는 실수이다.
:::

:::english
Let $\mathbb{R}_\infty = \mathbb{R} \cup \{\infty\}$ with its order and the operations $\oplus$, $\odot$; in this course these symbols always denote the tropical operations. An $m \times n$ **tropical matrix** is a function $\{1, \dots, m\} \times \{1, \dots, n\} \to \mathbb{R}_\infty$ with values $a_{ij}$; those with real entries are the usual real matrices. Write $\mathbb{R}_\infty^n$ for the set of functions $x = (x_1, \dots, x_n)$. Put $(A \oplus A')_{ij} = \min(a_{ij}, a'_{ij})$, $(A \odot B)_{ij} = \min_k(a_{ik} + b_{kj})$, $(\lambda \odot A)_{ij} = \lambda + a_{ij}$ and $(A \odot x)_i = \min_j(a_{ij} + x_j)$, and define $x \oplus x'$ and $\lambda \odot x$ entrywise. $E_n$ has $0$ on the diagonal and $\infty$ elsewhere, $A^T$ is the transpose, and $\le$ is entrywise. For square $A$, $A^{\odot 0} = E_n$ and $A^{\odot(k+1)} = A^{\odot k} \odot A$. The directed graph $\mathsf{D}(A)$ has vertices $1, \dots, n$ and an arc from $i$ to $j$ exactly when $a_{ij} < \infty$. Whenever the sizes match and $\lambda, \mu \in \mathbb{R}_\infty$: (1) (i) $\oplus$ is commutative and associative and $A \oplus A = A$; (ii) $\odot$ is associative, also when applied to vectors; (iii) $\odot$ distributes over $\oplus$ on both sides, for matrices and vectors; (iv) $E_m \odot A = A = A \odot E_n$ and $E_n \odot x = x$; (v) scalars can be moved through products of matrices and vectors, and $\lambda \odot (\mu \odot A) = (\lambda + \mu) \odot A$. (2) Products are monotone in both factors, $A \oplus A' \le A$, and $C \le A$, $C \le A'$ imply $C \le A \oplus A'$. (3) $A^{\odot(k+l)} = A^{\odot k} \odot A^{\odot l}$ and $(\lambda \odot A)^{\odot k} = (k\lambda) \odot A^{\odot k}$ for real $\lambda$. (4) $(A \odot B)^T = B^T \odot A^T$ and $(A^{\odot k})^T = (A^T)^{\odot k}$. (5) If $x \in \mathbb{R}^n$ and row $i$ of $A$ has a real entry, then $(A \odot x)_i$ is real.
:::

## 직관

보통의 행렬곱에서 더하기를 최솟값으로, 곱하기를 더하기로 바꾼 것이 열대 행렬곱입니다. 도시 $i$에서 $j$로 바로 가는 비용이 $a_{ij}$이고 바로 가는 길이 없으면 $a_{ij} = \infty$라고 합시다. 그러면 $(A \odot A)_{ij}$는 $i$에서 출발해 어느 한 도시 $k$를 거쳐 $j$로 가는 두 걸음의 비용 가운데 가장 싼 것입니다. 거치는 도시 $k$를 고르는 일이 최솟값에, 두 구간의 비용을 합치는 일이 더하기에 해당합니다.

$\infty$는 값이라기보다 길이 없다는 표시입니다. 최솟값을 잡을 때 $\infty$는 다른 값에 밀려 사라지고, 어떤 비용에 $\infty$를 더해도 $\infty$이므로 없는 길을 지나는 여정은 저절로 빠집니다.

보통의 행렬과 달리 뺄셈이 없습니다. 그래서 역행렬이나 소거법을 그대로 옮길 수 없고, 그 자리를 순서 $\le$와 단조성 (2)가 대신합니다. 이 단원의 증명은 거의 모두 (1)과 (2)만 씁니다.

## 성질의 증명

:::idea
모든 등식은 성분마다 "유한 개 가운데 가장 작은 것"끼리의 등식이다. 더하기가 최솟값에 분배된다는 것과 최솟값을 잡는 순서를 바꾸어도 된다는 것만 쓰면 된다.
:::

:::hint
$(A \odot B) \odot C$의 $(i, j)$ 성분은 두 번호 $k$, $l$에 대한 $a_{ik} + b_{kl} + c_{lj}$의 최솟값입니다.
:::

:::proof
[[tropical-semiring|열대 반환]]의 (1)에서 $\mathbb{R}_\infty$의 $\oplus$와 $\odot$은 교환법칙과 결합법칙을 만족하고 $\odot$은 $\oplus$에 분배되며, $\infty$는 $\oplus$의, $0$은 $\odot$의 항등원이고 $\infty \odot t = \infty$이다. 그 항목의 (5)의 (iv)에 의해 유한 개의 $t_k$에 대하여 $s + \min_k t_k = \min_k (s + t_k)$이고, (iii)에 의해 두 번호에 대한 최솟값은 어느 것부터 잡아도 된다.

**(1)** (i)은 성분마다의 $\min$의 성질이다. $\min(t, t) = t$이다.

(ii) $A$가 $m \times n$, $B$가 $n \times p$, $C$가 $p \times q$라 하자. 위의 분배에 의해
$$
\begin{aligned}
&((A \odot B) \odot C)_{ij} \\
&= \min_l \bigl(\min_k (a_{ik} + b_{kl}) + c_{lj}\bigr) \\
&= \min_l \min_k (a_{ik} + b_{kl} + c_{lj})
\end{aligned}
$$
이고, 같은 계산으로 $(A \odot (B \odot C))_{ij} = \min_k \min_l (a_{ik} + b_{kl} + c_{lj})$이다. 둘 다 모든 순서쌍 $(k, l)$에 대한 최솟값이므로 같다. 벡터에 대한 식은 $C$를 $x$로 바꾸고 번호 $j$를 뺀 같은 계산이다.

(iii) $a_{ik} + \min(b_{kj}, b'_{kj}) = \min(a_{ik} + b_{kj}, a_{ik} + b'_{kj})$이고, $k$에 대한 최솟값을 잡으면 첫째 식이 나온다. $\min(a_{ik}, a'_{ik}) + b_{kj} = \min(a_{ik} + b_{kj}, a'_{ik} + b_{kj})$에서 둘째 식이 나온다. 벡터의 식은 번호 $j$를 뺀 같은 계산이다.

(iv) $(E_m \odot A)_{ij}$는 $k = i$일 때의 $0 + a_{ij}$와 $k \ne i$일 때의 $\infty$ 가운데 가장 작은 것이므로 $a_{ij}$이다. $(A \odot E_n)_{ij}$에서는 $k = j$일 때만 $\infty$가 아닐 수 있고 그 값은 $a_{ij}$이다. $E_n \odot x$도 그렇다.

(v) $\lambda + \min_k(a_{ik} + b_{kj})$는 $\min_k((\lambda + a_{ik}) + b_{kj})$이고 $\min_k(a_{ik} + (\lambda + b_{kj}))$이다. 벡터의 식도 같다. 마지막 식은 $\odot$의 결합법칙이다.

**(2)** $\mathbb{R}_\infty$에서 $s \le s'$이고 $t \le t'$이면 $s + t \le s' + t'$이다. 열대 반환의 (5)의 (ii)를 두 번 쓰면 $s + t \le s' + t \le s' + t'$이기 때문이다. 따라서 모든 $k$에서 $\min_l(a_{il} + b_{lj}) \le a_{ik} + b_{kj} \le a'_{ik} + b'_{kj}$이고, $k$에 대한 최솟값을 잡으면 첫째 주장이다. 벡터의 주장도 같다. 나머지는 $\min(s, t) \le s$와, $r \le s$이고 $r \le t$이면 $r \le \min(s, t)$라는 것이다.

**(3)** 거듭제곱의 열은 [[recursion-theorem|재귀 정리]]로 하나 정해진다. $l$에 대한 귀납법을 쓴다. $l = 0$이면 (1)의 (iv)이다. $l$에서 성립하면
$$
\begin{aligned}
A^{\odot (k + l + 1)} &= A^{\odot (k + l)} \odot A \\
&= (A^{\odot k} \odot A^{\odot l}) \odot A \\
&= A^{\odot k} \odot A^{\odot (l + 1)}
\end{aligned}
$$
이다. 둘째 식은 $k$에 대한 귀납법으로 보인다. $k = 0$이면 양변이 $E_n$이다. $k$에서 성립하면 (1)의 (v)에 의해 $(\lambda \odot A)^{\odot (k+1)} = ((k\lambda) \odot A^{\odot k}) \odot (\lambda \odot A) = (k\lambda + \lambda) \odot A^{\odot (k+1)}$이다.

**(4)** $(A \odot B)^T$의 $(j, i)$ 성분은 $\min_k (a_{ik} + b_{kj}) = \min_k (b_{kj} + a_{ik})$이고 이것은 $B^T \odot A^T$의 $(j, i)$ 성분이다. 거듭제곱의 식은 $k$에 대한 귀납법으로 보인다. $E_n^T = E_n$이고, $k$에서 성립하면 $(A^{\odot k} \odot A)^T = A^T \odot (A^T)^{\odot k}$이며 이것은 (3)에 의해 $(A^T)^{\odot (k+1)}$이다.

**(5)** $a_{ij}$가 실수이면 $a_{ij} + x_j$는 실수이다. $(A \odot x)_i$는 실수가 하나 이상 있는 유한 개의 값 가운데 가장 작은 것이므로 실수이다.
:::

## 예시와 반례

:::example[두 걸음의 비용]
$$
A = \begin{pmatrix} 2 & 5 \\ \infty & 1 \end{pmatrix}
$$
이면
$$
A \odot A = \begin{pmatrix} 4 & 6 \\ \infty & 2 \end{pmatrix}
$$
입니다. $(1, 2)$ 성분은 $\min(2 + 5,\ 5 + 1) = 6$이고, $(2, 1)$ 성분은 $\min(\infty + 2,\ 1 + \infty) = \infty$입니다. $\mathsf{D}(A)$의 화살표는 고리 $(1, 1)$, $(2, 2)$와 $(1, 2)$입니다. $2$에서 $1$로 가는 화살표가 없고, 두 걸음으로도 갈 수 없습니다.
:::

:::counterexample[열대 행렬곱이 교환되지 않는 예]
$$
A = \begin{pmatrix} 0 & 1 \\ 3 & 0 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 0 \\ 0 & 5 \end{pmatrix}
$$
이면 $(A \odot B)_{12} = \min(0 + 0,\ 1 + 5) = 0$이고 $(B \odot A)_{12} = \min(0 + 1,\ 0 + 0) = 0$으로 같지만, $(A \odot B)_{22} = \min(3 + 0,\ 0 + 5) = 3$이고 $(B \odot A)_{22} = \min(0 + 1,\ 5 + 0) = 1$입니다.
:::

## 확인 질문

:::check[성분이 실수인 $2 \times 2$ 행렬 $A$에 대하여 $A \odot B = E_2$인 열대 행렬 $B$가 있는가?]
없습니다. $(A \odot B)_{12} = \infty$이려면 $a_{11} + b_{12}$와 $a_{12} + b_{22}$가 모두 $\infty$여야 하므로 $b_{12} = b_{22} = \infty$입니다. 그러면 $(A \odot B)_{22} = \min(a_{21} + \infty,\ a_{22} + \infty) = \infty$가 되어 $0$일 수 없습니다.
:::

:::check[$A \le B$를 $\oplus$만으로 나타낼 수 있는가?]
$A \oplus B = A$라고 쓰면 됩니다. 성분마다 $\min(a_{ij}, b_{ij}) = a_{ij}$인 것은 정확히 $a_{ij} \le b_{ij}$일 때입니다.
:::
