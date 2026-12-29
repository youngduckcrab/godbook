---
title: 대각선의 토글
title_en: Toggling Along a Diagonal
aliases: [토글, 역평면분할에 칸 더하기, 대각선의 합, toggle, local transformation, diagonal sum]
kind: proposition
field: combinatorics
msc: ["05A17", "05A19"]
level: undergrad
summary: 역평면분할에 칸 하나를 더하면서 그 칸이 놓인 대각선의 값만 바꾸는 규칙을 정한다. 대각선의 값마다 양쪽 이웃이 정하는 두 한계 사이에서 자리를 뒤집는다. 결과가 다시 역평면분할이고, 이 규칙이 전단사이며, 바뀐 대각선의 합이 이웃한 두 대각선의 합으로 적힌다는 것을 증명한다.
requires: [function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, finite-set, prime-number, well-ordering-principle, even-and-odd, sum-over-a-finite-set-in-an-abelian-group, finite-sums-in-a-ring, young-diagram, plane-partition]
proof: full
sources:
  - ref: hopkins-rsk-via-local-transformations
    loc: "2. The RSK algorithm via toggles, p. 5 의 끝부터 Example 8 앞까지와 Figure 1 (pp. 5–6), Example 8 (pp. 6–7), Proposition 10 의 증명 (pp. 7–8), Proposition 11 의 증명의 식 (p. 8)"
    checked: original
    note: "출처는 칸을 하나 더할 때 대각선 위의 값을 두 한계 사이에서 'toggle' 한다고 말하고, 이웃한 대각선의 값을 α_k, γ_k 로, 바꿀 값을 β_k 로 쓴다. 이 항목의 이름과 글자가 이것이다. 출처는 표 하나를 만드는 절차의 한 단계로 적고, 이 항목은 그 한 단계를 따로 떼어 (2)와 (3)을 진술한다. 되돌리는 규칙은 Proposition 10 의 증명에, 대각선의 합의 식은 Proposition 11 의 증명에 있다. 출처의 증명은 모든 k ≥ 1 에 걸친 합으로 적고, 이 항목은 k 의 범위의 끝에서 두 값 가운데 하나가 0 이라는 것을 따로 밝힌다. '토글하지 않고 새 칸만 적으면 (3)의 식이 깨지는 경우'는 출처 Example 8(p. 7)이 (1, 1)의 값을 토글하는 것과 같은 모양을 쓴다. '첫째 행에 칸을 더할 때'는 Example 8 의 첫 줄(p. 6)에서 부분합이 나오는 까닭이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{Z}_{\ge 0}$, 모양이 $\lambda$인 정수표의 집합 $\operatorname{Arr}(\lambda)$와 역평면분할의 집합 $\operatorname{RPP}(\lambda)$는 [[plane-partition|평면 분할]]의 것이고, 영 그림 $[\lambda]$, 떼어 낼 수 있는 칸 $c$, 분할 $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. 정수 $a$, $b$에 대하여 $\max(a, b)$와 $\min(a, b)$는 $a \le b$이면 각각 $b$와 $a$이고, 아니면 각각 $a$와 $b$이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 $\mathbb{Z}$에서 쓴 것이다.

**대각선의 합.** $t$가 정수이고 $T \in \operatorname{Arr}(\lambda)$일 때, $b - a = t$인 칸 $(a, b) \in [\lambda]$ 전체를 $\lambda$의 **대각선** $t$라 하고 그 위의 $T$의 값의 합을
$$
\operatorname{ds}_t(T) = \sum_{\substack{(a, b) \in [\lambda] \\ b - a = t}} T(a, b)
$$
로 쓴다. 그런 칸이 없으면 $0$이다.

