---
title: 열대 행렬식
title_en: Tropical Determinant
aliases: [열대 특이 행렬, 최소 치환, 배정 문제의 최솟값, tropical determinant, tropical permanent, tropically singular matrix, optimal assignment]
kind: definition
field: linear-algebra
msc: ["15A80", "15A15", "90C27"]
level: undergrad
summary: 정사각 실수 행렬에서 행마다 열을 하나씩 겹치지 않게 고른 성분의 합 가운데 가장 작은 것이 열대 행렬식이다. 최솟값이 둘 이상의 치환에서 나오면 열대 특이라 한다. 행 전개와 행·열에 상수를 더할 때의 변화를 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, transpose, minor-matrix, symmetric-group, order-of-symmetric-group, maximum-of-finite-set, finite-sum-of-reals, sum-over-a-finite-set, birkhoff-von-neumann-theorem, tropical-semiring]
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "5절 Solving linear equations using Cramer's rule, p.17; 6절 Quadratic curves through four given points, Theorem 6.3 의 증명, p.25"
    checked: original
    note: "열대 행렬식과 열대 특이의 정의, 배정 문제와의 관계의 출처이다. 출처는 성분에 +∞ 도 허락하고, 이 항목은 실수만 다룬다. (3)은 출처가 Theorem 6.3 의 증명에서 증명 없이 쓰는 열대 라플라스 전개(tropical Laplace expansion)를 어느 행에서나 되는 진술로 적고 증명한 것이다."
  - ref: develin-santos-sturmfels-tropical-rank
    loc: "1절 Introduction, Definition 1.3, p.1, 마지막 문단, p.2–3"
    checked: original
    note: "출처도 최솟값이 둘 이상의 치환에서 나올 때 정사각 행렬이 tropically singular 라고 정한다. 전치하거나 행과 열에 상수를 열대로 곱해도 열대 랭크가 변하지 않는다는 것을 쉽게 확인된다고만 적는데, (2)의 (iv)와 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A = (a_{ij})$는 $n \times n$ 실수 [[matrix|행렬]]이다. $S_n$은 [[symmetric-group|대칭군]]이고 곱은 $\sigma\tau = \sigma \circ \tau$이다. $\oplus$와 $\odot$은 [[tropical-semiring|열대 연산]]이다.

**열대 행렬식.** $\sigma \in S_n$에 대하여 $w_A(\sigma) = \sum_{i=1}^{n} a_{i\,\sigma(i)}$로 두고
$$
\begin{aligned}
\operatorname{tdet} A &= \bigoplus_{\sigma \in S_n} \bigl( a_{1\sigma(1)} \odot \cdots \odot a_{n\sigma(n)} \bigr) \\
&= \min_{\sigma \in S_n} w_A(\sigma)
\end{aligned}
$$
를 $A$의 **열대 행렬식**(tropical determinant)이라 한다. $S_n$은 공집합이 아닌 유한집합이므로 최솟값이 있다. $w_A(\sigma) = \operatorname{tdet} A$인 $\sigma$를 $A$의 **최소 치환**이라 한다.

**열대 특이.** $A$의 최소 치환이 둘 이상일 때 $A$를 **열대 특이 행렬**(tropically singular matrix)이라 하고, 하나뿐일 때 열대 특이가 아니라고 한다.

다음이 성립한다.

1. (작은 경우) $n = 1$이면 $\operatorname{tdet} A = a_{11}$이고 $A$는 열대 특이가 아니다.
2. (행과 열의 변형) $\rho, \tau \in S_n$이고 $u, v \in \mathbb{R}^n$이다.
   - (i) $w_{A^T}(\sigma) = w_A(\sigma^{-1})$이고 $\operatorname{tdet} A^T = \operatorname{tdet} A$이다.
   - (ii) $a'_{ij} = a_{\rho(i)\,\tau(j)}$이면 $w_{A'}(\tau^{-1}\sigma\rho) = w_A(\sigma)$이고 $\operatorname{tdet} A' = \operatorname{tdet} A$이다.
   - (iii) $a''_{ij} = a_{ij} + u_i + v_j$이면 $w_{A''}(\sigma) = w_A(\sigma) + \sum_{i=1}^{n} (u_i + v_i)$이다. 따라서 $A''$과 $A$의 최소 치환은 같고 $\operatorname{tdet} A'' = \operatorname{tdet} A + \sum_{i=1}^{n} (u_i + v_i)$이다.
   - (iv) $A$가 열대 특이인 것, $A^T$가 열대 특이인 것, $A'$이 열대 특이인 것, $A''$이 열대 특이인 것은 모두 같은 조건이다.
3. (행 전개) $n \ge 2$이고 $1 \le i \le n$이며 $A^{(i,j)}$가 $i$번째 행과 $j$번째 열을 지운 [[minor-matrix|소행렬]]이면
   $$
   \operatorname{tdet} A = \min_{1 \le j \le n} \bigl( a_{ij} + \operatorname{tdet} A^{(i,j)} \bigr)
   $$
   이다. 이 최솟값이 $j$에서 얻어지는 것은 정확히 $\sigma(i) = j$인 최소 치환 $\sigma$가 있을 때이다.
