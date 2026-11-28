---
title: 연결집합의 사슬
title_en: Chains of Connected Sets
aliases: [사슬로 이어진 연결집합, 연결집합 사슬, chain of connected sets]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 연결 부분집합을 차례로 늘어놓아 이웃한 두 집합이 늘 만나면, 유한 개이든 자연수마다 하나씩이든 그 합집합은 연결이다. 앞에서부터 n 개까지의 합집합을 차례로 키워 가는 귀납으로 증명하고, 임의의 두 점이 이런 사슬로 이어지는 공간은 연결이라는 판정을 얻는다.
requires: [set, subset, set-operations, family-of-sets, finite-set, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, real-order-axioms, interval, cartesian-product, topological-space, max-metric-and-product-topology, connected-space, union-of-connected-sets, connected-subsets-of-reals, product-of-connected-spaces, connected-component]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "연습문제 2.11 (content/exercises.tex:89); Connectedness 절의 Theorem unions-connected (content/connectedness.tex:59–65)"
    checked: original
    note: "(3)은 출처 연습문제 2.11(자연수 n 마다 연결 부분공간 A_n 이 있고 모든 n 에서 A_n ∩ A_{n+1} ≠ ∅ 이면 ⋃ A_n 은 연결임을 보이라)이고, 출처는 증명을 적지 않는다. 이 항목의 증명은 앞의 n 개의 합집합이 연결임을 귀납으로 보인 뒤, 그것들이 모두 A_1 의 한 점을 품으므로 출처 Theorem unions-connected(59–65: 공통점이 있는 연결집합들의 합집합은 연결)를 쓴다. 출처의 연습문제는 첨수 붙은 족 {A_n}_{n∈ℕ} 으로 적고, 이 항목은 위상수학 입문의 family-of-sets 의 식으로 정한 집합족으로 쓴다."
  - ref: lebl-basic-analysis
    loc: "7.2.4절 연습문제 7.2.10 (p.272)"
    checked: original
    note: "출처 연습문제 7.2.10(자연수 i 마다 연결 부분집합 S_i 가 있고 모든 S_i 에 속하는 점 x 가 있으면 합집합이 연결임을 보이라)은 (3)의 증명의 마지막 단계에서 모든 B_n 이 A_1 의 한 점을 품는다는 것으로 쓰는 사실과 같은 꼴이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
연결 부분집합은 [[connected-space|연결공간]]의 것이고, 집합족과 그 합집합, 식으로 정한 집합족은 [[family-of-sets]]의 것이다. 정수 $m \ge 0$에 대한 $\{1, \dots, m\}$은 [[finite-set]]의 것이고, $\mathbb{N} = \{1, 2, 3, \dots\}$이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**사슬.** $T$가 $\mathbb{N}$이거나 어떤 자연수 $m$에 대한 $\{1, \dots, m\}$이고, $T$의 원소 $k$마다 $X$의 부분집합 $A_k$가 정해져 있다고 하자(여기서 "정해져 있다"는 [[family-of-sets]]의 식으로 정한 집합족에서와 같은 뜻이다). $n \in T$마다
$$
B_n = \bigcup \{A_k : k \in \{1, \dots, n\}\}
$$
로 둔다. 모든 $A_k$가 $X$의 연결 부분집합이고, $k$와 $k + 1$이 둘 다 $T$의 원소일 때마다 $A_k \cap A_{k+1} \ne \emptyset$이면, $A_k$들이 **연결집합의 사슬**(chain of connected sets)을 이룬다고 한다.

다음이 성립한다.