**토글.** $\lambda \ne \emptyset$이고 $c = (i, j)$가 $\lambda$에서 떼어 낼 수 있는 칸이라 하자. $S \in \operatorname{RPP}(\lambda - c)$와 $x \in \mathbb{Z}_{\ge 0}$이 있다고 하자. 자연수 $k$마다
$$
\begin{aligned}
\alpha_k &= S(i - k,\ j - k + 1), \\
\beta_k &= S(i - k,\ j - k), \\
\gamma_k &= S(i - k + 1,\ j - k)
\end{aligned}
$$
로 둔다. 괄호 안의 두 수 가운데 $1$보다 작은 것이 있으면 그 값은 $0$으로 정한다. 둘 다 $1$ 이상이면 그 자리는 아래 증명에서 보듯 $[\lambda - c]$의 칸이다. 또 $p_k = \max(\alpha_{k+1}, \gamma_{k+1})$, $q_k = \min(\alpha_k, \gamma_k)$로 둔다. 정수표 $U \in \operatorname{Arr}(\lambda)$를 다음과 같이 정한다.

- $U(i, j) = \max(\alpha_1, \gamma_1) + x$이다.
- $1 \le k < \min(i, j)$이면 $U(i - k,\ j - k) = p_k + q_k - \beta_k$이다.
- 나머지 칸에서는 $U$의 값이 $S$의 값과 같다.

이 $U$를 $\operatorname{Tog}_{c}(S, x)$로 쓰고, 값 $\beta_k$를 $p_k + q_k - \beta_k$로 바꾸는 일을 **토글**(toggle)이라 한다. 다음이 성립한다.

1. (두 한계) $1 \le k < \min(i, j)$이면 $p_k \le \beta_k \le q_k$이고, $\beta_k$를 $U(i - k, j - k)$로 바꾸어도 두 부등식이 성립한다. $U$는 모양이 $\lambda$인 역평면분할이다.
2. (전단사) $\operatorname{Tog}_{c}$는 $\operatorname{RPP}(\lambda - c) \times \mathbb{Z}_{\ge 0}$에서 $\operatorname{RPP}(\lambda)$로 가는 [[injective-surjective-bijective|전단사]]이다.
3. (대각선의 합의 변화) $U = \operatorname{Tog}_{c}(S, x)$라 하자. $t \ne j - i$인 정수 $t$에서는 $\operatorname{ds}_t(U) = \operatorname{ds}_t(S)$이다. $t = j - i$이면
   $$
   \begin{aligned}
   \operatorname{ds}_t(U) ={}& x + \operatorname{ds}_{t+1}(S) \\
   &+ \operatorname{ds}_{t-1}(S) - \operatorname{ds}_t(S)
   \end{aligned}
   $$
   이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓰고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
$\mathbb{Z}_{\ge 0}$, the set $\operatorname{Arr}(\lambda)$ of integer arrays of shape $\lambda$ and the set $\operatorname{RPP}(\lambda)$ of reverse plane partitions are those of the entry on plane partitions, and the Young diagram $[\lambda]$, a removable cell $c$ and the partition $\lambda - c$ are those of the entry on Young diagrams. For integers $a$, $b$, the numbers $\max(a, b)$ and $\min(a, b)$ are $b$ and $a$ respectively if $a \le b$, and $a$ and $b$ respectively otherwise. Sums over finite sets are taken in $\mathbb{Z}$.

**Diagonal sums.** For an integer $t$ and $T \in \operatorname{Arr}(\lambda)$, the set of all cells $(a, b) \in [\lambda]$ with $b - a = t$ is called the diagonal $t$ of $\lambda$, and the sum of the values of $T$ on it is written
$$
\operatorname{ds}_t(T) = \sum_{\substack{(a, b) \in [\lambda] \\ b - a = t}} T(a, b).
$$
It is $0$ if there is no such cell.

**Toggling.** Let $\lambda \ne \emptyset$ and let $c = (i, j)$ be a removable cell of $\lambda$. Let $S \in \operatorname{RPP}(\lambda - c)$ and $x \in \mathbb{Z}_{\ge 0}$. For every natural number $k$ put
$$
\begin{aligned}
\alpha_k &= S(i - k,\ j - k + 1), \\
\beta_k &= S(i - k,\ j - k), \\
\gamma_k &= S(i - k + 1,\ j - k).
\end{aligned}
$$
If one of the two numbers in the parentheses is less than $1$, the value is taken to be $0$. If both are at least $1$, the position is a cell of $[\lambda - c]$, as shown in the proof below. Put also $p_k = \max(\alpha_{k+1}, \gamma_{k+1})$ and $q_k = \min(\alpha_k, \gamma_k)$. Define an integer array $U \in \operatorname{Arr}(\lambda)$ as follows.

