---
title: 무한 램지 정리
title_en: The Infinite Ramsey Theorem
aliases: [무한집합의 램지 정리, 자연수의 무한 램지 정리, infinite Ramsey theorem, Ramsey's theorem for infinite sets]
kind: theorem
field: combinatorics
msc: ["05D10", "03E05"]
level: undergrad
summary: 자연수의 무한 부분집합 A 에서 원소를 k 개 갖는 부분집합 전부를 유한 개의 색으로 칠하면, 원소를 k 개 갖는 부분집합의 색이 모두 같은 무한 부분집합이 A 안에 있다. 색칠마다 그런 부분집합을 짝짓는 함수가 있다는 꼴로 k 에 대한 귀납을 하고, 다음에 볼 집합을 재귀로 정한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, inverse-function, image-and-preimage, mathematical-induction, finite-set, countably-infinite-set, natural-numbers-are-infinite, prime-number, well-ordering-principle, recursion-theorem, infinite-subsets-of-naturals]
proof: full
sources:
  - ref: gasarch-termination-and-ramsey
    loc: "6절, Theorem 6.3, p.9; 부록 C.3 Proof of the Infinite Ramsey Theorem, Theorem C.8 과 Theorem C.9, p.37–38"
    checked: original
    note: "출처는 자연수의 쌍을 칠하는 경우, 곧 이 항목의 (1)에서 A = ℕ 이고 k = 2 인 경우를 다룬다. Theorem C.8 이 두 색이고, c 가지 색의 Theorem C.9 는 'an easy exercise' 로 남긴다. 증명의 길은 이 항목과 같다. 가장 작은 수 x_i 를 잡고 그것과 이룬 쌍의 색이 무한히 자주 나오는 색인 수들만 남기는 일을 되풀이한 뒤, 무한히 자주 나온 색의 x_i 를 모은다. 이 항목은 k 를 일반으로 하고, 귀납에 쓰려고 A 를 ℕ 의 아무 무한 부분집합으로, 결론을 (2)의 함수 꼴로 적었다. 출처의 Theorem 6.4(p.9–10)는 두 시각의 쌍을 그 사이에 줄어든 변수로 칠하고 이 정리를 써서 끝없이 줄어드는 자연수의 열을 얻어 어긋남을 보인다. 예시 '모두 다른 정수의 열' 이 번호의 쌍을 칠하는 방법이 이것과 같다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.1"
    checked: original
    note: "출처는 모든 무한 수열에 무한 단조 부분수열이 있다는 보조정리를 램지 이론에 드는 정리의 예로 든다. 예시 '모두 다른 정수의 열' 은 항이 모두 다른 정수일 때의 그 사실을 (1)에서 이끌어 낸다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathscr{P}_k(A)$, "색 $j$로 동질", "무한히 많은 자연수"는 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 것이다. 무한집합과 $\{1, \dots, r\}$은 [[finite-set]]의 것이고, $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). $\mathbb{N}$의 무한 부분집합 전체의 집합을 $\mathcal{N}$으로 쓴다. 이 기호는 이 항목에서만 쓴다.

$k$와 $r$이 자연수라 하자. 다음이 성립한다.

1. (무한 램지 정리) $A$가 $\mathbb{N}$의 무한 부분집합이고 $c : \mathscr{P}_k(A) \to \{1, \dots, r\}$이 함수이면, $A$의 무한 부분집합 $B$와 $j \in \{1, \dots, r\}$이 있어 $B$가 $c$에 대하여 색 $j$로 동질이다. 곧 모든 $S \in \mathscr{P}_k(B)$에서 $c(S) = j$이다.
2. (함수 꼴) $A \in \mathcal{N}$이고 $c : \mathscr{P}_k(A) \to \{1, \dots, r\}$인 순서쌍 $(A, c)$ 전체의 집합을 $\mathcal{D}_{k,r}$이라 하자. 함수
   $$
   H : \mathcal{D}_{k,r} \to \mathcal{N} \times \{1, \dots, r\}
   $$
   로서, 모든 $(A, c) \in \mathcal{D}_{k,r}$에 대하여 $H(A, c) = (B, j)$이면 $B \subseteq A$이고 $B$가 $c$에 대하여 색 $j$로 동질인 것이 있다.