1. (앞부분의 합집합) 위의 $T$, $A_k$, $B_n$에 대하여 다음이 성립한다.
   - (i) $1 \in T$이고 $B_1 = A_1$이다.
   - (ii) $n$과 $n + 1$이 $T$의 원소이면 $B_{n+1} = B_n \cup A_{n+1}$이다.
   - (iii) $n \in T$이고 $k$가 $1 \le k \le n$인 정수이면 $k \in T$이고 $A_k \subseteq B_n$이다.
   - (iv) $\bigcup \{B_n : n \in T\} = \bigcup \{A_n : n \in T\}$이다. 특히 $T = \{1, \dots, m\}$이면 $B_m = \bigcup \{A_k : k \in T\}$이다.
2. (유한 사슬) $T = \{1, \dots, m\}$이고 $A_k$들이 연결집합의 사슬을 이루면 $\bigcup \{A_k : k \in \{1, \dots, m\}\}$은 $X$의 연결 부분집합이다.
3. (자연수마다 하나씩인 사슬) $T = \mathbb{N}$이고 $A_k$들이 연결집합의 사슬을 이루면 $\bigcup \{A_n : n \in \mathbb{N}\}$은 $X$의 연결 부분집합이다.
4. (사슬로 이어지는 두 점) $X$의 모든 점 $x$, $y$에 대하여, 어떤 자연수 $m$과 $\{1, \dots, m\}$ 위의 연결집합의 사슬 $A_1, \dots, A_m$으로서 $x \in A_1$이고 $y \in A_m$인 것이 있으면 $X$는 연결공간이다.
:::

:::english
Connected subsets are as in the entry on connected spaces, and families of sets with their unions and families defined by a formula are as in the entry on families of sets. For an integer $m \ge 0$, $\{1, \dots, m\}$ is as in the entry on finite sets, and $\mathbb{N} = \{1, 2, 3, \dots\}$. Below, $(X, \mathcal{T})$ is a topological space.

**Chains.** Let $T$ be $\mathbb{N}$ or $\{1, \dots, m\}$ for some natural number $m$, and suppose that for each element $k$ of $T$ a subset $A_k$ of $X$ is determined (in the same sense as in families defined by a formula in the entry on families of sets). For each $n \in T$ put
$$
B_n = \bigcup \{A_k : k \in \{1, \dots, n\}\}.
$$
If every $A_k$ is a connected subset of $X$ and $A_k \cap A_{k+1} \ne \emptyset$ whenever $k$ and $k + 1$ are both elements of $T$, we say that the sets $A_k$ form a **chain of connected sets**.

The following hold.

1. (Unions of initial parts) For $T$, $A_k$ and $B_n$ as above:
   - (i) $1 \in T$ and $B_1 = A_1$.
   - (ii) If $n$ and $n + 1$ are elements of $T$, then $B_{n+1} = B_n \cup A_{n+1}$.
   - (iii) If $n \in T$ and $k$ is an integer with $1 \le k \le n$, then $k \in T$ and $A_k \subseteq B_n$.
   - (iv) $\bigcup \{B_n : n \in T\} = \bigcup \{A_n : n \in T\}$. In particular, if $T = \{1, \dots, m\}$, then $B_m = \bigcup \{A_k : k \in T\}$.
2. (Finite chains) If $T = \{1, \dots, m\}$ and the sets $A_k$ form a chain of connected sets, then $\bigcup \{A_k : k \in \{1, \dots, m\}\}$ is a connected subset of $X$.
3. (Chains indexed by the natural numbers) If $T = \mathbb{N}$ and the sets $A_k$ form a chain of connected sets, then $\bigcup \{A_n : n \in \mathbb{N}\}$ is a connected subset of $X$.
4. (Points joined by chains) If for all points $x$, $y$ of $X$ there are a natural number $m$ and a chain of connected sets $A_1, \dots, A_m$ on $\{1, \dots, m\}$ with $x \in A_1$ and $y \in A_m$, then $X$ is a connected space.
:::

## 직관

