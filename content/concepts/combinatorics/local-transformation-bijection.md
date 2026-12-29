---
title: 표와 역평면분할의 전단사
title_en: The Bijection Between Integer Arrays and Reverse Plane Partitions
aliases: [토글로 만드는 전단사, 정수표를 역평면분할로 옮기기, bijection via toggles, local transformations]
kind: theorem
field: combinatorics
msc: ["05A17", "05A19"]
level: undergrad
summary: 모양이 정해진 정수표의 칸을 첫 행부터 차례로 하나씩 더하며 대각선을 토글하면 역평면분할이 하나 나온다. 이렇게 정한 함수가 정수표 전체와 역평면분할 전체 사이의 전단사임을 증명하고, 한 행이나 한 열이면 부분합이 되고 두 행 두 열이면 최대와 최소로 적힌다는 것을 셈한다.
requires: [function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-functions, prime-number, well-ordering-principle, even-and-odd, finite-sums-in-a-ring, integer-partition, young-diagram, plane-partition, toggle-on-diagonals]
proof: full
sources:
  - ref: hopkins-rsk-via-local-transformations
    loc: "1. Introduction, Example 2 (pp. 2–3); 2. The RSK algorithm via toggles, p. 5 의 끝부터 Example 8 까지 (pp. 5–7), Proposition 9 (p. 7), Proposition 10 (pp. 7–8); 4. RSK = RSK: the Greene-Kleitman invariant and the octahedron recurrence, p. 12, Example 20 (p. 13)"
    checked: original
    note: "출처는 이 사상을 'RSK' 라는 이름으로 부르고, 모양이 λ 인 'N-tableau' 에서 역평면분할로 가는 전단사라는 것을 Proposition 10 으로 증명한다. (3)이 그것이다. 출처는 칸을 더하는 차례를 정해 두지 않고, 차례를 바꾸어도 결과가 같다는 것을 Proposition 9 로 보인다. 이 항목은 행을 따라가는 차례 하나로 정의해 그 명제를 쓰지 않는다. (4)는 Example 8 의 첫 줄, (5)는 Example 8 의 2 × 2 모양의 식과 같다. Example 8 에는 훅 모양의 식도 있다. '$3 \\times 3$ 행렬 하나를 끝까지 옮기기'의 행렬과 결과는 출처 Example 2 의 것이고, 거기에서는 반표준 표의 쌍과 겔판트–체틀린 배열을 거쳐 구한다. Example 20 은 같은 행렬에서 단계마다의 값을 3차원 배열로 적는다. '되돌리기'가 하는 일은 Proposition 10 의 증명의 역사상이다. 출처는 4절에서 행렬 위에서는 이 사상이 고전적인 대응과 같다는 것을 다룬다. 이 항목은 그것을 진술하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$와 크기 $|\lambda|$, 길이 $\ell(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 영 그림 $[\lambda]$, 떼어 낼 수 있는 칸 $c$와 $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $\mathbb{Z}_{\ge 0}$, 정수표의 집합 $\operatorname{Arr}(\lambda)$와 역평면분할의 집합 $\operatorname{RPP}(\lambda)$는 [[plane-partition|평면 분할]]의 것이고, $\operatorname{Tog}_{c}$는 [[toggle-on-diagonals|대각선의 토글]]의 것이다. 제한 $f|_X$는 [[adding-or-removing-an-element|원소를 하나 더하거나 빼기]]의 것이다. $\sum_{k=1}^{r}$은 [[finite-sums-in-a-ring|환의 유한 합]]을 $\mathbb{Z}$에서 쓴 것이다.

**칸의 차례.** $\lambda$의 칸 $(i, j)$에 번호 $j + \sum_{s=1}^{i-1} \lambda_s$를 붙인다. 첫째 행의 왼쪽에서 시작해 행을 따라 읽고 행이 끝나면 다음 행으로 가는 차례이다. $N = |\lambda|$라 하고, 번호가 $r$인 칸을 $c_r$로 쓴다($1 \le r \le N$). $0 \le r \le N$이면 $\{c_1, \dots, c_r\}$는 정확히 하나의 분할의 영 그림이고(아래 (1)), 이 분할을 $\lambda^{\le r}$로 쓴다. $\lambda^{\le 0} = \emptyset$이고 $\lambda^{\le N} = \lambda$이다.

