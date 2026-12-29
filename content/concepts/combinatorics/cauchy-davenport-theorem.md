---
title: 코시–대븐포트 정리
title_en: Cauchy–Davenport Theorem
aliases: [코시-대븐포트 정리, 코시 대븐포트 정리, Cauchy-Davenport theorem, Cauchy–Davenport inequality]
kind: theorem
field: combinatorics
msc: ["11P70", "11B13"]
level: undergrad
summary: 소수 p 에 대하여 법 p 의 정수의 공집합이 아닌 두 부분집합의 덧셈집합은 원소를 적어도 p 와 |A| + |B| − 1 가운데 작은 수만큼 갖는다. e-변환으로 증명하고, 여러 집합의 덧셈집합으로 넓히며, 법이 소수가 아니면 언제나 깨진다는 것을 보인다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, absolute-value, strong-induction, mathematical-induction, prime-number, number-groups, integers-modulo-n, sumset, iterated-sumset, stabilizer-of-a-set, e-transform]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "D.1 Unrestricted sumsets, p. 176–177; Proof of Theorem D.8, p. 397"
    checked: original
    note: "397쪽의 진술은 |A + B| < p 이면 |A + B| ≥ |A| + |B| − 1 이라는 꼴이고, |A + B| ≤ p 이므로 (1)과 같은 말이다. 177쪽의 Corollary D.4 는 (3)의 아래 어림을 유한 아벨군으로 넓힌 것이다. 두 곳은 정리를 인용하고 증명은 적지 않는다. 역사 문단의 연도는 176–177쪽에서 확인했다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/CauchyDavenport.lean:23–31 (증명 방법의 설명), 117–181 (cauchy_davenport_minOrder_mul), 199–202 (ZMod.cauchy_davenport)"
    checked: original
    note: "199–202줄이 (1)과 같은 진술이다. 거기서는 아무 군에서 가장 작은 자명하지 않은 유한 부분군의 크기로 적은 어림을 먼저 증명하고 거기서 얻는다. 28–31줄은 e-변환으로 증명하는 방법을 설명한다. 이 항목의 증명은 두 집합의 e-변환(같은 저장소의 ETransform.lean 의 mulDysonETransform)과 둘째 집합의 크기에 대한 귀납법을 쓴다."
  - ref: afp-additive-combinatorics
    loc: "Kneser_Cauchy_Davenport_main_proofs.thy:813–842 (Cauchy_Davenport)"
    checked: original
    note: "(1)의 형식 진술이 있고, 크네저 정리에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]라 하자. $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 덧셈군이고([[number-groups|수로 이루어진 군]]의 (4)), 덧셈집합은 [[sumset|덧셈집합]], 여러 집합의 덧셈집합과 $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다. $\min\{x, y\}$는 [[absolute-value|두 수의 최소]]이다. 다음이 성립한다.

1. (코시–대븐포트 정리) $A$, $B$가 $\mathbb{Z}_p$의 공집합이 아닌 부분집합이면
   $$
   \begin{aligned}
   &|A + B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 1\}
   \end{aligned}
   $$
   이다.
2. (여러 집합) $k$가 자연수이고 $A_1, \dots, A_k$가 $\mathbb{Z}_p$의 공집합이 아닌 부분집합이면
   $$
   \begin{aligned}
   &|A_1 + \cdots + A_k| \\
   &\quad \ge \min\{p,\ |A_1| + \cdots \\
   &\qquad + |A_k| - k + 1\}
   \end{aligned}
   $$
   이다.
3. (같은 집합) $A$가 $\mathbb{Z}_p$의 공집합이 아닌 부분집합이고 $k$가 자연수이면 $|A^{+k}| \ge \min\{p,\ k|A| - k + 1\}$이다. 특히 $|A| \ge 2$이면 $A^{+(p-1)} = \mathbb{Z}_p$이다.
4. (소수라는 조건) $n \ge 2$가 소수가 아니면, $|A + A| < \min\{n,\ 2|A| - 1\}$인 $\mathbb{Z}_n$의 공집합이 아닌 부분집합 $A$가 있다.
:::

:::english
Let $p$ be a prime number. $\mathbb{Z}_p$ is the additive group of integers modulo $p$ (by (4) of the entry on groups of numbers). Sumsets are as in the entry on sumsets, and sumsets of several sets and $A^{+k}$ are as in the entry on iterated sumsets. $\min\{x, y\}$ is the minimum of two numbers. The following hold.

1. (Cauchy–Davenport theorem) If $A$ and $B$ are nonempty subsets of $\mathbb{Z}_p$, then
   $$
   \begin{aligned}
   &|A + B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 1\}
   \end{aligned}.
   $$