3. (가산 무한 집합) $Y$가 [[countably-infinite-set|가산 무한 집합]]이고 $C$가 원소를 $r$개 갖는 집합이며 $c : \mathscr{P}_k(Y) \to C$가 함수이면, $Y$의 무한 부분집합 $B$와 $j \in C$가 있어 $B$가 $c$에 대하여 색 $j$로 동질이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)을 쓴다.
:::

:::english
$\mathscr{P}_k(A)$, "homogeneous with color $j$" and "infinitely many natural numbers" are those of the entry on infinite subsets of the natural numbers and subsets of size k. Infinite sets and $\{1, \dots, r\}$ are those of the entry on finite sets, and $\mathbb{N}$ is the set of positive integers. We write $\mathcal{N}$ for the set of all infinite subsets of $\mathbb{N}$. This symbol is used only in this entry.

Let $k$ and $r$ be natural numbers. The following hold.

1. (The infinite Ramsey theorem) If $A$ is an infinite subset of $\mathbb{N}$ and $c : \mathscr{P}_k(A) \to \{1, \dots, r\}$ is a function, there are an infinite subset $B$ of $A$ and a $j \in \{1, \dots, r\}$ such that $B$ is homogeneous with color $j$ for $c$. That is, $c(S) = j$ for all $S \in \mathscr{P}_k(B)$.
2. (Functional form) Let $\mathcal{D}_{k,r}$ be the set of all ordered pairs $(A, c)$ with $A \in \mathcal{N}$ and $c : \mathscr{P}_k(A) \to \{1, \dots, r\}$. There is a function
   $$
   H : \mathcal{D}_{k,r} \to \mathcal{N} \times \{1, \dots, r\}
   $$
   such that for every $(A, c) \in \mathcal{D}_{k,r}$, if $H(A, c) = (B, j)$, then $B \subseteq A$ and $B$ is homogeneous with color $j$ for $c$.
3. (Countably infinite sets) If $Y$ is a countably infinite set, $C$ a set with $r$ elements and $c : \mathscr{P}_k(Y) \to C$ a function, there are an infinite subset $B$ of $Y$ and a $j \in C$ such that $B$ is homogeneous with color $j$ for $c$.

For the order of the integers the proofs use (Z1) of the entry on prime numbers and (Z5)–(Z7) of the entry on the well-ordering principle.
:::

## 직관

$k = 1$이면 이 정리는 "무한집합을 유한 개의 색으로 칠하면 어떤 색이 무한히 자주 나온다"는 말입니다. $k = 2$이면 자연수를 꼭짓점으로 놓고 두 수를 잇는 선을 모두 색칠하는 상황이 됩니다. 정리는 어떻게 칠하든 끝없이 많은 수를 골라서 그 사이의 선이 모두 한 색이 되게 할 수 있다고 합니다.

$k = 2$일 때의 증명을 따라가 봅시다. 첫 수 $x_1$에서 나가는 선은 무한히 많으므로 그 가운데 어떤 색 $j_1$이 무한히 자주 나옵니다. $x_1$과 색 $j_1$로 이어진 수만 남기고 나머지는 버립니다. 남은 것도 무한집합이니 그 안에서 가장 작은 수 $x_2$를 잡아 같은 일을 합니다. 이렇게 얻은 $x_1, x_2, x_3, \dots$에서는 두 수를 잇는 선의 색이 앞의 수만으로 정해집니다. 이제 수마다 붙은 색 $j_1, j_2, \dots$ 가운데 무한히 자주 나오는 색 하나를 잡고, 그 색이 붙은 수만 모으면 됩니다.

