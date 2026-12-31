---
title: 배정 문제의 퍼텐셜
title_en: Potentials for the Assignment Problem
aliases: [배정 문제의 쌍대성, 쌍대 변수, assignment problem duality, optimal assignment potentials]
kind: theorem
field: optimization
msc: ["90C27", "90C46", "15A80"]
level: undergrad
summary: 배정 문제의 가장 작은 비용은 모든 성분 아래에 놓이는 행의 값과 열의 값의 합 가운데 가장 큰 것과 같다. 최단 경로로 그런 값을 만들고, 등호가 되는 자리로 최소 치환 전체를 알아낸다. 비용이 정수이면 값도 정수로 잡힌다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, symmetric-group, finite-sum-of-reals, sum-over-a-finite-set, tropical-semiring, tropical-matrix, tropical-matrix-powers-and-walks, kleene-star-of-a-tropical-matrix, tropical-determinant]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "5절 Solving linear equations using Cramer's rule, Lemma 5.1 뒤의 문단과 Remark 5.2, p.17"
    checked: original
    note: "출처는 열대 행렬식을 계산하는 일이 배정 문제이고, 조합최적화의 알려진 결과로 k × k 행렬에서 O(k³) 번의 연산이면 된다고 적는다. 퍼텐셜에 관한 (1)–(4)와 클레이니 별을 쓰는 증명은 이 사이트에서 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $A = (a_{ij})$는 $n \times n$ 실수 [[matrix|행렬]]이다. $\operatorname{tdet} A$, $w_A(\sigma)$, 최소 치환은 [[tropical-determinant|열대 행렬식]]의 것이다.

**퍼텐셜.** $u, v \in \mathbb{R}^n$이고 모든 $i, j \in \{1, \dots, n\}$에서
$$
u_i + v_j \le a_{ij}
$$
일 때 $(u, v)$를 이 배정 문제의 **퍼텐셜**(potential)이라 한다.

1. (퍼텐셜의 존재) $\sigma$가 $A$의 최소 치환이면, 모든 $i$에서 $u_i + v_{\sigma(i)} = a_{i\,\sigma(i)}$인 퍼텐셜 $(u, v)$가 있다.
2. (쌍대성) 모든 퍼텐셜 $(u, v)$에서 $\sum_{i=1}^{n} (u_i + v_i) \le \operatorname{tdet} A$이고, 등호가 성립하는 퍼텐셜이 있다. 곧
   $$
   \operatorname{tdet} A = \max_{(u, v)} \sum_{i=1}^{n} (u_i + v_i)
   $$
   이다. 최댓값은 모든 퍼텐셜 $(u, v)$에 대한 것이다.
3. (최소 치환의 판정) $(u, v)$가 퍼텐셜이다.
   - (i) $\sum_{i=1}^{n} (u_i + v_i) = \operatorname{tdet} A$이면, $\tau \in S_n$이 최소 치환인 것은 정확히 모든 $i$에서 $u_i + v_{\tau(i)} = a_{i\,\tau(i)}$일 때이다.
   - (ii) 모든 $i$에서 $u_i + v_{\tau(i)} = a_{i\,\tau(i)}$인 $\tau \in S_n$이 있으면 $\tau$는 최소 치환이고 $\sum_{i=1}^{n} (u_i + v_i) = \operatorname{tdet} A$이다.
4. (정수 퍼텐셜) $a_{ij}$가 모두 정수이면 (1)의 $u_i$와 $v_j$를 모두 정수로 잡을 수 있다.
:::

:::english
Let $A$ be a real $n \times n$ matrix. A pair $(u, v)$ of vectors in $\mathbb{R}^n$ with $u_i + v_j \le a_{ij}$ for all $i, j$ is called a **potential** for the assignment problem. (1) If $\sigma$ is a minimizing permutation of $A$, there is a potential $(u, v)$ with $u_i + v_{\sigma(i)} = a_{i\sigma(i)}$ for all $i$. (2) Every potential satisfies $\sum_i (u_i + v_i) \le \operatorname{tdet} A$, and equality holds for some potential; hence $\operatorname{tdet} A$ is the maximum of $\sum_i (u_i + v_i)$ over all potentials. (3) Let $(u, v)$ be a potential. (i) If $\sum_i (u_i + v_i) = \operatorname{tdet} A$, then $\tau \in S_n$ is minimizing if and only if $u_i + v_{\tau(i)} = a_{i\tau(i)}$ for all $i$. (ii) If some $\tau \in S_n$ satisfies $u_i + v_{\tau(i)} = a_{i\tau(i)}$ for all $i$, then $\tau$ is minimizing and $\sum_i (u_i + v_i) = \operatorname{tdet} A$. (4) If all $a_{ij}$ are integers, then $u_i$ and $v_j$ in (1) can be chosen to be integers.
:::