[[union-of-connected-sets|연결집합의 합집합]]은 연결집합들이 모두 한 점을 함께 품는 경우와 두 연결집합이 만나는 경우에 합집합이 연결임을 보였습니다. 사슬은 그 사이의 경우로, 이웃한 두 집합이 만나기만 하면 되고 멀리 떨어진 둘은 만나지 않아도 됩니다. 비유하자면 손을 잡고 한 줄로 선 사람들입니다. 모두가 한 사람의 손을 잡지 않아도, 옆 사람끼리만 손을 잡으면 줄 전체가 이어집니다. "옆 사람과 손을 잡는다"가 $A_k \cap A_{k+1} \ne \emptyset$에, "줄 전체가 이어진다"가 합집합이 연결이라는 것에 맞습니다.

증명은 줄을 앞에서부터 한 사람씩 늘려 가는 것입니다. 앞의 $n$개의 합집합 $B_n$이 연결이면, 다음 집합 $A_{n+1}$은 $A_n$과 만나므로 $B_n$과도 만나고, 둘을 합친 $B_{n+1}$도 연결입니다. 자연수마다 하나씩인 사슬에서는 $B_1 \subseteq B_2 \subseteq \cdots$가 모두 $A_1$의 점을 품으므로 공통점이 있는 연결집합의 합집합이 됩니다.

## 증명

:::idea
앞부분의 합집합 $B_n$이 연결임을 귀납으로 보인다. 귀납 단계는 만나는 두 연결집합의 합집합이다. 자연수마다 하나씩인 경우에는 $B_n$들이 $A_1$의 한 점을 함께 품는다.
:::

:::hint
$B_{n+1} = B_n \cup A_{n+1}$이고 $A_n \subseteq B_n$입니다. $B_n \cap A_{n+1}$이 공집합이 아닌 까닭을 찾으세요.
:::

:::hint
(3)에서 $A_1 \cap A_2 \ne \emptyset$이므로 $A_1$에 점 $p$가 있습니다. $p$는 어느 $B_n$에 속합니까?
:::

:::proof
아래에서 "합집합 (1)"처럼 쓴 것은 [[union-of-connected-sets]]의 번호이고, "집합족 (1)"처럼 쓴 것은 [[family-of-sets]]의 번호이다. 정수의 순서에 관한 (Z1)은 [[prime-number]]의 것이고 (Z5)–(Z7), (L3)은 [[well-ordering-principle]]의 것이다. $T$의 원소는 모두 자연수이므로 (Z1)에 의해 $1$ 이상이다.

**(1).** (i) $T = \mathbb{N}$이면 $1 \in T$이고, $T = \{1, \dots, m\}$이면 $m \ge 1$이므로 $1 \in T$이다. [[finite-set]]의 (F1)에 의해 $\{1, \dots, 1\} = \{1, \dots, 0\} \cup \{1\} = \{1\}$이므로 $\{A_k : k \in \{1\}\} = \{A_1\}$이고, 집합족 (3)에 의해 $B_1 = \bigcup \{A_1\} = A_1$이다.

(iii) $n \in T$이고 $1 \le k \le n$이라 하자. $T = \mathbb{N}$이면 $k \in \mathbb{N}$이다. $T = \{1, \dots, m\}$이면 $n \le m$이므로 (Z6)에 의해 $k \le m$이고 $k \in T$이다. $k \in \{1, \dots, n\}$이므로 $A_k$는 $B_n$을 정하는 집합족의 원소이고, 집합족 (1)에 의해 $A_k \subseteq B_n$이다.

(ii) [[finite-set]]의 (F1)에 의해 $\{1, \dots, n + 1\} = \{1, \dots, n\} \cup \{n + 1\}$이다. 따라서 집합 $D$가 $\{A_k : k \in \{1, \dots, n + 1\}\}$의 원소인 것은 정확히 $D = A_k$인 $k \in \{1, \dots, n\}$이 있거나 $D = A_{n+1}$일 때이고, 이 집합족은 $\{A_k : k \in \{1, \dots, n\}\} \cup \{A_{n+1}\}$과 같다. 집합족 (7)과 (3)에 의해 $B_{n+1} = B_n \cup \bigcup \{A_{n+1}\} = B_n \cup A_{n+1}$이다.