2. (Several sets) If $k$ is a natural number and $A_1, \dots, A_k$ are nonempty subsets of $\mathbb{Z}_p$, then
   $$
   \begin{aligned}
   &|A_1 + \cdots + A_k| \\
   &\quad \ge \min\{p,\ |A_1| + \cdots \\
   &\qquad + |A_k| - k + 1\}.
   \end{aligned}
   $$
3. (The same set) If $A$ is a nonempty subset of $\mathbb{Z}_p$ and $k$ is a natural number, then $|A^{+k}| \ge \min\{p,\ k|A| - k + 1\}$. In particular, if $|A| \ge 2$ then $A^{+(p-1)} = \mathbb{Z}_p$.
4. (The condition that the modulus is prime) If $n \ge 2$ is not prime, then there is a nonempty subset $A$ of $\mathbb{Z}_n$ with $|A + A| < \min\{n,\ 2|A| - 1\}$.
:::

## 직관

정수에서는 덧셈집합의 크기가 적어도 $|A| + |B| - 1$입니다. 원소를 작은 것부터 늘어놓을 수 있기 때문입니다. $\mathbb{Z}_p$에서는 수가 원 위에 놓여 있어 한 바퀴 돌면 처음으로 돌아오므로, 큰 쪽과 작은 쪽을 말할 수 없습니다. 그래도 원 전체의 점이 $p$개뿐이라는 당연한 한계만 빼면 정수에서와 똑같은 어림이 성립한다는 것이 이 정리입니다.

방해가 될 수 있는 것은 부분군입니다. 부분군 $H$는 $H + H = H$이므로 더해도 커지지 않습니다. $p$가 소수이면 $\mathbb{Z}_p$에 자명하지 않은 부분군이 없어서 이런 일이 생기지 않고, $n$이 소수가 아니면 바로 그런 부분군이 어림을 깨뜨립니다((4)).

증명은 두 집합의 원소를 한쪽으로 몰아 가는 것입니다. e-변환은 $|A| + |B|$를 그대로 두고 덧셈집합을 키우지 않으면서 $B$를 줄입니다. $B$가 점 하나가 되면 덧셈집합은 $A$를 옮긴 것이므로 크기를 바로 알 수 있습니다.

## 증명

:::idea
$|B|$에 대한 귀납법을 씁니다. e-변환으로 $B$를 줄이되, 공집합이 되지 않는 $e$를 골라야 합니다. $\mathbb{Z}_p$의 진부분집합은 안정자가 자명하므로 그런 $e$가 언제나 있습니다.
:::

:::hint
$|B| = 1$이면 $|A + B|$는 얼마인가요? $A = \mathbb{Z}_p$이면 어떤가요?
:::

:::hint
$b \ne b'$인 $b, b' \in B$를 고르면 $b' - b$는 $\operatorname{Stab}(A)$에 속하나요?
:::

:::proof
**(1)** $|B|$에 대한 [[strong-induction|강한 귀납법]]으로, 모든 $A$에 대하여 한꺼번에 증명한다.

$|B| = 1$이면 $A + B$는 $A$의 평행이동이므로 $|A + B| = |A| = |A| + |B| - 1$이다([[sumset|덧셈집합]]의 (3)의 (iii)).

$|B| \ge 2$이고, 원소가 $|B|$개보다 적은 공집합이 아닌 집합에 대해서는 증명되었다고 하자. $A = \mathbb{Z}_p$이면 덧셈집합의 (4)에 의해 $|A + B| = p$이다. $A \ne \mathbb{Z}_p$라 하자. $B$에서 $b \ne b'$인 두 원소를 잡으면 $b' - b \ne [0]$이다. [[stabilizer-of-a-set|집합의 안정자]]의 (5)의 (i)에 의해 $\operatorname{Stab}(A) = \{[0]\}$이므로 $b' - b \notin \operatorname{Stab}(A)$이다. 따라서 [[e-transform|두 집합의 e-변환]]의 (5)에 의해 $1 \le |B_{(e)}| < |B|$인 $e \in \mathbb{Z}_p$가 있다. $A \subseteq A_{(e)}$이므로 $A_{(e)}$도 공집합이 아니다. 두 집합의 e-변환의 (2)와 귀납 가정에 의해
$$
\begin{aligned}
&|A + B| \\
&\quad \ge |A_{(e)} + B_{(e)}| \\
&\quad \ge \min\{p,\ |A_{(e)}| + |B_{(e)}| - 1\} \\
&\quad = \min\{p,\ |A| + |B| - 1\}
\end{aligned}
$$
이다.

