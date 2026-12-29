---
title: 보스퍼 정리
title_en: Vosper's Theorem
aliases: [보스퍼의 정리, 코시–대븐포트 정리의 등호, Vosper theorem, Vosper's theorem]
kind: theorem
field: combinatorics
msc: ["11P70", "11B13", "11B25"]
level: undergrad
summary: 소수 p 를 법으로 할 때 임계쌍은 공차가 같은 두 등차수열이다. 이것을 e-변환과 귀납법으로 증명하고, 코시–대븐포트 정리에서 전체가 아닌 덧셈집합이 등호를 이루는 경우를 모두 가려내며, 여러 겹 덧셈집합의 등호 조건을 얻는다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, absolute-value, mathematical-induction, strong-induction, prime-number, number-groups, integers-modulo-n, sumset, iterated-sumset, e-transform, cauchy-davenport-theorem, critical-pairs-modulo-p, adding-a-progression-modulo-p]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Theorem D.8 안의 Vosper's Theorem, p. 397; Theorem D.8, p. 179, 증명은 p. 397–398; Theorem D.10, p. 180"
    checked: original
    note: "397쪽은 (3)과 같은 진술(|A + B| < p 일 때 등호가 성립하는 것은 정확히 세 조건 가운데 하나가 성립할 때)을 증명 없이 적고 보스퍼의 논문과 다른 책을 가리킨다. (1)은 그 진술에서 |A + B| = p − 1 인 경우와 원소가 하나인 경우를 뺀 것이다. Theorem D.8 은 (4)이고, 397–398쪽의 증명은 h 겹에서 2 겹으로 내려와 보스퍼 정리를 쓴다. (4)의 증명도 같은 길이다. Theorem D.10 은 (4)를, p 를 군의 위수의 가장 작은 소인수로 바꾸어 유한 아벨군으로 넓힌 것이고 다른 정리에서 얻는다. (1)–(3)의 증명은 출처의 것을 옮긴 것이 아니라 이 사이트가 앞의 두 항목으로 쓴 것이다. 반례 '덧셈집합이 전체인 여섯 원소의 집합'은 179쪽에서 hm − h + 1 = p 인 경우에 드는 ℤ_7 의 집합 {0, 1, 2, 4} 와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $A$, $B$가 $\mathbb{Z}_p$의 공집합이 아닌 부분집합이라 하자. $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 덧셈군([[number-groups|수로 이루어진 군]]의 (4))이고, 덧셈집합과 평행이동은 [[sumset|덧셈집합]], $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]], 임계쌍은 [[critical-pairs-modulo-p|임계쌍과 여집합]], $\mathbb{Z}_p$의 등차수열과 공차는 [[adding-a-progression-modulo-p|법 p의 등차수열 더하기]]의 것이다. 두 집합의 **공차가 같다**는 것은 두 집합이 모두 공차 $d$인 등차수열이 되는 $d \in \mathbb{Z}_p$, $d \ne [0]$이 있다는 것이다. 다음이 성립한다.

1. (보스퍼 정리) $(A, B)$가 임계쌍이면 $A$와 $B$는 공차가 같은 등차수열이다.
2. (역) $|A| \ge 2$, $|B| \ge 2$, $|A| + |B| \le p - 1$이고 $A$와 $B$가 공차가 같은 등차수열이면, $(A, B)$는 임계쌍이다.
3. (등호의 모든 경우) $|A + B| < p$라 하자. $|A + B| = |A| + |B| - 1$인 것은 정확히 다음 세 조건 가운데 적어도 하나가 성립할 때이다.
   - (i) $|A| = 1$이거나 $|B| = 1$이다.
   - (ii) $A + B = \mathbb{Z}_p - \{c\}$이고 $B = \mathbb{Z}_p - (c + (-A))$인 $c \in \mathbb{Z}_p$가 있다.
   - (iii) $A$와 $B$는 공차가 같은 등차수열이다.
4. (여러 겹) $k \ge 2$가 정수이고 $k|A| - k + 1 < p$라 하자. $|A^{+k}| = k|A| - k + 1$인 것은 정확히 $A$가 등차수열일 때이다.
:::

:::english
Let $p$ be a prime number and let $A$, $B$ be nonempty subsets of $\mathbb{Z}_p$. $\mathbb{Z}_p$ is the additive group of integers modulo $p$ (by (4) of the entry on groups of numbers); sumsets and translates are as in the entry on sumsets, $A^{+k}$ is as in the entry on iterated sumsets, critical pairs are as in the entry on critical pairs and complements, and arithmetic progressions in $\mathbb{Z}_p$ and their common differences are as in the entry on adding an arithmetic progression modulo $p$. Two sets have the **same common difference** when there is $d \in \mathbb{Z}_p$, $d \ne [0]$, such that both are arithmetic progressions with common difference $d$. The following hold.