(iv) $x \in \bigcup \{B_n : n \in T\}$이면 집합족 (9)에 의해 $x \in B_n$인 $n \in T$가 있고, 다시 집합족 (9)에 의해 $x \in A_k$인 $k \in \{1, \dots, n\}$이 있다. (iii)에 의해 $k \in T$이므로 $x \in \bigcup \{A_n : n \in T\}$이다. 거꾸로 $x \in A_n$인 $n \in T$가 있으면 $1 \le n \le n$이므로 (iii)에 의해 $A_n \subseteq B_n$이고, $x \in \bigcup \{B_n : n \in T\}$이다. 둘째 문장. $T = \{1, \dots, m\}$이면 $\{1, \dots, m\} = T$이므로 $B_m$의 정의가 바로 그 등식이다.

**귀납.** (2)와 (3)에서 다음을 먼저 보인다. $A_k$들이 연결집합의 사슬을 이루면, 모든 자연수 $n$에 대하여 "$n \in T$이면 $B_n$은 $X$의 연결 부분집합이다"($S_n$이라 한다)가 성립한다. [[mathematical-induction]]으로 보인다.

기초 단계. (1)의 (i)에 의해 $B_1 = A_1$이고 $A_1$은 연결 부분집합이다.

귀납 단계. $S_n$을 가정하고 $n + 1 \in T$라 하자. $n \ge 1$이고 $n \le n + 1$이므로((L3)) (1)의 (iii)에 의해 $n \in T$이고, $S_n$에 의해 $B_n$은 연결 부분집합이다. $n$과 $n + 1$이 $T$의 원소이므로 사슬의 조건에 의해 $A_n \cap A_{n+1} \ne \emptyset$이고, (1)의 (iii)에 의해 $A_n \subseteq B_n$이므로 $B_n \cap A_{n+1} \ne \emptyset$이다. $A_{n+1}$은 연결 부분집합이므로 합집합 (2)에 의해 $B_n \cup A_{n+1}$은 연결 부분집합이고, (1)의 (ii)에 의해 그것이 $B_{n+1}$이다. 따라서 $S_{n+1}$이 성립한다.

**(2).** $m \in T$이므로 귀납에 의해 $B_m$은 연결 부분집합이고, (1)의 (iv)에 의해 $B_m = \bigcup \{A_k : k \in \{1, \dots, m\}\}$이다.

**(3).** 귀납에 의해 모든 $n \in \mathbb{N}$에서 $B_n$은 연결 부분집합이다. $1$과 $2$가 $T$의 원소이므로 $A_1 \cap A_2 \ne \emptyset$이고, $p \in A_1$인 점 $p$가 있다. 모든 $n \in \mathbb{N}$에서 $1 \le n$이므로 (1)의 (iii)에 의해 $p \in A_1 \subseteq B_n$이다. 식으로 정한 집합족 $\{B_n : n \in \mathbb{N}\}$의 원소는 모두 연결 부분집합이고 모두 $p$를 원소로 가지므로, 합집합 (1)에 의해 그 합집합은 연결 부분집합이다. (1)의 (iv)에 의해 그것은 $\bigcup \{A_n : n \in \mathbb{N}\}$이다.

**(4).** $x$, $y \in X$라 하자. 가정의 사슬 $A_1, \dots, A_m$에 대하여 (2)에 의해 $W = \bigcup \{A_k : k \in \{1, \dots, m\}\}$은 연결 부분집합이고, 집합족 (1)에 의해 $x \in A_1 \subseteq W$, $y \in A_m \subseteq W$이다. [[connected-component]]의 (3)에 의해 $x$를 포함하는 성분과 $y$를 포함하는 성분은 같다. $X = \emptyset$이면 연결공간의 정의에 의해 연결이다. $X \ne \emptyset$이면 점 $x_0$을 잡고 그 성분을 $C$라 하자. 모든 $y \in X$에서 $y$의 성분이 $C$이므로 [[connected-component]]의 (1)에 의해 $y \in C$이고, $C = X$이다. [[connected-component]]의 (7)에 의해 $X$는 연결공간이다.
:::