**함수 $\Psi_\lambda$.** $T \in \operatorname{Arr}(\lambda)$라 하자. $S_0$은 $\operatorname{RPP}(\emptyset)$의 하나뿐인 원소이고, $1 \le r \le N$이면
$$
S_r = \operatorname{Tog}_{c_r}\bigl(S_{r-1},\ T(c_r)\bigr)
$$
인 역평면분할 $S_r \in \operatorname{RPP}(\lambda^{\le r})$($0 \le r \le N$)를 잡고 $\Psi_\lambda(T) = S_N$으로 둔다. 아래 (1)에 의해 이런 $S_0, \dots, S_N$은 정확히 한 가지로 정해지므로 함수 $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$가 정해진다.

다음이 성립한다.

1. (정의의 확인) 번호를 붙이는 함수는 $[\lambda]$에서 $\{1, \dots, N\}$으로 가는 [[injective-surjective-bijective|전단사]]이다. $0 \le r \le N$이면 $\{c_1, \dots, c_r\}$는 정확히 하나의 분할의 영 그림이고, $r \ge 1$이면 $c_r$은 $\lambda^{\le r}$에서 떼어 낼 수 있는 칸이며 $\lambda^{\le r} - c_r = \lambda^{\le r-1}$이다. 따라서 위의 $S_0, \dots, S_N$은 정확히 한 가지로 정해진다.
2. (마지막 칸) $\lambda \ne \emptyset$이고 $\ell = \ell(\lambda)$이면 $c = (\ell, \lambda_\ell)$은 $\lambda$에서 떼어 낼 수 있는 칸이고, 모든 $T \in \operatorname{Arr}(\lambda)$에 대하여
   $$
   \begin{aligned}
   \Psi_\lambda(T) &= \operatorname{Tog}_{c}\bigl(S', T(c)\bigr), \\
   S' &= \Psi_{\lambda - c}(T|_{[\lambda - c]})
   \end{aligned}
   $$
   이다.
3. (전단사) $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$는 전단사이다.
4. (한 행과 한 열) $n$이 자연수이고 $\lambda = (n)$이면 $\Psi_\lambda(T)(1, j) = \sum_{k=1}^{j} T(1, k)$이다($1 \le j \le n$). $\lambda = (1^n)$이면 $\Psi_\lambda(T)(i, 1) = \sum_{k=1}^{i} T(k, 1)$이다($1 \le i \le n$).
5. (두 행 두 열) $\lambda = (2, 2)$이고 $T$의 첫째 행이 $a, b$, 둘째 행이 $c, d$이면 $\Psi_\lambda(T)$의 첫째 행은 $\min(b, c)$, $a + b$이고 둘째 행은 $a + c$, $a + \max(b, c) + d$이다.

$\max(a, b)$와 $\min(a, b)$는 대각선의 토글의 것이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓰고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Partitions $\lambda$, the size $|\lambda|$ and the length $\ell(\lambda)$ are those of the entry on partitions of integers, and the Young diagram $[\lambda]$, a removable cell $c$ and $\lambda - c$ are those of the entry on Young diagrams. $\mathbb{Z}_{\ge 0}$, the set $\operatorname{Arr}(\lambda)$ of integer arrays and the set $\operatorname{RPP}(\lambda)$ of reverse plane partitions are those of the entry on plane partitions, and $\operatorname{Tog}_{c}$ is that of the entry on toggling along a diagonal. The restriction $f|_X$ is the usual one. $\sum_{k=1}^{r}$ is the finite sum in $\mathbb{Z}$.

**The order of the cells.** Give the cell $(i, j)$ of $\lambda$ the number $j + \sum_{s=1}^{i-1} \lambda_s$. This is the order that starts at the left of the first row, reads along the row, and goes to the next row when a row ends. Let $N = |\lambda|$, and write $c_r$ for the cell with number $r$ ($1 \le r \le N$). For $0 \le r \le N$ the set $\{c_1, \dots, c_r\}$ is the Young diagram of exactly one partition (by (1) below), which is written $\lambda^{\le r}$. We have $\lambda^{\le 0} = \emptyset$ and $\lambda^{\le N} = \lambda$.

**The function $\Psi_\lambda$.** Let $T \in \operatorname{Arr}(\lambda)$. Let $S_0$ be the only element of $\operatorname{RPP}(\emptyset)$, take reverse plane partitions $S_r \in \operatorname{RPP}(\lambda^{\le r})$ ($0 \le r \le N$) with
$$
S_r = \operatorname{Tog}_{c_r}\bigl(S_{r-1},\ T(c_r)\bigr)
$$
for $1 \le r \le N$, and put $\Psi_\lambda(T) = S_N$. By (1) below, such $S_0, \dots, S_N$ are determined in exactly one way, so this defines a function $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$.

The following hold.

1. (The definition makes sense) The numbering is a bijection from $[\lambda]$ to $\{1, \dots, N\}$. For $0 \le r \le N$ the set $\{c_1, \dots, c_r\}$ is the Young diagram of exactly one partition, and for $r \ge 1$ the cell $c_r$ is removable from $\lambda^{\le r}$ and $\lambda^{\le r} - c_r = \lambda^{\le r-1}$. Hence the $S_0, \dots, S_N$ above are determined in exactly one way.
2. (The last cell) If $\lambda \ne \emptyset$ and $\ell = \ell(\lambda)$, then $c = (\ell, \lambda_\ell)$ is a removable cell of $\lambda$, and for all $T \in \operatorname{Arr}(\lambda)$
   $$
   \begin{aligned}
   \Psi_\lambda(T) &= \operatorname{Tog}_{c}\bigl(S', T(c)\bigr), \\
   S' &= \Psi_{\lambda - c}(T|_{[\lambda - c]}).
   \end{aligned}
   $$
3. (Bijection) $\Psi_\lambda : \operatorname{Arr}(\lambda) \to \operatorname{RPP}(\lambda)$ is a bijection.
4. (One row and one column) If $n$ is a natural number and $\lambda = (n)$, then $\Psi_\lambda(T)(1, j) = \sum_{k=1}^{j} T(1, k)$ for $1 \le j \le n$. If $\lambda = (1^n)$, then $\Psi_\lambda(T)(i, 1) = \sum_{k=1}^{i} T(k, 1)$ for $1 \le i \le n$.
5. (Two rows and two columns) If $\lambda = (2, 2)$ and $T$ has first row $a, b$ and second row $c, d$, then $\Psi_\lambda(T)$ has first row $\min(b, c)$, $a + b$ and second row $a + c$, $a + \max(b, c) + d$.

$\max(a, b)$ and $\min(a, b)$ are those of the entry on toggling along a diagonal. For computations and inequalities of integers the proof uses (Z1), the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

정수표에는 아무 조건이 없습니다. 칸마다 $0$ 이상인 정수를 마음대로 적습니다. 역평면분할은 이웃한 칸끼리 부등식으로 얽혀 있습니다. 이 정리는 얽힌 표를 얽히지 않은 표로 풀어 주는 사전입니다.

한 행이면 사전은 익숙한 것입니다. 줄지 않는 열 $s_1 \le s_2 \le \cdots$은 첫 값과 이웃한 차 $s_j - s_{j-1}$로 정해지고, 차에는 $0$ 이상이라는 것 말고 조건이 없습니다. (4)가 말하는 부분합이 이것입니다.

모양이 넓어지면 새 칸의 값은 왼쪽 이웃과 위쪽 이웃 가운데 큰 값에 얼마를 더한 것인지로 적습니다. 여기에 토글을 끼워 넣으면 전단사이면서 대각선의 합도 다루기 쉬운 사상이 됩니다. 칸을 하나 더하는 단계마다 되돌릴 수 있으므로 마지막 칸부터 거꾸로 하나씩 떼면 처음의 정수표가 나옵니다.

## 증명

:::idea
칸을 하나 더하는 단계가 전단사라는 것은 이미 안다. 정수표도 마지막 칸을 뺀 표와 마지막 칸의 값의 순서쌍과 같다. 그래서 칸의 개수에 대한 귀납법으로 전단사를 이어 붙인다.
:::

:::hint
$\{c_1, \dots, c_r\}$는 온전한 행 몇 개와 그다음 행의 앞부분으로 이루어진다. 이것을 분할로 적어 보라.
:::

:::hint
$T$에 $(T|_{[\lambda - c]}, T(c))$를 대응시키는 함수는 어떤 함수인가? (2)의 식을 세 전단사의 합성으로 읽어 보라.
:::

:::proof
**(1)의 증명.** $i$행의 칸 $(i, 1), \dots, (i, \lambda_i)$의 번호는 $\sum_{s=1}^{i-1} \lambda_s + 1$부터 $\sum_{s=1}^{i} \lambda_s$까지의 정수를 한 번씩 지난다. $1 \le i \le \ell(\lambda)$에서 이 구간들은 겹치지 않고 이어져 $\{1, \dots, N\}$을 이루므로 번호를 붙이는 함수는 전단사이다.

$r = 0$이면 집합은 $\emptyset = [\emptyset]$이다. $r \ge 1$이고 $c_r = (i, j)$라 하자. $\{c_1, \dots, c_r\}$는 $1, \dots, i - 1$행의 모든 칸과 $(i, 1), \dots, (i, j)$로 이루어진다. $1 \le j \le \lambda_i$이므로 $(\lambda_1, \dots, \lambda_{i-1}, j)$는 분할이고, 위의 집합은 그 영 그림이다. 영 그림이 분할을 정하므로(영 그림과 켤레 분할의 (2)) 분할은 하나뿐이다. $r = N$이면 집합이 $[\lambda]$이므로 $\lambda^{\le N} = \lambda$이다. $[\lambda^{\le r}] - \{c_r\} = \{c_1, \dots, c_{r-1}\} = [\lambda^{\le r-1}]$이므로 영 그림과 켤레 분할의 (4)에 의해 $c_r$은 $\lambda^{\le r}$에서 떼어 낼 수 있는 칸이고 $\lambda^{\le r} - c_r = \lambda^{\le r-1}$이다.

$\operatorname{RPP}(\emptyset)$은 평면 분할의 (6)에 의해 원소가 하나이다. $S_{r-1} \in \operatorname{RPP}(\lambda^{\le r-1})$이 정해지면 대각선의 토글의 (1)에 의해 $S_r$은 $\operatorname{RPP}(\lambda^{\le r})$의 원소 하나로 정해진다. 따라서 [[mathematical-induction|귀납법]]으로 $S_0, \dots, S_N$은 정확히 한 가지로 정해진다.

**(2)의 증명.** 번호가 $N$인 칸은 마지막 행의 마지막 칸 $(\ell, \lambda_\ell) = c$이고, (1)에 의해 떼어 낼 수 있는 칸이며 $\lambda - c = \lambda^{\le N-1}$이다. $\lambda - c$의 칸에 붙는 번호는 $i \le \ell$인 행에서 앞의 $i - 1$개의 행의 항이 $\lambda$의 것과 같으므로 $\lambda$에서의 번호와 같다. 따라서 $T|_{[\lambda - c]}$에서 $\Psi_{\lambda - c}$를 정하는 역평면분할은 $S_0, \dots, S_{N-1}$이고 $\Psi_{\lambda - c}(T|_{[\lambda - c]}) = S_{N-1}$이다. $S_N$의 정의가 진술의 식이다.

**(3)의 증명.** $N = |\lambda|$에 대한 귀납법을 쓴다. $N = 0$이면 두 집합은 모두 빈 함수 하나로 이루어지고(평면 분할의 (6)) 원소가 하나인 집합 사이의 함수는 전단사이다. $N \ge 1$이고 $|\lambda - c| = N - 1$인 $\lambda - c$에서 성립한다고 하자. $\operatorname{Arr}(\lambda)$는 $[\lambda] = [\lambda - c] \cup \{c\}$에서 $\mathbb{Z}_{\ge 0}$으로의 함수 전체의 집합이다. (2)에 의해 $\Psi_\lambda$는 다음 세 함수를 차례로 이은 것이다.

- $\operatorname{Arr}(\lambda) \to \operatorname{Arr}(\lambda - c) \times \mathbb{Z}_{\ge 0}$, $T$에 $(T|_{[\lambda - c]}, T(c))$를 대응시킨다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)에 의해 전단사이다.
- $\operatorname{Arr}(\lambda - c) \times \mathbb{Z}_{\ge 0} \to \operatorname{RPP}(\lambda - c) \times \mathbb{Z}_{\ge 0}$, $(T', x)$에 $(\Psi_{\lambda - c}(T'), x)$를 대응시킨다. 귀납 가정에 의해 $\Psi_{\lambda - c}$가 전단사이므로 이것도 전단사이다.
- $\operatorname{Tog}_{c} : \operatorname{RPP}(\lambda - c) \times \mathbb{Z}_{\ge 0} \to \operatorname{RPP}(\lambda)$. 대각선의 토글의 (2)에 의해 전단사이다.