## 직관

어떤 배정이 가장 싸다고 주장하려면 다른 배정 $n! - 1$개와 모두 견주어야 할 것 같습니다. 퍼텐셜은 그 일을 한 번에 끝내는 증명서입니다.

중개인이 사람 $i$에게서 $u_i$를, 일 $j$에서 $v_j$를 받고 배정을 대신 해 준다고 합시다. 어느 짝에서도 직접 하는 비용 $a_{ij}$보다 더 받지 않는다는 조건이 $u_i + v_j \le a_{ij}$입니다. 이때 중개인이 받는 돈의 합은 어떤 배정의 비용도 넘지 못합니다. 그러니 받는 돈의 합이 어떤 배정의 비용과 같아졌다면, 그 배정은 가장 싸고 중개인도 더 받을 수 없습니다. (2)는 이런 때가 언제나 있다는 말입니다.

증명은 최단 경로에서 나옵니다. 이미 가장 싼 배정 $\sigma$에서 사람 $i$가 사람 $j$의 일을 넘겨받을 때 늘어나는 비용을 $i$에서 $j$로 가는 화살표에 적습니다. 여럿이 돌아가며 일을 넘겨받는 것이 순환이고, $\sigma$가 가장 싸므로 어떤 순환도 비용을 줄이지 못합니다. 순환의 무게가 음수가 아니면 최단 경로가 정해지고, 최단 경로의 길이가 퍼텐셜이 됩니다.

## 증명

:::idea
최소 치환 $\sigma$에 대하여 $b_{ij} = a_{i\sigma(j)} - a_{j\sigma(j)}$로 두면 모든 순환의 무게가 $0$ 이상이다. 클레이니 별의 한 열이 $u$가 된다.
:::

:::hint
$B = (b_{ij})$의 순환 $c$를 따라 일을 넘겨받은 새 치환 $\tau$를 만들고 $w_A(\tau) - w_A(\sigma)$를 계산해 보세요.
:::

:::proof
**(1)** $b_{ij} = a_{i\,\sigma(j)} - a_{j\,\sigma(j)}$로 두고 $B = (b_{ij})$를 [[tropical-matrix|열대 행렬]]로 본다. $c$가 길이 $l$인 $B$의 [[tropical-matrix-powers-and-walks|순환]]이라 하자. $\tau(c(h-1)) = \sigma(c(h))$ ($1 \le h \le l$)이고 $c$ 위에 없는 $i$에서 $\tau(i) = \sigma(i)$로 정하면, $\tau$는 $\sigma$와 $c$를 따라 한 칸 옮기는 치환을 합성한 것이므로 $\tau \in S_n$이다. $c(0) = c(l)$이므로 $\sum_{h=1}^{l} a_{c(h)\,\sigma(c(h))} = \sum_{h=1}^{l} a_{c(h-1)\,\sigma(c(h-1))}$이고
$$
\begin{aligned}
|c|_B &= \sum_{h=1}^{l} a_{c(h-1)\,\sigma(c(h))} \\
&\quad - \sum_{h=1}^{l} a_{c(h)\,\sigma(c(h))} \\
&= w_A(\tau) - w_A(\sigma) \ge 0
\end{aligned}
$$
이다. 따라서 [[kleene-star-of-a-tropical-matrix|클레이니 별]] $B^*$가 있고, $B$의 성분이 모두 실수이므로 $B^*$의 성분도 모두 실수이다. $u_i = (B^*)_{i1}$로 두면 클레이니 별의 (2)에 의해 모든 $i$, $k$에서
$$
u_i \le (B^*)_{ik} + (B^*)_{k1} \le b_{ik} + u_k
$$
이다. $k$마다 $v_{\sigma(k)} = a_{k\,\sigma(k)} - u_k$로 두면 $\sigma$가 전단사이므로 $v$가 정해지고, $u_i + v_{\sigma(k)} \le b_{ik} + a_{k\,\sigma(k)} = a_{i\,\sigma(k)}$이다. $\sigma(k)$는 모든 번호를 지나므로 $(u, v)$는 퍼텐셜이고, $u_k + v_{\sigma(k)} = a_{k\,\sigma(k)}$이다.