- $U(i, j) = \max(\alpha_1, \gamma_1) + x$.
- If $1 \le k < \min(i, j)$, then $U(i - k,\ j - k) = p_k + q_k - \beta_k$.
- On the remaining cells the value of $U$ is that of $S$.

We write $\operatorname{Tog}_{c}(S, x)$ for this $U$, and call the replacement of $\beta_k$ by $p_k + q_k - \beta_k$ a toggle. The following hold.

1. (The two bounds) If $1 \le k < \min(i, j)$, then $p_k \le \beta_k \le q_k$, and both inequalities still hold when $\beta_k$ is replaced by $U(i - k, j - k)$. $U$ is a reverse plane partition of shape $\lambda$.
2. (Bijection) $\operatorname{Tog}_{c}$ is a bijection from $\operatorname{RPP}(\lambda - c) \times \mathbb{Z}_{\ge 0}$ to $\operatorname{RPP}(\lambda)$.
3. (Change of the diagonal sums) Let $U = \operatorname{Tog}_{c}(S, x)$. For every integer $t \ne j - i$ we have $\operatorname{ds}_t(U) = \operatorname{ds}_t(S)$. If $t = j - i$, then
   $$
   \begin{aligned}
   \operatorname{ds}_t(U) ={}& x + \operatorname{ds}_{t+1}(S) \\
   &+ \operatorname{ds}_{t-1}(S) - \operatorname{ds}_t(S).
   \end{aligned}
   $$

For computations and inequalities of integers the proof uses (Z1), the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

역평면분할에 칸을 하나 더하는 가장 단순한 방법은 새 칸에 이웃보다 작지 않은 값을 적는 것입니다. 왼쪽 이웃과 위쪽 이웃 가운데 큰 값에 $x \ge 0$을 더하면 됩니다. 여기까지만 해도 표는 역평면분할이고, $x$를 되찾을 수도 있습니다.

토글은 여기에 한 가지를 더합니다. 새 칸에서 왼쪽 위로 올라가는 대각선의 값 하나를 봅시다. 그 값은 위쪽과 왼쪽 이웃보다 작지 않고 오른쪽과 아래쪽 이웃보다 크지 않습니다. 이웃은 모두 옆 대각선에 있으므로 이번에 바뀌지 않습니다. 위쪽이나 왼쪽 이웃이 없으면 $0$으로 봅니다. 그래서 값 $\beta$는 고정된 두 수 $p \le q$ 사이에 있고, 이것을 $p + q - \beta$로 바꾸면 여전히 $p$와 $q$ 사이에 있습니다. 구간의 가운데를 기준으로 뒤집는 것이므로 두 번 하면 제자리입니다.

바꾸는 까닭은 (3)에 있습니다. 두 수의 최대와 최소를 더하면 두 수의 합이 되므로, 대각선을 따라 토글한 값을 모두 더하면 최대와 최소가 짝을 이루어 사라지고 옆 대각선의 합만 남습니다. 토글할 값이 있는데 그대로 두면 더할 최소가 없어서 이 짝짓기를 할 수 없습니다.

## 증명

:::idea
대각선 위의 칸의 네 이웃은 모두 양옆의 대각선에 있고 그 값은 바뀌지 않는다. 따라서 역평면분할인지는 대각선 위의 값마다 두 한계 사이에 있는지로 정해지고, 두 한계 사이에서 뒤집는 일은 자신의 역이다. 합의 식은 새 칸의 최대와 토글한 값에 든 최대를 모아 $k$번째 최소와 짝지으면 나온다.
:::

:::hint
$p \le \beta \le q$일 때 $p + q - \beta$는 어디에 있는가? 이 일을 두 번 하면 무엇이 되는가?
:::

:::hint
$m = \min(i, j)$일 때 $\alpha_m$과 $\gamma_m$ 가운데 하나가 $0$이라는 것을 확인하고, $\min(\alpha_m, \gamma_m)$을 합에 더해 보라.
:::