[[composition-preserves-injectivity-and-surjectivity|합성과 단사, 전사]]의 3에 의해 $\Psi_\lambda$는 전단사이다.

**(4)의 증명.** $\lambda = (n)$이면 $c_r = (1, r)$이다. $\min(1, r) = 1$이므로 토글할 칸이 없고, 이미 적은 값은 바뀌지 않는다. 새 칸에서는 위쪽 자리가 없으므로 $S_1(1, 1) = T(1, 1)$이고 $r \ge 2$이면 $S_r(1, r) = S_{r-1}(1, r - 1) + T(1, r)$이다. $r$에 대한 귀납법으로 $S_r(1, r) = \sum_{k=1}^{r} T(1, k)$이다. $\lambda = (1^n)$이면 $c_r = (r, 1)$이고 행과 열을 바꾸어 같은 말을 하면 된다.

**(5)의 증명.** 차례는 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$이다. 앞의 세 칸에서는 토글이 없으므로 값이 차례로 $a$, $a + b$, $a + c$이다. $(2, 2)$를 더할 때 $\alpha_1 = a + b$, $\gamma_1 = a + c$, $\beta_1 = a$이고 $\alpha_2 = \gamma_2 = 0$이다. 새 칸의 값은 $\max(a + b, a + c) + d = a + \max(b, c) + d$이고, $(1, 1)$의 값은 $0 + \min(a + b, a + c) - a = \min(b, c)$가 된다.
:::