1. (Vosper's theorem) If $(A, B)$ is a critical pair, then $A$ and $B$ are arithmetic progressions with the same common difference.
2. (Converse) If $|A| \ge 2$, $|B| \ge 2$, $|A| + |B| \le p - 1$ and $A$ and $B$ are arithmetic progressions with the same common difference, then $(A, B)$ is a critical pair.
3. (All cases of equality) Let $|A + B| < p$. Then $|A + B| = |A| + |B| - 1$ exactly when at least one of the following three conditions holds.
   - (i) $|A| = 1$ or $|B| = 1$.
   - (ii) There is $c \in \mathbb{Z}_p$ with $A + B = \mathbb{Z}_p - \{c\}$ and $B = \mathbb{Z}_p - (c + (-A))$.
   - (iii) $A$ and $B$ are arithmetic progressions with the same common difference.
4. (Iterated sumsets) Let $k \ge 2$ be an integer with $k|A| - k + 1 < p$. Then $|A^{+k}| = k|A| - k + 1$ exactly when $A$ is an arithmetic progression.
:::

## 직관

정수에서는 두 집합을 크기순으로 늘어놓고 비교하면 등호가 공차가 같은 등차수열에서만 나온다는 것을 알 수 있었습니다(원소가 둘 이상일 때). 법 $p$에서도 답은 같습니다. 다만 고리 위에서는 자리가 모자라서 등호가 되는 경우가 따로 있으므로 그것을 떼어 놓아야 하고, 그래서 덧셈집합이 원소를 둘 이상 빠뜨린다는 조건이 붙습니다.

증명에서는 코시–대븐포트 정리를 증명할 때 쓴 e-변환을 다시 씁니다. 알맞은 $e$를 고르면 e-변환은 임계쌍을 덧셈집합이 똑같고 둘째 집합이 더 작은 임계쌍으로 바꿉니다. 작은 쌍이 등차수열이라는 것을 이미 알면 그 덧셈집합도 등차수열이고, 덧셈집합은 원래 쌍의 것과 같으므로 원래의 두 집합도 등차수열입니다. 덧셈집합이 두 쌍을 이어 주는 다리입니다.

걱정되는 것은 e-변환을 할 때마다 둘째 집합이 그대로이거나 점 하나로 줄어드는 경우뿐입니다. 그런 일이 $A$의 모든 원소에서 일어나면 $A$가 스스로 너무 커져야 해서 모순이 나옵니다.

## 증명

:::idea
$|B|$에 대한 귀납법을 씁니다. $|B| = 2$이면 앞 항목의 판정으로 끝나고, $|B| \ge 3$이면 $[0] \in B$로 옮긴 뒤 $A$의 원소 $e$로 e-변환을 하여 $|B|$를 줄입니다.
:::

:::hint
$[0] \in B$이고 $e \in A$이면 $B_{(e)}$에 언제나 들어 있는 원소는 무엇인가요?
:::

:::hint
모든 $e \in A$에서 $B_{(e)}$가 $B$이거나 $\{[0]\}$이라고 가정하고, 앞의 경우인 $e$들과 뒤의 경우인 $e$들로 $A$를 나누세요.
:::

:::hint
(3)에서 $|A + B| = p - 1$이고 빠진 원소가 $c$이면, $B$와 $c + (-A)$는 만날 수 있나요?
:::

:::proof
**(1)** $m \ge 2$인 정수 $m$에 대하여 "$|B| = m$인 모든 임계쌍 $(A, B)$에서 $A$와 $B$는 공차가 같은 등차수열이다"를 $m$에 대한 [[strong-induction|강한 귀납법]]으로 증명한다. 소수 $p$는 고정되어 있고, $A$는 이 명제 안에서 모든 집합을 지난다.

**$m = 2$.** $B = \{b, b + d\}$이고 $d \ne [0]$이다. $|A + B| = |A| + 1 < p$이고 $A + B = b + (A + \{[0], d\})$이므로 $|A + \{[0], d\}| = |A| + 1$이다. [[adding-a-progression-modulo-p|법 p의 등차수열 더하기]]의 (3)에 의해 $A$는 공차 $d$인 등차수열이고, 같은 항목의 (1)의 (iv)에 의해 $B$도 그렇다.

**$m \ge 3$.** 원소가 $2$개 이상 $m - 1$개 이하인 둘째 집합에 대해서는 증명되었다고 하고, $(A, B)$가 $|B| = m$인 임계쌍이라 하자. $b \in B$를 하나 잡아 $B$를 $(-b) + B$로 바꾸어도 임계쌍이고([[critical-pairs-modulo-p|임계쌍과 여집합]]의 (1)의 (ii)), 평행이동은 공차 $d$인 등차수열을 공차 $d$인 등차수열로 옮긴다. 따라서 $[0] \in B$라 가정해도 된다. $e \in A$이면 $e + [0] \in A$이므로 $[0] \in B_{(e)}$이다. 여기서 $(A_{(e)}, B_{(e)})$는 [[e-transform|e-변환]]이다.

(가) $2 \le |B_{(e)}| < |B|$인 $e \in A$가 있는 경우. 임계쌍과 여집합의 (3)에 의해 $(A_{(e)}, B_{(e)})$는 임계쌍이고 $A_{(e)} + B_{(e)} = A + B$이다. 귀납 가정에 의해 $A_{(e)}$와 $B_{(e)}$는 어떤 $d$에 대하여 공차 $d$인 등차수열이고, 법 p의 등차수열 더하기의 (2)에 의해 $A + B = A_{(e)} + B_{(e)}$도 공차 $d$인 등차수열이다. 같은 항목의 (5)에 의해 $A$와 $B$는 공차 $d$인 등차수열이다.

(나) 그런 $e \in A$가 없는 경우. $B_{(e)} \subseteq B$이고 $[0] \in B_{(e)}$이므로 모든 $e \in A$에서 $B_{(e)} = B$이거나 $B_{(e)} = \{[0]\}$이다.
$$
\begin{aligned}
X &= \{e \in A : B_{(e)} = B\}, \\
Y &= \{e \in A : B_{(e)} = \{[0]\}\}
\end{aligned}
$$
라 하면 $|B| \ne 1$이므로 $X \cap Y = \emptyset$이고 $A = X \cup Y$이다. $e \in X$이면 $e + B \subseteq A$이고(두 집합의 e-변환의 (4)), $e \in Y$이면 $[0]$이 아닌 모든 $b \in B$에서 $e + b \notin A$이다.

먼저 $|Y| \le 1$임을 보인다. $Y \ne \emptyset$이라 하고 $B' = B - \{[0]\}$이라 하자. $|B'| = |B| - 1 \ge 2$이고, $Y + B'$은 $A$와 만나지 않는다. $[0] \in B$이므로 $A \subseteq A + B$이고, $Y + B' \subseteq A + B$이다. 따라서
$$
|A + B| \ge |A| + |Y + B'|
$$
이다. $|Y + B'| \le |A + B| < p$이므로 [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (1)에 의해 $|Y + B'| \ge |Y| + |B| - 2$이다. $|A + B| = |A| + |B| - 1$과 견주면 $|Y| \le 1$이다.

그러므로 $|X| \ge |A| - 1 \ge 1$이다. $X + B \subseteq A$이고 $|A| < p$이므로, 다시 코시–대븐포트 정리의 (1)에 의해
$$
\begin{aligned}
|A| &\ge |X + B| \\
&\ge |X| + |B| - 1 \\
&\ge (|A| - 1) + 3 - 1 \\
&= |A| + 1
\end{aligned}
$$
이다. 이것은 모순이므로 (나)는 일어나지 않는다.

**(2)** 법 p의 등차수열 더하기의 (2)에 의해 $|A + B| = \min\{p, |A| + |B| - 1\}$이다. $|A| + |B| - 1 \le p - 2$이므로 $|A + B| = |A| + |B| - 1 \le p - 2$이다.

**(3)** 등호가 성립하고 (i)이 아니라 하자. 그러면 $|A| \ge 2$, $|B| \ge 2$이다. $|A + B| \le p - 2$이면 $(A, B)$는 임계쌍이므로 (1)에 의해 (iii)이 성립한다. $|A + B| = p - 1$이면 $A + B = \mathbb{Z}_p - \{c\}$인 $c$가 있고 $|A| + |B| = p$이다. $c \notin B + A$이므로 [[sumset|덧셈집합]]의 (6)에 의해 $B \cap (c + (-A)) = \emptyset$, 곧 $B \subseteq \mathbb{Z}_p - (c + (-A))$이다. 오른쪽의 원소는 $p - |A| = |B|$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 두 집합은 같고 (ii)가 성립한다.

거꾸로 (i)이면 $A + B$는 $A$나 $B$의 평행이동이므로 등호이다. (ii)이면 $|A + B| = p - 1$이고 $|B| = p - |A|$이므로 등호이다. (iii)이면 $|A + B| = \min\{p, |A| + |B| - 1\}$이고 $|A + B| < p$이므로 등호이다.

**(4)** $n = |A|$라 하자. $1 \le j \le k$이면 $jn - j + 1 = j(n - 1) + 1 \le k(n - 1) + 1 < p$이다.

$A$가 공차 $d$인 등차수열이라 하자. $1 \le j \le k$에서 $A^{+j}$가 길이 $j(n - 1) + 1$, 공차 $d$인 등차수열이라는 것을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 1$이면 $A$이다. $j < k$에서 성립하면 $A^{+(j+1)} = A^{+j} + A$이고([[iterated-sumset|여러 겹 덧셈집합]]의 (1)), 법 p의 등차수열 더하기의 (2)에 의해 그 길이는 $\min\{p, (j + 1)(n - 1) + 1\} = (j + 1)(n - 1) + 1$이다. $j = k$로 두면 등호를 얻는다.

거꾸로 $|A^{+k}| = k(n - 1) + 1$이라 하자. $n = 1$이면 $A$는 길이 $1$인 등차수열이다. $n \ge 2$라 하자. $|A + A| = 2n - 1$임을 보인다. $k = 2$이면 가정이다. $k \ge 3$이면 $S = A^{+2}$, $R = A^{+(k-2)}$라 할 때 $S + R = A^{+k}$이고(여러 겹 덧셈집합의 (2)), $|S|$와 $|R|$은 $|A^{+k}| < p$ 이하이다(같은 항목의 (4)의 (iii)). 코시–대븐포트 정리의 (3)에 의해 $|S| \ge 2n - 1$, $|R| \ge (k - 2)(n - 1) + 1$이고, 같은 정리의 (1)에 의해
$$
\begin{aligned}
&k(n - 1) + 1 \\
&\quad = |S + R| \\
&\quad \ge |S| + |R| - 1 \\
&\quad \ge |S| + (k - 2)(n - 1)
\end{aligned}
$$
이다. 따라서 $|S| \le 2(n - 1) + 1 = 2n - 1$이고 $|S| = 2n - 1$이다.

$|A + A| = 2n - 1 < p$이므로 $B = A$로 두고 (3)을 쓴다. $n \ge 2$이므로 (i)은 아니다. (ii)이면 $|A + A| = p - 1 = 2n - 1$에서 $p = 2n$이고, $p$는 소수이므로 $n = 1$이 되어 모순이다. 따라서 (iii)이 성립하고 $A$는 등차수열이다.
:::

## 예시와 반례

:::example[크기만 보고 모양을 알아내기]
$\mathbb{Z}_{13}$에서 $|A| = 4$, $|B| = 3$이고 $|A + B| = 6$이면, $6 = 4 + 3 - 1 \le 11$이므로 (1)에 의해 두 집합은 공차가 같은 등차수열입니다. $A = \{[1], [3], [6], [11]\}$, $B = \{[0], [5], [10]\}$이 그런 쌍이고 공차는 $[5]$입니다. $A$를 크기순으로 적으면 간격이 $2, 3, 5$로 고르지 않아 등차수열로 보이지 않지만, $[5]$씩 나아가면 $[1], [6], [11], [3]$으로 이어집니다.
:::

:::example[조건 (ii)와 (iii)이 함께 성립하는 쌍]
$\mathbb{Z}_7$에서 $A = \{[0], [1], [2]\}$, $B = \{[0], [1], [2], [3]\}$이면 $A + B = \mathbb{Z}_7 - \{[6]\}$이고 $6 = 3 + 4 - 1$입니다. 공차가 $[1]$로 같으므로 (iii)이 성립합니다. 또 $c = [6]$이면 $c + (-A) = \{[4], [5], [6]\}$이고 $B$는 그 여집합이므로 (ii)도 성립합니다. (3)의 세 조건은 서로 겹칠 수 있습니다.
:::

:::counterexample[덧셈집합이 전체인 여섯 원소의 집합]
$\mathbb{Z}_{11}$에서 $A = \{[0], [1], [2], [3], [4], [6]\}$이면 $|A| + |A| = 12 > 11$이므로 $A + A = \mathbb{Z}_{11}$이고 $|A + A| = 11 = 2|A| - 1$입니다. 그러나 $A$는 등차수열이 아닙니다. 공차 $d$인 등차수열이면 $a + d \notin A$인 $a \in A$가 하나뿐이어야 하는데, $d = [1], [2], [3], [4], [5]$에서 그런 $a$는 차례로 $2, 2, 3, 4, 4$개입니다. $-d$는 $d$와 같은 집합을 주므로 이것으로 충분합니다. (4)에서 $k|A| - k + 1 < p$라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{17}$에서 $|A| = 5$이고 $|A + A + A| = 13$이면 $A$는 어떤 집합인가요?]
$3 \cdot 5 - 3 + 1 = 13 < 17$이므로 (4)에 의해 $A$는 길이 $5$인 등차수열입니다. 공차는 이 정보만으로 정해지지 않습니다.
:::

:::check[증명의 (나)에서 $|B| \ge 3$은 어디에 쓰였나요?]
마지막 부등식에서 $|X| + |B| - 1 \ge (|A| - 1) + 3 - 1$로 쓸 때입니다. $|B| = 2$이면 $|A| \ge |A|$만 남아 모순이 나오지 않습니다. 그래서 $|B| = 2$인 경우를 따로 증명했습니다.
:::