**(2)** $(u, v)$가 퍼텐셜이고 $\tau \in S_n$이면
$$
\begin{aligned}
\sum_{i=1}^{n} (u_i + v_i) &= \sum_{i=1}^{n} (u_i + v_{\tau(i)}) \\
&\le w_A(\tau)
\end{aligned}
$$
이다. $\tau$가 최소 치환이면 오른쪽은 $\operatorname{tdet} A$이다. (1)의 퍼텐셜에서는 $\tau = \sigma$일 때 등호가 성립한다.

**(3)** 위의 부등식은 $n$개의 부등식 $u_i + v_{\tau(i)} \le a_{i\,\tau(i)}$를 더한 것이므로, 등호는 정확히 $n$개가 모두 등식일 때 성립한다. (i)에서는 왼쪽이 $\operatorname{tdet} A$이므로 등호가 성립하는 것이 $w_A(\tau) = \operatorname{tdet} A$, 곧 $\tau$가 최소 치환이라는 것이다. (ii)에서는 $\sum_i (u_i + v_i) = w_A(\tau) \ge \operatorname{tdet} A$이고 (2)에 의해 반대 부등식도 성립한다.

**(4)** $b_{ij}$가 모두 정수이면 걸음의 무게는 정수이고, $(B^*)_{i1}$은 어떤 걸음의 무게이므로 정수이다(클레이니 별의 (1)). $v_{\sigma(k)} = a_{k\,\sigma(k)} - u_k$도 정수이다.
:::

## 예시와 반례

:::example[퍼텐셜로 가장 싼 배정을 확인하기]
$$
A = \begin{pmatrix} 4 & 2 & 8 \\ 3 & 5 & 6 \\ 7 & 1 & 4 \end{pmatrix}
$$
에 $u = (0, 1, -1)$, $v = (2, 2, 5)$를 잡습니다. $u_i + v_j$의 표는
$$
\begin{pmatrix} 2 & 2 & 5 \\ 3 & 3 & 6 \\ 1 & 1 & 4 \end{pmatrix}
$$
이고 모든 자리에서 $A$의 성분 이하입니다. 합은 $0 + 9 = 9$입니다. 등호가 되는 자리는 $(1,2)$, $(2,1)$, $(2,3)$, $(3,2)$, $(3,3)$이고, 이 자리들만 쓰는 치환은 $1 \to 2$, $2 \to 1$, $3 \to 3$ 하나입니다. (3)에 의해 이것이 하나뿐인 최소 치환이고 $\operatorname{tdet} A = 9$입니다. 여섯 치환을 모두 견주지 않았습니다.
:::

:::counterexample[행마다 가장 작은 성분을 고르면 모자란다]
$u_i$를 $i$번째 행의 최솟값, $v = 0$으로 두면 퍼텐셜이지만 합이 $\operatorname{tdet} A$보다 작을 수 있습니다. $A = \begin{pmatrix} 0 & 1 \\ 0 & 3 \end{pmatrix}$이면 $u = (0, 0)$에서 합은 $0$이고 $\operatorname{tdet} A = \min(3,\ 1) = 1$입니다. $u = (0, 0)$, $v = (0, 1)$로 바꾸면 합이 $1$이 됩니다.
:::

## 확인 질문

:::check[(2)의 최댓값을 주는 퍼텐셜은 하나뿐인가?]
아닙니다. $(u, v)$가 그런 퍼텐셜이면 실수 $t$에 대하여 $u_i$마다 $t$를 더하고 $v_j$마다 $t$를 뺀 것도 그렇습니다. 합 $u_i + v_j$가 하나도 변하지 않기 때문입니다.
:::

:::check[최대 비용의 배정을 구하려면 어떻게 하는가?]
$-A$에 이 정리를 쓰면 됩니다. $-A$의 최소 치환이 $A$에서 비용이 가장 큰 배정이고, $u_i + v_j \ge a_{ij}$인 $(u, v)$에 대한 $\sum_i (u_i + v_i)$의 최솟값이 그 비용입니다.
:::