## 예시와 반례

:::example[모양이 $(3, 2)$인 정수표를 한 칸씩 옮기기]
$T$의 첫째 행이 $1, 0, 2$, 둘째 행이 $2, 1$이라 합시다. 첫째 행을 다 더하면 부분합 $1, 1, 3$입니다. $(2, 1)$을 더하면 그 값은 위쪽 이웃 $1$에 $2$를 더한 $3$입니다. $(2, 2)$에서는 $\alpha_1 = 1$, $\gamma_1 = 3$이므로 새 값이 $3 + 1 = 4$이고, $(1, 1)$의 값 $1$은 $0 + \min(1, 3) - 1 = 0$으로 바뀝니다. 마지막 두 단계의 표는 다음과 같습니다.
$$
\begin{array}{ccc}
1 & 1 & 3 \\
3 & &
\end{array}
\qquad
\begin{array}{ccc}
0 & 1 & 3 \\
3 & 4 &
\end{array}
$$
:::

:::example[$3 \times 3$ 행렬 하나를 끝까지 옮기기]
왼쪽 정수표를 옮기면 오른쪽 역평면분할이 됩니다.
$$
\begin{array}{ccc}
1 & 0 & 2 \\
0 & 2 & 0 \\
1 & 1 & 0
\end{array}
\qquad
\begin{array}{ccc}
1 & 2 & 3 \\
1 & 2 & 3 \\
2 & 4 & 4
\end{array}
$$
오른쪽 표의 크기는 $22$이고 왼쪽 표의 크기는 $7$입니다. 전단사이지만 크기를 지키지는 않습니다.
:::