4. (이중확률행렬) $\operatorname{tdet} A$는 $n \times n$ [[birkhoff-von-neumann-theorem|이중확률행렬]] $M = (m_{ij})$에 대한 $\sum_{i=1}^{n} \sum_{j=1}^{n} a_{ij} m_{ij}$의 최솟값이다.
:::

:::english
Let $A$ be a real $n \times n$ matrix, and let $w_A(\sigma) = \sum_i a_{i\sigma(i)}$ for $\sigma \in S_n$. The **tropical determinant** is $\operatorname{tdet} A = \min_{\sigma \in S_n} w_A(\sigma)$, and a permutation attaining it is a minimizing permutation. $A$ is **tropically singular** if it has at least two minimizing permutations. (1) For $n = 1$, $\operatorname{tdet} A = a_{11}$ and $A$ is not tropically singular. (2) Let $\rho, \tau \in S_n$ and $u, v \in \mathbb{R}^n$. (i) $w_{A^T}(\sigma) = w_A(\sigma^{-1})$ and $\operatorname{tdet} A^T = \operatorname{tdet} A$. (ii) If $a'_{ij} = a_{\rho(i)\tau(j)}$, then $w_{A'}(\tau^{-1}\sigma\rho) = w_A(\sigma)$ and $\operatorname{tdet} A' = \operatorname{tdet} A$. (iii) If $a''_{ij} = a_{ij} + u_i + v_j$, then $w_{A''}(\sigma) = w_A(\sigma) + \sum_i (u_i + v_i)$, so $A''$ and $A$ have the same minimizing permutations and $\operatorname{tdet} A'' = \operatorname{tdet} A + \sum_i (u_i + v_i)$. (iv) $A$, $A^T$, $A'$, $A''$ are all tropically singular or all not. (3) If $n \ge 2$, then $\operatorname{tdet} A = \min_j (a_{ij} + \operatorname{tdet} A^{(i,j)})$ for every row $i$, and the minimum is attained at $j$ exactly when some minimizing permutation has $\sigma(i) = j$. (4) $\operatorname{tdet} A$ is the minimum of $\sum_{i,j} a_{ij} m_{ij}$ over all doubly stochastic $n \times n$ matrices $M$.
:::

## 직관

사람 $n$명에게 일 $n$개를 하나씩 나누어 맡긴다고 합시다. 사람 $i$가 일 $j$를 하는 비용이 $a_{ij}$이면, 전체 비용을 가장 적게 하는 배정의 비용이 $\operatorname{tdet} A$입니다. 이것을 배정 문제라 합니다.

보통의 행렬식 $\sum_\sigma \operatorname{sgn}(\sigma)\, a_{1\sigma(1)} \cdots a_{n\sigma(n)}$에서 더하기를 최솟값으로, 곱하기를 더하기로 바꾸면 이 식이 됩니다. 부호는 사라집니다. 열대 연산에는 뺄셈이 없으므로 음의 부호를 옮길 자리가 없습니다.

보통의 행렬이 특이하다는 것은 행렬식의 항들이 서로 지워져 $0$이 된다는 것입니다. 열대에서는 지워지는 일이 없습니다. 대신 가장 작은 항이 둘 이상 있는 것을 특이하다고 부릅니다. 이름만 비슷한 것이 아니어서, 특이한 행렬의 행들이 한 초평면 위에 놓인다는 사실도 그대로 옮겨집니다.

## 성질의 증명

:::idea
치환 전체를 다시 번호 매기는 것과, 한 행이 고르는 열에 따라 치환을 나누는 것뿐이다.
:::

:::hint
(3)에서 $\sigma(i) = j$인 치환은 $i$번째 행과 $j$번째 열을 지운 행렬의 치환과 하나씩 짝지어집니다.
:::

:::proof
$S_n$은 유한집합이고([[order-of-symmetric-group|대칭군의 위수]]의 (3)) 항등원이 있으므로 공집합이 아니다. 따라서 최솟값이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)).

**(1)** $S_1$의 원소는 하나이다.

**(2)** 유한집합 위의 합은 전단사로 번호를 바꾸어도 같다([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)). (i) $k = \sigma(i)$로 바꾸면 $w_{A^T}(\sigma) = \sum_i a_{\sigma(i)\,i} = \sum_k a_{k\,\sigma^{-1}(k)}$이다. $\sigma$에 $\sigma^{-1}$을 대응시키는 함수는 $S_n$의 전단사이므로 최솟값이 같다.

