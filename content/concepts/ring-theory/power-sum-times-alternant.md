---
title: 멱합과 교대다항식의 곱
title_en: Multiplying an Alternant by a Power Sum
aliases: [교대다항식에 멱합 곱하기, 지수 하나 옮기기, power sum times alternant, product of a power sum and an alternant]
kind: lemma
field: ring-theory
msc: ["05E05", "13", "15A15"]
level: undergrad
summary: 교대다항식 𝐚_M 에 부정원의 r제곱의 합을 곱하면, M 의 원소 하나를 r 만큼 크게 한 집합들의 교대다항식에 부호를 붙여 더한 것이 된다. 옮긴 자리에 이미 원소가 있으면 그 항은 없고, 부호는 뛰어넘은 원소의 개수로 정해진다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, mathematical-induction, increasing-listing-of-finite-set, ring, ring-homomorphism, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, finite-products-in-a-commutative-ring, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, polynomial-ring-in-several-variables, separating-one-indeterminate, alternant-polynomials, power-sums-and-permutation-characters]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14절의 Theorem 4.46 앞의 멱합의 정의, p. 60; 4.15 The Frobenius character formula, Theorem 4.47, p. 61"
    checked: original
    note: "출처는 멱합 H_m(x) = Σ x_i^m 을 정하고, 대칭군의 기약 지표의 값이 차의 곱 ∏_{i<j}(x_i − x_j) 에 멱합들을 곱한 다항식의 계수라고 적는다. 이 항목은 그런 곱에서 멱합 하나를 곱하는 걸음을 교대다항식으로 적은 것이다. 출처의 Theorem 4.47 은 계수를 하나씩 뽑는 꼴이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.6. Bialternants, Littlewood-Richardson: Stembridge's concise proof, Definition 2.6.2, p. 67, Example 2.6.3, p. 68; 5.4. The Hopf algebra NSym dual to QSym, Exercise 5.4.12 (g), p. 161"
    checked: original
    note: "증명이 쓰는 행렬식 D(l_1, …, l_N) 은 출처가 0 이상인 정수의 아무 열 α 에서 정한 a_α 와 견줄 수 있다. 출처는 부정원을 행에 놓는다. 같은 지수가 있으면 0 이고 지수의 자리를 바꾸면 부호가 붙는다는 것을 Example 2.6.3 이 보인다. 증명의 둘째 걸음이 쓰는 것과 같다. Exercise 5.4.12 (g)는 멱합 p_n 이 훅 모양 (n − i, 1^i)의 슈어 함수에 (−1)^i 를 붙여 더한 것이라는 문제이다. 부정원을 n개 이상으로 두고 차의 곱을 곱하면 (1)에서 M 이 0 부터 이어진 수들인 경우이고, '구슬 셋을 세 칸씩 옮기기'가 그 n = 3 이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "4. Interpretation of Alternants with Labeled Abaci, pp. 4–5; 6. Pieri's rule, Theorem 6.1 의 증명, pp. 6–7"
    checked: original
    note: "출처는 행렬식 a_{λ+δ} 의 항을 번호가 붙은 구슬이 놓인 주판으로 읽고, 완전대칭다항식을 곱하는 것을 구슬을 옮기는 것으로 읽어 부딪히는 경우를 서로 지운다. 이 항목의 직관이 구슬을 옮기는 것으로 말하는 것과 같은 발상이다. 출처는 구슬 여러 개를 옮기고, 이 항목의 멱합은 구슬 하나만 옮긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$을 $1$ 이상인 정수, $P_N = \mathbb{Z}[X_1, \dots, X_N]$이라 하고, $M$을 $0$ 이상인 정수 $N$개의 집합이라 하자. $\mathbf{a}_M \in P_N$은 [[alternant-polynomials|교대다항식]]의 것이다. $r \ge 1$인 정수에 대하여
$$
\mathsf{p}_r = \sum_{k=1}^{N} X_k^{\,r} \in P_N
$$
은 [[power-sums-and-permutation-characters|멱합과 순열 표현의 지표]]의 $r$째 멱합이다. $|\ |$는 유한집합의 원소의 개수이고, $\sum_{m \in E}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$E = \{m \in M : m + r \notin M\}$이라 하고, $m \in E$마다
$$
\begin{aligned}
M_m &= (M - \{m\}) \cup \{m + r\}, \\
q_m &= |\{x \in M : m < x < m + r\}|
\end{aligned}
$$
로 둔다. $M_m$은 $0$ 이상인 정수 $N$개의 집합이다.