:::example[되돌리기]
모양이 $(2, 2)$이고 첫째 행이 $1, 3$, 둘째 행이 $2, 5$인 역평면분할에서 정수표를 찾아봅시다. (5)의 식을 $a$, $b$, $c$, $d$에 대하여 풀면 됩니다. $a + b = 3$, $a + c = 2$이고 $\min(b, c) = 1$입니다. 두 식에서 $b = c + 1$이므로 $c = 1$이고 $b = 2$, $a = 1$입니다. $a + \max(b, c) + d = 5$에서 $d = 2$입니다.
:::

:::counterexample[토글을 빼고 칸만 더한 사상과 비교하기]
$(2, 2)$ 모양에서 토글 없이 새 칸의 값만 정하면 결과의 첫째 행은 $a$, $a + b$, 둘째 행은 $a + c$, $a + \max(b, c) + d$입니다. 이 사상도 전단사이지만 $\Psi_\lambda$와 다릅니다. $a = d = 0$, $b = c = 1$이면 $(1, 1)$의 값이 한쪽은 $0$, 다른 쪽은 $1$입니다. 이때 $(1, 1)$과 $(2, 2)$의 합은 토글하지 않으면 $1$, 토글하면 $2$이고, 정수표의 네 값의 합은 $2$입니다.
:::

## 확인 질문

:::check[모양이 $(2, 2)$이고 값이 모두 $1$인 정수표는 어디로 가나요?]
(5)에 $a = b = c = d = 1$을 넣으면 첫째 행이 $1, 2$, 둘째 행이 $2, 3$인 역평면분할입니다.
:::

:::check[$\Psi_\lambda(T)$의 값이 모두 $0$인 $T$는 무엇인가요?]
값이 모두 $0$인 정수표입니다. 영표에서 시작하면 새 칸의 값이 언제나 $0 + 0$이고 토글도 $0 + 0 - 0$이므로 결과가 영표이고, (3)에 의해 $\Psi_\lambda$는 단사이므로 다른 정수표는 영표로 가지 않습니다. $\lambda = \emptyset$이면 하나뿐인 빈 함수가 그 답입니다.
:::