:::proof
$m = \min(i, j)$, $\mu = \lambda - c$, $t_0 = j - i$라 하자. $[\mu] = [\lambda] - \{c\}$이다. 영 그림과 켤레 분할의 (4)에 의해 $(i, j + 1)$과 $(i + 1, j)$는 $[\lambda]$의 칸이 아니다. 영 그림은 왼쪽과 위쪽으로 닫혀 있으므로(그 항목의 (2)) $a \ge i$, $b \ge j$인 $[\lambda]$의 칸 $(a, b)$는 $c$뿐이다.

**자리에 대하여.** $\alpha_k$, $\beta_k$, $\gamma_k$의 자리는 두 수가 $1$ 이상이면 $i$행 이하, $j$열 이하이고 $c$가 아니다. 따라서 $[\mu]$의 칸이다.

- $\lambda$의 대각선 $t_0$의 칸 $(a, b)$에서 $a > i$이면 $b > j$이므로 그런 칸은 없다. 따라서 대각선 $t_0$은 $0 \le k < m$인 $(i - k, j - k)$ 전체이다.
- 대각선 $t_0 + 1$의 칸 $(a, b)$에서 $a \ge i$이면 $b \ge j + 1$이므로 그런 칸은 없다. 따라서 이 대각선은 $k \ge 1$이고 두 수가 $1$ 이상인 $(i - k, j - k + 1)$ 전체이다. 이때 $k \le i - 1$이고 $k \le j$이므로 $k \le m$이다.
- 마찬가지로 대각선 $t_0 - 1$은 $k \ge 1$이고 두 수가 $1$ 이상인 $(i - k + 1, j - k)$ 전체이고, 이때 $k \le i$이고 $k \le j - 1$이므로 $k \le m$이다.

$k > m$이면 $\alpha_k$와 $\gamma_k$는 모두 $0$이고, 빠진 자리의 값을 $0$으로 정했으므로
$$
\begin{aligned}
\operatorname{ds}_{t_0}(S) &= \sum_{k=1}^{m-1} \beta_k, \\
\operatorname{ds}_{t_0+1}(S) &= \sum_{k=1}^{m} \alpha_k, \\
\operatorname{ds}_{t_0-1}(S) &= \sum_{k=1}^{m} \gamma_k
\end{aligned}
$$
이다. 또 $m = i$이면 $\alpha_m$의 행의 번호가 $0$이고 $m = j$이면 $\gamma_m$의 열의 번호가 $0$이다. $S$의 값은 $0$ 이상이므로
$$
\min(\alpha_m, \gamma_m) = 0 \qquad (*)
$$
이다.

**(1)의 증명.** $1 \le k < m$이라 하자. $k + 1 \le m$이므로 $\alpha_k$, $\beta_k$, $\gamma_k$의 자리는 모두 칸이다. $\alpha_k$의 칸은 $(i - k, j - k)$의 오른쪽 이웃, $\gamma_k$의 칸은 아래쪽 이웃이므로 $\beta_k \le q_k$이다. $\alpha_{k+1}$의 자리 $(i - k - 1, j - k)$는 위쪽 이웃, $\gamma_{k+1}$의 자리 $(i - k, j - k - 1)$은 왼쪽 이웃이다. 칸이면 그 값이 $\beta_k$ 이하이고, 칸이 아니면 값이 $0$이어서 역시 $\beta_k$ 이하이다. 따라서 $p_k \le \beta_k$이다. $\beta' = p_k + q_k - \beta_k$라 하면 $\beta_k \le q_k$에서 $p_k \le \beta'$이고 $p_k \le \beta_k$에서 $\beta' \le q_k$이다.

$U$의 값은 $0$ 이상이다. 새 칸에서는 $\max(\alpha_1, \gamma_1) + x \ge 0$이고, 토글한 칸에서는 $\beta' \ge p_k \ge 0$이다. $[\lambda]$의 이웃한 두 칸은 대각선의 번호가 $1$ 차이이다. 둘 다 대각선 $t_0$에 있지 않으면 두 값은 $S$의 것이므로 부등식이 성립한다. 하나가 대각선 $t_0$에 있으면 그것은 $c$이거나 $1 \le k < m$인 $(i - k, j - k)$이다. 뒤의 경우에 네 이웃의 값은 $\alpha_k$, $\gamma_k$, $\alpha_{k+1}$, $\gamma_{k+1}$ 가운데 칸인 것이고 $U$에서도 같으므로, $p_k \le \beta' \le q_k$에서 부등식이 나온다. $c$의 이웃 가운데 $[\lambda]$의 칸은 위쪽 $(i - 1, j)$와 왼쪽 $(i, j - 1)$뿐이고 그 값은 $\alpha_1$, $\gamma_1$이므로 $U(c)$ 이하이다. 따라서 $U \in \operatorname{RPP}(\lambda)$이다.