$k = 3$이면 $x_1$을 품는 세 원소의 부분집합의 색은 나머지 두 수의 쌍을 칠한 색으로 볼 수 있습니다. 그래서 "선의 색으로 나누기" 대신 $k = 2$인 정리를 씁니다. 이때 조심할 점이 있습니다. 단계마다 정리가 "있다"고 한 부분집합 가운데 하나를 골라야 하고, 그 단계가 끝없이 많습니다. (2)는 고르는 규칙을 하나의 함수로 미리 정해 둡니다. 그러면 다음에 남길 집합이 지금의 집합에서 식으로 정해지므로 재귀 정리를 쓸 수 있습니다. $k = 1$에서 그 규칙은 "무한히 자주 나오는 색 가운데 번호가 가장 작은 것"입니다.

$\mathbb{N}$의 무한 부분집합과 가산 무한 집합이 아닌 무한집합은 이 항목에서 다루지 않습니다.

## 증명

:::idea
(2)를 $k$에 대한 귀납으로 보인다. $k$에서 얻은 함수 $H$ 하나를 써서, 무한집합 $X$에 "가장 작은 원소를 뺀 뒤 그 원소와 함께 이루는 부분집합의 색이 하나가 되게 줄인 무한집합"을 짝짓는다. 이것을 되풀이해 얻은 가장 작은 원소들 가운데 같은 색이 붙은 것을 모은다.
:::

:::hint
$k = 2$이고 두 색일 때, $x_1, x_2, x_3, \dots$를 "$x_n$보다 뒤의 모든 $x_m$에 대하여 $\{x_n, x_m\}$의 색이 $n$만으로 정해지게" 고르려면, $x_n$을 고른 뒤에 어떤 수들을 버려야 합니까?
:::

:::hint
$x$를 고정하면 원소가 $k + 1$개인 부분집합의 색칠 $c$에서 원소가 $k$개인 부분집합의 색칠을 얻습니다. $S$에 $c(S \cup \{x\})$를 짝지으면 됩니다. 귀납 가정을 이 색칠에 써 보세요.
:::

:::proof
이 증명에서 "앞 항목의 (n)"은 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (n)을 뜻한다. 자연수의 공집합이 아닌 집합 $X$의 가장 작은 원소([[well-ordering-principle|정렬 원리]]의 2)를 $\min X$로 쓴다. 집합마다 하나로 정해진 대상을 짝짓는 것이 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)이다.

**(2)의 증명.** $r$을 고정하고 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다.

*$k = 1$.* $(A, c) \in \mathcal{D}_{1,r}$에 대하여, 앞 항목의 (6)을 $a$를 $c(\{a\})$로 보내는 함수 $A \to \{1, \dots, r\}$에 쓰면 $\{a \in A : c(\{a\}) = j\}$가 무한집합인 $j$가 있다. 그런 $j$ 가운데 가장 작은 것과 이 $j$에 대한 집합 $B = \{a \in A : c(\{a\}) = j\}$로 $H(A, c) = (B, j)$라 정한다. 앞 항목의 (1)의 (i)에 의해 $\mathscr{P}_1(B)$의 원소는 $b \in B$인 $\{b\}$ 꼴이므로 $B$는 색 $j$로 동질이다.

*$k$에서 $k + 1$로.* $k$에 대하여 (2)의 함수가 있다고 하고, 그런 함수 하나를 $H : \mathcal{D}_{k,r} \to \mathcal{N} \times \{1, \dots, r\}$이라 하자. 귀납 단계에서 "있다"고 한 대상을 하나 잡는 곳은 여기뿐이다. 아래에서 $(A, c) \in \mathcal{D}_{k+1,r}$마다 정하는 것은 모두 $(A, c)$와 이 $H$에 의해 하나로 정해진다.