## 예시와 반례

:::example[대각선을 따라 이어진 정사각형들]
$\mathbb{R} \times \mathbb{R}$에서 자연수 $n$마다 $A_n = [n - 1, n] \times [n - 1, n]$으로 둡니다. [[product-of-connected-spaces]]의 (3)에 의해 닫힌구간의 곱 $A_n$은 연결입니다. $(n, n)$은 $A_n$과 $A_{n+1}$에 모두 속하므로 이웃한 둘은 만나고, (3)에 의해 $\bigcup \{A_n : n \in \mathbb{N}\}$은 연결입니다. 한편 $A_1 \cap A_3$은 첫 좌표가 $[0, 1]$과 $[2, 3]$에 함께 들어야 하므로 공집합이어서, 모든 $A_n$에 공통인 점은 없습니다. [[union-of-connected-sets]]의 (1)만으로는 이 합집합이 연결임을 얻을 수 없습니다.
:::

:::counterexample[한 고리가 끊긴 사슬]
사슬의 조건은 이웃한 모든 쌍에서 필요합니다. $\mathbb{R}$에서 $A_1 = \{0\}$이고 $n \ge 2$이면 $A_n = \{1\}$로 둡니다. 각 $A_n$은 한 점 집합이라 연결이고, $n \ge 2$이면 $A_n \cap A_{n+1} = \{1\} \ne \emptyset$입니다. 그러나 $A_1 \cap A_2 = \emptyset$이고, 합집합 $\{0, 1\}$은 [[union-of-connected-sets]]의 (4)의 (i)에 의해 연결이 아닙니다.
:::

## 확인 질문

:::check[자연수 $n$마다 $A_n = (n - 1, n)$이면 $\bigcup \{A_n : n \in \mathbb{N}\}$은 연결인가?]
연결이 아닙니다. 이웃한 두 열린구간 $(n - 1, n)$과 $(n, n + 1)$은 만나지 않으므로 (3)을 쓸 수 없습니다. 실제로 합집합 $S$는 $1/2 \in A_1$과 $3/2 \in A_2$를 갖지만, 그 사이의 $1$은 어느 $A_n$에도 들지 않습니다($n - 1 < 1 < n$인 정수 $n$이 없습니다). [[connected-subsets-of-reals]]의 (1)에 의해 $S$는 연결이 아닙니다.
:::

:::check[(3)의 조건 $A_n \cap A_{n+1} \ne \emptyset$을 "모든 $n$에서 $A_n \cap A_{n+2} \ne \emptyset$"으로 바꾸어도 합집합이 연결인가?]
그렇다고 할 수 없습니다. $\mathbb{R}$에서 $n$이 홀수이면 $A_n = \{0\}$, 짝수이면 $A_n = \{1\}$로 두면, [[even-and-odd|짝수와 홀수]]에 의해 모든 자연수는 짝수이거나 홀수이고, $n = 2a + 1$이면 $n + 2 = 2(a + 1) + 1$, $n = 2a$이면 $n + 2 = 2(a + 1)$이므로 $n + 2$는 $n$과 홀짝이 같습니다. 그래서 $A_{n+2} = A_n$이고 $A_n \cap A_{n+2} = A_n \ne \emptyset$입니다. 그러나 합집합 $\{0, 1\}$은 [[union-of-connected-sets]]의 (4)의 (i)에 의해 연결이 아닙니다. 건너뛰어 만나는 것으로는 홀수 번째와 짝수 번째가 이어지지 않습니다.
:::