**(2)의 증명.** 반대 방향의 함수를 만든다. $U \in \operatorname{RPP}(\lambda)$가 있다고 하자. $\alpha_k$, $\beta_k$, $\gamma_k$, $p_k$, $q_k$를 $S$ 대신 $U$로 같은 자리에서 정한다. $\alpha_1$과 $\gamma_1$은 $c$의 위쪽과 왼쪽 이웃의 값이거나 $0$이므로 $x = U(c) - \max(\alpha_1, \gamma_1)$은 $0$ 이상이다. $[\mu]$ 위의 정수표 $S$를 $1 \le k < m$인 $(i - k, j - k)$에서는 $p_k + q_k - \beta_k$로, 나머지 칸에서는 $U$의 값으로 정한다. (1)의 증명은 대각선 $t_0$의 칸 $(i - k, j - k)$와 그 네 이웃 사이의 부등식만 썼으므로 그대로 옮겨져 $S \in \operatorname{RPP}(\mu)$이다. $U$에 $(S, x)$를 대응시킨다.

두 함수는 모두 양옆의 대각선의 값, 곧 모든 $\alpha_k$와 $\gamma_k$를 바꾸지 않는다. 따라서 이어서 할 때 두 번째 함수가 쓰는 $\alpha_k$, $\gamma_k$는 첫 번째 함수가 쓴 것과 같다. $p_k + q_k - (p_k + q_k - \beta_k) = \beta_k$이므로 토글한 값은 제자리로 돌아오고, 새 칸에서는 $\max(\alpha_1, \gamma_1)$을 더하고 빼는 것이므로 $x$와 $U(c)$가 제자리로 돌아온다. 따라서 두 합성이 모두 항등함수이고, $\operatorname{Tog}_{c}$의 역관계는 함수이다. [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 $\operatorname{Tog}_{c}$는 전단사이다.

**(3)의 증명.** $t \ne t_0$이면 $\lambda$와 $\mu$의 대각선 $t$는 같은 집합이고 그 위에서 $U$와 $S$의 값이 같다. $t = t_0$이라 하자. 자리에 대하여 적은 것에 의해 $\operatorname{ds}_{t_0}(U)$는 $0 \le k < m$인 $U(i - k, j - k)$의 합이다. 최대에 든 첨자를 하나 옮겨 모으고([[finite-sums-in-a-ring|환의 유한 합]]의 (2), (5), (6)) $(*)$를 더하면
$$
\begin{aligned}
\operatorname{ds}_{t_0}(U) ={}& x + \max(\alpha_1, \gamma_1) \\
&+ \sum_{k=1}^{m-1} \max(\alpha_{k+1}, \gamma_{k+1}) \\
&+ \sum_{k=1}^{m-1} \min(\alpha_k, \gamma_k) \\
&- \sum_{k=1}^{m-1} \beta_k \\
={}& x + \sum_{k=1}^{m} \max(\alpha_k, \gamma_k) \\
&+ \sum_{k=1}^{m} \min(\alpha_k, \gamma_k) \\
&- \sum_{k=1}^{m-1} \beta_k
\end{aligned}
$$
이다. 두 정수의 최대와 최소의 합은 두 정수의 합이므로 가운데 두 합을 더한 것은 $\sum_{k=1}^{m} \alpha_k + \sum_{k=1}^{m} \gamma_k$이다. 앞에서 구한 세 대각선의 합을 넣으면 진술의 식이 나온다.
:::

## 예시와 반례

:::example[$3 \times 3$ 모양의 마지막 칸 더하기]
$\lambda = (3^3)$, $c = (3, 3)$이고 $S$는 모양이 $(3, 3, 2)$인 다음 왼쪽 표, $x = 2$라 합시다.
$$
\begin{array}{ccc}
1 & 1 & 3 \\
2 & 2 & 5 \\
2 & 4 &
\end{array}
\qquad
\begin{array}{ccc}
0 & 1 & 3 \\
2 & 4 & 5 \\
2 & 4 & 7
\end{array}
$$
$\alpha_1 = 5$, $\gamma_1 = 4$이므로 새 칸의 값은 $5 + 2 = 7$입니다. $k = 1$에서는 $\alpha_2 = 1$, $\gamma_2 = 2$이므로 $\beta_1 = 2$가 $\max(1, 2) + \min(5, 4) - 2 = 4$로 바뀝니다. $k = 2$에서는 $\alpha_3 = \gamma_3 = 0$이므로 $\beta_2 = 1$이 $0 + \min(1, 2) - 1 = 0$으로 바뀝니다. 결과가 오른쪽 표입니다. 대각선 $0$의 합은 $0 + 4 + 7 = 11$이고, (3)의 오른쪽은 $2 + (1 + 5) + (2 + 4) - (1 + 2) = 11$입니다.
:::

:::example[첫째 행에 칸을 더할 때]
$c = (1, j)$이면 $\min(i, j) = 1$이므로 토글할 값이 없습니다. 새 칸의 값은 왼쪽 이웃의 값에 $x$를 더한 것이고, $j = 1$이면 $x$ 자신입니다. 첫째 열에 더할 때도 같습니다.
:::

:::counterexample[토글하지 않고 새 칸만 적으면 (3)의 식이 깨지는 경우]
$\lambda = (2, 2)$, $c = (2, 2)$, $S(1, 1) = 1$, $S(1, 2) = 1$, $S(2, 1) = 2$, $x = 0$이라 합시다. 토글하면 $(1, 1)$의 값은 $0 + \min(1, 2) - 1 = 0$이고 새 칸은 $2$입니다. 대각선 $0$의 합 $2$는 $0 + 1 + 2 - 1$과 같습니다. $(1, 1)$의 값을 $1$로 그대로 두어도 표는 역평면분할이지만 대각선 $0$의 합은 $3$이 되어 (3)의 식과 다릅니다.
:::

:::counterexample[두 한계 밖의 값에 토글의 식을 쓸 때]
식 $p + q - \beta$는 $p \le \beta \le q$가 아니어도 셈할 수 있지만 그때 결과는 두 한계 사이에 있지 않습니다. $p = 0$, $q = 1$, $\beta = 5$이면 $-4$가 나옵니다. (1)의 앞부분은 이런 일이 생기지 않는다는 것이고, $S$가 역평면분할이라는 가정이 쓰이는 곳입니다.
:::

## 확인 질문

:::check[$U$가 1행 $1, 3$, 2행 $2, 5$인 $(2, 2)$ 모양의 역평면분할일 때, $c = (2, 2)$에서 $\operatorname{Tog}_{c}(S, x) = U$인 $S$와 $x$는 무엇인가요?]
$\alpha_1 = 3$, $\gamma_1 = 2$이므로 $x = 5 - 3 = 2$입니다. $(1, 1)$의 값은 $\max(0, 0) + \min(3, 2) - 1 = 1$로 그대로입니다. 두 한계 $0$과 $2$의 한가운데에 있어서 뒤집어도 제자리이기 때문입니다. 따라서 $S$는 1행 $1, 3$, 2행 $2$인 표이고 $x = 2$입니다.
:::

:::check[$\min(i, j) = 1$일 때 (3)의 식은 무엇을 말하나요?]
$i = 1$이고 $j \ge 2$라 하면 대각선 $j - 1$에는 새 칸 $(1, j)$뿐이고, $S$에서 이 대각선과 대각선 $j$는 비어 있으며 대각선 $j - 2$에는 $(1, j - 1)$이 있습니다. 대각선 $j - 2$의 다른 칸이 있다면 $a \ge 2$, $b \ge j$인데 그런 칸은 없습니다. 따라서 식은 $U(1, j) = x + S(1, j - 1)$입니다. $j = 1$이고 $i \ge 2$일 때도 같고, $c = (1, 1)$이면 $U(1, 1) = x$입니다.
:::