$(A, c) \in \mathcal{D}_{k+1,r}$이라 하고, $A$의 무한 부분집합 전체의 집합을 $\mathcal{N}_A$라 하자. $X \in \mathcal{N}_A$에 대하여 $x = \min X$로 둔다. 앞 항목의 (3)의 (iii)에 의해 $X - \{x\}$는 무한집합이다. $S \in \mathscr{P}_k(X - \{x\})$이면 앞 항목의 (1)의 (iii), (ii)에 의해 $S \cup \{x\} \in \mathscr{P}_{k+1}(A)$이므로
$$
\begin{gathered}
c_X : \mathscr{P}_k(X - \{x\}) \to \{1, \dots, r\}, \\
c_X(S) = c(S \cup \{x\})
\end{gathered}
$$
는 함수이고 $(X - \{x\}, c_X) \in \mathcal{D}_{k,r}$이다.
$$
(X', j_X) = H(X - \{x\}, c_X)
$$
로 둔다. $X'$은 $X - \{x\}$의 무한 부분집합이므로 $X' \in \mathcal{N}_A$이고, $H$의 성질에 의해 다음이 성립한다.
$$
\begin{gathered}
\text{모든 } S \in \mathscr{P}_k(X') \text{에서} \\
c(S \cup \{\min X\}) = j_X
\end{gathered}
$$
이 성질을 $(\ast)$라 하자.

$g(n, X) = X'$으로 정한 $g : \mathbb{N} \times \mathcal{N}_A \to \mathcal{N}_A$는 함수이므로, 재귀 정리에 의해 함수 $\mathbb{N} \to \mathcal{N}_A$, $n$에서의 값을 $X_n$으로 쓰면
$$
X_1 = A, \qquad X_{n+1} = X_n'
$$
인 것이 정확히 하나 있다. 자연수 $n$에 대하여 $x_n = \min X_n$, $j_n = j_{X_n}$으로 둔다.

$X_{n+1} \subseteq X_n - \{x_n\}$이다. $m$에 대한 귀납으로 $n < m$이면 $X_m \subseteq X_{n+1}$이다. $m = n + 1$이면 같은 집합이고, $X_m \subseteq X_{n+1}$이면 $X_{m+1} \subseteq X_m \subseteq X_{n+1}$이다. 따라서 $n < m$이면
$$
x_m \in X_m \subseteq X_{n+1} \subseteq X_n - \{x_n\}
$$
이고, $x_n$은 $X_n$의 가장 작은 원소이므로 $x_n < x_m$이다. 곧 $n$을 $x_n$으로 보내는 함수는 순증가이다.

$n$을 $j_n$으로 보내는 함수 $\mathbb{N} \to \{1, \dots, r\}$에 앞 항목의 (6)을 쓰자. $j_n = j$인 $n$이 무한히 많은 $j$ 가운데 가장 작은 것을 $j$라 하고
$$
\begin{gathered}
M = \{n \in \mathbb{N} : j_n = j\}, \\
B = \{x_n : n \in M\}
\end{gathered}
$$
으로 둔다. $B \subseteq A$이고, $M$이 무한집합이므로 앞 항목의 (4)의 (i)에 의해 $B$도 무한집합이다.

$B$가 색 $j$로 동질임을 보이자. $T \in \mathscr{P}_{k+1}(B)$라 하자. $T$의 가장 작은 원소는 $n \in M$인 $x_n$이다. $T$의 다른 원소는 $m \in M$이고 $x_m > x_n$인 $x_m$이다. $m \le n$이면 $x_m \le x_n$이므로 $m > n$이고, 위에서 본 것처럼 $x_m \in X_{n+1}$이다. 따라서 $S = T - \{x_n\}$은 $X_{n+1} = X_n'$의 부분집합이고, 앞 항목의 (1)의 (iii)에 의해 원소를 $k$개 갖는다. $X = X_n$에 $(\ast)$를 쓰면
$$
c(T) = c(S \cup \{x_n\}) = j_n = j
$$
이다.

$B$와 $j$는 $(A, c)$에 의해 정해졌으므로, $(A, c)$에 $(B, j)$를 짝지으면 $k + 1$에 대한 (2)의 함수를 얻는다. 이것으로 귀납이 끝난다.

**(1)의 증명.** (2)의 함수 하나를 $H$라 하고 $(B, j) = H(A, c)$로 두면 된다.

**(3)의 증명.** 전단사 $e : \mathbb{N} \to Y$와 전단사 $u : C \to \{1, \dots, r\}$을 하나씩 잡는다. 앞 항목의 (1)의 (iv)에 의해 $S \in \mathscr{P}_k(\mathbb{N})$이면 $e(S) \in \mathscr{P}_k(Y)$이므로, $S$를 $u(c(e(S)))$로 보내는 함수 $\mathscr{P}_k(\mathbb{N}) \to \{1, \dots, r\}$이 있다. (1)에 의해 이 함수에 대하여 어떤 색 $i$로 동질인 무한집합 $B_0 \subseteq \mathbb{N}$이 있다. $B = e(B_0)$이라 하고 $u(j) = i$인 $j \in C$를 잡자. $e$는 $B_0$에서 $B$로의 전단사를 주므로 $B$는 무한집합이다. 유한집합이라면 [[finite-set]]의 (F3), (F4)에 의해 $B_0$도 유한집합이기 때문이다. 또 이 전단사에 앞 항목의 (1)의 (iv)를 쓰면 $\mathscr{P}_k(B)$의 원소는 $S \in \mathscr{P}_k(B_0)$인 $e(S)$ 꼴이고, $u(c(e(S))) = i$이므로 $c(e(S)) = j$이다.
:::

## 예시와 반례

:::example[합이 짝수인 쌍과 홀수인 쌍]
$k = 2$, $r = 2$이고 $c(\{a, b\})$를 $a + b$가 짝수이면 $1$, 홀수이면 $2$로 정합시다. 증명의 과정을 $A = \mathbb{N}$에서 따라가 봅니다. $x_1 = 1$이고, $1 + b$가 짝수인 $b \ge 2$도 홀수인 $b \ge 2$도 무한히 많으므로 번호가 작은 색 $j_1 = 1$을 씁니다. 남는 집합은 $X_2 = \{3, 5, 7, \dots\}$입니다. $x_2 = 3$이고, $X_2$의 다른 수와 $3$의 합은 모두 짝수이므로 $j_2 = 1$, $X_3 = \{5, 7, 9, \dots\}$입니다. 이렇게 모든 $n$에서 $x_n = 2n - 1$, $j_n = 1$이 되어 $B$는 홀수 전체의 집합입니다. 짝수 전체의 집합도 색 $1$로 동질인 무한집합이므로, 정리가 말하는 $B$는 하나로 정해지지 않습니다.
:::

:::example[나누는 관계로 칠하기]
$a < b$일 때 $c(\{a, b\})$를 $a \mid b$이면 $1$, 아니면 $2$로 정합시다. $x_1 = 1$은 모든 수를 나누므로 $j_1 = 1$, $X_2 = \{2, 3, 4, \dots\}$입니다. $x_2 = 2$이고 $2$보다 큰 $2$의 배수가 무한히 많으므로 $j_2 = 1$, $X_3 = \{4, 6, 8, \dots\}$입니다. $x_3 = 4$이고 $X_3$에서 $4$보다 큰 $4$의 배수가 무한히 많으므로 $X_4 = \{8, 12, 16, \dots\}$이고 $x_4 = 8$입니다. 증명은 $B = \{1, 2, 4, 8, \dots\}$을 줍니다. 앞의 수가 뒤의 수를 늘 나눕니다.
:::

:::example[모두 다른 정수의 열]
$a_1, a_2, a_3, \dots$이 모두 다른 정수라 합시다. $m < n$일 때 $\{m, n\}$을 $a_m < a_n$이면 색 $1$, $a_m > a_n$이면 색 $2$로 칠하고 $k = 2$인 (1)을 쓰면 한 색으로 동질인 무한집합 $B$가 있습니다. $B$의 번호를 크기순으로 늘어놓으면, 색이 $1$일 때는 그 번호의 항들이 끝없이 커지고 색이 $2$일 때는 끝없이 작아집니다. 항이 모두 자연수이면 색 $2$는 나올 수 없습니다. 그 항들의 집합에 가장 작은 원소가 있어야 하기 때문입니다.
:::

:::counterexample[색을 미리 정해 놓고 찾기]
$k = 2$이고 $c(\{a, b\})$를 $a + b$가 홀수이면 $1$, 짝수이면 $2$로 정하면, 색 $1$로 동질인 집합의 원소는 많아야 둘입니다. 세 수 가운데 둘은 짝홀이 같고 그 합은 짝수이기 때문입니다. 정리는 어떤 색이 나온다고만 말하며, 바라는 색으로 동질인 무한집합이 있다고 말하지 않습니다.
:::

:::counterexample[색이 무한히 많은 색칠]
$\mathscr{P}_2(\mathbb{N})$의 원소마다 그 원소 자신을 색으로 주면 서로 다른 두 쌍의 색이 다릅니다. 원소가 셋 이상인 집합에는 서로 다른 쌍이 둘 이상 있으므로 동질이 아닙니다. 특히 동질인 무한집합이 없습니다. 색이 $r$개라는 가정이 필요합니다.
:::

:::counterexample[모든 크기를 한꺼번에 칠하기]
이번에는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합 $S$ 모두를 두 색으로 칠합시다. $S$의 원소의 개수 $|S|$가 $S$의 원소이면 색 $1$, 아니면 색 $2$입니다. $k$마다 정리를 쓰면 $\mathscr{P}_k(B)$의 색이 모두 같은 무한집합 $B$가 있습니다. 그러나 하나의 무한집합 $B$가 모든 $k$에서 그럴 수는 없습니다. $k \in B$를 하나 잡으면, $B$에는 원소를 $k$개 갖고 $k$를 품는 부분집합도 있고 $k$를 품지 않는 부분집합도 있어서 두 색이 모두 나옵니다. 정리의 $B$는 $k$를 정한 뒤에 정해집니다.
:::

## 확인 질문

:::check[증명에서 $B$를 만들 때 $x_1, x_2, \dots$를 모두 쓰지 않고 $j_n = j$인 것만 모으는 까닭은 무엇입니까?]
$x_1, x_2, \dots$에서 원소가 $k + 1$개인 부분집합의 색은 그 가운데 가장 작은 $x_n$의 $j_n$입니다. $n$이 다르면 $j_n$이 다를 수 있으므로 모두 모으면 색이 섞일 수 있습니다. 예를 들어 $k + 1 = 2$이고 $m < n$인 쌍 $\{m, n\}$을 $m$이 $3$ 이하이면 $1$, 아니면 $2$로 칠하면 $x_n = n$이고 $j_1 = j_2 = j_3 = 1$, 그 뒤로는 $j_n = 2$입니다. 증명은 $j = 2$, $B = \{4, 5, 6, \dots\}$을 줍니다.
:::

:::check[$r = 1$이면 (1)은 무엇을 말합니까? $A$가 유한집합이면 어떻습니까?]
$r = 1$이면 모든 색이 $1$이므로 $B = A$로 충분합니다. $A$가 유한집합이면 무한 부분집합이 없으므로 (1)의 결론은 성립할 수 없습니다. 유한집합에서는 "원소를 정해진 개수만큼 갖는 동질 부분집합"을 물어야 합니다.
:::