(ii) $\sigma' = \tau^{-1}\sigma\rho$이면 $a'_{i\,\sigma'(i)} = a_{\rho(i)\,\sigma(\rho(i))}$이고, $k = \rho(i)$로 바꾸면 합은 $w_A(\sigma)$이다. $\sigma$에 $\tau^{-1}\sigma\rho$를 대응시키는 함수는 $S_n$의 전단사이다.

(iii) $\sum_i v_{\sigma(i)} = \sum_i v_i$이므로 $w_{A''}(\sigma) = w_A(\sigma) + \sum_i u_i + \sum_i v_i$이다. 더한 수가 $\sigma$에 관계없으므로 최소 치환이 같다.

(iv) 세 경우 모두 $S_n$의 전단사가 $A$의 최소 치환을 변형한 행렬의 최소 치환으로 하나씩 보낸다. 따라서 최소 치환의 개수가 같다.

**(3)** 소행렬에서 쓰는, $j$를 건너뛰며 번호를 매기는 함수 $s_j : \{1, \dots, n-1\} \to \{1, \dots, n\}$은 소행렬의 (1)에 의해 $\{1, \dots, n\} - \{j\}$로의 전단사이다. $\sigma(i) = j$인 $\sigma \in S_n$은 $\{1, \dots, n\} - \{i\}$에서 $\{1, \dots, n\} - \{j\}$로의 전단사를 주므로, $s_j(\pi(h)) = \sigma(s_i(h))$인 $\pi \in S_{n-1}$이 정확히 하나 있고 모든 $\pi$가 이렇게 정확히 한 번 나온다. $A^{(i,j)}$의 $(h, \pi(h))$ 성분은 $a_{s_i(h)\,\sigma(s_i(h))}$이므로
$$
w_A(\sigma) = a_{ij} + w_{A^{(i,j)}}(\pi)
$$
이다. 그러므로 $\sigma(i) = j$인 $\sigma$에 대한 $w_A(\sigma)$의 최솟값은 $a_{ij} + \operatorname{tdet} A^{(i,j)}$이다. 모든 $\sigma$는 $\sigma(i)$의 값에 따라 나뉘므로 $j$에 대한 최솟값이 $\operatorname{tdet} A$이다. 이 값이 $j$에서 얻어지는 것은 $\sigma(i) = j$인 $\sigma$ 가운데 $w_A(\sigma) = \operatorname{tdet} A$인 것이 있다는 것이다.

**(4)** [[birkhoff-von-neumann-theorem|버코프–폰 노이만 정리]]의 (4)에서 $w_{j,k} = -a_{jk}$로 두면, 이중확률행렬에 대한 $-\sum_{j,k} a_{jk} m_{jk}$의 최댓값은 $\sigma \in S_n$에 대한 $-\sum_k a_{\sigma(k)\,k} = -w_A(\sigma^{-1})$의 최댓값이다. 이것은 $-\operatorname{tdet} A$이고, 부호를 바꾸면 된다.
:::

## 예시와 반례

:::example[세 사람과 세 가지 일]
$$
A = \begin{pmatrix} 4 & 2 & 8 \\ 3 & 5 & 6 \\ 7 & 1 & 4 \end{pmatrix}
$$
에서 여섯 치환의 합은 $4 + 5 + 4 = 13$, $4 + 6 + 1 = 11$, $2 + 3 + 4 = 9$, $2 + 6 + 7 = 15$, $8 + 3 + 1 = 12$, $8 + 5 + 7 = 20$입니다. 따라서 $\operatorname{tdet} A = 9$이고, 최소 치환은 $1 \to 2$, $2 \to 1$, $3 \to 3$ 하나이므로 열대 특이가 아닙니다. 셋째 행에서 가장 작은 성분은 $1$이지만 가장 싼 배정은 그 성분을 쓰지 않습니다.
:::

:::counterexample[보통의 특이와 열대 특이가 다른 예]
$\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$의 행렬식은 $0$이지만, 두 치환의 합은 $5$와 $4$이므로 열대 특이가 아닙니다. 거꾸로 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$의 행렬식은 $-2$이지만 두 치환의 합이 모두 $5$이므로 열대 특이입니다.
:::

## 확인 질문

:::check[두 행이 같은 $n \times n$ 행렬은 열대 특이인가?]
그렇습니다. $i$번째 행과 $k$번째 행이 같다고 하고 $\sigma$를 최소 치환이라 하면, $\sigma$에서 $i$와 $k$의 상을 맞바꾼 치환도 합이 같습니다. 두 치환은 서로 다르므로 최소 치환이 둘 이상입니다.
:::

:::check[첫째 행의 모든 성분에 $10$을 더하면 열대 행렬식과 최소 치환은 어떻게 되는가?]
(2)의 (iii)에서 $u = (10, 0, \dots, 0)$, $v = 0$으로 둔 것입니다. 열대 행렬식은 $10$만큼 커지고 최소 치환은 그대로입니다. 첫째 사람의 비용이 어느 일이든 똑같이 오르면 배정을 바꿀 까닭이 없습니다.
:::