**(2)** $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 1$이면 $|A_1| \ge \min\{p, |A_1|\}$이다. $k$에서 성립한다고 하고 $S = A_1 + \cdots + A_k$, $s = |A_1| + \cdots + |A_k| - k + 1$이라 하자. 여러 겹 덧셈집합의 (1)에 의해 $S$는 공집합이 아니고 $A_1 + \cdots + A_{k+1} = S + A_{k+1}$이다. (1)에 의해 이 집합의 크기는 $\min\{p, |S| + |A_{k+1}| - 1\}$ 이상이다. $|S| \ge p$이면 $|A_{k+1}| \ge 1$이므로 이 최소는 $p$이다. $|S| < p$이면 귀납 가정에 의해 $|S| \ge s$이므로 이 최소는 $\min\{p, s + |A_{k+1}| - 1\}$ 이상이고, $s + |A_{k+1}| - 1 = |A_1| + \cdots + |A_{k+1}| - (k + 1) + 1$이다. 두 경우 모두 $k + 1$에서 성립한다.

**(3)** (2)에서 모든 $A_i$를 $A$로 둔다. $|A| \ge 2$이고 $k = p - 1$이면 $k|A| - k + 1 = k(|A| - 1) + 1 \ge p$이다. $p \ge 2$이므로 $k$는 자연수이다. 따라서 $|A^{+(p-1)}| \ge p$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $A^{+(p-1)} = \mathbb{Z}_p$이다.

**(4)** $n \ge 2$가 소수가 아니므로 $n = mk$이고 $1 < m < n$인 자연수 $m$과 정수 $k$가 있다. $k \ge 2$이다. $A = \{[0], [m], [2m], \dots, [(k-1)m]\}$이라 하자. $0 \le im \le (k - 1)m < n$이므로 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $|A| = k$이다. $0 \le i, j \le k - 1$일 때 $im + jm$은 $i + j \le k - 1$이면 $(i + j)m$이고, $i + j \ge k$이면 $(i + j - k)m + n$이므로 $[im] + [jm] \in A$이다. 따라서 $A + A \subseteq A$이고, $[0] \in A$이므로 $A + A = A$이다. $k \ge 2$이므로 $|A + A| = k < 2k - 1$이고, $m > 1$이므로 $k < n$이다.
:::

## 예시와 반례

:::example[법 11에서 크기 비교하기]
$\mathbb{Z}_{11}$에서 $A = \{[0], [1], [3]\}$, $B = \{[0], [1], [4], [5]\}$라 합시다. 정리는 $|A + B| \ge \min\{11, 3 + 4 - 1\} = 6$이라고 말합니다. 직접 세면 $A + B = \{[0], [1], [2], [3], [4], [5], [6], [7], [8]\}$이고 원소가 $9$개입니다.
:::

:::example[더해서 전체를 덮기까지]
$\mathbb{Z}_7$에서 $A = \{[0], [1]\}$이면 (3)의 어림은 $|A^{+k}| \ge \min\{7, k + 1\}$입니다. $A^{+k} = \{[0], [1], \dots, [k]\}$($k \le 6$)이므로 언제나 등호이고, $k = 6 = p - 1$에서 처음으로 전체가 됩니다. (3)의 마지막 문장의 $p - 1$은 이 $A$에서는 더 줄일 수 없습니다.
:::

:::counterexample[법이 소수가 아닌 경우]
$\mathbb{Z}_4$에서 $A = B = \{[0], [2]\}$이면 $A + B = \{[0], [2]\}$이므로 $|A + B| = 2$입니다. 그러나 $\min\{4, 2 + 2 - 1\} = 3$입니다. (4)의 증명에서 $n = 4$, $m = 2$로 둔 집합입니다.
:::

:::counterexample[공집합을 허락하면 깨지는 예]
$A = \emptyset$이고 $B$가 원소를 $3$개 가지면 $A + B = \emptyset$이므로 $|A + B| = 0$이지만 $|A| + |B| - 1 = 2$입니다. 그래서 두 집합이 공집합이 아니라고 가정합니다.
:::

## 역사와 맥락

이 정리는 코시가 1813년에 얻었고, 대븐포트가 1935년에 코시의 결과를 모른 채 다시 발견했습니다. 대븐포트는 12년 뒤에야 코시의 결과를 알게 되었습니다. 지금은 두 사람의 이름을 함께 붙여 부릅니다.

## 확인 질문

:::check[$\mathbb{Z}_{13}$에서 $|A| = 5$, $|B| = 9$이면 $|A + B|$는 얼마인가요?]
$5 + 9 - 1 = 13$이므로 (1)에 의해 $|A + B| \ge 13$이고, $A + B = \mathbb{Z}_{13}$입니다. 이때 $|A| + |B| = 14 > 13$이므로 덧셈집합의 (7)의 (ii)로도 같은 결론을 얻습니다.
:::

:::check[증명에서 $p$가 소수라는 것은 어디에 쓰였나요?]
$A \ne \mathbb{Z}_p$이면 $\operatorname{Stab}(A) = \{[0]\}$이라는 데 쓰였습니다. $n$이 소수가 아니면 $\mathbb{Z}_n$의 진부분집합의 안정자가 자명하지 않을 수 있고, 그때는 $B$를 줄이는 $e$를 찾지 못할 수 있습니다.
:::