1. (곱) 다음이 성립한다.
   $$
   \mathsf{p}_r\,\mathbf{a}_M = \sum_{m \in E} (-1)^{q_m}\, \mathbf{a}_{M_m}
   $$
2. (계수) $E$는 공집합이 아니고, $m, m' \in E$이고 $m \ne m'$이면 $M_m \ne M_{m'}$이다. $M'$이 원소가 $m'_1 < \cdots < m'_N$인, $0$ 이상인 정수 $N$개의 집합이라 하자. $\mathsf{p}_r\,\mathbf{a}_M$에서 $X_1^{\,m'_N} X_2^{\,m'_{N-1}} \cdots X_N^{\,m'_1}$의 계수는, $M' = M_m$인 $m \in E$가 있으면 $(-1)^{q_m}$이고 없으면 $0$이다.
3. ($N = 1$이거나 $r = 1$일 때) $N = 1$이고 $M = \{m\}$이면 (1)은 $X_1^{\,r} X_1^{\,m} = X_1^{\,m+r}$이다. $r = 1$이면 모든 $m \in E$에서 $q_m = 0$이고, $(X_1 + \cdots + X_N)\,\mathbf{a}_M = \sum_{m \in E} \mathbf{a}_{M_m}$이다.
:::

:::english
Let $N \ge 1$ be an integer, let $P_N = \mathbb{Z}[X_1, \dots, X_N]$, and let $M$ be a set of $N$ nonnegative integers. The polynomial $\mathbf{a}_M \in P_N$ is the alternant of $M$. For an integer $r \ge 1$,
$$
\mathsf{p}_r = \sum_{k=1}^{N} X_k^{\,r} \in P_N
$$
is the $r$th power sum of the entry on power sums and characters of permutation representations. Here $|\ |$ denotes the number of elements of a finite set, and $\sum_{m \in E}$ is the sum over a finite set.

Let $E = \{m \in M : m + r \notin M\}$, and for each $m \in E$ put
$$
\begin{aligned}
M_m &= (M - \{m\}) \cup \{m + r\}, \\
q_m &= |\{x \in M : m < x < m + r\}|.
\end{aligned}
$$
Each $M_m$ is a set of $N$ nonnegative integers.

1. (Product) The following holds.
   $$
   \mathsf{p}_r\,\mathbf{a}_M = \sum_{m \in E} (-1)^{q_m}\, \mathbf{a}_{M_m}
   $$
2. (Coefficients) The set $E$ is not empty, and if $m, m' \in E$ and $m \ne m'$, then $M_m \ne M_{m'}$. Let $M'$ be a set of $N$ nonnegative integers with elements $m'_1 < \cdots < m'_N$. The coefficient of $X_1^{\,m'_N} X_2^{\,m'_{N-1}} \cdots X_N^{\,m'_1}$ in $\mathsf{p}_r\,\mathbf{a}_M$ is $(-1)^{q_m}$ if $M' = M_m$ for some $m \in E$, and $0$ if there is no such $m$.
3. (The cases $N = 1$ and $r = 1$) If $N = 1$ and $M = \{m\}$, then (1) reads $X_1^{\,r} X_1^{\,m} = X_1^{\,m+r}$. If $r = 1$, then $q_m = 0$ for all $m \in E$, and $(X_1 + \cdots + X_N)\,\mathbf{a}_M = \sum_{m \in E} \mathbf{a}_{M_m}$.
:::

## 직관

$M$의 원소를 $0, 1, 2, \dots$로 번호가 붙은 칸에 놓인 구슬 $N$개로 생각해 봅시다. 교대다항식에 $\mathsf{p}_r$를 곱하는 것은 구슬 하나를 골라 $r$칸 앞으로 옮기는 모든 방법을 더하는 것입니다. 옮길 칸에 이미 구슬이 있으면 그 방법은 버립니다. 옮길 때 뛰어넘은 구슬이 짝수 개이면 더하고 홀수 개이면 뺍니다.

왜 구슬 하나만 움직일까요? $\mathsf{p}_r$는 부정원 하나의 $r$제곱을 더한 것이므로, 곱해지는 단항식마다 부정원 하나의 지수만 $r$ 커집니다. 부정원과 지수는 행렬식 안에서 짝지어 있으므로, 부정원에 걸쳐 더한 것을 지수에 걸쳐 더한 것으로 바꾸어 셀 수 있습니다.

칸이 겹치면 행렬에 같은 두 행이 생겨 행렬식이 $0$입니다. 부호는 지수를 다시 크기순으로 놓으려고 행을 맞바꾼 횟수에서 나옵니다. 뛰어넘은 구슬 하나마다 한 번씩 맞바꿉니다.

## 증명

:::idea
행렬에서 $i$번째 행의 지수만 $r$ 크게 한 행렬식을 모든 $i$에 걸쳐 더하면 $\mathsf{p}_r\mathbf{a}_M$이 된다. 이것은 첫째 열로 전개하여 $N$에 대한 귀납으로 보인다. 그다음 각 행렬식을 행의 맞바꿈으로 교대다항식으로 고친다.
:::

:::hint
$i$번째 행의 지수를 크게 한 행렬식을 첫째 열로 전개하면, $i$번째 항에서는 $X_N^{\,r}$이 밖으로 나오고 다른 항에서는 소행렬식의 지수 하나가 커진다.
:::

:::proof
$0$ 이상인 정수의 길이 $N$인 열 $l_1, \dots, l_N$(서로 같은 것이 있어도 되고 순서도 아무래도 좋다)에 대하여, $(i, c)$ 성분이 $X_{N+1-c}^{\,l_i}$인 $P_N$ 위의 $N \times N$ 행렬의 행렬식을 $D(l_1, \dots, l_N)$으로 쓴다. $l_1 < \cdots < l_N$이면 $D(l_1, \dots, l_N) = \mathbf{a}_{\{l_1, \dots, l_N\}}$이다. 열 $l$의 $i$번째 항만 $l_i + r$로 바꾼 열을 $l^{[i]}$로 쓴다.

**첫째 걸음.** 모든 $l = (l_1, \dots, l_N)$에 대하여
$$
\sum_{i=1}^{N} D(l^{[i]}) = \mathsf{p}_r\,D(l)
$$
임을 $N$에 대한 귀납으로 보인다. $N = 1$이면 두 쪽은 $X_1^{\,l_1 + r}$이다.

$N \ge 2$라 하자. $l$에서 $j$번째 항을 뺀 길이 $N - 1$인 열을 $l^{(j)}$로 쓰고, $\varepsilon : P_{N-1} \to P_N$을 교대다항식의 (5)의 환 준동형이라 하자. 첫째 열로 전개하면([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2))
$$
D(l) = \sum_{j=1}^{N} (-1)^{j+1} X_N^{\,l_j}\, \varepsilon\bigl(D(l^{(j)})\bigr)
$$
이다. 소행렬의 $(p, c)$ 성분은 $l^{(j)}$의 $p$번째 항을 지수로 하는 $X_{N-c}$의 거듭제곱이므로 $P_{N-1}$ 위의 행렬을 $\varepsilon$으로 옮긴 것이고, 그 항목의 (4)를 쓴 것이다.

$D(l^{[i]})$를 같은 식으로 전개한다. $j = i$인 항은 $(-1)^{i+1} X_N^{\,l_i} X_N^{\,r}\, \varepsilon(D(l^{(i)}))$이다. $j \ne i$인 항은 $(-1)^{j+1} X_N^{\,l_j}\, \varepsilon(D(u))$이고, $u$는 $l^{(j)}$에서 $l_i$가 놓인 항만 $r$ 크게 한 열이다. $j$를 고정하고 $j$가 아닌 모든 $i$에 걸쳐 더하면 $l^{(j)}$의 항을 하나씩 크게 한 것을 모두 더하게 되므로, 귀납 가정에 의해 $(-1)^{j+1} X_N^{\,l_j}\, \varepsilon(\mathsf{p}'_r)\, \varepsilon(D(l^{(j)}))$이다. 여기서 $\mathsf{p}'_r = X_1^{\,r} + \cdots + X_{N-1}^{\,r} \in P_{N-1}$이다. 따라서
$$
\begin{aligned}
&\sum_{i=1}^{N} D(l^{[i]}) \\
&\quad = X_N^{\,r}\,D(l) + \varepsilon(\mathsf{p}'_r)\,D(l) \\
&\quad = \mathsf{p}_r\,D(l)
\end{aligned}
$$
이다. 유한 합의 순서를 바꾼 것은 아벨군 값의 유한집합 위의 합의 (7)의 (ii)와 (9)에 의한 것이다. $i = j$인 짝과 $i \ne j$인 짝으로 나누고, 뒤의 것에서 $i$에 대하여 먼저 더한다.

**둘째 걸음.** $M$의 크기순 나열을 $m_1 < \cdots < m_N$이라 하고 $l = (m_1, \dots, m_N)$으로 둔다. $D(l^{[i]})$를 구한다.

$m_i + r \in M$이면 $m_i + r = m_k$인 $k$가 있고, $r \ge 1$이므로 $k \ne i$이다. $l^{[i]}$의 $i$번째 항과 $k$번째 항이 같으므로 행렬의 두 행이 같고 $D(l^{[i]}) = 0$이다([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)).

$m_i + r \notin M$이라 하고 $m = m_i$, $q = q_m$이라 하자. $m < x < m + r$인 $M$의 원소는 $m_{i+1}, \dots, m_{i+q}$이고, $i + q < N$이면 $m_{i+q+1} > m + r$이다. $i$번째 행을 바로 아래의 행과 차례로 $q$번 맞바꾸면 지수의 열은
$$
\begin{aligned}
&m_1, \dots, m_{i-1},\ m_{i+1}, \dots, m_{i+q}, \\
&\quad m + r,\ m_{i+q+1}, \dots, m_N
\end{aligned}
$$
이 된다. 이 열은 순증가하고 항의 집합은 $M_m$이다. 특히 $M_m$의 원소는 $N$개이다. 맞바꿀 때마다 행렬식의 부호가 바뀌므로(가환환 위의 행렬식 함수의 (4)와 (2)의 (i)) $D(l^{[i]}) = (-1)^{q_m}\mathbf{a}_{M_m}$이다.

**(1)** 첫째 걸음에 $l = (m_1, \dots, m_N)$을 넣고 둘째 걸음의 값을 쓴다. $i$를 $m_i$로 보내는 함수는 $\{1, \dots, N\}$에서 $M$으로의 전단사이고, $m_i \notin E$인 항은 $0$이다.

**(2)** $M$의 최대 원소 $x$는 $x + r \notin M$이므로 $E$에 속한다. $m, m' \in E$이고 $m \ne m'$이라 하자. $m' \in M - \{m\} \subseteq M_m$이다. 한편 $m' + r \ne m'$이므로 $m' \notin M_{m'}$이다. 따라서 $M_m \ne M_{m'}$이다. 그러므로 (1)의 오른쪽은 서로 다른 집합의 교대다항식에 $1$이나 $-1$을 곱해 더한 것이고, 교대다항식의 (2)의 (ii)를 항마다 쓰면 계수가 나온다.

**(3)** $N = 1$이면 $m + r \ne m$이므로 $E = \{m\}$이고, $m < x < m + r$인 $x \in M$이 없으므로 $q_m = 0$이다. $r = 1$이면 $m < x < m + 1$인 정수 $x$가 없으므로 $q_m = 0$이다.
:::

## 예시와 반례

:::example[구슬 하나를 뛰어넘는 경우]
$N = 2$, $M = \{0, 1\}$, $r = 2$라 합시다. $0$을 $2$로 옮기면 $1$을 뛰어넘으므로 $-\mathbf{a}_{\{1,2\}}$이고, $1$을 $3$으로 옮기면 뛰어넘는 것이 없으므로 $\mathbf{a}_{\{0,3\}}$입니다. 곧
$$
\begin{aligned}
&(X_1^2 + X_2^2)(X_1 - X_2) \\
&\quad = \mathbf{a}_{\{0,3\}} - \mathbf{a}_{\{1,2\}}
\end{aligned}
$$
입니다. 직접 펼치면 왼쪽은 $X_1^3 - X_1^2X_2 + X_1X_2^2 - X_2^3$이고, $\mathbf{a}_{\{0,3\}} = X_1^3 - X_2^3$, $\mathbf{a}_{\{1,2\}} = X_1^2X_2 - X_1X_2^2$이므로 맞습니다.
:::

:::example[구슬 셋을 세 칸씩 옮기기]
$N = 3$, $M = \{0, 1, 2\}$, $r = 3$이면 옮긴 자리 $3, 4, 5$가 모두 비어 있습니다. 뛰어넘는 원소는 차례로 $2$개, $1$개, $0$개이므로
$$
\begin{aligned}
&\mathsf{p}_3\,\mathbf{a}_{\{0,1,2\}} \\
&\quad = \mathbf{a}_{\{1,2,3\}} - \mathbf{a}_{\{0,2,4\}} + \mathbf{a}_{\{0,1,5\}}
\end{aligned}
$$
입니다. 두 쪽의 차수는 $6$으로 같습니다.
:::

:::example[옮길 자리가 차 있어 항이 빠지는 경우]
$N = 3$, $M = \{0, 1, 2\}$, $r = 1$이면 $0$과 $1$은 옮길 수 없습니다. 남는 것은 $2$를 $3$으로 옮기는 것뿐이고, $(X_1 + X_2 + X_3)\,\mathbf{a}_{\{0,1,2\}} = \mathbf{a}_{\{0,1,3\}}$입니다.
:::

:::counterexample[r = 0 이면 (1)의 식이 성립하지 않는다]
$r = 0$이면 $X_k^{\,0} = 1$이므로 부정원의 $0$제곱의 합은 $N$이고 왼쪽은 $N\mathbf{a}_M \ne 0$입니다. 그러나 모든 $m \in M$에서 $m + 0 \in M$이므로 $E$는 공집합이고 오른쪽은 $0$입니다. 증명에서 $m_i + r$과 같은 원소가 $i$번째가 아닌 자리에 있다고 한 곳이 $r \ge 1$을 씁니다.
:::

## 확인 질문

:::check[N = 2 이고 M = {0, 3}, r = 3 일 때 𝗉₃𝐚_M 을 교대다항식으로 쓰면?]
$0$은 $3$으로 옮길 수 없습니다. $3$은 $6$으로 옮기고 뛰어넘는 것이 없습니다. 그래서 $\mathbf{a}_{\{0,6\}}$입니다. 실제로 $(X_1^3 + X_2^3)(X_1^3 - X_2^3) = X_1^6 - X_2^6$입니다.
:::

:::check[오른쪽의 항은 몇 개까지 나올 수 있나요?]
$1$개 이상 $N$개 이하입니다. $M$의 가장 큰 원소는 언제나 옮길 수 있으므로 적어도 하나 있습니다. $r$이 $M$의 최대 원소보다 크면 모든 원소를 옮길 수 있어 $N$개입니다. (2)에 의해 이 항들은 서로 지워지지 않습니다.
:::

:::check[𝗉₁ 을 두 번 곱한 것과 𝗉₂ 를 한 번 곱한 것은 같나요?]
$N = 1$이면 둘 다 $X_1^2$을 곱한 것이므로 같고, $N \ge 2$이면 다릅니다. $\mathsf{p}_1^2 - \mathsf{p}_2$는 서로 다른 두 부정원의 곱을 모두 더하여 $2$를 곱한 것이라 $0$이 아니기 때문입니다. 예컨대 $N = 2$, $M = \{0, 1\}$에서 $\mathsf{p}_1\mathbf{a}_{\{0,1\}} = \mathbf{a}_{\{0,2\}}$이고 다시 곱하면 $\mathbf{a}_{\{1,2\}} + \mathbf{a}_{\{0,3\}}$입니다. $\mathsf{p}_2\mathbf{a}_{\{0,1\}}$은 $-\mathbf{a}_{\{1,2\}} + \mathbf{a}_{\{0,3\}}$입니다. $\mathbf{a}_{\{1,2\}}$의 부호가 다릅니다.
:::
